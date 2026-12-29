// const multiplicacao = require('./mod');
// console.log(multiplicacao(2, 2));
//mostra o caminho até o arquivo atual incluindo o nome do arquivo
//console.log(__filename);
//mostra o caminho até a pasta atual
//console.log(__dirname);
const path = require('path');
//console.log(__dirname);
console.log(path.resolve('..', '..', 'Projeto'))
