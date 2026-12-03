// Modification de l'image if-else
const monImage = document.querySelector("img");

monImage.addEventListener("click", () => {
    const maSrc = monImage.getAttribute("src");
    if (maSrc === "images/valsansretour-paimpont.jpg") {
        monImage.setAttribute("src", "images/menagedelavierge-huelgoat.jpg");
    } else {
        monImage.setAttribute("src", "images/valsansretour-paimpont.jpg");
    }
});

// Message de bienvenue personnalisé
let monBouton = document.querySelector("button");
let monTitre = document.querySelector("h1");

function definirNomUtilisateur() {
    const monNom = prompt("Veuillez saisir votre nom.");
    if (!monNom) {
        definirNomUtilisateur();
    } else {
        localStorage.setItem("nom", monNom);
        monTitre.textContent = `Bienvenue sur Forêt.bzh, ${monNom}`;
    }
}

if (!localStorage.getItem("nom")) {
    definirNomUtilisateur();
} else {
    const nomEnregistre = localStorage.getItem("nom");
    monTitre.textContent = `Bienvenue sur Forêt.bzh, ${nomEnregistre}`;
}

monBouton.addEventListener("click", () => {
    definirNomUtilisateur();
});