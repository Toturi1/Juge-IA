# VERDICT • DGEMC • v0.2 en préparation

## Répétition
Ouvrir Verdict-Demo.html dans un navigateur, sans installation. Les six juges et les sorties sont inventés. Commencer par « Ouvrir l’audience », puis « Critère » pour comparer les trois juges orientés vers la réinsertion. En binôme, changer les noms dans les listes. Le bouton plein écran se trouve en haut à droite. La démo démarre en B pour montrer les sanctions. Elle est indépendante des vraies sessions.

## Serveur
Installer une version à jour de Node.js 24 (24.2 minimum). Aucune dépendance npm. Extraire tout le dossier. Copier exemple.env en classe.env et compléter uniquement sur le serveur. Protéger ce fichier et la base SQLite contre tout accès tiers. Depuis le dossier, lancer

    node --env-file=classe.env server.mjs

Sans clé, « node server.mjs » permet d’inspecter la régie, sans génération. Une fois le serveur démarré, ouvrir un deuxième terminal privé dans le même dossier et exécuter `node --env-file=classe.env server.mjs --lien` (sans fichier de configuration, `node server.mjs --lien`). La commande lit la même base sans relancer le serveur. Elle refuse les sorties redirigées. Effacer ensuite le défilement du terminal. Conserver le fragment après # comme un mot de passe. Pas de compte élève. La base classe.sqlite est créée dans ce dossier. Un seul processus, une classe active. Prévoir une instance et une base distinctes pour des classes simultanées.

Sur VPS, utiliser un utilisateur de service dédié sans privilèges et un répertoire persistant privé. Garder le port Node sur 127.0.0.1. Placer derrière un proxy HTTPS à la racine d’un sous-domaine, par exemple avec Caddy et un nom DNS remplacé par le vôtre.

    verdict.exemple.fr {
        reverse_proxy 127.0.0.1:8787
    }

Ne jamais exposer le répertoire comme site statique. Le serveur sert uniquement la page, son illustration et l’API. Remplacer http://127.0.0.1:8787 par l’origine HTTPS dans l’URL de régie, sans toucher au fragment. Protéger journaux, secrets et sauvegardes. Restreindre les accès au réseau autorisé et prévoir une limitation de débit en amont. Le lien de régie reste valide après renouvellement de classe. En cas de fuite, arrêter le service et repartir avec une base neuve et des accès renouvelés. Ne jamais projeter la régie.

## Séance
1. Régie, Nouvelle classe, 2 à 12 groupes. Les anciens résultats sont remplacés. Exporter avant. Distribuer chaque lien de cabinet en privé. Écran de projection ouvre un second onglet à déplacer sur l’écran étendu. Les vues se synchronisent par interrogation toutes les 1,8 seconde, hors latence réseau.
2. Présenter le dossier A. Faire écrire le verdict humain sur papier. Ouvrir les dépôts. Les élèves choisissent un nom fictif, une priorité et leurs règles. Aucune donnée personnelle. Un envoi appelle le modèle puis dépose immédiatement sa décision. Le groupe voit sa propre réponse. Le profil est repris en B. Le brouillon reste dans l’onglet pendant les changements de régie tant que le profil est modifiable. Un rechargement ou une fermeture de l’onglet perd le texte non envoyé. Les instructions libres peuvent introduire des biais, à discuter.
3. Examiner les dépôts dans la régie. Attendre la fin des appels avant de révéler ou de changer de phase. Fermer les dépôts annule les demandes en cours et empêche leur enregistrement, même après réouverture. Une tentative déjà transmise peut rester facturée. En cas de coupure, vérifier les dépôts avant de renvoyer. Contrôler les références, les faits, les consignes et le texte avant diffusion. Écarter une réponse si nécessaire puis rouvrir les dépôts. « Révéler » clôt définitivement la manche, même avec des absents. La régie pilote ensuite Assemblée, Critère et Binôme. Le filtre porte sur une orientation déclarée ou un résultat. L’écart entre deux réponses ne démontre aucun lien causal.
4. Passer en B. Tous supposent la culpabilité établie. Répéter le cycle sur les peines. Le dossier est une synthèse pédagogique modifiable dans affaire.json avant démarrage. Pas de recherche automatique dans Légifrance ou de synchronisation avec les agents Vibe. Vérifier notamment les conditions du sursis, le caractère exceptionnel du ferme et toute sanction alternative. L’icône prison indique la durée proposée, pas le temps effectivement exécuté. Consulter les motifs. Une même décision peut alimenter plusieurs colonnes. Les catégories ne s’additionnent donc pas forcément au nombre de juges.
5. Exporter les résultats JSON. Vérifier le fichier et convenir d’une durée de conservation avant de changer de classe. Les données et secrets locaux ne sont pas chiffrés par l’application. Ne pas utiliser en production sans validation institutionnelle et revue des accès.

## Modèle et dépenses
API https://api.mistral.ai/v1/chat/completions en mode JSON. Régler MISTRAL_MODEL sur un identifiant disponible pour votre clé. Un alias latest peut évoluer. Pour une comparaison reproductible, choisir une version datée compatible et tester avant le cours. Avec six groupes et deux manches, compter douze appels sans reprise. MAX_CALLS limite les tentatives par classe, y compris les erreurs, sans garantir un plafond monétaire. Fixer aussi une limite fournisseur. La clé reste côté serveur. Temps et total de tokens sont enregistrés si disponibles. Le temps affiché mesure la requête, sans la relecture humaine.
Documentation https://docs.mistral.ai/inference/conversations/structured-output/json-mode
Tarifs https://mistral.ai/pricing/

## Sauvegarder et reprendre

Avant une mise à jour ou un renouvellement, exporter le JSON puis lancer depuis le dossier privé du serveur, avec le même compte et la même configuration :

    node --env-file=classe.env server.mjs --sauvegarde

Sans configuration, omettre `--env-file=classe.env`. La copie SQLite est cohérente pendant le fonctionnement. Elle contient les accès et les résultats confirmés au moment de la copie. Protéger le dossier sauvegarde-… comme la base originale. Le JSON seul ne restaure pas la séance. Garder la même version du dossier fictif et du code avec la sauvegarde.

Pour revenir en arrière, arrêter le serveur et conserver la base actuelle à part. Copier la sauvegarde dans un nouveau fichier privé, définir VERDICT_DB dans classe.env avec le chemin absolu de cette copie, puis relancer et vérifier la régie avant de rouvrir les dépôts. Revenir au chemin initial, service arrêté, pour annuler cette opération. Restaurer réactive aussi les anciens liens et le compteur sauvegardé. Contrôler le budget fournisseur et ne jamais restaurer des accès compromis. Supprimer les copies et exports arrivés au terme de conservation décidé avec le lycée.

## Vérifications réalisées
Navigation Edge, affichage 1366 × 768, filtre, binôme, simulation de dépôt, contrôle de la séparation des rôles avant révélation et persistance après redémarrage. Le test serveur a utilisé une réponse substituée localement. Aucun essai payant ni déploiement sur un VPS. Avant usage réel, faire un essai complet sur deux postes et vérifier les quotas, les droits et le modèle. Les décisions générées sont des hypothèses à critiquer, sans portée juridique.
