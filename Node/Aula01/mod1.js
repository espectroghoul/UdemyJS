const nome = 'Luiz';
const sobrenome = 'Miranda';

const falaNome = () => nome + ' ' + sobrenome;
// exports é um objeto dentro de module, quando você coloca module.exports.sobrenome = sobrenome
// você está criando uma chave com o nome de sobrenome e com o valor da variavel sobrenome declarada acima
// esse objeto de module tem como função permitir a exportação da variavel/função etc...
// module.exports.nome = nome;
// module.exports.sobrenome = sobrenome;
// module.exports.falaNome = falaNome;
// console.log(module.exports);

// maneira encurtada
exports.nome = nome;
exports.sobrenome = sobrenome;
exports.falaNome = falaNome;
//this aponta para module.exports
this.qualquerCoisa = 'O que eu quiser exportar';
console.log(exports);