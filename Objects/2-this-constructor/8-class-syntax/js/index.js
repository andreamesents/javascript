
class Account {
  constructor(nome, balance) {
    this.nome = nome;
    this.balance = balance;
  }
  bankName = "Banzo Bank";
  deposit(amount) {
    this.balance += amount;
  }

  showCredit() {
    console.log(`${this.nome} ha ${this.balance}$`);
  }
}

const gianni = new Account("gianni" , 888);
gianni.deposit(100);
gianni.showCredit();
console.log(gianni);




// class Account {
//     constructor(name = name, balance ){
//         this.name = name;
//         this.balance = balance;
//     }
//     bankName = "banzo bank";
//     deposit(amount) {
//         this.balance += amount;

//     }
//     showCredit() {
//         console.log(`${this.name} ha ${this.balance}$`);
//     }
// }
