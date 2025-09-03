//Permette di utilizzare qualsiasi selettore CSS

// querySelector("css selector") - Primo elemento corrispondente
// querySelectorAll("css selector") - Tutte le corrispondenze in una NodeList = array like object


const eth = document.querySelector("#eth");
eth.style.backgroundColor = "tomato";

const item = document.querySelector(".item");
// console.log(item.style.color = "red");
// in questo caso fa diventare rosso solo btc ossia il primo elemento corrispondente;

const lastitem = document.querySelector("li:last-child");
lastitem.style.backgroundColor = "blue";

// ora se li volessi tutti:
const list = document.querySelectorAll(".item");
console.log(list);

list.forEach(function (item){
    item.style.color = "orange";
});