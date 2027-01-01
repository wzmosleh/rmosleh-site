# Site personnel de Rachid Mosleh (rmosleh.com) : consignes pour Claude Code

À lire en entier avant de commencer. Ce fichier résume toutes les décisions prises avec le professeur ; le détail du contenu, des pages et des formulaires est dans `SPEC.md`. Tu n'as pas besoin d'autre consigne pour démarrer : si le dépôt est vide, commence la construction en suivant l'ordre donné plus bas.

## Qui, pour quoi

- Rachid Mosleh, qui signe « Professeur R-MOSLEH ».
  - Enseignant d'informatique et de mathématiques à Laâyoune (Maroc).
  - Vacataire à l'École Supérieure de Technologie de Laâyoune (EST, Université Ibn Zohr) : algorithmique et langage C en DUT.
  - Enseignant en BTS SRI au Lycée Lissane Eddine Ben Al Khatib.
  - Projet de doctorat en intelligence artificielle.
- Il écrit en darija, en arabe et en français. Réponds-lui en darija ou en arabe simple, avec des phrases courtes.
- Le site est sa vitrine professionnelle officielle. C'est le lien qu'il met sur LinkedIn, sur son CV et partout où on lui demande un site personnel.
- Le site présente :
  - qui il est, son CV, ses réalisations (applications, outils) et ses articles (recherche, pédagogie) ;
  - un espace pour ses étudiants, avec des annonces générales et des liens vers des cours.

## Décisions déjà prises

- Nom de domaine : `rmosleh.com`, acheté chez Porkbun par le professeur. Confidentialité WHOIS activée, renouvellement automatique, aucun service payant en plus.
- Site statique sur GitHub Pages, relié au domaine, avec HTTPS. Pas de base de données, pas de serveur, pas d'hébergement payant.
- Générateur : Astro ou Eleventy (choisis le plus simple à maintenir). Le site doit pouvoir être construit par GitHub Actions à chaque modification.
- Administration sans code : un CMS basé sur Git (Sveltia CMS ou Decap CMS, ou Pages CMS).
  - Page `rmosleh.com/admin`, connexion avec son compte GitHub, utilisable depuis le téléphone.
  - Chaque type de contenu a son formulaire, avec seulement les champs dont il a besoin (liste dans `SPEC.md`).
  - Après « Publier », le site se met à jour seul.
- Langues : français et arabe (de droite à gauche), anglais plus tard. Chaque contenu dit sa langue.
- Public visé par les annonces : surtout l'enseignement supérieur (BTS et EST, et toute autre institution universitaire plus tard).
  - Le collège reste possible mais rare. Le professeur ne publiera pour le collège que si c'est nécessaire.
  - Le formulaire des classes doit quand même le permettre.

## Règle absolue : aucune donnée personnelle d'élève ou d'étudiant

- Nulle part sur le site : pas de nom, pas de CNE, pas de note, pas d'absence, pas de photo d'élève ou d'étudiant, pas de numéro de téléphone.
- Les formulaires de l'administration n'ont aucun champ pour ça.
- Une classe est désignée par son nom (DUT RC S1, BTS SRI 2e année…), jamais par une liste d'étudiants.
- Le site ne collecte rien sur ses visiteurs :
  - pas de compte, pas de commentaires ;
  - pas de statistiques ni de pisteurs (pas de Google Analytics) ;
  - pas de publicité ;
  - pas de police ni de script chargés depuis un service qui suit les visiteurs si on peut l'éviter. Héberge les polices dans le site.
- Google Forms ou Microsoft Forms peuvent être intégrés. Les réponses vont dans le compte Google ou Microsoft du professeur ; le site n'en affiche jamais rien.
- Les QR codes et liens de groupes WhatsApp ne sont jamais publiés sur le site. Le professeur les donne en classe.
- L'application Dictanote EST (dépôt `wzmosleh/dictanote-est`) n'a aucun lien de données avec le site. Le site peut seulement la présenter, comme réalisation, avec un lien vers sa politique de confidentialité.

## Style et identité

- Site personnel de professeur : sobre, élégant, lisible, professionnel. Comme les pages des enseignants des bonnes universités, pas comme un site d'actualités.
  - Pas de slider, pas de carrousel, pas de bandeau défilant, pas d'animations inutiles.
- Aucune trace d'IA, ni dans le design, ni dans les textes :
  - pas d'emoji ;
  - pas de tiret long ;
  - pas de flèches ni d'icônes décoratives ;
  - pas de dégradés violets, pas de cartes toutes identiques avec une barre de couleur ;
  - pas de formules creuses ni de phrases gonflées ;
  - pas de « Bienvenue sur mon site ».
  Le site doit avoir l'air fait par une personne, avec soin.
- Une couleur dominante et une couleur d'accent, beaucoup de blanc, une belle typographie (une police pour les titres, une pour le texte, avec une police arabe de qualité pour les pages en arabe).
  - Une seule photo du professeur sur l'accueil.
  - Propose deux ou trois pistes de palette et de polices au professeur avant de figer le style.
- Le CV doit être présenté de façon très soignée et professionnelle. C'est une page vitrine, pas une liste brute (voir `SPEC.md`, section CV).
  - Il doit aussi exister en PDF téléchargeable, généré à partir des mêmes données, en noir et blanc (le professeur n'a qu'une imprimante noir et blanc).
- Le site n'utilise pas le logo de l'EST ni celui de l'université comme s'il était un site officiel de l'établissement. On peut écrire « Professeur vacataire à l'École Supérieure de Technologie de Laâyoune » dans le texte.
- Mobile d'abord : la plupart des étudiants liront sur téléphone. Rien ne doit déborder à 360 px de large, et le site doit être rapide sur une connexion lente.

## Vocabulaire

- Enseignement supérieur :
  - « Module » (الوحدة), « Filière » (الشعبة), « Semestre » (الفصل) ;
  - « Contrôle écrit » (الفرض الكتابي), « Examen final » ;
  - « étudiants » (الطلبة).
- Collège et lycée : « élèves » (التلاميذ), « matière » est correct à ce niveau.
- Son titre : « Professeur R-MOSLEH » ; en arabe « ذ. رشيد مصلح ».

## Informations du professeur

- Elles sont dans `SPEC.md` (section « Contenu de départ »).
- N'ajoute aucune information personnelle qu'il n'a pas validée. En particulier, pas de date de naissance, pas d'adresse, pas de numéro de téléphone tant qu'il ne l'a pas demandé.

## Ordre de travail

1. Créer le projet (générateur + CMS), le publier sur GitHub Pages à l'adresse GitHub, vérifier sur téléphone.
2. Relier `rmosleh.com` : donner au professeur les enregistrements DNS à ajouter chez Porkbun (A et AAAA de GitHub Pages pour le domaine, CNAME `www`), ajouter le fichier `CNAME`, activer HTTPS.
3. Pages publiques : accueil, à propos, CV, enseignement, réalisations, articles, espace étudiants, contact.
4. Administration : les formulaires de `SPEC.md`, testés par le professeur depuis son téléphone.
5. Remplir avec le contenu de départ, lui faire relire, corriger.
6. Vérifier : accessibilité (contrastes, textes alternatifs), vitesse, affichage arabe et français, impression du CV, aucun pisteur chargé (onglet réseau vide de domaines tiers, sauf les formulaires qu'il intègre lui-même).

Montre chaque étape au professeur avant de passer à la suivante.
