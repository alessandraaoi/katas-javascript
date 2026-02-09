const select = document.querySelector('#character-list');
const img = document.querySelector('.character-image');

fetch("https://thronesapi.com/api/v2/Characters")
.then((res) => res.json()) //Convierto la respuesta de la API a JSON
//Llamo characters al resultado del fetch
//En este caso, characters es el array(de objetos) de los personajes
.then((characters) =>{
//Llamo a unas funciones que definiré en seguida
pintarCharacters(characters);
eventoCharacters(characters);
})
.catch((err) => {
console.error("Error:", err.message);
});

//Pintar un <optiion> dentro del <select> en HTML
function pintarCharacters(characters) {
//Recorremos el array con for of
for (const character of characters){
    const option = document.createElement("option");

    //Defino las propiedades de la etiqueta option
    option.value = character.id;
    option.textContent = character.fullName;

    //Añado la etiqueta option dentro de select
    select.appendChild(option);
}};


function eventoCharacters(characters) {
    //"Creamos" el evento change en la etiqueta select
    select.addEventListener("change", (e) => {
        //Capturo el ID que ha seleccionado el usuario (change)
        const idSeleccionado = e.target.value;
        console.log("El usuario ha elegido el ID:", idSeleccionado);

        const personajeEncontrado = characters.find(character => character.id == idSeleccionado);

        //Si encontramos un personaje con el mismo id introducido por el usuario
        if (personajeEncontrado) {
            img.src = personajeEncontrado.imageUrl;
        }  
    })
}