/**
 * new keyword:
 * 1 Crea un nuovo oggetto,
 * 2 Fa puntare "this" all'oggetto che viene creato e non a window
 * 3 Ritorna il nuovo oggetto
 */

// function createPerson(name, surname) {
//   return {
//     nome: name,
//     cognome: surname,
//     saluto: function () {
//       console.log(`Holaaaa, sono ${this.nome} ${this.cognome}`);
//     },
//   };
// }

// ho commentato la factory function perche' ora usiamo la constructor function:

function Person (nome, cognome) {
  this.nome = nome;
  this.cognome = cognome;
  this.saluto = function () {
    console.log(`Holaaaa, sono ${this.nome} ${this.cognome} e amo js`);
  }
}

const vincenzo = new Person ('vincenzo', 'rabbia');
console.log(vincenzo);

const stefania = new Person ('stefania', 'mollica');
console.log(stefania);

