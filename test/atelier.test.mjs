import test from 'node:test'
import assert from 'node:assert/strict'
import { preparer, verifierCitations } from '../scripts/atelier.mjs'

// Corpus fictif pour une question d'entraînement, hors audience A/B.
const catalogue = [
  { id: 'S', commun: true, texte: 'Comparer les récits aux indices.' },
  { id: 'T', texte: 'Le bruit gêne le témoignage.' },
  { id: 'V', texte: 'La vidéo est muette.' },
  { id: 'C', texte: 'La scène se déroule à Lyon.' }
]
const question = 'Que montrent la vidéo et le témoignage ?'
const athena = { skill: 'Examiner les objections', choix: ['T', 'C'], points: [4, 3, 3, 2, 1] }
const solon = { skill: 'Vérifier les horaires', choix: ['V'], points: [5, 2, 2, 1, 3] }

test('chaque requête simulée ne reçoit que les extraits de son cabinet et le socle', () => {
  const a = preparer(catalogue, athena, question, 500)
  const b = preparer(catalogue, solon, question, 500)
  assert.deepEqual(a.disponibles, ['S', 'T', 'C'])
  assert.deepEqual(a.message.sources.map(d => d.id), ['S', 'T'])
  assert.deepEqual(b.message.sources.map(d => d.id), ['S', 'V'])
  assert.equal(a.message.skill, athena.skill)
  assert.equal(b.message.skill, solon.skill)
  assert.deepEqual(verifierCitations(a, ['T', 'C', 'V']).map(c => c.transmis), [true, false, false])
})

test('le plafond protège le socle et limite les compléments, même avec des accents', () => {
  const taille = preparer(catalogue, athena, question, 500).octetsSources
  const limite = preparer(catalogue, athena, question, taille - 1)
  assert.deepEqual(limite.message.sources.map(d => d.id), ['S'])
  assert.throws(() => preparer(catalogue, athena, question, 1), /Socle/)
})

test('les priorités changent sans modifier les documents transmis', () => {
  const autre = { ...athena, points: solon.points }
  const a = preparer(catalogue, athena, question, 500).message
  const b = preparer(catalogue, autre, question, 500).message
  assert.deepEqual(a.sources, b.sources)
  assert.notDeepEqual(a.priorites, b.priorites)
  for (const points of [[5,5,5,5,5], [0,4,4,4,1], [2.5,2.5,2,3,3]]) {
    assert.throws(() => preparer(catalogue, { ...athena, points }, question, 500), /Répartition/)
  }
})
