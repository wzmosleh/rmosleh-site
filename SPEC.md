# rmosleh.com : contenu, pages et formulaires

## 1. Plan du site

| Adresse | Page |
|---|---|
| `/` | Accueil : photo, nom, titre, deux ou trois phrases de présentation, liens vers le CV, les réalisations et les derniers articles. Pas d'annonces ici. |
| `/a-propos` | Qui il est, ce qu'il enseigne, ses centres d'intérêt en recherche (IA, didactique de l'informatique). |
| `/cv` | CV complet, présenté avec soin, et bouton « Télécharger le CV (PDF) ». |
| `/enseignement` | Établissements et modules enseignés, par année universitaire. Aucune information sur les étudiants. |
| `/realisations` | Applications et outils. Une page par réalisation. |
| `/articles` | Articles : recherche, pédagogie, tutoriels. Filtre par catégorie. |
| `/etudiants` | Espace étudiants : une entrée par classe active. |
| `/etudiants/<classe>` | Annonces en cours et ressources d'une classe, ex. `/etudiants/dut-rc-s1`. Lien et QR code à donner en classe. |
| `/etudiants/archives` | Annonces expirées, par année. |
| `/contact` | Courriel, LinkedIn, GitHub. Pas de formulaire de contact qui stocke des données. |
| `/admin` | Administration (CMS). |

En anglais, les mêmes pages sous `/en/…`. Un bouton de langue en haut, discret.

## 2. Formulaires de l'administration

Chaque formulaire n'a que les champs listés. Les listes répétables ont un bouton « Ajouter ».

### Profil (un seul, modifiable)
- Nom complet ; titre affiché (« Professeur R-MOSLEH ») ; phrase de présentation (fr, en) ; photo.
- Courriel ; téléphone (facultatif, caché par défaut) ; LinkedIn ; GitHub ; autres liens.

Changer le courriel ici le change partout (contact, CV, pied de page, PDF).

### CV
- Formation (répétable) : année, diplôme, établissement, ville, mention (facultatif), fichier du diplôme (facultatif, non affiché par défaut).
- Expérience (répétable) : de, à (ou « en cours »), poste, établissement, description courte.
- Compétences (répétable) : groupe (Programmation, Bases de données, IA, Réseaux et systèmes, Modélisation…), éléments.
- Langues (répétable) : langue, niveau.
- Certificats et formations courtes (répétable).
- Publications et communications (répétable, pour plus tard).

Présentation de la page CV :
- mise en page de CV professionnel, sur une seule colonne, lisible par les logiciels de recrutement (ATS) ;
- titre professionnel, profil court, photo ;
- expérience et formation de la plus récente à la plus ancienne, dates à droite ;
- ordre : profil, expérience, formation, compétences, langues ;
- contacts : lieu, téléphone (CV seulement), courriel, site et LinkedIn, chacun avec une petite icône qui a un sens ; pas de lien GitHub sur le site pour l'instant ;
- les réalisations en cours de développement restent cachées sur tout le site ; « Publier sur le site » les affiche une fois terminées ;
- une réalisation n'entre dans le CV que si « Afficher dans le CV » est activé, une fois terminée et officielle ;
- compétences par groupes (pédagogie, programmation, web, conception et données, IA, systèmes et réseaux), sans note ni barre de niveau ;
- aucune mention d'un doctorat, ni dans le CV ni ailleurs sur le site, tant qu'il n'a pas commencé ;
- impression propre en noir et blanc, en A4.

Le PDF est généré à partir des mêmes données (pas de double saisie).

### Classes (liste tenue à jour chaque année)
- Établissement : EST Laâyoune, Lycée Lissane Eddine Ben Al Khatib (BTS), collège Al Amine, autre.
- Niveau et nom de la classe : DUT RC S1, DUT SDIA S1, BTS SRI 1re année, BTS SRI 2e année…
- Modules ou matières enseignés dans cette classe.
- Année universitaire ; active oui/non.

Une classe inactive disparaît de l'espace étudiants mais garde ses archives.

### Annonce
- Titre ; classes visées (une, plusieurs, ou « toutes mes classes ») ; texte court.
- Date et heure de l'événement (facultatif) ; lieu (facultatif) ; date d'expiration (par défaut : le lendemain de l'événement).
- Image (facultative) ; pièce jointe PDF ou lien (Drive, OneDrive) ; formulaire Google ou Microsoft à intégrer (facultatif).

Affichage :
- le site compose lui-même une carte d'annonce soignée, toujours avec le même gabarit, à partir des champs (titre, classe, date, heure, lieu). Le professeur n'a pas besoin de fabriquer une image ;
- s'il ajoute une image, elle s'affiche avec le texte. Une annonce ne doit pas être seulement une image : le titre et la date restent écrits en texte, pour les téléphones, la recherche et l'aperçu WhatsApp ;
- une annonce expirée passe seule dans les archives.

Exemple : « Contrôle écrit d'algorithmique, DUT RC S1 et DUT SDIA S1, mercredi 14 janvier, 14h00, amphi 2 ».

### Article
- Titre ; langue ; catégorie (recherche, pédagogie, réalisations, tutoriels…) ; résumé ; image de couverture (facultative).
- Corps avec éditeur riche :
  - titres, listes, liens ;
  - images ;
  - vidéo YouTube intégrée en collant le lien ;
  - bloc de code (cours de C) ;
  - formules mathématiques si possible ;
  - références.
- Brouillon ou publié ; date.

### Réalisation
- Nom ; description courte et longue ; captures d'écran.
- Liens : Play Store, site, code source ; lien vers la politique de confidentialité.
- Première fiche : Dictanote EST.
  - Appel à la voix, absences, notes de contrôle continu, remplissage du PV.
  - Les données restent sur le téléphone du professeur.
  - Politique de confidentialité : https://wzmosleh.github.io/dictanote-est/privacy.html
- RelatiX peut suivre.

### Ressource de cours
- Titre ; classe(s) ; module ; lien Drive ou OneDrive (réglé sur « toute personne disposant du lien peut consulter ») ; type (cours, série, correction…).
- Affichée dans la page de la classe.

## 3. Contenu de départ (validé avec le professeur, à lui faire relire)

- Nom : Rachid Mosleh. Titre : Professeur R-MOSLEH. Ville : Laâyoune, Maroc.
- Courriel : mosleh.r@hotmail.com. À remplacer plus tard par `contact@rmosleh.com`, renvoyé vers cette adresse par Porkbun.
- Formation :
  - 2009 : baccalauréat Sciences physiques, mention Bien ;
  - 2011 : BTS Génie informatique ;
  - 2012 : certificat du Centre pédagogique régional (CPR) de Settat ;
  - 2021 : licence en informatique, Université Privée de Marrakech ;
  - 2023 : master Ingénierie pédagogique et multimédia, ENS Tétouan.
- Expérience :
  - enseignant d'informatique au collège Al Maghrib Al Arabi de 2012 à 2019 ;
  - enseignant d'informatique au complexe scolaire Al Amine depuis 2016 ;
  - enseignant en BTS SRI depuis 2019, au Lycée Lissane Eddine Ben Al Khatib, Laâyoune ;
  - professeur de l'enseignement secondaire qualifiant (1er grade depuis octobre 2025) ;
  - professeur vacataire à l'EST Laâyoune depuis 2026, en DUT Réseaux et Cybersécurité et DUT Sciences des Données et Intelligence Artificielle (algorithmique, langage C).
- Modules enseignés en BTS :
  - Développement et applications informatiques ;
  - Architecture des ordinateurs ;
  - Conception et bases de données ;
  - Analyse informatique (Merise) ;
  - algorithmique, langage C, programmation orientée objet en Java, Python.
- Certifications Samsung : intelligence artificielle (2024) ; machine learning et deep learning (2026).
- Également enseigné : Machine Learning et Deep Learning.
- Compétences :
  - algorithmique, C, C++, Java, JavaScript, Python, PHP, HTML et CSS ;
  - Merise, UML ;
  - MySQL, Oracle, MongoDB, PL/SQL, NoSQL ;
  - intelligence artificielle, machine learning, deep learning ;
  - réseaux, télécommunications, Linux.
- Langues : arabe, français, anglais.
- À ne pas publier : date de naissance, adresse personnelle.

## 4. Vérifications avant de dire que c'est fini

- Chaque formulaire essayé par le professeur depuis son téléphone (ajouter un diplôme, publier une annonce, écrire un article avec une vidéo YouTube).
- Annonce expirée : elle quitte la page de la classe et apparaît dans les archives.
- CV : page, impression A4 en noir et blanc et PDF identiques en contenu.
- Pages anglaises : textes, adresses, dates.
- Aucune requête vers un domaine tiers au chargement des pages (hors formulaires et vidéos intégrés par le professeur).
- Lighthouse : performance et accessibilité au-dessus de 90 sur mobile.
