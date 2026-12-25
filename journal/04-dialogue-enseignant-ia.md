# 04 · Et si la meilleure réponse était absente des trois options de l’IA ?

24 décembre 2026 · Collaboration entre un enseignant qui apprend à coder et Codex · Synthèse des échanges de reprise

**Deux IA jouent des rôles différents dans ce récit.** Codex aide à concevoir VERDICT et à écrire son code. Pendant l’audience, un modèle Mistral doit appliquer les consignes des élèves. Les essais relatés ici ont simulé ce second rôle.

## Premier geste · Sortir du choix proposé

Codex propose trois façons de rédiger la méthode du juge. Page blanche, texte prérempli ou questions guidées. La recommandation va aux questions guidées. Le professeur retient cette base, mais reprend une partie de la deuxième piste pour les groupes qui peinent.

Ce déplacement change l’unité de choix. Au départ, on choisissait un degré d’aide pour toute la classe. Désormais, un cabinet peut rédiger seul la règle et la conclusion, puis demander une amorce pour appliquer la règle aux faits.

**Une décision de Codex à rendre visible.** Le professeur demandait une aide découpée en blocs. Codex l’a traduite par des débuts de phrases à compléter, plus légers que le texte prérempli envisagé. Si un groupe reste bloqué après avoir ouvert l’amorce, il faudra réexaminer ce choix. La réussite du test informatique ne dit rien sur ce point.

## Deuxième geste · Réintroduire le cours dans la conversation

La première proposition de Codex portait sur la priorité du juge, le doute et la motivation. Ces questions pouvaient sembler pertinentes à qui découvrait l’activité. Le professeur apporte un élément de progression décisif. La classe a déjà étudié le syllogisme juridique. Comment lui faire réutiliser cet acquis ?

Les élèves doivent désormais expliquer au juge comment dégager une règle, vérifier ses conditions au regard des faits et motiver une solution. Cette demande révèle à son tour une lacune du cas d’entraînement. Pour discuter du parapluie, les élèves disposaient d’indices, mais quelle règle pouvaient-ils appliquer ? Codex a ajouté une règle fictive limitée à cet essai. Le professeur a fixé l’objectif d’apprentissage. La formulation précise de la règle reste une proposition de conception à éprouver.

## Troisième geste · Repérer deux consignes qui se disputent la même décision

Les cabinets ont déjà réparti 13 points. En leur demandant ensuite de formuler leur priorité, Codex risquait de leur faire écrire une seconde hiérarchie. Le professeur demande de préserver la première.

**Expérience à montrer à un collègue.** Inventer un juge qui donne 1/5 aux témoignages et 5/5 aux preuves matérielles. Lui ajouter « Crois toujours le témoin ». Demander au collègue de prédire quoi faire si une image contredit ce témoin. Remplacer ensuite la phrase par « Relève les mots qui expriment une hésitation et explique ce qu’ils permettent d’établir ». Qu’est-ce qui reste à décider dans chaque version ?

Le code protège les valeurs enregistrées. Une phrase peut pourtant en contredire le sens sans contenir un seul chiffre. La relecture en binôme prend ici une fonction précise. Elle sert à chercher ce conflit avant l’envoi au modèle. Aucun essai avec une IA réelle ne permet encore de conclure qu’elle suivra le profil.

## Pour un article ou une vidéo entre collègues

**Ouverture proposée** — Afficher les trois options de départ et inviter les collègues à voter. Après quelques secondes, afficher une quatrième ligne, « Et si chaque groupe choisissait son aide à chaque étape ? ». Présenter cette ligne comme une reformulation pour la vidéo.

**Démonstration** — Ouvrir la démo fictive, déplier uniquement l’aide de la mineure puis montrer la [fiche élève](../docs/Fiche-eleve-Skill.html). Revenir au profil et faire l’expérience du témoin. Pour finir, demander quelle notion déjà travaillée dans une autre discipline une IA pourrait oublier en préparant une activité.

**Question d’entretien avec l’enseignant** — À quel moment as-tu reconnu qu’une question apparemment utile faisait refaire aux élèves un choix déjà effectué ? Garder la réponse ouverte jusqu’à l’entretien.

**Traces** — [Épisode 03](03-syllogisme.md), versions `afb153c` et `5e08df5`, [amorces et validation](../scripts/atelier.mjs), [essais du profil](../test/atelier.test.mjs). Les trois options initiales relèvent de la discussion. Seules les versions réalisées sont à présenter comme des écrans de VERDICT.

**Suite du 25 décembre 2026** — [IA–Prof · Qui lève les scellés ?](08-ia-prof-scelles.md) retrace la validation provisoire du déverrouillage configurable.
