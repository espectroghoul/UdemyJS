class ValidaFormulario {
  constructor() {
    this.formulario = document.querySelector('.formulario');
    // aqui está chamando a função evento, dessa forma quando o classe for instanciada ela automaticamente chama esse função
    // só é possivel chamar a função nessa parte do objeto, ou dentro de outra função
    this.eventos();
  }

  eventos() {
    //aciona a função quando o botão submit do formulario é pressionado 
    // aqui é usado arrow function para que o this continue sendo o objeto
    // da classe, caso o contrario ele pode virar document ou window
    this.formulario.addEventListener('submit', e => {
      this.handleSubmit(e);
    });
  }
  handleSubmit(e) {
    // bloqueia o comportamento padrão do formulario de querer recarregar a pagina quando aperta em enviar
    // também serve para bloquear o envio dos dados do formulario
    e.preventDefault();
    const camposValidos = this.camposSaoValidos();
    const senhasValidas = this.senhasSaoValidas();

    if(camposValidos && senhasValidas) {
      alert('Formulário enviado.');
      // faz o submit manualmente 
      this.formulario.submit();
    }
  }

  senhasSaoValidas() {
    let valid = true;

    const senha = this.formulario.querySelector('.senha');
    const repetirSenha = this.formulario.querySelector('.repetir-senha');

    if(senha.value !== repetirSenha.value) {
      valid = false;
      this.criaErro(senha, 'Campos senha e repetir senha precisar ser iguais.');
      this.criaErro(repetirSenha, 'Campos senha e repetir senha precisar ser iguais.');
    }

    if(senha.value.length < 6 || senha.value.length > 12) {
      valid = false;
      this.criaErro(senha, 'Senha precisa estar entre 6 e 12 caracteres.');
    }

    return valid;
  }

  camposSaoValidos() {
    let valid = true;
    // percorre todos os elementos com a classe .error-text 
    // que estão dentro do formulario e os remove
    for(let errorText of this.formulario.querySelectorAll('.error-text')) {
      errorText.remove();
    }

    for(let campo of this.formulario.querySelectorAll('.validar')) {
      // previousElementSibling pega o elemento anterior ao campo(input),
      // que nesse caso é o innerText do label
      const label = campo.previousElementSibling.innerText;

      if(!campo.value) {
        this.criaErro(campo, `Campo "${label}" não pode estar em branco.`);
        valid = false;
      }

      if(campo.classList.contains('cpf')) {
        if(!this.validaCPF(campo)) valid = false;
      }

      if(campo.classList.contains('usuario')) {
        if(!this.validaUsuario(campo)) valid = false;
      }

    }

    return valid;
  }

  validaUsuario(campo) {
    const usuario = campo.value;
    let valid = true;

    if(usuario.length < 3 || usuario.length > 12) {
      this.criaErro(campo, 'Usuário precisa ter entre 3 e 12 caracteres.');
      valid = false;
    }
    // se usuario não conter se não conter letras maiusculas ou minusculas e/ou numeros
    // apresenta erro
    if(!usuario.match(/^[a-zA-Z0-9]+$/g)) {
      this.criaErro(campo, 'Nome de usuário precisar conter apenas letras e/ou números.');
      valid = false;
    }

    return valid;
  }

  validaCPF(campo) {
    // parece que por as duas classes estarem sendo chamadas no html,
    // elas conseguem ter visão uma da outra
    const cpf = new ValidaCPF(campo.value);

    if(!cpf.valida()) {
      this.criaErro(campo, 'CPF inválido.');
      return false;
    }

    return true;
  }

  criaErro(campo, msg) {
    const div = document.createElement('div');
    //innerHTML para permitir tanto numero quando texto
    div.innerHTML = msg;
    div.classList.add('error-text');
    // o que é insertAdjacentElement
    campo.insertAdjacentElement('afterend', div);
  }
}

const valida = new ValidaFormulario();
