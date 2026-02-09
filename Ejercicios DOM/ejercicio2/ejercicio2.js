let nuevoDiv = document.createElement("div");

const nuevoDiv2 = document.createElement("div");
const nuevoP = document.createElement("p");
nuevoDiv2.appendChild(nuevoP);

const divLoop = document.createElement('div');
for (let i = 0; i < 6; i++){
    const nuevoP2 = document.createElement("p");
    divLoop.appendChild(nuevoP2);
}

const nuevoP3 = document.createElement("p");
nuevoP3.textContent = "Soy dinamico";

const h2Ref = document.querySelector("..fn-insert-here");
h2Ref.textContent = "Wubba Lubba dub dub";

const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const list = document.createElement("ul");
for (const app of apps) {
    const li = document.createElement("li");
    li.textContent = app;
    list.appendChild(li);
}

let elementos = document.querySelectorAll(".fn-remove-me");
elementos.remove()

const pMedio = document.createElement("p");
pMedio.textContent = 'Voy en medio';
//Busco el primer div que encuentro
const primerDiv = document.querySelector("div");
primerDiv.insertAdjacentElement('afterend', pMedio);

const divs = document.querySelectorAll('div.fn-insert-here');
//Recorrer todos los divs encontrados con esta clase
divs.forEach(div => {
    const nuevoP4 = document.createElement("p");
    nuevoP4.textContent = "Voy dentro";
    div.appendChild(nuevoP4);
})