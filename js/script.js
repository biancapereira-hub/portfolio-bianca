/* ============================================
   SCRIPT PRINCIPAL DO PORTFÓLIO
   Controla: menu responsivo, navegação ativa,
   alternância de tema, validação e envio do
   formulário de contato.
   ============================================ */

// Aguarda o carregamento completo do DOM antes de executar o script
document.addEventListener('DOMContentLoaded', function () {

  /* ============================================
     1. MENU RESPONSIVO (Hambúrguer)
     Abre e fecha o menu lateral em telas móveis
     ============================================ */
  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  var navLinks = document.querySelectorAll('.nav-link');

  // Alterna a visibilidade do menu ao clicar no botão hambúrguer
  menuToggle.addEventListener('click', function () {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('aberto');
  });

  // Fecha o menu ao clicar em qualquer link de navegação (mobile)
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('aberto');
    });
  });


  /* ============================================
     2. NAVEGAÇÃO ATIVA
     Destaca o link do menu correspondente à
     seção atualmente visível na tela
     ============================================ */
  var secoes = document.querySelectorAll('.section');

  // Monitora o scroll para atualizar o link ativo do menu
  window.addEventListener('scroll', function () {
    var scrollAtual = window.scrollY + 150; // Offset para compensar o header fixo

    secoes.forEach(function (secao) {
      var topoSecao = secao.offsetTop;
      var alturaSecao = secao.offsetHeight;
      var idSecao = secao.getAttribute('id');

      // Verifica se o scroll está dentro dos limites da seção
      if (scrollAtual >= topoSecao && scrollAtual < topoSecao + alturaSecao) {
        // Remove a classe 'active' de todos os links
        navLinks.forEach(function (link) {
          link.classList.remove('active');
        });

        // Adiciona a classe 'active' ao link correspondente
        var linkAtivo = document.querySelector('.nav-link[href="#' + idSecao + '"]');
        if (linkAtivo) {
          linkAtivo.classList.add('active');
        }
      }
    });
  });


  /* ============================================
     3. ALTERNÂNCIA DE TEMA (Claro / Escuro)
     Altera as variáveis CSS do body para mudar
     todas as cores do site dinamicamente
     ============================================ */
  var themeToggle = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');
  var body = document.body;

  // Verifica se o usuário já tinha um tema salvo no localStorage
  var temaSalvo = localStorage.getItem('tema');
  if (temaSalvo === 'escuro') {
    body.classList.add('tema-escuro');
    themeIcon.innerHTML = '&#9788;'; // Ícone de sol para indicar que pode voltar ao claro
  }

  // Alterna o tema ao clicar no botão
  themeToggle.addEventListener('click', function () {
    body.classList.toggle('tema-escuro');

    // Atualiza o ícone e salva a preferência no localStorage
    if (body.classList.contains('tema-escuro')) {
      themeIcon.innerHTML = '&#9788;'; // Sol (indica: clique para tema claro)
      localStorage.setItem('tema', 'escuro');
    } else {
      themeIcon.innerHTML = '&#9790;'; // Lua (indica: clique para tema escuro)
      localStorage.setItem('tema', 'claro');
    }
  });


  /* ============================================
     4. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     Valida os campos antes do envio e exibe
     mensagens de erro ou sucesso
     ============================================ */
  var formContato = document.getElementById('formContato');
  var inputNome = document.getElementById('nome');
  var inputEmail = document.getElementById('email');
  var inputMensagem = document.getElementById('mensagem');
  var erroNome = document.getElementById('erroNome');
  var erroEmail = document.getElementById('erroEmail');
  var erroMensagem = document.getElementById('erroMensagem');
  var modalOverlay = document.getElementById('modalOverlay');
  var btnFecharModal = document.getElementById('btnFecharModal');

  // Expressão regular para validar formato de e-mail (usuario@dominio.com)
  var regexEmail = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

  // Intercepta o envio do formulário para validação customizada
  formContato.addEventListener('submit', function (evento) {
    evento.preventDefault(); // Impede o envio padrão do formulário

    var formularioValido = true;

    // Limpa mensagens de erro anteriores
    limparErros();

    // --- Validação do campo Nome ---
    if (inputNome.value.trim() === '') {
      mostrarErro(inputNome, erroNome, 'Por favor, informe seu nome.');
      formularioValido = false;
    }

    // --- Validação do campo E-mail ---
    if (inputEmail.value.trim() === '') {
      mostrarErro(inputEmail, erroEmail, 'Por favor, informe seu e-mail.');
      formularioValido = false;
    } else if (!regexEmail.test(inputEmail.value.trim())) {
      // Verifica se o e-mail possui formato válido
      mostrarErro(inputEmail, erroEmail, 'Por favor, informe um e-mail válido. Ex: usuario@dominio.com');
      formularioValido = false;
    }

    // --- Validação do campo Mensagem ---
    if (inputMensagem.value.trim() === '') {
      mostrarErro(inputMensagem, erroMensagem, 'Por favor, escreva sua mensagem.');
      formularioValido = false;
    }

    // Se todos os campos estão válidos, simula o envio
    if (formularioValido) {
      simularEnvio();
    }
  });

  /**
   * Exibe mensagem de erro abaixo de um campo específico
   * e adiciona borda vermelha ao input.
   * @param {HTMLElement} input - O campo de entrada
   * @param {HTMLElement} erroElement - O span de mensagem de erro
   * @param {string} mensagem - Texto da mensagem de erro
   */
  function mostrarErro(input, erroElement, mensagem) {
    input.classList.add('input-erro');
    erroElement.textContent = mensagem;
  }

  /**
   * Limpa todas as mensagens de erro e
   * remove as bordas vermelhas dos campos.
   */
  function limparErros() {
    var inputs = [inputNome, inputEmail, inputMensagem];
    var erros = [erroNome, erroEmail, erroMensagem];

    inputs.forEach(function (input) {
      input.classList.remove('input-erro');
    });

    erros.forEach(function (erro) {
      erro.textContent = '';
    });
  }

  /**
   * Simula o envio do formulário:
   * - Limpa todos os campos
   * - Exibe o modal de confirmação de sucesso
   */
  function simularEnvio() {
    // Limpa os campos do formulário após "envio"
    formContato.reset();

    // Exibe o modal de confirmação
    modalOverlay.classList.add('ativo');
  }


  /* ============================================
     5. CONTROLE DO MODAL
     Fecha o modal de confirmação ao clicar no
     botão "Fechar" ou fora do modal
     ============================================ */

  // Fecha o modal ao clicar no botão "Fechar"
  btnFecharModal.addEventListener('click', function () {
    modalOverlay.classList.remove('ativo');
  });

  // Fecha o modal ao clicar fora dele (no overlay escuro)
  modalOverlay.addEventListener('click', function (evento) {
    if (evento.target === modalOverlay) {
      modalOverlay.classList.remove('ativo');
    }
  });


  /* ============================================
     6. REMOÇÃO DE ERROS AO DIGITAR
     Remove a mensagem de erro quando o usuário
     começa a corrigir o campo
     ============================================ */
  inputNome.addEventListener('input', function () {
    inputNome.classList.remove('input-erro');
    erroNome.textContent = '';
  });

  inputEmail.addEventListener('input', function () {
    inputEmail.classList.remove('input-erro');
    erroEmail.textContent = '';
  });

  inputMensagem.addEventListener('input', function () {
    inputMensagem.classList.remove('input-erro');
    erroMensagem.textContent = '';
  });

});
