// retorna tudo que está dentro do objeto exports dentro do modulo
// const mod1 = require('./mod1');
// console.log(mod1.falaNome());

// //aqui importamos só a função falaNome do modulo
// const falaNome = require('./mod1').falaNome;
// console.log(falaNome());

//como se trata de um objeto você pode usar desestruturalização
// const { nome, sobrenome, falaNome } = require('./mod1');
// console.log(nome, sobrenome, falaNome());

/*existem os modulos que você cria e precisa escrever o caminho até ele
e existem os modulos que você baixa com o npm
nesse caso você somente escreve o que você quer do node igual o exemplo abaixo
também é preciso usar o npm para baixar o que você está requerendo*/
//path vem por padrão quando você instala o npm
const path = require('path');
const axios = require('axios');
//aqui ele está fazendo destructuring para pegar apenas o valor que está armazenado na chave de nome Pessoa do exports
const { Pessoa } = require('./mod2');
// const p1 = new Pessoa('Luiz');
// console.log(p1);
//infelizmente esse endereço não existe mais :(
// axios('https://www.otaviomiranda.com.br/files/json/pessoas.json')
// .then(response => console.log(response.data))
// .catch(e => console.log(e));
const p1 = new Pessoa('Jão');
console.log(p1);
