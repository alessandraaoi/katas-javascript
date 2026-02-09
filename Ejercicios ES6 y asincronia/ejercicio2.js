const pointsList1 = [32, 54, 21, 64, 75, 43]
//Spread operator ...
const pointListCopy = [...pointsList1];
console.log(pointListCopy);


const toy1 = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy1};
console.log(toyCopy);


const pointsList = [32, 54, 21, 64, 75, 43];
const pointsLis2 = [54,87,99,65,32];
const juntarArrays = [...pointsList, ...pointsLis2];
console.log(juntarArrays);


const toy = {name: 'Bus laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'MoonWalk']}
const juntarToy = {...toy,...toyUpdate};
console.log(juntarToy);


const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];
const colorsCopy = [...colors];
colorsCopy.length = colorsCopy.length -1;
console.log(colors);
console.log(colorsCopy);




