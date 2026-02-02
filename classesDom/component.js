export class Component {
  #element = null; //encapsulamento do elemento

  constructor(tag, parent, options) {
    // pegando dados de qual o elemento HTMl a ser criado , Tag = elemento , Parent = o elemento pai q vai anexar o elemento e options = atributos q vai adicionadr no elemento(placeholder,classe)
    this.tag = tag;
    this.parent = parent;
    this.options = options;
    this.build();
  }

  getElement() {
    return this.#element; // getter
  }

  build() {
    this.#element = document.createElement(this.tag);
    Object.assign(this.#element, this.options);
    return this; // construindo o elento aceesando o dom e atribuindo
  }

  render() {
    if (this.parent instanceof Component) {
      this.parent.getElement().append(this.#element);
    } else {
      document.querySelector(this.parent).append(this.#element); // pegando o dom e rederizando o elemento criado na tela
    }
  }
}
