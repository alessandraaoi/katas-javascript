const btn = document.querySelector(".btnToClick");
btn.addEventListener("click", (e) => {
    console.log(e);    
})

const focus1 = document.querySelector(".focus");
focus1.addEventListener("focus", (e) => {
    console.log(e.target.value);    
})

const input = document.querySelector(".value");
input.addEventListener ("input", (e) =>  {
    console.log(e.target.value);  
})