// const nome = "andrea" 
// const age = 15

// if (age >= 18 && nome === "andrea") {
//     console.log("birra");
// }else{
//     console.log("succo");
// }


const maggiorenne = function (age){
    console.log("controllo eta");
    return age >= 18;

}
const isProprietario = (nome) => {
  console.log("Controllo Nome");
  return nome === "andrea";
}

const nome = "andrea" 
const age = 15

if (maggiorenne(age) || isProprietario(nome)){
    console.log("birra");
}else{
    console.log("succo");   
}

