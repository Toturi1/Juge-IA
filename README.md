# VERDICT · Juge IA 2.0

Une machine peut-elle rendre une justice plus impartiale ? En terminale DGEMC, les élèves définissent les consignes de leur juge, puis confrontent ses décisions à celles des autres groupes.

![Justitia, illustration originale du projet](statue.png)

**Essayer en local.** Ouvrir Verdict-Demo.html dans un navigateur. Six juges fictifs illustrent les trois vues. Aucun compte ni appel API. Pour une présentation depuis le début, choisir A puis remettre sous scellés.

**Préparer une classe.** Lire [le guide serveur](LISEZ-MOI.md). Node.js 24, SQLite, un processus, une session active. Tester avant projection. Le prototype n’est pas un service de justice et ne doit recevoir aucune affaire réelle.

## Reprise du développement

Ouvrir la branche main dans Codex et créer une branche de travail à partir de celle-ci. L’archive locale antérieure à la publication a un historique distinct. Pour reprendre le projet, cloner ce dépôt dans un nouveau dossier et conserver l’archive comme sauvegarde.

### Atelier des juges · v0.3

Dans Verdict-Demo.html, choisir **Essayer l’atelier** sur la couverture. Le parcours individuel est éphémère et sans API. Pour une classe, voir [le guide de la régie](LISEZ-MOI.md). Le catalogue de départ contient des fiches de méthode. Il reste à constituer et vérifier le corpus juridique avec le professeur.

Le serveur et le générateur utilisent désormais aussi scripts/atelier.mjs. Conserver ce fichier lors de la mise à jour. Après modification du module, régénérer la démo. Pour tester l’atelier avec la régie, la projection et deux cabinets simulés, utiliser `node scripts/verifier-classe.mjs --atelier`. Sans cette option, le test joue le parcours court.

### Premier lot de la v0.2

Le générateur et les contrôles de la démo sont disponibles ci-dessous. Ils fonctionnent sans compte Mistral.

### Ressources


- [Journal IA–Prof · histoire de la conception de VERDICT](journal/README.md)
- [Instructions Codex](AGENTS.md)
- [Cahier des charges](docs/Cahier-des-charges.md)
- [Charte graphique](docs/Charte-graphique.md)
- [Feuille de route](docs/Feuille-de-route.md)

Sur GitHub, la branche [reference/v0.1](https://github.com/Toturi1/Juge-IA/tree/reference/v0.1) conserve le prototype de départ. Le tag v0.1 appartient à l’archive Git locale. Les fichiers de ces deux références sont identiques. La branche main ajoute la documentation. Les essais serveur utilisent un fournisseur simulé. Aucune licence de redistribution n’a encore été choisie.

### Régénérer et contrôler la démo

Depuis la racine du dépôt, avec Node.js 24.2 ou ultérieur de la série 24, lancer `node --test` pour comparer la démo versionnée aux sources sans écrire de fichier. Après une modification volontaire de l’interface, de la statue ou du dossier fictif, lancer `node scripts/generer-demo.mjs` puis `node --test`. Le générateur remplace Verdict-Demo.html. Les fins de ligne LF sont fixées dans Git pour obtenir les mêmes octets sur les deux ordinateurs. Ne jamais inclure de données de classe dans les sources.

Le contrôle navigateur est facultatif et indépendant du serveur. Avec Playwright et Chromium déjà disponibles, lancer `node scripts/verifier-hors-ligne.mjs`. Pour installer ces outils de test uniquement, utiliser `npm install --no-save --package-lock=false playwright@1.62.1` puis `npx playwright install chromium`. La variable CHROMIUM_PATH permet de choisir un Chromium déjà installé.

Le test ouvre une copie isolée hors ligne. Si le navigateur interdit les fichiers locaux, ajouter `--memoire` pour charger cette copie via une requête interceptée par Playwright avec le fragment #demo. Ce mode ne valide pas l’ouverture par double-clic.

Premier contrôle sous Node 24.22.3 et Chromium en mode mémoire, réseau coupé. La génération reproduit les 8 879 465 octets de la v0.1. Les deux dossiers, les scellés, la révélation et les trois comparaisons passent à 1366 × 768 et 390 × 844 sans requête supplémentaire. L’ouverture directe reste à confirmer sur le poste de présentation.

### Répéter une séance technique

Avec Node 24 récent, lancer `node --check server.mjs` puis `node --test`. Les tests démarrent des serveurs locaux sur des ports libres avec des bases jetables. Ils contrôlent notamment les droits, les scellés, les doubles envois, les erreurs, les quotas, la fermeture, les réponses tardives, les anciens liens, la persistance et la sauvegarde.

Avec Playwright et Chromium comme ci-dessus, lancer ensuite `node scripts/verifier-classe.mjs`. Quatre contextes isolés jouent la régie, la projection et deux cabinets, dont un à 390 × 844. Le test vérifie le brouillon, les deux phases, les trois vues, l’export sans jetons et l’expiration des accès. Le serveur de test substitue une fonction locale à la requête fournisseur. Aucun fichier classe.env ni compte Mistral requis.

Ces essais sont passés sous Node 24.22.3. La démo régénérée après les changements de synchronisation correspond aux sources actuelles. Le contrôle hors ligne en mémoire a réussi aux deux formats. Une répétition sur deux appareils physiques avec le vidéoprojecteur du lycée reste nécessaire. Voir [le guide serveur](LISEZ-MOI.md) pour le lien privé et la sauvegarde.
