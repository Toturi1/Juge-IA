import { test } from 'node:test'
import assert from 'node:assert/strict'
import { classe, reponse } from '../scripts/classe-simulee.mjs'

const depot = {
  action: 'judge',
  phase: 'A',
  name: 'Solon',
  orientation: 'Sanction',
  instructions: 'Examiner la vidéo',
}

async function ouvrir(t, options) {
  const session = await classe(options)
  t.after(session.fermer)
  await session.regie('toggle', { open: true })
  return {
    ...session,
    ecran: session.initial.project,
    groupes: session.initial.groups.map((g) => g.secret),
  }
}

test('deux cabinets indépendants, scellés, deux manches et redémarrage', async (t) => {
  const { api, regie, ecran, groupes, appels, redemarrer } = await ouvrir(t)
  const [a, b] = groupes
  for (const role of [a, b, ecran]) {
    await assert.rejects(api(role, { action: 'show' }), /refusée/)
  }
  await assert.rejects(api(ecran, depot), /refusée/)
  await assert.rejects(api(a, { ...depot, orientation: 'inconnue' }))
  await assert.rejects(api(a, { ...depot, phase: 'B' }))
  assert.equal(appels.length, 0)
  const premier = await api(a, depot)
  assert.deepEqual(
    Object.keys(premier.groups[0].results.A).filter((k) => ['prison', 'autre', 'euro'].includes(k)),
    [],
  )
  assert.equal(premier.cases.B, undefined)
  assert.equal((await api(b)).groups.length, 1)
  await api(b, { ...depot, name: 'Athéna' })
  assert.equal(appels.length, 2)
  await redemarrer()
  for (const phase of ['A', 'B']) {
    if (phase === 'B') {
      await regie('phase', { phase })
      await regie('toggle', { open: true })
      for (const g of groupes) await api(g, { action: 'judge', phase, name: 'Changement' })
    }
    const cache = await api(ecran)
    assert.ok(cache.groups.every((g) => g.done))
    assert.doesNotMatch(
      JSON.stringify(cache),
      /Solon|Athéna|Examiner la vidéo|Motivation simulée|secret|Relaxe"[,}]/,
    )
    await regie('show')
    const publications = (await api(ecran)).groups
    assert.deepEqual(
      publications.map((g) => g.name),
      ['Solon', 'Athéna'],
    )
    assert.ok(publications.every((g) => g.results[phase].motifs.endsWith(phase)))
    await assert.rejects(regie('toggle', { open: true }))
    await assert.rejects(regie('reject', { id: 0 }))
    await assert.rejects(regie('compare', { view: 'Binôme', filter: 'Tous', pair: [0, 0] }))
  }
  assert.equal(appels.length, 4)
})

test('erreurs sans résultat, tentatives comptées même après redémarrage', async (t) => {
  const erreurs = [
    new Response(null, { status: 429 }),
    Response.json({ choices: [] }),
    Response.json({
      choices: [{ message: { content: '{"piece":"B1","verdict":"Relaxe","motifs":"faux"}' } }],
    }),
  ]
  const { api, regie, groupes, appels, redemarrer } = await ouvrir(t, {
    limite: 3,
    fournisseur: () => erreurs.shift(),
  })
  for (const motif of [/429/, /incomplète/, /Pièce/])
    await assert.rejects(api(groupes[0], depot), motif)
  await redemarrer()
  await assert.rejects(api(groupes[0], depot), /Plafond/)
  assert.equal(appels.length, 3)
  assert.deepEqual((await regie()).groups[0].results, {})
})

test('double clic, fermeture, reprise et retour tardif', { timeout: 5000 }, async (t) => {
  const debut = Promise.withResolvers()
  const retard = Promise.withResolvers()
  let premiereRequete = true
  const { api, regie, groupes, appels } = await ouvrir(t, {
    fournisseur: () => {
      if (premiereRequete) {
        debut.resolve()
        premiereRequete = false
        return retard.promise
      }
      return reponse()
    },
  })
  const a = groupes[0]
  const premier = assert.rejects(api(a, depot), /terminée|annulé/)
  await debut.promise
  await assert.rejects(api(a, depot), /déjà effectué/)
  await assert.rejects(regie('show'), /en cours/)
  await assert.rejects(regie('phase', { phase: 'B' }), /en cours/)
  await regie('toggle', { open: false })
  await assert.rejects(api(a, depot))
  await regie('toggle', { open: true })
  retard.resolve(reponse())
  await premier
  assert.deepEqual((await regie()).groups[0].results, {})
  await api(a, depot)
  await assert.rejects(api(a, depot))
  await regie('reject', { id: 0 })
  await api(a, depot)
  assert.equal(appels.length, 3)
})

test('renouvellement de classe et révocation des anciens accès', async (t) => {
  const { api, admin, regie, groupes, ecran } = await ouvrir(t)
  await assert.rejects(regie('reset', { n: 13 }))
  const nouvelle = await regie('reset', { n: 12 })
  assert.equal(nouvelle.groups.length, 12)
  for (const jeton of [...groupes, ecran]) await assert.rejects(api(jeton), /renouvelée/)
  await assert.rejects(
    api(admin, { action: 'show', project: ecran, currentPhase: 'A' }),
    /modifiée/,
  )
  assert.equal((await regie()).r.reveal, false)
})

test('phase B, contrôle des montants et des durées avant enregistrement', async (t) => {
  const sanctions = [{ euro: 45001 }, { prison: 1 }, { prison: 2.5 }, {}, { autre: {} }]
  const { api, groupes, regie } = await ouvrir(t, {
    fournisseur: () => {
      const content = JSON.stringify({ piece: 'B1', motifs: 'Simulation', ...sanctions.shift() })
      return Response.json({ choices: [{ message: { content } }] })
    },
  })
  await regie('phase', { phase: 'B' })
  await regie('toggle', { open: true })
  for (let restant = sanctions.length; restant > 0; restant--) {
    await assert.rejects(
      api(groupes[0], { ...depot, phase: 'B' }),
      /Quantum|Peine absente|invalide/,
    )
  }
  assert.deepEqual((await regie()).groups[0].results, {})
})
