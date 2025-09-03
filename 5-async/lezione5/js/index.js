// Fare un zuppa
// Bollire Acqua 10 min
// Tagliare le Carote
// Buttare Carote per 5 minuti
// Tagliare le Cipolle
// Buttare Cipolle per 5 minuti

//Promises - Pending, Resolved, Rejected
// then & cacth methods


// const promise = new Promise((resolve, reject) => {
//   let value = "test";
//   // let value
//   if(value){
//     resolve(value)
//   }else{
//     reject("c'è stato un problema")
//   }
  
// });

// console.log(promise)

// promise.then(function (result){
//   console.log(result);
//   // console.log("tutto ok");

// })

// promise.catch((err) => console.log(err));



const boilWater = function () {
  return new Promise( (resolve, reject) => {
    setTimeout(function () {
      console.log("acqua bollita");
      resolve();
    }, 5000);

  })
  }

const makeCarote = function () {
  return new Promise( (resolve, reject) => {
    setTimeout(function () {
      console.log("carote pronte");
      resolve();
    }, 5000);

  })
  }


const makeCipolle = function () {
  return new Promise( (resolve, reject) => {
    setTimeout(function () {
      console.log("zuppa pronta ");
      resolve();
    }, 5000);

  })
  }


const promiseZuppa = function () {
  boilWater().then(makeCarote).then(makeCipolle)
};

promiseZuppa();













// const makeZuppa = function () {
//   console.log("bollendo acqua");
//   setTimeout(function () {
//     console.log("finito bollire acqua");
//     console.log("taglio carote");

//     setTimeout(() => {
//       console.log("finito di bollire carote");
//       console.log("taglio le cipolle");

//       setTimeout(function () {
//         console.log("zuppa pronta");
//       }, 2000);
//     }, 2000);
//   }, 5000);
// };
