import { readFileSync, writeFileSync } from 'node:fs'

const fichier = (nom) => new URL('../' + nom, import.meta.url)
export const destination = fichier('Verdict-Demo.html')

export function genererDemo() {
  const page = readFileSync(fichier('index.html'), 'utf8')
  const dossier = readFileSync(fichier('affaire.json'), 'utf8')
  const image = readFileSync(fichier('statue.png'), 'base64')
  const marqueur = '/*CASE*/null'

  if (page.split(marqueur).length !== 2 || !page.includes('url(statue.png)')) {
    throw new Error('Vérifier les emplacements du dossier et de la statue dans index.html')
  }
  const affaire = JSON.parse(dossier)
  if (!affaire.A || !affaire.B) throw new Error('Dossier incomplet')

  // Conserver le format du JSON et empêcher une pièce de fermer la balise script.
  const atelier = readFileSync(fichier('scripts/atelier.mjs'), 'utf8')
  return page
    .replace(
      "import * as atelier from './atelier.mjs'",
      () =>
        'const atelier = (()=>{\n' +
        atelier.replace(/^export /gm, '') +
        '\nreturn { avancer, blocs, catalogue, sources, criteres, orientations, ficheVibe, exporter, essai } })()',
    )
    .replaceAll('url(statue.png)', () => 'url(data:image/png;base64,' + image + ')')
    .replace(marqueur, () => dossier.replaceAll('<', '\\u003c'))
}

if (import.meta.main) writeFileSync(destination, genererDemo())
