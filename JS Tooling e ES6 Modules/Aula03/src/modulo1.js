
// realiza o export dessa linha
//export const nome = 'Luiz';
//export const sobrenome = 'Otavio';
//export const idade = 30;
 const nome = 'Luiz';
 const sobrenome = 'Otavio';
 const idade = 30;
//cada modulo só pode ter um default
 function soma(x, y) {
    return x + y;
}

 export default class Pessoa {
    constructor(nome, sobrenome) {
        this.nome = nome;
        this.sobrenome = sobrenome;
    }
}
//export default (x, y) => x * y;


//só se tem acesso a algo daqui através do export/import
//export {nome, sobrenome, idade, soma}
//export {nome as nome2, sobrenome, idade, soma}
export { nome, sobrenome, idade, soma};