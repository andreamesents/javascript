let array = ["valore1", "valore2", true, undefined, null, 5];

const cane1 = "Bobby";
const cane2 = "Jack";
const cane3 = "Joy";
const cane4 = "Maggie";

let cani = [cane1, cane2, cane3, cane4];
// console.log(cani);

// ogni elemento all'interno del arrey è costituito da un indice, quindi posso selezionare specificatamente chi voglio:
console.log(cani[1]);

let canePreferito = cani[2];
console.log(canePreferito);

// posso anche modificare la mia lista;
cani[0] = "pietro" 
console.log(cani);