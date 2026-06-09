function criarPessoa(nome, idade) {
    return { nome: nome, idade: idade}
}
console.log(criarPessoa("Luan", 34))

const criarPessoa2 = (nome, idade) => ({nome: nome, idade: idade});

console.log(criarPessoa2("Ana", 29))