//get e set não é obrigatorio mas é uma boa prática além de melhorar a 
//compatibilidade do seu código com outros softwares e ser mais seguro por conta das validações
class Pessoa {
    constructor(nome, sobrenome) {
        this.nome = nome;
        this.sobrenome = sobrenome
    }

    get nomeCompleto() {
        return this.nome + ' ' + this.sobrenome;
    }

    set nomeCompleto(valor) {
        valor = valor.split(' ');// transforma em um vetor e separa em indice onde houver espaço
        this.nome = valor.shift();//retira o primeiro elemento do vetor e armazena em this.nome
        this.sobrenome = valor.join(' ');//pega o que sobrou do vetor e junta em uma unica string separada por espaço
    }
}

const p1 = new Pessoa('Hunberto', 'Martins');
p1.nomeCompleto = 'Renato Hunberto Silva'
console.log(p1.nomeCompleto);
console.log(p1.nome)
console.log(p1.sobrenome);