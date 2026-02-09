

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];




function findArrayIndex(mainCharacters, text) {

    for (let i = 0; i < mainCharacters.length; i++) {
        if (mainCharacters[i] === text) {
            return i;
        }
    }

    return "No encontrado"

}

console.log("Posicion: ", findArrayIndex(mainCharacters, "Anakin"));

function removeItem(mainCharacters, text) {

    let element = findArrayIndex(mainCharacters, text);

    mainCharacters.splice(element, 1);

    return mainCharacters;

}

console.log(removeItem(mainCharacters, "Luke"));
