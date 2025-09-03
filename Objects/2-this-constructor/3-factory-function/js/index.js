// const vincenzo = {
//   nome: "Vincenzo",
//   cognome: "Rabbia",
//   saluto: function () {
//     console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
//   },
// };

// const stefania = {
//   nome: "Stefania",
//   cognome: "Mollica",
//   saluto: function () {
//     console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
//   },
// };


// proviamo cosi:

function createPerson(nome, cognome) {
  return {
    nome: nome,
    cognome: cognome, 
    saluto: function () {
      console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
    },
  }
}

const stefania = createPerson("Stefania", "Mollica");
const vincenzo = createPerson("Vincenzo", "Rabbia");


stefania.saluto();
vincenzo.saluto();
