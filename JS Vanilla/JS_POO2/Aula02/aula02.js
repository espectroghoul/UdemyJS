//declarado do lado de fora para que a pessoa não consiga acessar ele por dentro do objeto, pois ele não foi definido lá dentro, ele só é chamado lá
//se a pessoa acessar a variavel do lado de fora só vai obter o symbol que vai ser usado de chave mas não obtera o valor
//dessa forma o unico jeito de acessar é pelo getter e setter de forma alguma a pessoa consegue acessar a chave para obter o seu valor e modifica-lo
//this[_velocidade] = 0 [_velocidadade] é uma chave que tem como nome o symbol e não pode ser alterada e recebe como seu value o valor de 0
//this[_velocidade] está entre colchetes para não provocar um loop com a função set
const _velocidade = Symbol('velocidade');
class Carro {
    constructor(nome) {
        this.nome = nome;
        this[_velocidade] = 0
    }

    set velocidade(valor) {
        console.log('Setter');
        if(typeof valor !== 'number') return;
        if(valor >= 100 || valor <= 0) return;
        this[_velocidade] = valor;
    }

    get velocidade() {
        console.log('Getter');
        return this[_velocidade];
    }

    acelerar() {
        if(this[_velocidade] >= 100) return;
        this[_velocidade]++;
        
    }

    freiar() {
        if(this[_velocidade] <= 0) return;
        this[_velocidade]--;
    }
}
const c1 = new Carro('Fusca')

// for(let i = 0; i <= 200; i++) {
//     c1.acelerar();
// }
//c1.velocidade = 200;
console.log(c1.velocidade);