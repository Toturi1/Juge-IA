# VERDICT · Outils et techniques

## Reprendre sans perdre le travail

Suivre [AGENTS.md](../AGENTS.md). Utiliser Git en ligne de commande, hors dossier synchronisé. Vérifier `git status -sb`, `git branch -vv`, `git remote -v` et `git worktree list`, puis `git fetch origin`. Si la branche du chantier suit la bonne branche distante et si le répertoire est propre, exécuter `git pull --ff-only`. Si le suivi manque, examiner les commits locaux avant toute intégration. Préserver `reference/v0.1`, l’archive et le travail en cours. Aucun push sans validation de l’utilisateur.

## Scellés documentaires · à développer

Décision provisoire du 25 décembre 2026. Voir les [conditions de passage](decision-de-structure.md). Dans la version actuelle, les références figurent dans le HTML et la synthèse accompagne les pièces A, y compris dans la réponse de démonstration. Les scellés des décisions existent déjà. La restriction d’accès aux textes avant qualification reste à construire.

Ordre cible du premier essai. Avant validation collective du profil, garder les pièces de l’affaire principale hors des réponses au cabinet. Après validation du profil, ouvrir les pièces seules. Après validation de la qualification, ouvrir les références. Réserver la rédaction du Skill et son essai à la fin du parcours documentaire. Vérifier que la validation du profil ne requiert aucun Skill et que le dépôt au juge exige la procédure révisée sans modifier les points.

Pour la classe, conserver côté serveur le mode choisi par transition et les validations par cabinet. Vérifier les droits avant toute lecture ou ouverture. Une demande en attente ne vaut pas visa. Tester deux cabinets à des étapes différentes, les accès directs, la projection, le redémarrage et la conservation de la qualification initiale. La démo autonome pourra simuler cette séquence sans garantir la confidentialité des données embarquées.

## Où intervenir

| Fichier | Fonction |
|---|---|
| [index.html](../index.html) | Interface, styles, régie, cabinet, projection et démo |
| [server.mjs](../server.mjs) | Serveur HTTP Node 24, autorisations, état des manches, SQLite et requêtes Mistral |
| [affaire.json](../affaire.json) | Pièces et synthèse juridique de l’affaire commune |
| [scripts/atelier.mjs](../scripts/atelier.mjs) | Catalogue, étapes, points, export du Skill et recherche lexicale expérimentale |
| [scripts/generer-demo.mjs](../scripts/generer-demo.mjs) | Génération de Verdict-Demo.html depuis les sources et l’image |

Un processus, une base, une classe active de 2 à 12 cabinets. Le navigateur interroge le serveur environ toutes les 1,8 seconde. Les étapes validées persistent. La relecture d’une étape validée permet de revenir au brouillon en cours. Ce brouillon reste en mémoire dans l’onglet et se perd au rechargement ou si une étape antérieure est revalidée.

## Essayer et vérifier

Pour une découverte sans installation, ouvrir Verdict-Demo.html puis « Essayer l’atelier ». La démo contient les deux phases et des décisions fictives. Éviter de la distribuer avant la découverte de B.

Avec Node.js 24 récent et sans dépendance npm côté serveur, lancer depuis la racine du dépôt les commandes utiles au changement.

```sh
node --check server.mjs
node --test
```

Après modification d’une source embarquée, lancer `node scripts/generer-demo.mjs` puis refaire le contrôle de reproductibilité. Ne pas éditer la démo générée à la main.

Avec Playwright et Chromium, lancer les parcours suivants. Les tests de classe emploient des bases temporaires et un fournisseur simulé.

```sh
node scripts/verifier-classe.mjs
node scripts/verifier-classe.mjs --atelier
node scripts/verifier-hors-ligne.mjs
```

Si Chromium bloque les fichiers locaux, ajouter `--memoire` au dernier script. Cela ne vérifie pas le double-clic. Les essais de l’atelier ont réussi en 1366 × 768 et 390 × 844 en mémoire. Consulter le [README](../README.md) pour les prérequis.

## Exploitation

Lire le [guide serveur](../LISEZ-MOI.md) pour le démarrage, le lien privé, les sauvegardes et la restauration. `node server.mjs` fonctionne sans clé pour la préparation. Le lien s’obtient dans un terminal privé avec `node server.mjs --lien` en reprenant la même configuration. Ne jamais le recopier dans le contexte.

Clé Mistral exclusivement côté serveur. Garder secrets, bases, exports et données de classe hors de Git. L’envoi explicite au modèle peut être facturé. Le plafond de tentatives inclut les erreurs et ne plafonne pas la facture. Tenir compte du volume d’entrée et de sortie. Revue de sécurité avant publication initiale ou déploiement.

## Paramétrage à prévoir · aucune implémentation à ce stade

Vérifier chaque option dans le formulaire, les règles serveur et les conditions de progression. Aujourd’hui, l’étape 2 impose deux fiches dans index.html et scripts/atelier.mjs. Masquer les cases seules bloquerait le parcours libre. Vérifier également le contenu effectivement transmis au modèle et exporté. Avec le vote désactivé, aucune identité individuelle ni attente de votes ne doit être requise.

Pour le vote, étudier une participation temporaire distincte par membre et une seule voix par version de la proposition. Le lien actuel du cabinet est partagé. Il ne garantit pas à lui seul la distinction des votants. Tester les modifications du texte pendant le scrutin, les connexions perdues et la confidentialité des avis.
