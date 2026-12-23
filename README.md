# VERDICT · Juge IA 2.0

Une machine peut-elle rendre une justice plus impartiale ? En terminale DGEMC, les élèves définissent les consignes de leur juge, puis confrontent ses décisions à celles des autres groupes.

![Justitia, illustration originale du projet](statue.png)

**Essayer en local.** Ouvrir Verdict-Demo.html dans un navigateur. Six juges fictifs illustrent les trois vues. Aucun compte ni appel API. Pour une présentation depuis le début, choisir A puis remettre sous scellés.

**Préparer une classe.** Lire [le guide serveur](LISEZ-MOI.md). Node.js 24, SQLite, un processus, une session active. Tester avant projection. Le prototype n’est pas un service de justice et ne doit recevoir aucune affaire réelle.

## Reprise du développement

Ouvrir la branche main dans Codex et créer une branche de travail à partir de celle-ci. L’archive locale antérieure à la publication a un historique distinct. Pour reprendre le projet, cloner ce dépôt dans un nouveau dossier et conserver l’archive comme sauvegarde.

### Première tâche à confier à Codex

> Lis AGENTS.md, LISEZ-MOI.md et les trois documents de docs/. Commence la v0.2 sur une branche dédiée. Écris un générateur Node.js 24 qui reproduit Verdict-Demo.html à l’octet près depuis index.html, affaire.json et statue.png. Ajoute un test de reproductibilité et une vérification hors ligne. Conserve intégralement la direction artistique et les trois vues. Utilise uniquement des données fictives, sans clé ni appel réseau à Mistral. Documente les commandes et les résultats avant de proposer la fusion.

### Ressources


- [Instructions Codex](AGENTS.md)
- [Cahier des charges](docs/Cahier-des-charges.md)
- [Charte graphique](docs/Charte-graphique.md)
- [Feuille de route](docs/Feuille-de-route.md)

Sur GitHub, la branche [reference/v0.1](https://github.com/Toturi1/Juge-IA/tree/reference/v0.1) conserve le prototype de départ. Le tag v0.1 appartient à l’archive Git locale. Les fichiers de ces deux références sont identiques. La branche main ajoute la documentation. Le premier chantier proposé est de rendre les tests reproductibles sans compte Mistral. Aucune licence de redistribution n’a encore été choisie.
