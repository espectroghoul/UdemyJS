class Pessoa {
    constructor(nome, sobrenome) {
        this.nome = nome;
        this.sobrenome = sobrenome;
    }
    falar() {
        return `${this.nome} ${this.sobrenome} está falando`
    }
}

function Pessoa2(nome, sobrenome) {
    this.nome = nome;
    this.sobrenome = sobrenome;
}

Pessoa2.prototype.falar = function() {
    return (`${this.nome} ${this.sobrenome} está falando!`)
}


const falar = {
    falar: function() {
        return `${this.nome} ${this.sobrenome} está falando!`
    }
}
const pessoa3prototype = Object.assign({}, falar)
function Pessoa3(nome, sobrenome) {
    return Object.create(pessoa3prototype, {
        nome: {value:nome},
        sobrenome: {value:sobrenome}
    })
        
    
}


const p1 = new Pessoa('Aber','gater');
const p2 = new Pessoa2('Galber', 'actryz');
const p3 = Pessoa3('halter', 'bauter')
console.log(p1.falar())
console.log(p2.falar())
console.log(p3.falar())


