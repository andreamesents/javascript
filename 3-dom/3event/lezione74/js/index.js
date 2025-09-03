// Mouse Events
// mousedown - Bottone viene premuto
// mouseup - Bottone viene rilasciato
// mouseenter - Mouse entra all' interno dell'elemento
// mouseleave - Mouse esce dall'elemento

const btn = document.getElementById("btn");
const heading = document.querySelector("h1");

btn.addEventListener("click", function (){
    console.log("click");
})
btn.addEventListener("mousedown", function (){
    console.log("down");
})
btn.addEventListener("mouseup", function (){
    console.log("up");
})

// quindi click è la somma tra mouseup e mousedown
// traccia il fatto che l'utente stia tenendo premuto un bottone 

// ora vediamo mouseenter e mouseleave

heading.addEventListener("mouseenter", function(){
    heading.classList.add("orange");
})

heading.addEventListener("mouseleave", function(){
    heading.classList.remove("orange");
})