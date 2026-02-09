//querySelector --> clase
const btn = document.querySelector('.showme');
console.log(btn);

//querySelector --> id
const title = document.querySelector('#pillado');
console.log(title);

//querySelector --> html element
const allP = document.querySelectorAll('p');
console.log(allP);

//querySelector --> clase
const todosPokemons = document.querySelectorAll(".pokemon")
console.log(todosPokemons);

//querySelector --> atributos
const testMe = document.querySelectorAll('[data-function="testMe"]');
console.log(testMe);

const personajes = document.querySelectorAll('[data-function="testMe"]');
console.log(personajes[2]);
