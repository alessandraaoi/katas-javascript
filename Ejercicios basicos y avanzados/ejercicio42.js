const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(fantasticFour, index01, index02){

    //Variable temporal para guardar el valor de fantasticFour[index01]
    const varTemporal = fantasticFour[index01];

    //Cambio valor de index1 por index2
    fantasticFour[index01] = fantasticFour[index02];

    //Guardo index2 en la var. temporal
    fantasticFour[index02] = varTemporal;

    return fantasticFour;

}

console.log(swap(fantasticFour, 0, 2));
