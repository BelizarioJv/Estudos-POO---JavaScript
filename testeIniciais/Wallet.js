class Wallet {
  #amount;
  #username;

  constructor() {
    this.#amount = 100.99 * 100; // multiplicando para ficar sem a vigula  = 10099
  }

  get amount() {
    return this.#amount / 100; //voltando a virgula para o valor
  }

  set username(newUsername) {
    if (typeof newUsername === "string") {
      this.#username = newUsername;
    } else {
      console.log("Dados invelidos");
    }
  }
}

const myWallet = new Wallet();
myWallet.username = "Joao";
console.log(myWallet.amount);
console.log(myWallet.username);
