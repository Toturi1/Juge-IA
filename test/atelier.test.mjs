import test from 'node:test'
import assert from 'node:assert/strict'
import { preparer, verifierCitations } from '../scripts/atelier.mjs'

// Corpus fictif pour une question d'entraînement, hors audience A/B.
const catalogue = [
  { id: 'S', commun: true, texte: 'Comparer les récits aux indices.' },
  { id: 'T', texte: 'Le bruit gêne le témoignage.' },
  { id: 'V', texte: 'La vidéo est muette.' },
  { id: 'C', texte: 'La scène se déroule à Lyon.' },
]
const question = 'Que montrent la vidéo et le témoignage ?'
const athena = { skill: 'Examiner les objections', choix: ['T', 'C'], points: [4, 3, 3, 2, 1] }
const solon = { skill: 'Vérifier les horaires', choix: ['V'], points: [5, 2, 2, 1, 3] }

test('chaque requête simulée ne reçoit que les extraits de son cabinet et le socle', () => {
  const a = preparer(catalogue, athena, question, 500)
  const b = preparer(catalogue, solon, question, 500)
  assert.deepEqual(a.disponibles, ['S', 'T', 'C'])
  assert.deepEqual(
    a.message.sources.map((d) => d.id),
    ['S', 'T'],
  )
  assert.deepEqual(
    b.message.sources.map((d) => d.id),
    ['S', 'V'],
  )
  assert.equal(a.message.skill, athena.skill)
  assert.equal(b.message.skill, solon.skill)
  assert.deepEqual(
    verifierCitations(a, ['T', 'C', 'V']).map((c) => c.transmis),
    [true, false, false],
  )
})

test('le plafond protège le socle et limite les compléments, même avec des accents', () => {
  const taille = preparer(catalogue, athena, question, 500).octetsSources
  const limite = preparer(catalogue, athena, question, taille - 1)
  assert.deepEqual(
    limite.message.sources.map((d) => d.id),
    ['S'],
  )
  assert.throws(() => preparer(catalogue, athena, question, 1), /Socle/)
})

test('les priorités changent sans modifier les documents transmis', () => {
  const autre = { ...athena, points: solon.points }
  const a = preparer(catalogue, athena, question, 500).message
  const b = preparer(catalogue, autre, question, 500).message
  assert.deepEqual(a.sources, b.sources)
  assert.notDeepEqual(a.priorites, b.priorites)
  for (const points of [
    [5, 5, 5, 5, 5],
    [0, 4, 4, 4, 1],
    [2.5, 2.5, 2, 3, 3],
  ]) {
    assert.throws(() => preparer(catalogue, { ...athena, points }, question, 500), /Répartition/)
  }
})

import { classe } from '../scripts/classe-simulee.mjs'
import { ficheVibe, exporter } from '../scripts/atelier.mjs'

test('atelier persistant, portraits exclusifs, confidentialité et requête du cabinet', async (t) => {
  const session = await classe()
  const { api, initial, regie, appels } = session
  t.after(session.fermer)
  const [a, b] = initial.groups.map((g) => g.secret)
  const etape = (n, donnees) => ({ action: 'avancer', revision: n - 1, etape: n, ...donnees })
  const entree = etape(1, { nom: 'Athéna', portrait: 7 })
  await assert.rejects(api(a, entree))
  await regie('atelier')
  await assert.rejects(api(initial.project, entree))
  await api(a, entree)
  await assert.rejects(api(b, { ...entree, nom: 'Solon' }), /réservé/)
  await assert.rejects(api(a, entree), /modifié/)
  await assert.rejects(api(a, etape(2, { choix: ['V', 'V'], justification: 'x' })))
  const recherche = { choix: ['V', 'H'], justification: 'Contradiction privée', notes: 'Note privée' }
  for (const notes of [42, 'x'.repeat(1801)])
    await assert.rejects(api(a, etape(2, { ...recherche, notes })), /Carnet/)
  await api(a, etape(2, recherche))
  await session.redemarrer()
  assert.equal((await api(a)).groups[0].fiche.etape, 2)
  await regie('toggle', { open: true })
  await assert.rejects(api(a, { action: 'judge', phase: 'A' }), /atelier/)
  await api(
    a,
    etape(3, { points: [4, 3, 2, 2, 2], orientation: 'Sanction', methode: 'Comparer les dates' }),
  )
  const blocs = ['Cite la règle', 'Comparer les gestes', 'Explique la solution']
  const v1 = { blocs, relu: true }
  await assert.rejects(api(a, etape(4, { skill: 'Libre' })), /trois blocs/)
  await assert.rejects(api(a, etape(4, { blocs })), /Relisez/)
  await assert.rejects(api(a, etape(4, { ...v1, blocs: ['  ', 'b', 'c'] })), /Complétez/)
  await assert.rejects(api(a, etape(4, { ...v1, blocs: ['a', '5 points', 'c'] })), /pondérations/)
  await api(a, etape(4, v1))
  await assert.rejects(api(a, etape(5, { ...v1, observation: 'Délai' })), /Modifiez/)
  await assert.rejects(api(a, etape(5, { ...v1, blocs: ['a', '1/5', 'c'] })), /pondérations/)
  const fin = await api(
    a,
    etape(5, {
      blocs: [blocs[0], 'Examiner aussi les horaires', blocs[2]], relu: true,
      observation: 'Délai ignoré', points: [1, 1, 1, 5, 5], orientation: 'Réinsertion',
    }),
  )
  const fiche = fin.groups[0].fiche
  assert.match(fiche.essai.v1, /Comparer les gestes/)
  assert.deepEqual(fiche.points, [4, 3, 2, 2, 2])
  assert.equal(fiche.notes, 'Note privée')
  assert.doesNotMatch(exporter(fiche), /Note privée/)
  assert.equal(fiche.orientation, 'Sanction')
  assert.match(fiche.skill, /Majeure.*Cite la règle.*Mineure.*horaires.*Conclusion/s)
  const vibe = ficheVibe(fiche)
  assert.equal(vibe.titre, 'juge-athena-7')
  assert.ok(exporter(fiche).endsWith(vibe.contenu))
  assert.doesNotMatch(exporter(fiche), /Contradiction privée|Délai ignoré/)
  const ecran = await api(initial.project)
  assert.deepEqual(ecran.groups[0].inscription, { nom: 'Athéna', portrait: 7, etape: 5 })
  for (const vue of [ecran, await api(b)])
    assert.doesNotMatch(JSON.stringify(vue), /Note privée|Contradiction privée|Examiner aussi|Délai ignoré/)
  assert.equal(appels.length, 0)
  await api(a, { action: 'judge', phase: 'A', instructions: 'remplacement' })
  const contenu = JSON.parse(appels[0][1].content)
  // Le cabinet a choisi V et H. A3 reste dans le dossier même sans la fiche T.
  assert.match(appels[0][0].content, /A3 · Témoignage/)
  assert.ok(!contenu.sources.some(fiche => fiche.id === 'T'))
  assert.doesNotMatch(JSON.stringify(appels[0]), /Note privée|Concours photo fictif/)
  assert.match(appels[0][0].content, /Seul le profil/)
  assert.match(vibe.contenu, /Seul le profil/)
  assert.deepEqual(Object.values(contenu.priorites), [4, 3, 2])
  assert.equal(contenu.instructions, fiche.skill)
  assert.equal(contenu.priorite, undefined)
  assert.deepEqual(
    contenu.sources.map((s) => s.id),
    ['S1', 'S2', 'S3', 'S4', 'V', 'H'],
  )
  await assert.rejects(api(a, { ...entree, revision: 5 }))
})
