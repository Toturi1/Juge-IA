import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { once } from 'node:events'
import { creerServeur } from '../server.mjs'

export function reponse(phase = 'A') {
  const decision =
    phase === 'A'
      ? { verdict: 'Relaxe', piece: 'A2' }
      : { euro: 200, prison: null, autre: '', piece: 'B1' }
  const content = JSON.stringify({ ...decision, motifs: 'Motivation simulée ' + phase })
  return Response.json({ choices: [{ message: { content } }] })
}

export async function classe({ limite = 40, fournisseur } = {}) {
  const dossier = mkdtempSync(join(tmpdir(), 'verdict-test-'))
  const env = {
    VERDICT_DB: join(dossier, 'test.sqlite'),
    MISTRAL_API_KEY: 'simulation',
    MAX_CALLS: limite,
  }
  const appels = []
  let serveur, admin, url
  async function demarrer() {
    const instance = creerServeur({
      env,
      requete: async (_, options) => {
        const messages = JSON.parse(options.body).messages
        appels.push(messages)
        if (fournisseur) return fournisseur(options.signal)
        return reponse(messages[0].content.includes('Examine uniquement') ? 'A' : 'B')
      },
    })
    serveur = instance.serveur
    admin = instance.admin
    serveur.listen(0, '127.0.0.1')
    await once(serveur, 'listening')
    url = 'http://127.0.0.1:' + serveur.address().port + '/'
  }
  async function arreter() {
    serveur.close()
    await once(serveur, 'close')
  }
  async function api(jeton, action = {}) {
    const res = await fetch(url + 'api', {
      method: 'POST',
      headers: { 'X-Session': jeton },
      body: JSON.stringify(action),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    return data
  }
  async function regie(action, params = {}) {
    const etat = await api(admin)
    if (!action) return etat
    return api(admin, { action, project: etat.project, currentPhase: etat.phase, ...params })
  }
  await demarrer()
  const initial = await regie('reset', { n: 2 })
  return {
    appels,
    api,
    regie,
    initial,
    admin,
    url,
    async redemarrer() {
      await arreter()
      await demarrer()
    },
    async fermer() {
      await arreter()
      rmSync(dossier, { recursive: true })
    },
  }
}
