const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];

function averageWord(mixedElements) {
  // Completar
    let sum = 0; 
    for (const element of mixedElements) {
        if (typeof element === "number") {
            sum += element;
        } else if (typeof element === "string") {
            sum += element.length;}
    }
    let average = sum / mixedElements.length;
    return average;
}

console.log("El promedio es: " + averageWord(mixedElements));