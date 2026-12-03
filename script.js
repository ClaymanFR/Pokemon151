async function chargerCartes() {
    const response = await fetch('cartes.json');
    const cartes = await response.json();
    console.log(cartes);
}

chargerCartes();