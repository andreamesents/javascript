// un altro data type object sono i set :

// const prova = [1, 2, 3, 4, 5, 6, 7, 8 ];
// console.log(prova);

const prova = [1, 2, 3, 4, 5, 5, 5, 5];
console.log(prova);
const esempio = new Set(prova);
console.log(esempio);
// possiamo controllare se un valore esiste:
console.log(esempio.has(5));

// oppure possiamo usare il metodo add per aggiungere un elemento all'interno del set:
esempio.add(45)
console.log(esempio);