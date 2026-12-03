async function chargerCartes() {
    const response = await fetch('cartes.json');
    const cartes = await response.json();
    const grille = document.querySelector('#grille');

    cartes.forEach(carte => {
        const divCarte = document.createElement("div");
        divCarte.className = "carte";
        divCarte.textContent = carte.name;
        grille.appendChild(divCarte);
    });
}

chargerCartes();