# VERDICT • DGEMC • atelier v0.3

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

## Atelier facultatif avant l’audience

Sauvegarder la classe avant mise à jour. Conserver le dossier scripts avec atelier.mjs et recharger les onglets. Pour revenir à la version précédente, reprendre le code précédent et une copie de la sauvegarde antérieure.

1. En A, sur une nouvelle classe, avant les dépôts, choisir **Activer l’atelier**. Le bouton **Tribunal** retrouve la projection des portraits après un changement de page. Pour garder le parcours court, ne pas activer l’atelier. Une fois activé, il reste associé à la classe jusqu’à son renouvellement.
2. Chaque cabinet réserve un nom fictif et un portrait. Les cinq segments indiquent les étapes validées. La régie peut lire les fiches avec **Consulter**. L’écran collectif montre l’identité et l’avancement. Utiliser des noms qui ne dévoilent aucune position.
3. À la bibliothèque, le groupe peut chercher librement après la mise en commun, ouvrir les pistes et les deux aides ou travailler sur papier. Les liens nécessitent Internet. Vérifier les trois références proposées avant la séance. Le carnet facultatif (1 800 caractères) est disponible dans « Consulter » et l’export JSON après validation, hors projection, Skill et appels au modèle. N’y inscrire aucune donnée personnelle. Dans la démo il reste éphémère. Voir le [déroulé et ses limites](docs/Exploitation-en-seance.md).
   Le cabinet sélectionne deux compléments en plus de quatre fiches communes, justifie sa sélection et répartit treize points de 1 à 5 par critère. Le compteur indique combien de compléments sont cochés. Il faut en garder exactement deux pour valider. Les fiches sont des aides à la lecture. Le dossier et les règles de l’affaire restent communs. Les six fiches courtes sont envoyées intégralement avec la décision, sans filtrage automatique.
4. Distribuer la [fiche élève imprimable](docs/Fiche-eleve-Skill.html). Le groupe écrit sa V1 en trois blocs de 500 caractères maximum chacun. Chaque bloc propose une amorce facultative. Le binôme vérifie que la méthode respecte le profil, teste la V1 à voix haute sur le cas du parapluie avec sa règle fictive, consigne une observation et modifie au moins une consigne pour la V2. Cet exercice n’appelle aucun modèle. Seules les étapes validées sont enregistrées sur le serveur. Pour relire une étape validée, cliquez sur son nom puis sur « Reprendre le brouillon sans modifier ». Les modifications faites pendant la relecture sont alors abandonnées. Le brouillon reste dans cet onglet et se perd au rechargement. Revalider une étape antérieure efface ce brouillon et oblige à repasser les étapes suivantes. Après un dépôt, le profil est verrouillé tant que le résultat est conservé.
5. Attendre que les groupes soient prêts avant de révéler ou de passer en B. Suivre le parcours d’audience habituel. L’envoi explicite au modèle utilise la V2 et les priorités pertinentes pour la phase. Les deux dernières pondérations et l’orientation sont réservées à B. Éviter les instructions sur la sanction dans la méthode commune. L’export JSON conserve la trace des fiches transmises.

**Contrôle avant l’audience.** Relire les trois blocs dans la régie. Le serveur conserve les points et l’orientation séparément. Il refuse certaines pondérations explicites dans les consignes (par exemple « 5 points » ou « 3/5 »). Une phrase comme « crois toujours le témoin » peut passer ce contrôle. Demander alors au cabinet de reformuler avant dépôt. La consigne donnée au modèle de respecter le profil ne garantit pas sa réponse.

**Anciennes fiches.** Une rédaction libre déjà enregistrée reste consultable. Lors d’une reprise des étapes de rédaction ou d’essai, répartir son contenu dans les trois blocs et vérifier la révision. Sauvegarder avant la mise à jour.

### Réutiliser le Skill dans Vibe Work

Après l’essai, **Exporter SKILL.md** télécharge un fichier autonome. **Utiliser dans Vibe** affiche les champs à copier dans Contexte → Skills → New Skill. Donner le titre, la description et le corps du Skill, puis choisir Create Skill. Dans une conversation vierge, taper / et choisir le juge. Fournir séparément le cas fictif et la question. Les fiches de méthode sont déjà incluses. Ne pas transmettre les liens de classe. Voir [la documentation Mistral](https://docs.mistral.ai/vibe/work/web/skills).

Le transfert reste facultatif. VERDICT ne lit pas les comptes Vibe et ne synchronise pas leurs modifications. Ses appels passent par l’API de conversation avec ses propres règles de phase et de format. Les réponses peuvent donc différer. Pour un exercice court, comparer une seule consigne observable sur le même cas.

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
