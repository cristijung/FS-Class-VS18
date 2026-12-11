document.addEventListener('DOMContentLoaded', () => {
  const htmlElement = document.documentElement;


  // 1. ANO AUTOMÁTICO NO RODAPÉ
  
  const anoAtualSpan = document.getElementById('ano-atual');
  if (anoAtualSpan) {
    anoAtualSpan.textContent = new Date().getFullYear();
  }

  
  // 2. MENU HAMBÚRGUER RESPONSIVO E ACESSÍVEL 
  const btnMenu = document.getElementById('btn-menu');
  const navDrawer = document.getElementById('menu-principal');
  const desktopMediaQuery = window.matchMedia('(min-width: 64rem)');

  function setMenuState(aberto) {
    if (!btnMenu || !navDrawer) return;
    navDrawer.setAttribute('data-open', String(aberto));
    btnMenu.setAttribute('aria-expanded', String(aberto));
    btnMenu.setAttribute(
      'aria-label',
      aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    const icone = btnMenu.querySelector('span');
    if (icone) {
      icone.textContent = aberto ? '✕' : '☰';
    }
  }

  btnMenu?.addEventListener('click', () => {
    const estaAberto = btnMenu.getAttribute('aria-expanded') === 'true';
    setMenuState(!estaAberto);
  });

  navDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (!desktopMediaQuery.matches) {
        setMenuState(false);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && btnMenu?.getAttribute('aria-expanded') === 'true') {
      setMenuState(false);
      btnMenu.focus();
    }
  });

  desktopMediaQuery.addEventListener('change', (event) => {
    if (event.matches) {
      setMenuState(false);
    }
  });

 
  // 3. ALTERNÂNCIA DE TEMA (CLARO / ESCURO)  
  const btnTheme = document.getElementById('btn-theme');
  const savedTheme = localStorage.getItem('sabbath-theme') || 'dark';

  function aplicarTema(tema) {
    if (!btnTheme) return;
    if (tema === 'light') {
      htmlElement.setAttribute('data-theme', 'light');
      btnTheme.textContent = 'Tema Escuro';
      btnTheme.setAttribute('aria-pressed', 'true');
    } else {
      htmlElement.removeAttribute('data-theme');
      btnTheme.textContent = 'Tema Claro';
      btnTheme.setAttribute('aria-pressed', 'false');
    }
    localStorage.setItem('sabbath-theme', tema);
  }

  aplicarTema(savedTheme);

  btnTheme?.addEventListener('click', () => {
    const isLight = htmlElement.getAttribute('data-theme') === 'light';
    aplicarTema(isLight ? 'dark' : 'light');
  });

  
  // 4. CONTROLE DE TAMANHO DE FONTE  
  const btnIncrease = document.getElementById('btn-font-increase');
  const btnDecrease = document.getElementById('btn-font-decrease');
  let fontSizePercent = Number(localStorage.getItem('sabbath-font-size')) || 100;

  function atualizarFonte(novoTamanho) {
    fontSizePercent = Math.min(130, Math.max(85, novoTamanho));
    htmlElement.style.setProperty('--base-font-size', `${fontSizePercent}%`);
    localStorage.setItem('sabbath-font-size', fontSizePercent);
  }

  atualizarFonte(fontSizePercent);

  btnIncrease?.addEventListener('click', () => atualizarFonte(fontSizePercent + 10));
  btnDecrease?.addEventListener('click', () => atualizarFonte(fontSizePercent - 10));

  
  // 5. FILTRO DINÂMICO DE ÁLBUNS POR ERA  
  const filtroEra = document.getElementById('filtro-era');
  const cardsDiscos = document.querySelectorAll('#lista-discos .show-card');
  const statusFiltro = document.getElementById('status-filtro');

  filtroEra?.addEventListener('change', (event) => {
    const eraSelecionada = event.target.value;
    let visiveis = 0;

    cardsDiscos.forEach((card) => {
      const eraCard = card.getAttribute('data-era');
      const deveMostrar = eraSelecionada === 'todas' || eraCard === eraSelecionada;
      card.hidden = !deveMostrar;
      if (deveMostrar) visiveis++;
    });

    if (statusFiltro) {
      statusFiltro.textContent = `Exibindo ${visiveis} ${visiveis === 1 ? 'álbum' : 'álbuns'} para ${eraSelecionada}.`;
    }
  });

  
  // 6. BOTÕES DE FAVORITO (TOGGLE ARIA-PRESSED) 
  const botoesFavorito = document.querySelectorAll('.btn-aviso');

  botoesFavorito.forEach((botao) => {
    botao.addEventListener('click', () => {
      const favoritado = botao.getAttribute('aria-pressed') === 'true';
      const nomeItem = botao.getAttribute('data-item');

      botao.setAttribute('aria-pressed', String(!favoritado));
      botao.textContent = !favoritado ? 'Favoritado ★' : 'Marcar Favorito';
      botao.setAttribute(
        'aria-label',
        !favoritado ? `Remover ${nomeItem} dos favoritos` : `Marcar ${nomeItem} como favorito`
      );
    });
  });

  
  // 7. VALIDAÇÃO ACESSÍVEL DO FORMULÁRIO  
  const form = document.getElementById('form-newsletter');
  const inputNome = document.getElementById('nome');
  const inputEmail = document.getElementById('email');
  const inputAceite = document.getElementById('aceite-lgpd');
  const feedbackBox = document.getElementById('form-feedback');

  function definirErro(input, idErro, mensagem) {
    const spanErro = document.getElementById(idErro);
    if (!input || !spanErro) return;

    if (mensagem) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', idErro);
      spanErro.textContent = mensagem;
    } else {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      spanErro.textContent = '';
    }
  }

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (feedbackBox) feedbackBox.textContent = '';

    let primeiroCampoInvalido = null;

    if (inputNome.value.trim().length < 3) {
      definirErro(inputNome, 'erro-nome', 'Informe seu nome completo (mínimo 3 caracteres).');
      primeiroCampoInvalido = primeiroCampoInvalido || inputNome;
    } else {
      definirErro(inputNome, 'erro-nome', '');
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputEmail.value.trim());
    if (!emailValido) {
      definirErro(inputEmail, 'erro-email', 'Digite um e-mail válido (ex: nome@dominio.com).');
      primeiroCampoInvalido = primeiroCampoInvalido || inputEmail;
    } else {
      definirErro(inputEmail, 'erro-email', '');
    }

    if (!inputAceite.checked) {
      definirErro(inputAceite, 'erro-aceite', 'Marque o aceite para receber novidades do fã-clube.');
      primeiroCampoInvalido = primeiroCampoInvalido || inputAceite;
    } else {
      definirErro(inputAceite, 'erro-aceite', '');
    }

    if (primeiroCampoInvalido) {
      primeiroCampoInvalido.focus();
      return;
    }

    if (feedbackBox) {
      feedbackBox.textContent = `Bem-vindo ao fã-clube, ${inputNome.value.trim()}! Cadastro confirmado.`;
    }
    form.reset();
  });
});
