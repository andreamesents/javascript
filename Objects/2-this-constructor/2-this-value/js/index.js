/*
 * This Object - Rappresenta l'elemento su cui viene richiamato, non quello in cui viene definitio
 * Quindi fa sempre rifarimento al elemento a sinistra del . su cui viene chiamato
 */
const vincenzo = {
  nome: "Vincenzo",
  cognome: "Rabbia",
  saluto : saluto,
  // saluto: function () {
  //   console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
  // },
};

const stefania = {
  nome: "Stefania",
  cognome: "Mollica",
  saluto: saluto,
  // saluto: function () {
  //   console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
  // },
};

function saluto() {
  console.log(`holaaaa, sono ${this.nome} ${this.cognome}`);
}


stefania.saluto();
vincenzo.saluto();






// stefania.saluto();
// vincenzo.saluto();

// function workWithThis() {
//   console.log(this);
 
//   return this;
// }
// workWithThis();
// console.log(workWithThis() === window);

// const btn = document.getElementById("btn");
// btn.addEventListener("click", workWithThis); 
