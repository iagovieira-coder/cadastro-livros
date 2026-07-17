const {
    cadastrarLivro,
    listarLivros,
    buscarLivro,
    removerLivro
} = require("./funcoes");

// Cadastro de livros
cadastrarLivro(1, "Dom Casmurro", "Machado de Assis", 1899);
cadastrarLivro(2, "O Hobbit", "J.R.R. Tolkien", 1937);

// Listagem
console.log("=== Lista de Livros ===");
listarLivros();

// Busca
console.log("=== Busca por ID 1 ===");
buscarLivro(1);

// Remoção
console.log("=== Removendo ID 2 ===");
removerLivro(2);

// Lista final
console.log("=== Lista Atualizada ===");
listarLivros();