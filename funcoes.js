const livros = require("./livros");

function cadastrarLivro(id, titulo, autor, ano) {
    livros.push({ id, titulo, autor, ano });
    console.log("Livro cadastrado com sucesso!");
}

function listarLivros() {
    console.log(livros);
}

function buscarLivro(id) {
    const livro = livros.find(l => l.id === id);

    if (livro) {
        console.log(livro);
    } else {
        console.log("Livro não encontrado.");
    }
}

function removerLivro(id) {
    const indice = livros.findIndex(l => l.id === id);

    if (indice !== -1) {
        livros.splice(indice, 1);
        console.log("Livro removido com sucesso!");
    } else {
        console.log("Livro não encontrado.");
    }
}

module.exports = {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
};