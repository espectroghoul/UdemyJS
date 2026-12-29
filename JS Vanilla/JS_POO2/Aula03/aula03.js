//é possivel fazer um extend de uma classe que já tem extends, mas é preciso cuidado com acoplamento
class DispositivoEletronico {
    constructor(nome) {
        this.nome = nome;
        // atributo é alterado apenas por metodos por isso não entre como parametro do construtor
        this.ligado = false;
    }

    ligar() {
        if(this.ligado) {
            console.log(this.nome + ' Já ligado');
            return;
        }
        this.ligado = true;
    }
    desligar(){
        if(!this.ligado) {
            console.log(this.nome + ' Já Desligado');
            return;
        }
        this.ligado = false;
    }
}
class Smartphone extends DispositivoEletronico {
    constructor(nome, cor, modelo) {
        // se não usar o super o construtor daqui não consegue receber o parametro 
        // para a chave que herdou da classe pai
        // executa todo o código do construtor da classe pai
        super(nome); 
        this.cor = cor;
        this.modelo = modelo
    }
}

class Tablet extends DispositivoEletronico {
    constructor(nome, temWifi) {
        super(nome);
        this.temWifi = temWifi;
    }
    ligar() {
        console.log('Você alterou o metodo ligar() apenas nessa classe filha')
    }
    // metodo que só existe no tablete
    falaOi() {
        console.log('Oi')
    }
}
const s1 = new Smartphone('Samsung', 'Preto', 'Galaxy S10');
console.log(s1);

const t1 = new Tablet('IPad', true);
t1.ligar();
t1.ligar();
t1.falaOi();
//console.log(t1.ligado); consegue acessar o atributo ligado da classe pai
// const d1 = new DispositivoEletronico('Smartphone');
// d1.ligar();
// d1.desligar();
// console.log(d1);