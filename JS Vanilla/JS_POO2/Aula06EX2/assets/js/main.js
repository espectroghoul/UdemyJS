// quando você instancia a classe o construtor dela é executado automaticamente, e nesse caso o construtor tem dentro o chamado da função this.evento();
// o que faz com que this.evento seja executado assim que o objeto é instanciado

const { createElement } = require("react");

// na ultima linha do html você chama esse código que define e instancia o objeto o objeto executa o construtor e o mesmo executa o this.evento
class ValidaFormulario {
  constructor() {
    this.formulario = document.querySelector('.formulario');
    // poderia ser chamado fora do objeto, mas como é algo que a execução é obrigatoria nesse caso, 
    // então ele é chamado aqui para que a execução já seja feita na instanciação
    this.evento();
  }

  evento() {
    this.formulario.addEventListener('submit', e => {
      e.preventDefault();
      const div = createElement('div');
      for (let campo of this.formulario.querySelectorAll('.validar')) {
        
      }
    })
  }
}

const valida = new ValidaFormulario();