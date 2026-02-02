class Bebida {
  constructor(marca, estoque) {
    ((this.marca = marca), (this.estoque = estoque));
  }

  colocarEstoque(quantidade) {
    this.estoque += quantidade;
  }
}

const coca = new Bebida("Coca-Cola", 12);

console.log(coca);
coca.colocarEstoque(24);
console.log(coca);
