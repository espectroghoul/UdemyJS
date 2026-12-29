//importa a variavel nome declarando ela com o nome de nome2
//import {nome2, sobrenome, idade, soma, Pessoa} from './modulo1';
//import {nome as nome2, sobrenome as seila, idade, soma} from './modulo1';
//import * as MeuModulo from './modulo1'
//console.log(MeuModulo);
//const nome = 'João';
//console.log(nome2, sobrenome, idade,);
//console.log(nome, nome2, seila, idade,);
//console.log(soma(5, 2));
//const p1 = new Pessoa('Luiz', 'Otávio');
//console.log(p1);
//quando o você faz o import dessa maneira, você pega por padrão o default
//import qualquerNome from './modulo1';
//dessa forma você conseguir import o default e o resto das coisas no modulo
// default pode ser importado com qualquer nome
//import multiplica, {nome, sobrenome, idade, soma} from './modulo1';
//console.log(qualquerNome(5, 23));
//console.log(multiplica(100, 2));
import Pessoa, {nome, sobrenome} from './modulo1';
const p1 = new Pessoa(nome, sobrenome);
console.log(p1);