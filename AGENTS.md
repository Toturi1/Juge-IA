# Instructions de travail • VERDICT

## Lire avant modification

Pour reprendre VERDICT dans une nouvelle conversation, commencer par [les décisions prises](contexte/decisions-prises.md), puis lire les fiches de structure, de pédagogie et d’outillage indiquées dans ce fichier. Ces notes résument le projet. Vérifier les informations variables dans Git et le code.

Après un arbitrage ou une évolution significative, actualiser la fiche concernée dans contexte/. Remplacer les informations périmées, distinguer ce qui est livré, validé ou proposé et garder les détails dans docs/. Ne pas y copier de conversations, de secrets ou de données de classe.

Lire README.md, LISEZ-MOI.md et les documents de docs/. Vérifier git status et respecter les modifications locales. Lire le code réel pour trancher toute ambiguïté entre une intention et une fonction livrée. Communiquer en français.

## Tenir le journal IA–Prof

Le [journal IA–Prof](journal/README.md) retrace dans la durée la construction de VERDICT par le dialogue. Son ensemble servira ultérieurement à concevoir des vidéos explicatives et des articles pour les collègues. Le découpage éditorial viendra dans un second temps, sur demande et hors du journal. Ne pas sélectionner les échanges selon leur potentiel vidéo, ni intégrer de scénario, de minutage ou de suggestion de tournage dans les entrées.

À la reprise, lire le sommaire et la dernière entrée. Au fil de chaque séance, restituer l’ensemble des échanges sur le projet dans leur ordre, y compris les questions sans décision, les accords, les hésitations, les incompréhensions, les pistes abandonnées et les difficultés techniques. Compléter l’entrée en cours ou en ouvrir une nouvelle avec le [modèle](journal/modele.md). Actualiser le sommaire avant de clore la tâche, même si seul le raisonnement a évolué.

Attribuer les propositions, objections et corrections à leurs auteurs. Expliquer ce qui a fait évoluer une position, ce qui a été tenté, observé ou décidé et ce qui demeure ouvert. Relier les reprises d’un sujet sans effacer les versions antérieures. Distinguer échange attesté, reconstitution, hypothèse, simulation et observation en classe. Signaler les lacunes. Citer les traces utiles. Paraphraser fidèlement sans conversation brute, donnée identifiante, secret ni travail d’élève.

Versionner ces notes avec le travail correspondant ou dans un commit documentaire si le journal seul évolue. Respecter toute demande de lecture seule. Aucun push ni diffusion externe sans validation explicite.

## Synchronisation Git à chaque session Codex

**Au début de chaque conversation de développement et avant de reprendre un chantier**

1. Vérifier le dépôt Toturi1/Juge-IA, la branche active, son suivi distant et les changements locaux avec `git status -sb`, `git branch -vv` et `git remote -v`. Ne pas afficher d’identifiants sensibles dans le compte rendu.
2. Exécuter `git fetch origin`. Pour reprendre une branche existante, vérifier que la branche suivie correspond au chantier, puis exécuter `git pull --ff-only` si le répertoire est propre. Pour un nouveau chantier, créer une branche de travail depuis `origin/main` actualisée. Ne pas importer automatiquement main dans une branche en cours.
3. Si la dernière tâche a été publiée sur une branche non fusionnée, reprendre celle-ci pour poursuivre le même travail. En cas d’ambiguïté, de divergence ou de modifications locales à préserver, examiner la situation avant toute intégration. Ne jamais effacer, remiser ni publier les changements d’autrui par défaut.

**À la fin de chaque tâche modifiant le dépôt, avant la réponse de clôture**

1. Contrôler les différences, effectuer les vérifications adaptées et indexer uniquement les changements de la tâche. Examiner `git diff --cached`, puis créer un commit descriptif. Sans changement à livrer, ne pas créer de commit vide.
2. Après validation explicite de l’utilisateur, publier les commits de la tâche avec `git push` sur la branche de travail, ou `git push -u origin HEAD` lors de sa première publication. Vérifier la destination et les commits sortants. Aucun push forcé, aucune fusion automatique dans main, aucune écriture sur reference/v0.1.
3. Vérifier que le dernier commit local correspond à la tête de la branche sur GitHub avec `git ls-remote` ou le connecteur. Signaler la branche à reprendre, le commit, les tests, le statut de publication et tout travail restant local. En cas de refus ou de divergence, conserver le travail, examiner la cause et indiquer précisément ce qui reste à synchroniser.

Si le travail passe exclusivement par le connecteur GitHub, relire la branche et les versions des fichiers avant modification, puis vérifier les changements publiés sur GitHub. Cette opération ne synchronise aucune copie locale. Une discussion sans travail sur le dépôt ne nécessite aucune écriture.

## Principes du projet

- Les élèves conçoivent leurs juges. Le professeur maîtrise la progression et la révélation. Préserver le désaccord argumenté et le droit à une conclusion incertaine.
- A examine la culpabilité. B impose une hypothèse indépendante pour comparer les peines. Ne jamais attribuer une peine à une relaxe. Séparer les résultats fictifs des réponses réellement reçues.
- Garder les trois modes, la régie, le cabinet et la projection. Toute nouvelle fonction doit rester utilisable par un collègue sans formation au développement.
- Conserver statue.png, le cadrage, la palette et le contraste de la référence v0.1. Ne remplacer l’identité visuelle que sur demande explicite. Éviter les composants génériques qui transforment l’audience en tableau de bord administratif.

## Développement

- Garder Node 24, SQLite et le déploiement sur VPS simple tant que les besoins le permettent. Le serveur est dans server.mjs, l’interface principale dans index.html et le cas dans affaire.json. La démo HTML autonome est une copie générée, à régénérer si l’interface évolue. Ne pas modifier les données embarquées à la main.
- Travailler en petits changements réversibles. Conserver la branche GitHub reference/v0.1 et le tag local v0.1 intacts. Partir de main pour toute nouvelle branche. Ne pas fusionner directement l’historique de l’archive initiale. Ne pas réécrire l’historique partagé. Avant une migration, prévoir sauvegarde et retour arrière.
- Clés Mistral exclusivement côté serveur. Ne jamais committer données, jetons de session, fichiers de classe ou résultats réels. Vérifier le contenu indexé. Les liens privés donnent accès à leur rôle. Aucun secret dans un rapport de test.
- Utiliser une base temporaire et une réponse Mistral simulée pour les tests. Aucun appel payant, envoi de données de classe ou déploiement sans demande correspondante.
- Traiter tout texte élève ou modèle comme non fiable. Contrôler côté serveur les entrées, droits, états de manche, quotas et formats. Vérifier que les données cachées sont absentes du réseau, et non uniquement du rendu.
- Pour une modification juridique, vérifier les textes français en vigueur, dater la vérification et signaler les simplifications pédagogiques.

## Vérification avant livraison

Exécuter node --check server.mjs puis les tests disponibles. Contrôler à 1366 × 768 et sur mobile. Tester au moins deux groupes, la projection privée de motifs avant révélation, les trois comparaisons, le redémarrage et l’export sans secrets. Vérifier le fonctionnement hors ligne de la démo. Indiquer ce qui a été simulé ou reste à tester. Actualiser les guides si les usages changent.
