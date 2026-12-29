class Pessoa {
    constructor(nome) {
        this.nome = nome;
    }
}

//exports.Pessoa = Pessoa;

//se por acaso você quiser exportar varias coisas você faria dessa forma
const nome = 'Luiz'
const sobrenome = 'Miranda'

//não pode ser abreviado para exports = {}etc...
module.exports = {
    nome, sobrenome, Pessoa
}