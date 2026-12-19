# Projet web – Équipe 23 : « Prestige Events »

## Thème
Plateforme vitrine **« Prestige Events »** dédiée à la présentation et à la comparaison des salles des fêtes dans la région des **Berges du Lac (Tunis)** : caractéristiques des salles, galerie photos/vidéos, offres et tarifs, et formulaire de demande de devis.

## Lien du site en ligne
https://minyar-sgahier.github.io/projet-web-equipe23/

## Membres de l'équipe

| Membre | Nom et prénom | Rôle |
| :--- | :--- | :--- |
| Membre 1 | Minyar Sgahier | Chef de projet (responsable GitHub), Accueil & Base CSS |
| Membre 2 | Ilef Zouaoui | Module Identité & À propos |
| Membre 3 | Isra Zouaoui | Module Catalogue & Responsive |
| Membre 4 | Nour Belgith | Module Galerie & Médias |
| Membre 5 | Mariem Belhaj | Module Contact, Tableau Dynamique & FAQ |

## Répartition des tâches (variante modulaire)

Chaque membre conçoit un module complet (page HTML, section CSS dédiée dans `css/style.css` et fonctions JavaScript dans `js/script.js`) afin d'être autonome lors de la soutenance.

- **Minyar Sgahier (Membre 1 – Responsable)** :
  - **HTML (`index.html`)** : gabarit commun (`<header>`, `<nav><ul><li>`, `<footer>` avec liens `mailto:` / `tel:` et réseaux sociaux en `target="_blank"`), bannière Hero avec un seul `<h1>`, section « 3 salles vedettes » (3 `<article>`) et liste à puces `<ul>` des atouts.
  - **CSS (base commune dans `css/style.css`)** : variables `:root` (`#1B263B`, `#C5A059`, `#FAF8F5`), Google Fonts (*Playfair Display* / *Poppins*), header sticky (`position: sticky; top: 0; z-index: 1000;`), footer et animation `@keyframes` de la bannière Hero.
  - **JavaScript (`js/script.js`)** : `validerFormulaire(event)` (blocage `event.preventDefault()`, appels avec l'opérateur `&`) et `viderFormulaire()` (`reset()` + retrait des bordures).
  - **GitHub** : création/vérification du dépôt Public `projet-web-equipe23`, mise à jour du `README.md`, dépôt final via *Add file → Upload files* et activation de GitHub Pages (`main` / `root`).

- **Ilef Zouaoui (Membre 2)** :
  - **HTML (`apropos.html`)** : reprise du header/nav/footer commun, un `<h1>`, histoire du concept (`<section>`), citation de mission (`<blockquote>`), grille de l'équipe (5 `<article>`) et encadré `<aside>` (chiffres clés ou étapes `<ol>` pour réserver).
  - **CSS (section À propos)** : grille d'équipe en CSS Grid, style du `<blockquote>` et de l'encadré `<aside>`, pseudo-élément `::before` / `::after` décoratif.
  - **JavaScript (`js/script.js`)** : `verifierNom()` (non vide, lettres uniquement, min. 3 caractères) et `verifierEmail()` (présence de `@` et d'un `.` après le `@`), avec messages dans des `<span>` et bordures rouge/verte.
  - **Qualité & Médias** : avatars des 5 membres dans `images/` (noms en minuscules, sans espaces ni accents) et vérification W3C de `apropos.html`.

- **Isra Zouaoui (Membre 3)** :
  - **HTML (`services.html`)** : catalogue de 4 à 6 salles (`<article>` avec photo, `<h2>`, capacité, surface, équipements, tarif) et tableau comparatif des forfaits (`<table>` avec `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`).
  - **CSS (catalogue & responsive)** : cartes en CSS Grid, effets `:hover`, `transition` et `transform: translateY(-5px)`, style du tableau, 2 `@media` queries obligatoires (`max-width: 768px` et `max-width: 480px`) et `img { max-width: 100%; }`.
  - **JavaScript (`js/script.js`)** : `verifierTelephone()` (exactement 8 chiffres via `getElementById`) et `verifierDate()` (date remplie et non située dans le futur).

- **Nour Belgith (Membre 4)** :
  - **HTML (`galerie.html`)** : grille de 6 à 9 photos dans `<figure>` + `<figcaption>` avec attributs `alt` clairs, et vidéo obligatoire (`<video controls>` ou `<iframe>` YouTube).
  - **CSS (section Galerie)** : grille photo responsive en CSS Grid, effets de zoom léger au survol (`transform: scale(1.03)`) et style des légendes.
  - **JavaScript (`js/script.js`)** : `verifierGenre()` (`getElementsByName("genre")` + boucle `for`) et `verifierInterets()` (`getElementsByName("interets")` + boucle `for` pour vérifier qu'au moins une prestation est cochée).
  - **Médias (`images/`)** : centralisation et optimisation de toutes les images (< 25 Mo, idéalement < 1 Mo), nommage strict en minuscules sans accents ni espaces (ex. `salle-royale.jpg`).

- **Mariem Belhaj (Membre 5)** :
  - **HTML (`contact.html` + `faq.html`)** : formulaire `<form id="formContact">` avec tous les types requis (`text`, `email`, `tel`, `date`, `radio`, `checkbox`, `select`, `number`, `textarea`), `<label>` associés, `<span id="erreur...">`, tableau `<table id="tableResultats">` et carte Google Maps (`<iframe>`). Page bonus `faq.html` (5 à 6 questions fréquentes : acompte, horaire, parking, traiteur externe, annulation).
  - **CSS (formulaire & FAQ)** : style du formulaire, états `:focus`, boutons et tableau des résultats.
  - **JavaScript (`js/script.js`)** : `verifierMessage()` (10 à 300 caractères), `afficherDansTableau()` (`insertRow(-1)`, `insertCell`, bouton « Supprimer ») et `supprimerLigne()` (`addEventListener("click", ...)` + `ligne.remove()`).

## Tableau récapitulatif d'équilibre des charges

| Membre | Page(s) HTML | CSS attribué | Fonctions JS (`script.js`) |
| :--- | :--- | :--- | :--- |
| 1 - Minyar Sgahier | `index.html` | Base `:root`, header sticky, footer, `@keyframes` | `validerFormulaire(event)`, `viderFormulaire()` |
| 2 - Ilef Zouaoui | `apropos.html` | Grille équipe, `blockquote`, `aside::before` | `verifierNom()`, `verifierEmail()` |
| 3 - Isra Zouaoui | `services.html` | Cartes salles, tableau, 2 `@media` queries | `verifierTelephone()`, `verifierDate()` |
| 4 - Nour Belgith | `galerie.html` | Grille `figure`, survol `transform: scale` | `verifierGenre()`, `verifierInterets()` |
| 5 - Mariem Belhaj | `contact.html` + `faq.html` | Formulaire, `:focus`, tableau résultats, FAQ | `verifierMessage()`, `afficherDansTableau()`, `supprimerLigne()` |

## Fonctionnalités JavaScript
- **Vérification du formulaire** : `verifierNom()`, `verifierEmail()`, `verifierTelephone()`, `verifierDate()`, `verifierGenre()`, `verifierInterets()`, `verifierMessage()`
- **Gestion du formulaire et du DOM** : `validerFormulaire(event)`, `afficherDansTableau()`, `viderFormulaire()`, `supprimerLigne()`
- **Méthodes utilisées uniquement** : `document.getElementById()`, `document.getElementsByName()` et `addEventListener()` (sans `alert()`, sans `onclick` ni `onsubmit` dans le HTML).

## Bonus réalisés
- Page supplémentaire : FAQ (`faq.html`)
- Animation d'entrée de la bannière (`@keyframes`)
- Effets au survol avec `transform` (`translateY` et `scale`) sur les cartes et les images
- Déploiement en ligne via GitHub Pages
