class Product {
  constructor(name, description, price) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.inStock = 0;
  }

  AddToStock(quantinity) {
    this.inStock += quantinity;
  }

  calculateDiscount(discount) {
    return this.price * ((100 - discount) / 100); // calculo para chegar no desconto , no caso se fosse 10% , ia ser 100 - 10 = 90 /100 = 0,9 * price
  }
}

const tela = new Product("monitor AOC", "Monitor gamer", 650.0, 1);
console.log(tela);
tela.AddToStock(3);
console.log(tela);
const priceWithDiscount = tela.calculateDiscount(10);
console.log(tela);
