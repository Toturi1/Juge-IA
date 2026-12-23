# Cahier des charges fonctionnel • VERDICT

## Finalité et périmètre

L’enseignant part d’une promesse de rapidité, d’objectivité et d’impartialité. Des groupes de trois ou quatre élèves définissent chacun un juge, examinent une affaire fictive commune et évaluent les effets de leurs choix. L’objectif de restitution est de relier une pièce à une interprétation, une règle et une décision.

Le prototype couvre une classe à la fois, de 2 à 12 cabinets. Les appels directs à Mistral utilisent des instructions et une synthèse commune du droit. Les élèves ne réentraînent pas le modèle. Les bibliothèques Vibe personnelles ne sont pas importées. La sélection documentaire propre à chaque groupe reste à développer.

## Parcours de référence

1. La régie crée la classe, distribue les liens individuels et ouvre la projection sur un écran étendu. Elle garde hors champ les accès et les réponses privées.
2. Présenter les pièces A des Deux sacs du quai. Les groupes consignent d’abord sur papier une décision humaine, une objection et la durée de délibération.
3. Au cabinet, le groupe choisit un pseudonyme de juge, une orientation pénale et ses règles de lecture. Il soumet son profil. Le serveur interroge Mistral, contrôle la structure puis sauvegarde la réponse. Le résultat est visible du groupe et du professeur.
4. La projection indique les dépôts reçus. La régie peut écarter un résultat et autoriser une reprise. La révélation clôt la manche, même si des groupes sont absents. Une décision absente ne vaut pas relaxe.
5. En A, comparer culpabilité et relaxe. En B, annoncer que la culpabilité est désormais supposée acquise pour tous. Les groupes conservent leur profil. Introduire ressources, charges, antécédents et conséquences. Recueillir les propositions de peine puis révéler.
6. Débattre, confronter les raisonnements humains et artificiels et exporter le JSON avant tout renouvellement. La conclusion revient aux élèves.

## Vues et critères de recette

| Vue | Interaction | Résultat vérifiable avec la démo |
| --- | --- | --- |
| Assemblée | Afficher les six juges de B | Quatre amendes, une prison et une autre proposition, avec accès aux motifs. |
| Critère | Sélectionner Réinsertion | Solon, Athéna et Portalis apparaissent ensemble. Comparer les raisons de leurs écarts. |
| Binôme | Choisir deux juges distincts | Deux motivations, les pièces et les consignes peuvent être confrontées directement. |

En B, une décision peut relever de plusieurs colonnes. Une case vide ne représente jamais zéro euro. La durée de prison proposée ne renseigne pas à elle seule sur le sursis. La catégorie « autre » doit être explicitée et vérifiée. Les exemples de démonstration n’ont aucune valeur de référence pénale.

## Architecture et limites connues

Le navigateur interroge le serveur environ toutes les 1,8 seconde. Ce délai s’ajoute à la génération et à la latence réseau. SQLite conserve la session. Le modèle et le plafond de tentatives sont configurables. Le plafond ne garantit pas un coût précis. Un identifiant daté est préférable pour comparer plusieurs essais.

La démo autonome contient les deux hypothèses et ne doit pas être distribuée avant la découverte de B si la surprise compte. La classe réelle doit utiliser les liens de cabinet. Les liens sont des secrets transmissibles. La base locale contient des données en clair. Hébergement sous HTTPS, contrôle des accès et validation du lycée restent nécessaires.

## Points à valider avant un usage scolaire

- Deux navigateurs distincts ne peuvent ni consulter le cabinet voisin ni déclencher une révélation. Les sorties cachées sont absentes des données de projection.
- Après redémarrage, un dépôt confirmé persiste. Une double soumission ne déclenche pas deux appels. Une erreur fournisseur ne fabrique pas de résultat.
- La régie distingue la durée de requête du temps total de jugement. Les élèves ne concluent pas à la partialité sur la seule base de différences.
- Les plafonds et les règles de peine sont revus avec les textes officiels. Aucune décision simulée n’est appliquée à une personne réelle.
