const path = require('path');
const caminhoArquivo = path.resolve(__dirname, 'teste.json');
const escreve = require('./modules/escrever');
const ler = require('./modules/ler');
// const pessoas = [
//     {nome: 'Joar'},
//     {nome: 'Manie'},
//     {nome: 'Eduardo'},
//     {nome: 'Luiz'},
// ];
//cria uma string que contem um json
//o terceiro parametro é a quantidade de indentações
//segundo parametro é um filter, não foi explicado como funciona
// const json = JSON.stringify(pessoas,'', 2);
// escreve(caminhoArquivo, json)

async function leArquivo(caminho) {
    const dados = await ler(caminho);
    renderizaDados(dados);
}

function renderizaDados(dados) {
    dados = JSON.parse(dados);
    dados.forEach(val => console.log(val));
}

leArquivo(caminhoArquivo);


//const dadosArquivo = leArquivo(caminhoArquivo)
//.then(dados => console.log(dados));
