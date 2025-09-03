const nome = "andrea"; 
// nome = "mario";

// con  const la variabile non puo cambiare il suo valore 

// let persona = nome;
// persona = "gianni";

// console.log(nome, persona, array);

// consiglia sempre di usare un valore costante 
// cosi non ti preoccupi che il valore sia variato durante tutto il codice 

// in caso tu voglia cambiare il valore nel corso del progetto basta ritornare su e cambiare const con let rendendo cosi i nome variabile 

const array = [ 1, 2, 3];
array[3] = "banana";

let persona = nome;
persona = "gianni";

console.log(nome, persona, array);


// non posso riassegnare ad array di puntare ad un altro elemento, ma posso cambiare i contenuti nell'oggetto di memoria nell'array 
