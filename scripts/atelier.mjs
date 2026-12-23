// Expérience hors ligne. Le catalogue et la question sont fournis par le professeur.
const criteres = ['Preuves matérielles', 'Témoignages', 'Contexte', 'Situation individuelle', 'Conséquences']

function mots(texte) {
  return new Set(texte.toLowerCase().match(/\p{L}{4,}/gu) ?? [])
}

export function preparer(catalogue, cabinet, question, plafond, total = 13) {
  const { points, choix, skill } = cabinet
  if (!Array.isArray(points) || points.length !== criteres.length ||
      !points.every(n => Number.isInteger(n) && n >= 1 && n <= 5) ||
      points.reduce((a, b) => a + b, 0) !== total) throw Error('Répartition invalide')
  if (!Number.isSafeInteger(plafond) || plafond < 1) throw Error('Plafond invalide')
  if (choix.some(id => !catalogue.some(doc => doc.id === id))) throw Error('Source inconnue')

  // Seuls les compléments sont classés, sans utiliser le profil comme requête.
  const termes = mots(question)
  const disponibles = catalogue.filter(doc => doc.commun || choix.includes(doc.id))
  const complements = disponibles.filter(doc => !doc.commun).map(doc => ({
    doc, score: [...mots(doc.texte)].filter(mot => termes.has(mot)).length
  })).sort((a, b) => b.score - a.score || a.doc.id.localeCompare(b.doc.id, 'fr'))

  const transmis = disponibles.filter(doc => doc.commun)
  const taille = docs => Buffer.byteLength(JSON.stringify(docs))
  if (taille(transmis) > plafond) throw Error('Socle trop long, revoir le plafond')
  for (const { doc, score } of complements) {
    if (score && taille([...transmis, doc]) <= plafond) transmis.push(doc)
  }

  const priorites = Object.fromEntries(criteres.map((nom, i) => [nom, points[i]]))
  return {
    disponibles: disponibles.map(doc => doc.id),
    octetsSources: taille(transmis),
    message: { question, skill, priorites, sources: transmis }
  }
}

export function verifierCitations(preparation, citations) {
  return citations.map(id => ({
    id, transmis: preparation.message.sources.some(doc => doc.id === id)
  }))
}
