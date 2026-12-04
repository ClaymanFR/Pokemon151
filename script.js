import * as THREE from 'three';
console.log(THREE.REVISION);


async function chargerCartes() {
    const response = await fetch('cartes.json');
    const cartes = await response.json();
    const grille = document.querySelector('#grille');
    const modale = document.querySelector('#modale');
    const modaleImage = document.querySelector('#modale-image');
    const boutonModale = document.querySelector('#fermer-modale');
    const barreRecherche = document.querySelector('#search');

    cartes.forEach(carte => {
        const divCarte = document.createElement("div");   // fabriquer
        carte.element = divCarte;
        divCarte.className = "carte";                     // remplir
        grille.appendChild(divCarte);                     // accrocher

        const imgCarte = document.createElement("img");
        imgCarte.loading = "lazy";
        imgCarte.src =  `${carte.image}/low.webp`;
        imgCarte.alt = `Image du pokémon ${carte.name}`;
        divCarte.appendChild(imgCarte);

        divCarte.addEventListener('click', () => {
            modale.classList.add('ouverte');
            modaleImage.src =  `${carte.image}/high.webp`;
            modaleImage.alt = `Image du pokémon ${carte.name}`;
        });
    });

    boutonModale.addEventListener('click', () => {
        modale.classList.remove('ouverte');
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === "Escape") {
            modale.classList.remove('ouverte');
        }
    });

    modale.addEventListener('click', (event) => {
        if (event.target === modale) {
            modale.classList.remove('ouverte');
        }
    });

    barreRecherche.addEventListener('input', () => {
        const texte = barreRecherche.value.toLowerCase();
        const resultats = cartes.filter((carte) => {
            return carte.name.toLowerCase().includes(texte) || carte.localId.includes(texte);
        });

        cartes.forEach(carte => {
            if (resultats.includes(carte)) {
                carte.element.classList.remove('cachee');
            } else {
                carte.element.classList.add('cachee');
            }
        });
    });


}

chargerCartes();


