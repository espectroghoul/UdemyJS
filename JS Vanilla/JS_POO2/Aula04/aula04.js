// exemplo de como não declarar uma função para ser usada dentro de um objeto
// aponta para o objeto global
function teste(){
    console.log(this);
}
class ControleRemoto  {
    constructor(tv) {
        this.tv = tv;
        this.volume = 0;
        // exemplo de como não usar uma função em um objeto
        //é executado automaticamente quando a classe é instanciada não recom...
        teste();
    }

    aumentarVolume() {
        this.volume += 2;
    }
    diminuirVolume() {
        this.volume -= 2;
    }
    // metodo statico 
    // não consegue acessar metodos e atributos que estão no mesmo objeto
    // age como uma função independente
    // está função aponta para a class ao invés do objeto instanciado
    // this é usado automaticamente por isso não a necessidade de usa-lo aqui
    static Soma(x, y) {
        //console.log(this)
        return x + y;
    }
}

const controle1 = new ControleRemoto('LG');
controle1.aumentarVolume();
controle1.aumentarVolume();
controle1.aumentarVolume();
console.log(controle1);
//não precisa de objeto instanciado para poder chamar a função estatica
//ao invés disso você chama a propria classe como no exemplo abaixo
console.log(ControleRemoto.Soma(1,1));
