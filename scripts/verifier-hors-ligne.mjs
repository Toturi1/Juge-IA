import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { copyFileSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { destination } from './generer-demo.mjs'

const { chromium } = createRequire(import.meta.url)('playwright')
const navigateur = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
const dossier = mkdtempSync(join(tmpdir(), 'verdict-'))
try {
  const copie = join(dossier, 'Verdict-Demo.html')
  copyFileSync(destination, copie)
  const memoire = process.argv.includes('--memoire')
  const url = memoire ? 'https://verdict.invalid/' : pathToFileURL(copie).href
  for (const viewport of [{ width: 1366, height: 768 }, { width: 390, height: 844 }]) {
    const page = await navigateur.newPage({ viewport, offline: true })
    const erreurs = []
    page.on('pageerror', erreur => erreurs.push(erreur.message))
    page.on('request', requete => {
      if (requete.url() !== url) erreurs.push('Ressource externe demandée')
    })
    page.setDefaultTimeout(15000)
    if (memoire) {
      await page.route(url, route => route.fulfill({ path: copie, contentType: 'text/html; charset=utf-8' }), { times: 1 })
    }
    await page.goto(memoire ? url + '#demo' : url)
    const cliquer = action => page.locator('[data-act="' + action + '"]').click()
    const cartes = page.locator('article')
    const noms = () => cartes.locator('h3').allTextContents()
    assert.match(await page.innerText('#mark'), /SIMULÉES/)
    await page.evaluate(async () => {
      const fond = getComputedStyle(document.body, '::before').backgroundImage
      const image = new Image()
      image.src = fond.match(/data:image\/png;base64,[A-Za-z0-9+/=]+/)[0]
      await image.decode()
    })
    await cliquer('essayer')
    const valider = () => page.locator('#atelier button.on').click()
    await page.fill('#nom', 'Athéna')
    await page.check('input[name=portrait][value="7"]')
    await valider()
    await page.check('input[value=T]')
    const suivant = page.locator('#atelier button.on')
    assert.ok(await suivant.isDisabled())
    await page.check('input[value=V]')
    assert.ok(await suivant.isEnabled())
    await page.check('input[value=R]')
    assert.ok(await suivant.isDisabled())
    assert.match(await page.innerText('#selection'), /Décochez/)
    await page.uncheck('input[value=V]')
    await page.fill('#justification', 'Confronter les récits')
    await valider()
    await page.selectOption('#points0', '5')
    await page.selectOption('#points1', '5')
    await page.fill('#methode', 'Vérifier le témoignage')
    await cliquer('retour:2')
    assert.equal(await page.inputValue('#justification'), 'Confronter les récits')
    await page.uncheck('input[value=T]')
    await cliquer('reprendre')
    assert.equal(await page.inputValue('#methode'), 'Vérifier le témoignage')
    assert.equal(await page.inputValue('#points0'), '5')
    assert.ok(await suivant.isEnabled())
    await valider()
    await valider()
    await page.fill('#observation', 'Une ambiguïté')
    await page.fill('#skill', 'Distinguer les faits et les intentions.')
    await valider()
    await cliquer('vibe')
    const champs = page.locator('dialog textarea')
    assert.equal(await champs.count(), 3)
    assert.equal(await champs.first().inputValue(), 'juge-athena-7')
    assert.match(await champs.last().inputValue(), /Distinguer les faits et les intentions/)
    await cliquer('close')
    await cliquer('quitter')
    await cliquer('page:Audience')
    assert.equal(await cartes.count(), 6)
    assert.match(await page.innerText('main'), /Amende · 4.*Prison · 1.*Autre · 1/)
    if (viewport.width === 1366) {
      const positions = await cartes.evaluateAll(elements => elements.map(e => e.offsetTop))
      assert.equal(new Set(positions).size, 2)
    }
    await cliquer('view:Critère')
    assert.deepEqual(await noms(), ['Solon', 'Athéna', 'Portalis'])
    await cliquer('view:Binôme')
    await page.selectOption('#juge1', '3')
    assert.deepEqual(await noms(), ['Solon', 'Portalis'])
    await cliquer('page:B')
    assert.match(await page.innerText('main'), /Hypothèse commune/i)
    await cliquer('phase:A')
    await cliquer('page:Dossier')
    assert.match(await page.innerText('main'), /A6 · Déclarations/i)
    await cliquer('show')
    assert.equal(await page.getByText('Décision sous scellés').count(), 6)
    await cliquer('show')
    assert.match(await page.innerText('main'), /Les verdicts/)
    assert.deepEqual(erreurs, [])
    await page.close()
    console.log('Démo hors ligne validée en', viewport.width, '×', viewport.height)
  }
} finally {
  await navigateur.close()
  rmSync(dossier, { recursive: true, force: true })
}
