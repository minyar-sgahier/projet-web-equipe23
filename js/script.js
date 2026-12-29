/* =================================================
   MEMBRE 1 : MINYAR SGAHIER
   Fonctions : validerFormulaire(event) & viderFormulaire()
   ================================================= */

// On vérifie que le formulaire existe sur la page actuelle
// (évite les erreurs dans la console sur index.html, apropos.html, etc.)
const formulaire = document.getElementById("formContact");

if (formulaire) {
    formulaire.addEventListener("submit", validerFormulaire);
}

/**
 * Valide l'ensemble du formulaire lors de la soumission.
 * Utilise l'opérateur & pour exécuter toutes les vérifications en même temps.
 */
function validerFormulaire(event) {
    event.preventDefault(); // Empêche le rechargement de la page

    const toutEstValide =
        verifierNom() &
        verifierEmail() &
        verifierTelephone() &
        verifierDate() &
        verifierGenre() &
        verifierInterets() &
        verifierMessage();

    if (toutEstValide) {
        afficherDansTableau();
        viderFormulaire();
    }
}

/**
 * Réinitialise le formulaire et enlève les bordures rouge/verte des champs.
 */
function viderFormulaire() {
    const form = document.getElementById("formContact");
    if (!form) {
        return;
    }

    form.reset();

    // Liste des IDs des champs à nettoyer
    const idsChamps = ["nom", "email", "telephone", "date", "message"];
    for (let i = 0; i < idsChamps.length; i++) {
        const champ = document.getElementById(idsChamps[i]);
        if (champ) {
            champ.style.borderColor = "";
        }
    }

    // Nettoie aussi les messages d'erreur éventuels
    const idsErreurs = [
        "erreurNom",
        "erreurEmail",
        "erreurTelephone",
        "erreurDate",
        "erreurGenre",
        "erreurInterets",
        "erreurMessage"
    ];
    for (let i = 0; i < idsErreurs.length; i++) {
        const spanErreur = document.getElementById(idsErreurs[i]);
        if (spanErreur) {
            spanErreur.textContent = "";
        }
    }
}