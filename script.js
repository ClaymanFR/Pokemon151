import * as THREE from 'three';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(45, 378 / 528, 0.1, 100);
camera.position.z = 12;

const toile = document.querySelector('#modale-canvas');
const renderer = new THREE.WebGLRenderer({ canvas: toile });

const forme = new THREE.PlaneGeometry(6.3, 8.8);
const peau = new THREE.MeshBasicMaterial({ color: 'green' });
const carte3D = new THREE.Mesh(forme, peau);
scene.add(carte3D);
const chargeur = new THREE.TextureLoader();

function animer() {
    requestAnimationFrame(animer);
    carte3D.rotation.y += 0.01;
    renderer.render(scene, camera);
}

animer();

function redimensionner() {
    const hauteur = Math.min(528, window.innerHeight * 0.7);
    const largeur = hauteur * 63 / 88;
    renderer.setSize(largeur, hauteur);
}

redimensionner();
window.addEventListener('resize', redimensionner);

async function chargerCartes() {
    const response = await fetch('cartes.json');
    const cartes = await response.json();
    const grille = document.querySelector('#grille');
    const modale = document.querySelector('#modale');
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
            chargeur.load(`${carte.image}/high.webp`, (texture) => {
                // image chargée
                texture.colorSpace = THREE.SRGBColorSpace;  // couleurs fidèles
                peau.map = texture;                     // coller image
                peau.color.set('white');                // enlever le vert
                peau.needsUpdate = true;                // prévenir Three.js
            });
        });
    });

    function fermerModale() {
        modale.classList.remove('ouverte');
        if (peau.map) {          // s'il y a une image collée
            peau.map.dispose();    // libérer sa mémoire
            peau.map = null;       // la décoller
            peau.needsUpdate = true;       // prévenir Three.js
        }
    };

    boutonModale.addEventListener('click', () => {
        fermerModale()
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === "Escape") {
            fermerModale()
        }
    });

    modale.addEventListener('click', (event) => {
        if (event.target === modale) {
            fermerModale()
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


