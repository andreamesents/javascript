//This Object - Rappresenta l'elemento su cui viene richiamato, non quello in cui viene definitio
// const vincenzo = {
//   nome: "Vincenzo",
//   cognome: "Rabbia",
//   saluto: function () {
//     console.log(`Holaaaa, sono Vincenzo`);
//   },
// };

// const stefania = {
//   nome: "Stefania",
//   cognome: "Mollica",
//   saluto: function () {
//     console.log(`Holaaaa, sono Stefania`);
//   },
// };

// usiamo il this copio e incollo quello sopra e cambio :

const vincenzo = {
  nome: "Vincenzo",
  cognome: "Rabbia",
  saluto: function () {
    console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
  },
};

const stefania = {
  nome: "Stefania",
  cognome: "Mollica",
  saluto: function (nome) {
    console.log(`Holaaaa ${nome}, sono ${this.nome} ${this.cognome}`);
  },
};

vincenzo.saluto();
stefania.saluto("marco");
