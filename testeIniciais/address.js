class address {
  constructor(street, number, city) {
    this.street = street;
    this.number = number;
    this.city = city;
  }
  fullAddress(street, number, city) {
    console.log(`${this.street} Numero : ${this.number} Cidade ${this.city}`);
  }
}

module.exports = address; //exportando a classe
