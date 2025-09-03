/**
 * Metodo call. Ci permette di ridefinire il constesto di 'this' e di invocare una funzione/metodo su un altro oggetto.
 * Apply. Molto simile a call, ma cambia la gestione degli argomenti.
 */

const daniel = {
  nome: "daniel",
  age: 21,
  saluto() {
    console.log(`Holaaaa, sono ${this.nome} e ho ${this.age} anni.`);
  },
};

const lucia = {
  nome: "lucia",
  age: 26,
};

function saluto(job, city) {
  console.log(`Holaaaa, sono ${this.nome} e ho ${this.age} anni. Lavoro come ${job} a ${city}.`);
}

const lavoro = [ "designer", "Milano" ];

saluto.call(lucia, "designer", "Milano");
// saluto.call(daniel, "developer", "Roma");
// saluto.call({ nome: "Sandro", age: 45 }, "manager", "Torino");
// daniel.saluto.call(lucia);

saluto.apply(lucia, ["designer", "Milano"]);