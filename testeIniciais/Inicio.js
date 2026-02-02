const bebida = {
  marca: "skol",
  tipo: "cerveja",
  estoque: 0,
  tags: ["cerveja", "bebida alcoolica"],
  addStock: function (quantidade) {
    this.estoque += quantidade;
  },
  save: function () {
    // salva no banco
  },
};

function Bebida(marca, tipo, estoque, tags) {
  this.marca = marca;
  this.tipo = tipo;
  this.estoque = estoque;
  this.tags = tags;
}

const kaiser = new Bebida("kaiser", "cerveja", 5, [
  "cerveja",
  "bebida alcoolica",
]);

console.log(kaiser);
