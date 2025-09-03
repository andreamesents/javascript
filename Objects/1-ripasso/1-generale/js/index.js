//Le principali caratteristiche di un oggetto.
const vincenzo = {
  nome: "Vincenzo",
  cognome: "Rabbia",
  parenti: {
    genitori: [
      {
        nome: "Elena",
        cognome: "Malizia",
      },
      {
        nome: "Patrizio",
        cognome: "Rabbia",
      },
    ],
    sorelle: [
      {
        nome: "Vanessa",
        cognome: "Rabbia",
      },
    ],
  },
  saluto : function (nome) {
    console.log(`ciao sono ${nome}`);
},
  "numero-di-telefono": 33333333333,
};

vincenzo.saluto(vincenzo.nome);
console.log(vincenzo.nome);
console.log(vincenzo["numero-di-telefono"]);
console.log(vincenzo.cognome);

