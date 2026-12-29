// por algum motivo o código ainda funciona mesmo que você esteja tentando importar algo que não tem export
// quando chega no geraCPF ele dá erro de not found mas ele continua e faz o import que está no geraCPF
import GeraCPF from './modules/GeraCPF';
import './assets/css/style.css';
(function () {
    const gera = new GeraCPF();
    const cpfGerado = document.querySelector('.cpf-gerado');
    cpfGerado.innerHTML = gera.geraNovoCpf();
})();
