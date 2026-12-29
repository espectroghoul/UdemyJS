class ValidadorCpf {
    constructor(cpf) {
        this.cpf = cpf.replace(/\D+/g, '');
    }
    geraDigito(cpfParcial) {
        const cpfArray = Array.from(cpfParcial)
        let multiplicador = cpfParcial.length + 1;
        const somaDigito = cpfArray.reduce((acc, valorAtual)=> {
            acc += Number(valorAtual) * multiplicador;
            multiplicador--;
            return acc;
        }, 0)
        const digito = 11 - (somaDigito % 11)
        if(digito > 9) return 0;
        return digito;
    }
    validaCpf() {
        const cpfParcial = this.cpf.slice(0, -2);
        const digitosOriginais = this.cpf.slice(-2)
        const primeiroDigito = this.geraDigito(cpfParcial);
        const segundoDigito = this.geraDigito(cpfParcial + primeiroDigito);
        const digitosGerados = String(primeiroDigito) + String(segundoDigito);
        if(digitosOriginais === digitosGerados) return true
        return false
    }
}

const objCpf = new ValidadorCpf('705.484.450-52');
if(objCpf.validaCpf) {
    console.log('CPF Valido')
} else {
    console.log('CPF Inválido')
}
//console.log(objCpf.validaCpf());
//705.484.450-52 070.987.720-03