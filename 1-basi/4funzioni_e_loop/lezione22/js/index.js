// function somma(a,b){
//     let risultato = a+b;
//     console.log(risultato);
// }

// somma(5,5);

// function somma(a,b){
//     let risultato = a+b;
//     return risultato;
// }
// // tutto cio che ćè dopo il return non viene eseguito 
// console.log(somma(5,5));
// ora somma viene considerato anche fuori dalla funzione 

// let risultato = somma(5, 9);
// console.log(risultato);
// e posso riutilizzare la variabile risultato perche fuori dalla funzione non esiste 

// ancora piu comodo sarebbe fare:
// function somma(a,b){
//     return a+b;
// }
//console.log(somma(5,9));
// let risultato = somma(5,9);
// console.log(risultato);



function convertmphtokmh(value){
    return value*1.609;
}

function convertkmhtoms(value){
    return value/3.6;
}

function convertmphtoms(value){
    let risultato; 
    risultato = convertmphtokmh(value);
    risultato = convertkmhtoms(risultato);
    return `${risultato}m/s`;

}

const conversione = convertmphtoms(500);
console.log(conversione); 




// function convertmphtoms(value){
//     let risultato = (value*1.609)/3.6;
//     return risultato;
// }

// const conversione = convertmphtoms(500);
// console.log(conversione); 

