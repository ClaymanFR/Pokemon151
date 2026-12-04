async function chargerCartes() {
    const response = await fetch('cartes.json');
    const cartes = await response.json();
    const grille = document.querySelector('#grille');

    cartes.forEach(carte => {
        const divCarte = document.createElement("div");
        divCarte.className = "carte";
        grille.appendChild(divCarte);

        const imgCarte = document.createElement("img");
        imgCarte.loading = "lazy";
        imgCarte.src =  `${carte.image}/low.webp`;
        imgCarte.alt = `Image du pokémon ${carte.name}`;
        divCarte.appendChild(imgCarte);

        divCarte.addEventListener('click', () => {
            console.log(carte.name);
        });

    });
}

chargerCartes();


