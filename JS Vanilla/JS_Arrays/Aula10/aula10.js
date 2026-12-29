const pessoa = {
    nome: 'Kaiz',
    sobrenome: 'Mopre',
    idade: 78,
    endereco: {
        rua: 'Av Brasil',
        numero: 320
    }
};
//atribuição via desestruturalização, você usa o nome da chave para ter acesso ao valor correspondente
// const { nome, sobrenome, idade } = pessoa;
//dessa forma você consegue nomear uma variavel para guardar o valor
//quando não há valor na chave você pode atribuir por aqui,isso afeta o objeto original
//const { nome: teste = '', sobrenome, idade } = pessoa;
//console.log(teste,sobrenome);

//const {endereco: {rua: r = '123', numero: n}, endereco} = pessoa;
const {nome, ...resto} = pessoa
console.log(resto)