const botao = document.querySelector('#envBotao');
const adcNumber = document.querySelector('#chkAdcNumber');
const adcMaiuscula = document.querySelector('#chkAdcMaiusculas');
const adcMinuscula = document.querySelector('#chkAdcMinusculas');
const adcSimbolo = document.querySelector('#chkAdcSimbolos');
const senhaGerada = document.querySelector('.senhaGerada');
botao.addEventListener('click', e=> {
    e.preventDefault();
    let caracteres = '';
    let resultado = '';
    const tamanho = document.querySelector('#tamanho').value;
    if (adcNumber.checked){
        caracteres+= '0123456789';
    }
    if(adcMaiuscula.checked) {
        caracteres+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    }
    if(adcMinuscula.checked) {
        caracteres+='abcdefghijklmnopqrstuvwxyz';
    }
    if(adcSimbolo.checked) {
        caracteres+='/!@#$%&*?+=-^<>()';
    }
    for(let i = 0; i < tamanho; i++) {
        let indiceAleatorio = Math.floor(Math.random() * caracteres.length)
        resultado+= caracteres[indiceAleatorio];
    }
    senhaGerada.textContent = resultado;
})
