const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];

function removeDuplicates(duplicates) {
  // Completar

  //Creo un nuevo array
  //Para guardar los elementos que no se repiten
    const uniqueElements = [];
    for (const item of duplicates) {
        //Si el elemento no está en el nuevo array, lo añado
        if (!uniqueElements.includes(item)) {
            uniqueElements.push(item);
        }
    }

    return uniqueElements;
}

console.log(removeDuplicates(duplicates));
