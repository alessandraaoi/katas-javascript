const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumNumbers(numberList) {
  // Completar código

  //acumulador; empieza a sumar de 0 
    let sum = 0;
    // Por cada elemento (number) que encuentres dentro de numberList
    for (const number of numberList) {

        //sum = sum + number;
        sum += number;
    }
    return sum;
}

console.log(sumNumbers(numbers));
