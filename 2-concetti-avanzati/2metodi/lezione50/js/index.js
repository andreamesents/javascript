// Date
// Oggetto che permette di lavorare con le date

const mesi = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const giorni = [
  "Domenica",
  "Lunedì",
  "Martedì",
  "Mercoledì",
  "Giovedì",
  "Venderdì",
  "Sabato",
];


const data = new Date("07/21/2021");
console.log(data);

console.log(mesi[data.getMonth()])