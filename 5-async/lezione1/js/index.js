// Javascript è un linguaggio Single Threaded e Syncrono


// console.log("apri il pacco");
// console.log("bolli acqua");
// console.log("scola la pasta");

function bolling(){
    for(let i = 0; i<100000; i++){
        console.log("bollendo");
    }
    console.log("fatto");
}

console.log("apri il pacco");
bolling();
console.log("scola la pasta");