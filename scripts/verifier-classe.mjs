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
  const atelier = process.argv.includes('--atelier')
  if (atelier) {
    await cliquer('activer')
    for (const [i, page] of cabinets.entries()) {
      const valider = () => page.locator('#atelier button.on').click()
      await page.fill('#nom', 'Cabinet fictif ' + i)
      await page.check('input[name=portrait][value="' + (i + 1) + '"]')
      await valider()
      await page.check('input[value=T]')
      assert.equal(await page.locator('#notes').getAttribute('required'), null)
      if (i === 1) {
        await page.locator('#carnet summary').click()
        await page.fill('#notes', 'Note du second cabinet')
      }
      await page.check('input[value=V]')
      await page.fill('#justification', 'Contrôler le témoignage')
      await valider()
      await page.selectOption('#points0', '5')
      assert.ok(await page.locator('#atelier button.on').isDisabled())
      await page.selectOption('#points1', '5')
      await page.fill('#methode', 'Priorité aux preuves')
      await valider()
      assert.equal(await page.locator('.bloc details[open]').count(), 0)
      await page.locator('.bloc summary').nth(1).click()
      assert.equal(await page.inputValue('#bloc1'), '')
      await page.fill('#bloc0', 'Cite la règle et ses conditions.')
      await page.fill('#bloc1', 'Compare les pièces.')
      await page.fill('#bloc2', 'Justifie la conclusion.')
      await page.check('#relu')
      await valider()
      await page.fill('#observation', 'Une contradiction est ignorée')
      await page.fill('#bloc1', 'Consigne fictive ' + i)
      assert.equal(await page.inputValue('#bloc0'), 'Cite la règle et ses conditions.')
      await page.check('#relu')
      await valider()
      const fichier = page.waitForEvent('download')
      await page.click('[data-act=exportSkill]')
      const skill = readFileSync(await (await fichier).path(), 'utf8')
      assert.ok(
        skill.includes('Consigne fictive ' + i) && skill.includes('[V]') && !skill.includes('[R]'),
      )
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    await ecran.getByText('2 / 2 juges inscrits').waitFor()
    await ecran.getByText('Prêt à siéger', { exact: false }).nth(1).waitFor()
    assert.doesNotMatch(await ecran.innerText('main'), /Consigne fictive/)
  } else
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
      if (!atelier) {
        assert.equal(await page.inputValue('#rules'), 'Consigne fictive ' + i)
        assert.equal(await page.isDisabled('#rules'), phase === 'B')
        if (phase === 'A')
          assert.ok(await page.evaluate(() => document.activeElement.id === 'rules'))
      }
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
