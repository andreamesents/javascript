const persona = {
    nome:"andrea",
    cognome:"mesentsev",
    age:25,
    "si sposa": false, 
    isRetired(age){
        return age > 60
    },
};
console.log(persona);

// const figli =[
//     {
//     nome:"tatiana",
//     age:28,
//     },
//     {
//         nome:anastasia,
//         age:13,

//     },
// ]

// persona.figli = figli;
console.log(persona["si sposa"]);
console.log(persona.isRetired(persona.age))