/**
 * Il Prototype ci permette di definire dei metodi che vengono ereditati da tutte le istanze che creiamo
 * Questo ci permette di avere dei metodi in comune e di non inizializzarli per tutte le istanze
 * Esempio: Ora che sappiamo che gli Array hanno un loro costruttore, ci viene semplice capire da dove
 * arrivino i metodi: map, filter, forEach
 */


// function Account(name, balance)  {
//   this.name = name;
//   this.balance = balance;
//   this.deposit = function(amount) {
//     this.balance += amount;
//   };
//     this.showCredit = function() {
//     console.log(`${this.name} ha ${this.balance}$`);
//   };
// }
function Account(name, balance)  {
    this.name = name;
    this.balance = balance;
}


Account.prototype.deposit = function(amount) {
    this.balance += amount;
};
Account.prototype.showCredit = function() {
    console.log(`${this.name} ha ${this.balance}$`);
};

Account.prototype.bankName = "Banzo Bank";



const sara = new Account("sara", 1000);
const bob = new Account("bob", 300);
sara.deposit(500);
sara.deposit(10000);
sara.showCredit();
console.log(bob.bankName);
console.log(sara , bob);

