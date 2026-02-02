const address = require("./address"); // associaçao classe address
class User {
  #password;
  #balance = 0; //declarar os atributos que vao ser encapsulado
  constructor(fullName, email, password, street, number, city) {
    this.fullName = fullName;
    this.email = email;
    this.#password = password; // encapsulamento
    this.address = new address(street, number, city); // assossiando dessa forma todo cliente tem q ter um endereço
  }

  getBalance(email, passoword) {
    if (this.#loginUser(email, passoword)) {
      // abstraçao de metodo privado
      return this.#balance;
    } else {
      return null;
    }
  }

  #loginUser(email, passoword) {
    // metodo privado , abstraçao
    if (email != this.email || passoword != this.#password) {
      console.log("A senha e o email nao conhecidem");
    } else {
      console.log(`Bem vindo ${this.fullName}`);
    }
  }
}

const joao = new User(
  "joao",
  "joao@email.com",
  "1234",
  "rua pedra do rio",
  "205",
  "Belo horizonte",
);
console.log(joao);
joao.loginUser("joao@email.com", "1234");
console.log(joao.address.fullAddress());
