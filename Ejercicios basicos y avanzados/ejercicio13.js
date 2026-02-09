const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(names, searchedName) {
  // Completar
    for (const name of names) {
        if (name === searchedName) {
            console.log("Se ha encontrado el nombre: " + searchedName + " en posición " + searchedName.indexOf(name));
            return true;
        } else {
            return false;
        }
    }
}

console.log(nameFinder(names, 'Logan')); 