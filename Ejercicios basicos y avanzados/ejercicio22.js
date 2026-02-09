const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

let fruitIndex = 0; //Contador

//Recorremos el array de frutas
for (let i  = 0; i < foodSchedule.length; i++) {
    //Si la comida NO es vegana
    if (foodSchedule[i].isVegan != true) {
    // Reemplazamos el objeto por uno nuevo con el nombre de la fruta
    // y marcamos isVegan como true (ya que es una fruta)
    foodSchedule[i] = { name: fruits[fruitIndex], isVegan: true };

    fruitIndex ++;
    }
}

console.log(foodSchedule);