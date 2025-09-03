/**
 * Metodo call. Ci permette di ridefinire il constesto di 'this' e di invocare una funzione/metodo su un altro oggetto.
 *
 */

const daniel = {
  nome: "daniel",
  age: 21,
  saluto() {
    console.log(`holaaaa, sono ${this.nome} e ho ${this.age} anni.`);
  },
}


const lucia = {
  nome: "lucia",
  age: 26,
};


// daniel.saluto(); 
// const saluto = daniel.saluto;
// lucia.saluto = saluto;
// lucia.saluto();

function saluto() {
  console.log(this);
  console.log(`holaaaa, sono ${this.nome} e ho ${this.age} anni.`);
}

saluto.call(lucia);
saluto.call(daniel);
saluto.call({ nome: "marco", age: 30 });


daniel.saluto.call(lucia);
