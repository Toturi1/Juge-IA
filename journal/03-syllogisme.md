# 03 · Le bouton qui permettait de ne rien écrire

24 décembre 2026 · Échanges de conception, comparaison des versions `afb153c` et `5e08df5`

## L’anomalie pédagogique

Dans l’ancien test de la démo, deux validations se suivaient. La première terminait la répartition des points. La seconde validait la première version des consignes du juge, le « Skill ». Entre les deux, le test n’écrivait rien. Il pouvait réussir parce que l’application avait déjà rédigé toute la méthode.

Le test technique venait de donner une piste pour interroger l’activité. Quel travail restait-il à faire pour l’élève si la première version pouvait être acceptée telle quelle ? Rien ne permet encore d’affirmer que des élèves auraient effectivement choisi ce raccourci.

## Comment la discussion a changé la proposition

| Piste envisagée | Ce qu’elle permet | Difficulté anticipée |
| --- | --- | --- |
| A · Page blanche | Laisser chaque groupe inventer sa démarche | Certains cabinets pourraient peiner à commencer |
| B · Texte prérempli | Donner un exemple complet | Un clic suffit pour rendre le texte fourni |
| C · Questions guidées | Faire expliciter des choix | Les questions peuvent elles-mêmes orienter la réponse |

Codex recommande C et propose trois entrées, la priorité du juge, le doute et la motivation. Le professeur combine C avec une aide B accessible séparément dans chaque bloc. Il apporte deux contraintes qui changent le contenu même des questions.

- Réinvestir le syllogisme juridique déjà étudié en classe.
- Éviter qu’une consigne en langage courant défasse la répartition des 13 points.

La première question proposée par Codex revenait justement sur la priorité du juge. Elle aurait pu conduire le groupe à décider deux fois de la même chose. Les trois champs portent désormais sur la règle applicable, la qualification des faits et la conclusion motivée. Les aides prennent la forme d’amorces incomplètes. Il reste à vérifier si elles suffisent aux groupes qui peinent.

## Un problème en entraîne un autre

Le cas d’entraînement demandait si une personne filmée avec un parapluie avait entendu un avertissement. On pouvait discuter les indices. Quelle règle appliquer pour construire la majeure ? Codex a ajouté une condition fictive propre à cet exercice. Il faut désormais examiner si la personne a entendu **et compris** l’avertissement avant de sortir. La caméra est muette et le témoin hésite. Deux faits à discuter, deux conditions à distinguer. Cette règle inventée ne doit jamais être présentée comme du droit français.

## Ce qui résiste à l’automatisation

Le serveur conserve les points même si une requête de rédaction tente de les remplacer. Il repère certaines formulations chiffrées. Une phrase comme « Crois toujours le témoin » peut encore passer. Le binôme doit donc relire ses consignes. Le modèle reçoit aussi l’instruction de respecter le profil. Les essais avec un fournisseur simulé vérifient ce qui est envoyé, sans démontrer comment un modèle réel tranchera.

## Pour une vidéo de trois minutes

| Temps indicatif | À montrer | Question ou commentaire proposé |
| --- | --- | --- |
| 0:00–0:30 | Ancien test et deux validations consécutives | Peut-on réussir un exercice de rédaction sans écrire ? |
| 0:30–1:10 | Profil et consigne « Crois toujours le témoin » | Qui fixe maintenant la priorité, le profil ou la phrase ? |
| 1:10–2:05 | Trois blocs vierges, ouverture de la seule aide sur la mineure | Qu’apporte l’amorce au groupe ? Que lui reste-t-il à décider ? |
| 2:05–3:00 | Cas du parapluie, puis comparaison V1 et V2 | Où la consigne oblige-t-elle à distinguer entendre et comprendre ? |

**À recueillir lors d’une répétition** — Quel bloc nécessite une aide ? Le binôme peut-il expliquer ce qu’il a changé entre V1 et V2 ? Noter uniquement des constats anonymes et agrégés.

**Pour retrouver les images** — [Fiche élève](../docs/Fiche-eleve-Skill.html), [blocs et règle fictive](../scripts/atelier.mjs). Pour retrouver les deux clics sans changer de version de travail, lancer `git show afb153c:scripts/verifier-hors-ligne.mjs` et chercher les deux lignes consécutives `await valider()`.
