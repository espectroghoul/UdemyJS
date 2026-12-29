// no caso do modulo ter apenas uma unica função você pode fazer como abaixo e,
// exportar apenas a função ao inves de retornar o objeto exports que contem a função
//dessa forma o exports deixa de ser um objeto e passa a ser apenas a função
//além de function você também consegue atribuir ao export um literal,variavel,class etc...
module.exports = function(x, y) {
    return x * y;
}
// retorna o exports tendo apenas um vetor com uma função dentro
//console.log(module);

// você consegue usar a função anonima aqui
console.log(module.exports(2, 2));