const countries1 = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const list = document.createElement("ul");
for (const country of countries1) {
    const li = document.createElement("li");
    li.textContent = country;
    list.appendChild(li);
}
document.body.appendChild(list);


let elemento = document.querySelector(".fn-remove-me");
elemento.remove();


const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const list2 = document.createElement("ul");
for (const car of cars) {
    const li = document.createElement("li");
    li.textContent = car;
    list2.appendChild(li);
}
const div = document.querySelector('[data-function="printHere"]');
div.appendChild(list2);


const countries = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];
for (const country of countries) {
    const div1 = document.createElement("div");
    div1.classList.add("country-item");
    const h4 = document.createElement("h4");
    const img = document.createElement("img");
    h4.textContent = country.title;
    img.src = country.imgUrl;
    div1.appendChild(h4);
    div1.appendChild(img);
    document.body.appendChild(div1);
}


const btn = document.createElement("button");
btn.textContent = "Eliminar ultimo elemento";
document.body.appendChild(btn);
btn.addEventListener('click', () => {
    //"Recojo" todos los divs que hay
    const allDivs = document.querySelectorAll(".country-item");
    //Si hay divs
    if (allDivs,length > 0) {
        //"Recojo" el elemento que quiero eliminar
        const ultimoDiv = allDivs[allDivs.length - 1];
        //Uso remove(), que es un método que solo funciona en un elemento individual
        ultimoDiv.remove();
    } else {
        console.log("No hay divs para eliminar");  
    }   
})



const allDivs1 = document.querySelectorAll(".country-item");
allDivs1.forEach (div => {
    //Creo el botón por cada div
    const btn1 = document.createElement("button");
    btn1.textContent = "Eliminar este elemnto";

    btn1.addEventListener("click", () => {
        div.remove();
    })

    div.appendChild(btn1);
})
