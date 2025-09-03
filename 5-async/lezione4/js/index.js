// Fare un zuppa
// Bollire Acqua 10 min
// Tagliare le Carote
// Buttare Carote per 5 minuti
// Tagliare le Cipolle
// Buttare Cipolle per 5 minuti

// Metodi Forniti da BROWSER non da Javscript
// @link - https://velog.io/@azurestefan/How-Javascript-works-Event-loop-Concurrency-Asynchronous-Callback-Callback-Queue-Blocking-etc

// const boilWater = (time) => {
//   console.log("bollendo");
//   return setTimeout(function () {
//     console.log("fatto");
//   }, time);
// };

// boilWater(5000);
// console.log("taglio le carote");
// boilWater(2000);
// console.log("taglio le cipolle");
// boilWater(2000);

// per evitare che tutto accade nello stesso tempo userò i set timeout:

// const makeZuppa = function(){
//   console.log("bollendo acqua");
//   setTimeout (function() {
//     console.log("acqua bolle");
//     console.log("buttiamo le carote");
//     setTimeout(()=>{
//       console.log("carote sono pronte");
//       console.log("butto cipolle")

//       setTimeout(function(){
//         console.log("zuppa è pronta")
//       }, 2000);
//     }, 2000)
//     // onslotchange.log("taglio cipolle");
//     console.log("taglio le cipolle");
//   },5000);
//   console.log("tagliamo le carote");
// };

// makeZuppa()

// const timer = (messaggio, time, callback) =>{
//   console.log(messaggio);
//   setTimeout(() => {
//     console.log("fatto");
//     if(callback) callback();
//   }, time);
// }

// timer("Inizio", 1000, () => {
//   timer("Continua", 2000, () => {
//     timer("Fine", 1000, () => {
//       console.log("Tutto completato!");
//     });
//   });
// });

// const colazione = (passo, time, callback) => {
//   console.log(passo);
//    setTimeout( () =>{
//     // console.log("fatto");
//     if(callback) callback();
//   }, time);


// };

// colazione("preparo il caffe", 2000, () =>{
//   colazione("tosto il pane", 1000, () => {
//     colazione("spalmo la marmellata", 1500, () => {
//       console.log("colazione pronta!");
//     })
//   })
// })


semaforo = (colore, time, callback) => {
  console.log(`il semaforo è ${colore}`);
  setTimeout(() => {

    if (callback) callback();
  }, time);

};

semaforo("rossso", 1000, () => {
  semaforo("giallo", 2000, () => {
    semaforo("verde", 1000, () => {
      console.log("puoi passare!");
    });
  });
});