# VERDICT · Juge IA 2.0

Une machine peut-elle rendre une justice plus impartiale ? En terminale DGEMC, les élèves définissent les consignes de leur juge, puis confrontent ses décisions à celles des autres groupes.

![Justitia, illustration originale du projet](statue.png)

**Essayer en local.** Ouvrir Verdict-Demo.html dans un navigateur. Six juges fictifs illustrent les trois vues. Aucun compte ni appel API. Pour une présentation depuis le début, choisir A puis remettre sous scellés.

**Préparer une classe.** Lire [le guide serveur](LISEZ-MOI.md). Node.js 24, SQLite, un processus, une session active. Tester avant projection. Le prototype n’est pas un service de justice et ne doit recevoir aucune affaire réelle.

## Reprise du développement

Ouvrir la branche main dans Codex et créer une branche de travail à partir de celle-ci. L’archive locale antérieure à la publication a un historique distinct. Pour reprendre le projet, cloner ce dépôt dans un nouveau dossier et conserver l’archive comme sauvegarde.

### Premier lot de la v0.2

Le générateur et les contrôles de la démo sont disponibles ci-dessous. Ils fonctionnent sans compte Mistral.

### Ressources


- [Instructions Codex](AGENTS.md)
- [Cahier des charges](docs/Cahier-des-charges.md)
- [Charte graphique](docs/Charte-graphique.md)
- [Feuille de route](docs/Feuille-de-route.md)

Sur GitHub, la branche [reference/v0.1](https://github.com/Toturi1/Juge-IA/tree/reference/v0.1) conserve le prototype de départ. Le tag v0.1 appartient à l’archive Git locale. Les fichiers de ces deux références sont identiques. La branche main ajoute la documentation. Le prochain chantier concerne les tests serveur avec un fournisseur simulé. Aucune licence de redistribution n’a encore été choisie.

### Régénérer et contrôler la démo

Depuis la racine du dépôt, avec Node.js 24.2 ou ultérieur de la série 24, lancer `node --test` pour comparer la démo versionnée aux sources sans écrire de fichier. Après une modification volontaire de l’interface, de la statue ou du dossier fictif, lancer `node scripts/generer-demo.mjs` puis `node --test`. Le générateur remplace Verdict-Demo.html. Les fins de ligne LF sont fixées dans Git pour obtenir les mêmes octets sur les deux ordinateurs. Ne jamais inclure de données de classe dans les sources.

Le contrôle navigateur est facultatif et indépendant du serveur. Avec Playwright et Chromium déjà disponibles, lancer `node scripts/verifier-hors-ligne.mjs`. Pour installer ces outils de test uniquement, utiliser `npm install --no-save --package-lock=false playwright@1.62.1` puis `npx playwright install chromium`. La variable CHROMIUM_PATH permet de choisir un Chromium déjà installé.

Le test ouvre une copie isolée hors ligne. Si le navigateur interdit les fichiers locaux, ajouter `--memoire` pour charger cette copie via une requête interceptée par Playwright avec le fragment #demo. Ce mode ne valide pas l’ouverture par double-clic.

Premier contrôle sous Node 24.22.3 et Chromium en mode mémoire, réseau coupé. La génération reproduit les 8 879 465 octets de la v0.1. Les deux dossiers, les scellés, la révélation et les trois comparaisons passent à 1366 × 768 et 390 × 844 sans requête supplémentaire. L’ouverture directe reste à confirmer sur le poste de présentation.
