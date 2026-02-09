const game = {title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020}

//Destructuración de objetos
const {title, gender, year} = game;
console.log(title);
console.log(gender);
console.log(year);


const fruits = ['Banana', 'Strawberry', 'Orange'];

//Destructuración de array
const [fruit1, fruit2, fruit3] = fruits;
console.log(fruit1); 
console.log(fruit2); 
console.log(fruit3)


const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'} 
}

//Destructuración de un objeto + return función
const { name1, race } = animalFunction();
console.log(name1);
console.log(race);


const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] };

const {name, itv} = car;
const [itv1, itv2, itv3] = car.itv;
console.log(name);
console.log(itv);
console.log(itv1);
console.log(itv2);
console.log(itv3);


