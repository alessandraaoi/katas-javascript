const img = document.querySelector(".random-image");
const pokeName = document.querySelector(".poke-name");

const idAleatorio = Math.floor(Math.random() * 151) + 1;

fetch(`https://pokeapi.co/api/v2/pokemon/${idAleatorio}`)
.then((res) => res.json())
.then((pokemon) => {
    getPokemon(pokemon);
})
.catch((err) => {
console.error("Error:", err.message);
});

function getPokemon(pokemon) {
    //Ubicación foto en la API
    const fotoApi = pokemon.sprites.front_default;

    //Asignamos la ruta de la fotoApi a la etiuqeta img html
    img.src = fotoApi;
    img.alt = pokemon.name;
    pokeName.innerHTML = pokemon.name;
    console.log("Tu pokemon es: ", pokemon.name);
    
}

getPokemon();