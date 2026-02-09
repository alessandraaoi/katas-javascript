const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
  // Completar
    let sum = 0;
    for (const number of numberList) {
        sum += number;
    }
    let average = sum / numberList.length;
    return average;
}

console.log("El promedio es: " + average(numbers));