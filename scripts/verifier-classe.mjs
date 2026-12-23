import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { classe } from './classe-simulee.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const navigateur = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const session = await classe()
const { admin, initial, url } = session
const erreurs = []
async function ouvrir(jeton, width = 1366, height = 768) {
  const page = await navigateur.newPage({ viewport: { width, height } })
  page.setDefaultTimeout(9000)
  page.on('dialog', (dialogue) => dialogue.accept())
  page.on('pageerror', () => erreurs.push('Erreur de page'))
  await page.goto(url + '#' + jeton)
  await page.locator('header').waitFor()
  return page
}
try {
  const [regie, ecran, premier, second] = await Promise.all([
    ouvrir(admin),
    ouvrir(initial.project),
    ouvrir(initial.groups[0].secret, 390, 844),
    ouvrir(initial.groups[1].secret),
  ])
  const cliquer = (action) => regie.locator('[data-act="' + action + '"]').click()
  const cabinets = [premier, second]
  for (const [i, page] of cabinets.entries()) {
    await page.fill('#name', 'Cabinet fictif ' + i)
    await page.fill('#rules', 'Consigne fictive ' + i)
  }
  for (const phase of ['A', 'B']) {
    if (phase === 'B') {
      await cliquer('phase:B')
      await regie.getByText('Ouvrir les dépôts').waitFor()
    }
    await cliquer('page:Audience')
    await cliquer('toggle')
    for (const [i, page] of cabinets.entries()) {
      const bouton = page.getByText('Interroger Mistral et déposer')
      await bouton.waitFor()
      assert.equal(await page.inputValue('#rules'), 'Consigne fictive ' + i)
      assert.equal(await page.isDisabled('#rules'), phase === 'B')
      if (phase === 'A') assert.ok(await page.evaluate(() => document.activeElement.id === 'rules'))
      await bouton.click()
      await page.getByText('Motivation simulée ' + phase).waitFor()
    }
    await ecran.getByText('2 / 2 décisions déposées').waitFor()
    assert.doesNotMatch(await ecran.innerText('main'), /Motivation simulée|Consigne fictive/)
    await cliquer('show')
    await ecran.locator('.board').waitFor()
    for (const vue of ['Critère', 'Binôme', 'Assemblée']) {
      await cliquer('view:' + vue)
      await ecran.locator('nav b').filter({ hasText: vue }).waitFor()
    }
  }
  const telechargement = regie.waitForEvent('download')
  await cliquer('export')
  const json = readFileSync(await (await telechargement).path(), 'utf8')
  for (const secret of [admin, initial.project, ...initial.groups.map((g) => g.secret)]) {
    assert.ok(!json.includes(secret))
  }
  const groupes = JSON.parse(json).groups
  assert.equal(groupes.length, 2)
  assert.ok(groupes.every((g) => g.results.A.verdict === 'Relaxe' && g.results.B.euro === 200))
  assert.equal(session.appels.length, 4)
  await session.regie('reset', { n: 2 })
  await Promise.all(
    [...cabinets, ecran].map((page) => page.getByText('Accès expiré', { exact: false }).waitFor()),
  )
  assert.deepEqual(erreurs, [])
  console.log('Séance simulée validée, deux cabinets, projection, export et renouvellement.')
} catch (erreur) {
  // Les traces de navigation peuvent contenir des liens privés.
  console.error(
    erreur.name,
    erreur.stack.split('\n').find((l) => l.includes('verifier-classe.mjs:')),
  )
  process.exitCode = 1
} finally {
  await navigateur.close()
  await session.fermer()
}
