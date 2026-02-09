function rollDice(caras){
    //+1 para que el numero de caras sea 1 o 2 o 3 o 4 o 5 o 6
const resultado = Math.floor(Math.random() * caras) +1 ;
return resultado;
}

console.log("Dado de 6: sale la cara ", rollDice(6));
console.log("Dado de 12: sale la cara ", rollDice(12));

