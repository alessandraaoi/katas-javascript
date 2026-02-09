const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];
function repeatCounter(words) {
  // Completar

  //Objeto vacío para guardar los resultados
  const count = {};
    for (const word of words) {

        //Si la palabra ya existe en el objeto count =[], le sumamos 1
        if (count[word]) {
            count[word]++;
        } else {
            //Si no existe, la inicializamos a 1
            count[word] = 1;
        }
    }

    return count;
}

console.log(repeatCounter(words));