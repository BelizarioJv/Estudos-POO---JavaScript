const Author = require("./Author");

const joao = new Author("Joao V");

const post = joao.writePost("Titulo Post", "Qualquer coisa");

post.addComment("Felipe", "Muito bom");
post.addComment("Lucas", "Ok");

console.log(joao);
console.log(post);
