class automovel {
  // classe super class
  constructor(nome, tipo, marca, preco) {
    this.nome = nome;
    this.tipo = tipo;
    this.marca = marca;
    this.preco = preco;
  }

  LigarAutomovel() {
    console.log(`O automovel ${this.nome} esta ligando....Ligado!`);
  }
}

class motocicleta extends automovel {
  // extends quer dizer que motocicleta intancia/herda a classe automovel
  constructor(nome, tipo, marca, preco, cor) {
    super(nome, tipo, marca, preco, cor); // super para quando alem  das atributos que herdou vai adicionar mais uns , polimorfismo
    this.cor;
  }
  LigarAutomovel() {
    console.log(`a moto ${this.nome} esta buzinando...bibibibibiibib`); // quem herda tbm pode ter um metodo proprio , polimorfismo
  }
}

const gol = new automovel("gol", "carro", "volkswagen", "42000");
gol.LigarAutomovel();

const titan160 = new motocicleta(
  "Titan 160",
  "moto",
  "honda",
  "22000",
  "vinho",
);

titan160.LigarAutomovel();
console.log(motocicleta instanceof automovel); // instanceof verifica se uma classe intancia a outra da pra ver se um obejto e uma instancia de uma classe
