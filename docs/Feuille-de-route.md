# Feuille de route • versions proposées

La v0.1 reste la référence graphique. La v0.2 est en cours de validation. Les autres jalons constituent un ordre de travail proposé. Les dates dépendront de la disponibilité de la classe et des validations du lycée.

## Principe validé pour les activités d’analyse

Une question par cabinet, trois indicateurs au maximum, 5 à 10 minutes et deux ou trois phrases de conclusion. VERDICT réutilise les données déjà disponibles. Les élèves justifient une interprétation et en précisent les limites. Répartir les sujets entre cabinets si utile. Le Laboratoire reste facultatif et ne conditionne jamais la progression.

## v0.1 · Référence conservée

Démo visuelle à six juges, régie, cabinets, projection, SQLite, requêtes périodiques, appel Mistral configuré, comparaison et export. Le test précédent a utilisé une réponse fournisseur simulée. Déploiement réel et essai payant restent ouverts.

## v0.2 · Fiabiliser la répétition

Le générateur, les tests locaux, la protection des brouillons pendant la synchronisation et l’accès privé à la régie sont en place sur la branche de travail. Le critère de sortie sur matériel réel reste à vérifier.

1. Ajouter un générateur de démo autonome à partir de l’interface, du dossier et de l’image. Vérifier que le HTML fonctionne hors ligne et ne contient aucune clé.
2. Reproduire les essais dans le dépôt avec une base temporaire et un fournisseur simulé. Tester les rôles, les erreurs, les doubles clics, les quotas, la fermeture et les réponses tardives.
3. Garantir la conservation du brouillon au changement d’état. Masquer le lien de régie des journaux ordinaires. Tester les accès après renouvellement.

Critère de sortie — deux postes et une projection effectuent les deux phases sans fuite de motifs, perte de dépôt ni appel réel.

## v0.3 · Rendre la comparaison juridiquement lisible

**Orientation provisoire validée le 25 décembre 2026, à développer.** Prévoir les [dossiers sous scellés](../contexte/decision-de-structure.md) avec ouverture configurable par étape et audience pilotée par le professeur. Critère de recette proposé — un cabinet peut confronter sa qualification aux textes tandis qu’un second travaille encore sur les pièces seules, sans accès anticipé par la projection ou le réseau.

Le premier atelier fonctionne dans la démo et en classe sur activation par la régie. Il reste à valider les ressources juridiques, le rendu des peines et les essais sur matériel réel.

Pour le premier essai, construire et valider le profil du juge avant de révéler les faits. Recueillir la qualification initiale avant tout accès au corpus. Une fois le corpus constitué, rédiger, tester et réviser le Skill avant le verdict. Réexaminer cet ordre après usage. La [fiche professeur](Exploitation-en-seance.md) distingue ce parcours cible des cinq segments actuellement disponibles.

Distinguer prison ferme, sursis et aménagement dans le format et le rendu. Montrer les limites de chaque peine proposée. Permettre de justifier le choix des textes, conserver leurs versions et distinguer une bibliothèque de groupe du corpus commun. Vérifier les motifs et les citations avec le professeur.

Critère de sortie — chaque groupe peut relier une consigne à une pièce, discuter une source et contester une inférence.

## v0.4 · Répéter en conditions réelles

Valider hébergement, données fictives, accès HTTPS, suppression, sauvegarde et budget. Tester un modèle Mistral compatible avec deux cabinets après accord pour les appels facturés. Répéter sur le vidéoprojecteur du lycée. Prévoir des réponses fictives imprimées en cas de panne.

Critère de sortie — la classe peut reprendre après une interruption et le professeur connaît le coût observé par essai.

## v1.0 · Transmettre à un autre enseignant

**À prévoir dès la conception des étapes.** Conserver les réglages DGEMC du professeur par défaut. Vérifier que le parcours reste réalisable sur un seul ordinateur sans vote individuel et que la recherche libre fonctionne sans aucune aide imposée. Tester aussi les combinaisons inverses. Voir les [choix de structure](../contexte/decision-de-structure.md).

Préparer portraits et pièces illustrées cohérentes, guide d’animation, exemple exporté sans données de classe et dossier modifiable. Faire rejouer l’audience par un collègue et documenter les obstacles. Clarifier droits et licence avant diffusion élargie.

## Ensuite · Laboratoire expérimental

Répéter à consigne constante, faire varier un facteur, comparer avec les décisions humaines et distinguer variation spontanée et effet possible d’une consigne. Ne pas présenter une série de classe comme une mesure générale de l’impartialité. Préparer un retour à Mistral uniquement sur cas fictifs validés.
