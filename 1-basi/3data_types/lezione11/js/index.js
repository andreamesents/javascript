// concatenazione delle stringhe:

const nome = "andrea";
const cognome = "mesentsev";

const nomeCompleto = nome + cognome;
// oppure const nomeCompleto = nome + " " + cognome;
// avrò lo spazio; 

console.log(nomeCompleto);

console.log("ciao il tuo nome completo è :"+ " " + nomeCompleto + ".");


// template literal string: 
// bisogna rimappare la tastiera 

// const templateLiteral = 'ciao sono una stringa';
// console.log(templateLiteral);


const escape = "ciao sono sull' \n albero";
console.log(escape);

const templateLiteral = ` ciao, il tuo nome completo è : ${nome} ${cognome}.`;
console.log(templateLiteral);