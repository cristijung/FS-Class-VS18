'use strict';


// 1. ESTADO DA APLICAÇÃO
const petsDisponiveis = [
  {
    id: 'pet-1',
    nome: 'Seth',
    especie: 'gato',
    idade: '2 anos',
    descricao: 'Brincalhão, curioso e adora tirar sonecas perto da janela.',
    imagem: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pet-2',
    nome: 'Pitty',
    especie: 'cachorro',
    idade: '4 anos',
    descricao: 'Dócil, companheiro e excelente para famílias com crianças.',
    imagem: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'pet-3',
    nome: 'Grogu',
    especie: 'gato',
    idade: '1 ano',
    descricao: 'Carinhoso, castrado e já acostumado a conviver com outros animais.',
    imagem: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80'
  }
];

let filtroAtual = 'todos';


// 2. SELETORES DO DOM
const listaPetsEl = document.getElementById('lista-pets');
const statusVitrineEl = document.getElementById('status-vitrine');
const selectPetEl = document.getElementById('pet-escolhido');
const botoesFiltro = document.querySelectorAll('.btn-filtro');
const btnCarregarApi = document.getElementById('btn-carregar-api');

const btnMenu = document.getElementById('btn-menu');
const menuLista = document.getElementById('menu-lista');
const btnContraste = document.getElementById('btn-contraste');

const formAdocao = document.getElementById('form-adocao');
const inputCep = document.getElementById('cep');
const statusCep = document.getElementById('status-cep');
const inputTelefone = document.getElementById('telefone');
const feedbackFormulario = document.getElementById('feedback-formulario');


// 3. RENDERIZAÇÃO DA VITRINE E SELECT
function renderizarVitrine() {
  const filtrados = filtroAtual === 'todos'
    ? petsDisponiveis
    : petsDisponiveis.filter((pet) => pet.especie === filtroAtual);

  listaPetsEl.innerHTML = '';

  filtrados.forEach((pet) => {
    const article = document.createElement('article');
    article.className = 'card-pet';

    article.innerHTML = `
      <img 
        src="${pet.imagem}" 
        alt="Foto de ${pet.nome}, ${pet.especie} para adoção" 
        width="600" 
        height="450" 
        loading="lazy" 
        decoding="async">
      <div class="card-corpo">
        <span class="badge">${pet.especie === 'cachorro' ? 'Cachorro' : 'Gato'} • ${pet.idade}</span>
        <h3>${pet.nome}</h3>
        <p>${pet.descricao}</p>
        <button type="button" class="btn-primary btn-selecionar-pet" data-id="${pet.id}">
          Quero adotar ${pet.nome}
        </button>
      </div>
    `;

    listaPetsEl.appendChild(article);
  });

  // Atualiza região aria-live para leitores de tela
  statusVitrineEl.textContent = `Exibindo ${filtrados.length} animais na vitrine.`;
  atualizarSelectPets();
}

function atualizarSelectPets() {
  const valorSelecionado = selectPetEl.value;
  selectPetEl.innerHTML = '<option value="">Selecione um amigo...</option>';

  petsDisponiveis.forEach((pet) => {
    const option = document.createElement('option');
    option.value = pet.id;
    option.textContent = `${pet.nome} (${pet.especie === 'cachorro' ? 'Cão' : 'Gato'})`;
    selectPetEl.appendChild(option);
  });

  if (valorSelecionado) {
    selectPetEl.value = valorSelecionado;
  }
}


// 4. CONSUMO DE APIS PÚBLICAS (ASSÍNCRONO)
// API 1 e 2: Buscar novos animais (Dog CEO API + TheCatAPI)
async function buscarNovosPetsNaApi() {
  btnCarregarApi.disabled = true;
  btnCarregarApi.textContent = 'Buscando amigos...';

  try {
    // Dispara as duas requisições em paralelo com Promise.all
    const [resDog, resCat] = await Promise.all([
      fetch('https://dog.ceo/api/breeds/image/random'),
      fetch('https://api.thecatapi.com/v1/images/search')
    ]);

    if (!resDog.ok || !resCat.ok) {
      throw new Error('Falha ao consultar APIs de animais.');
    }

    const dadosDog = await resDog.json();
    const dadosCat = await resCat.json();

    const nomesExtras = ['Thor', 'Luna', 'Mina', 'Kirara', 'Bento', 'Amora'];
    const nomeAleatorio = () => nomesExtras[Math.floor(Math.random() * nomesExtras.length)];

    petsDisponiveis.push(
      {
        id: `pet-${Date.now()}-dog`,
        nome: nomeAleatorio(),
        especie: 'cachorro',
        idade: '3 anos',
        descricao: 'Resgatado recentemente, vacinado e cheio de energia.',
        imagem: dadosDog.message
      },
      {
        id: `pet-${Date.now()}-cat`,
        nome: nomeAleatorio(),
        especie: 'gato',
        idade: '2 anos',
        descricao: 'Muito dócil, vermifugado e pronto para um lar seguro.',
        imagem: dadosCat[0].url
      }
    );

    renderizarVitrine();
  } catch (erro) {
    console.error('Erro ao buscar pets:', erro);
    statusVitrineEl.textContent = 'Não foi possível carregar novos animais agora.';
  } finally {
    btnCarregarApi.disabled = false;
    btnCarregarApi.textContent = '+ Buscar novos amigos (API)';
  }
}

// API 3: ViaCEP para autocompletar endereço
async function consultarCep(cepLimpo) {
  statusCep.textContent = 'Buscando CEP...';
  limparErroCampo(inputCep);

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
    if (!resposta.ok) throw new Error('Erro na rede ao consultar ViaCEP.');

    const dados = await resposta.json();

    if (dados.erro) {
      definirErroCampo(inputCep, 'CEP não encontrado. Verifique os números.');
      return;
    }

    document.getElementById('logradouro').value = dados.logradouro || '';
    document.getElementById('bairro').value = dados.bairro || '';
    document.getElementById('cidade').value = `${dados.localidade}/${dados.uf}`;

    // Limpa eventuais erros dos campos preenchidos automaticamente
    ['logradouro', 'bairro', 'cidade'].forEach((id) => {
      limparErroCampo(document.getElementById(id));
    });
  } catch (erro) {
    console.error('Erro ViaCEP:', erro);
    definirErroCampo(inputCep, 'Falha ao consultar CEP. Preencha manualmente.');
  } finally {
    statusCep.textContent = '';
  }
}


// 5. MÁSCARAS E VALIDAÇÃO ACESSÍVEL
function aplicarMascaraCep(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/^(\d{5})(\d)/, '$1-$2')
    .slice(0, 9);
}

function aplicarMascaraTelefone(valor) {
  return valor
    .replace(/\D/g, '')
    .replace(/^(\d{2})(\d)/g, '($1) $2')
    .replace(/(\d{5})(\d)/, '$1-$2')
    .slice(0, 15);
}

function definirErroCampo(elemento, mensagem) {
  elemento.setAttribute('aria-invalid', 'true');
  const spanErro = document.getElementById(`erro-${elemento.id}`);
  if (spanErro) spanErro.textContent = mensagem;
}

function limparErroCampo(elemento) {
  elemento.removeAttribute('aria-invalid');
  const spanErro = document.getElementById(`erro-${elemento.id}`);
  if (spanErro) spanErro.textContent = '';
}

function validarFormulario() {
  let valido = true;
  let primeiroCampoInvalido = null;

  const camposTexto = [
    { id: 'nome', msg: 'Informe seu nome completo (mínimo 3 caracteres).' },
    { id: 'email', msg: 'Informe um e-mail válido.' },
    { id: 'telefone', msg: 'Informe um telefone com DDD.' },
    { id: 'pet-escolhido', msg: 'Selecione o pet que deseja adotar.' },
    { id: 'cep', msg: 'Informe um CEP válido com 8 dígitos.' },
    { id: 'logradouro', msg: 'Informe a rua ou avenida.' },
    { id: 'bairro', msg: 'Informe o bairro.' },
    { id: 'cidade', msg: 'Informe a cidade.' },
    { id: 'motivacao', msg: 'Escreva pelo menos 15 caracteres sobre sua rotina.' }
  ];

  camposTexto.forEach(({ id, msg }) => {
    const campo = document.getElementById(id);
    if (!campo.checkValidity()) {
      definirErroCampo(campo, msg);
      valido = false;
      if (!primeiroCampoInvalido) primeiroCampoInvalido = campo;
    } else {
      limparErroCampo(campo);
    }
  });

  // Validação do grupo de Radio (Moradia)
  const moradiaSelecionada = formAdocao.querySelector('input[name="moradia"]:checked');
  const erroMoradia = document.getElementById('erro-moradia');
  if (!moradiaSelecionada) {
    erroMoradia.textContent = 'Selecione o tipo de moradia.';
    valido = false;
  } else {
    erroMoradia.textContent = '';
  }

  // Validação do Checkbox (Termo)
  const checkboxTermo = document.getElementById('termo');
  if (!checkboxTermo.checked) {
    definirErroCampo(checkboxTermo, 'Você precisa concordar com o termo de posse responsável.');
    valido = false;
    if (!primeiroCampoInvalido) primeiroCampoInvalido = checkboxTermo;
  } else {
    limparErroCampo(checkboxTermo);
  }

  // Usabilidade e Acessibilidade: move o foco para o primeiro erro encontrado
  if (primeiroCampoInvalido) {
    primeiroCampoInvalido.focus();
  }

  return valido;
}


// 6. EVENT LISTENERS
// Menu mobile acessível
btnMenu.addEventListener('click', () => {
  const estaAberto = menuLista.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', String(estaAberto));
  btnMenu.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu de navegação');
});

// Alternar Alto Contraste
btnContraste.addEventListener('click', () => {
  const ativo = document.body.classList.toggle('alto-contraste');
  btnContraste.setAttribute('aria-pressed', String(ativo));
});

// Filtros da vitrine
botoesFiltro.forEach((btn) => {
  btn.addEventListener('click', () => {
    botoesFiltro.forEach((b) => {
      b.classList.remove('ativo');
      b.setAttribute('aria-pressed', 'false');
    });

    btn.classList.add('ativo');
    btn.setAttribute('aria-pressed', 'true');
    filtroAtual = btn.dataset.filtro;
    renderizarVitrine();
  });
});

// Delegação de eventos nos botões "Quero adotar" dos cards
listaPetsEl.addEventListener('click', (evento) => {
  const botao = evento.target.closest('.btn-selecionar-pet');
  if (!botao) return;

  const petId = botao.dataset.id;
  selectPetEl.value = petId;
  limparErroCampo(selectPetEl);

  // Rola suavemente até o formulário e foca no primeiro campo
  document.getElementById('cadastro-adocao').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('nome').focus({ preventScroll: true });
});

// btn de carregar mais pets via API
btnCarregarApi.addEventListener('click', buscarNovosPetsNaApi);

// Máscara e disparo do ViaCEP ao completar 8 dígitos
inputCep.addEventListener('input', (evento) => {
  evento.target.value = aplicarMascaraCep(evento.target.value);
  const cepNumerico = evento.target.value.replace(/\D/g, '');

  if (cepNumerico.length === 8) {
    consultarCep(cepNumerico);
  }
});

// Máscara de telefone
inputTelefone.addEventListener('input', (evento) => {
  evento.target.value = aplicarMascaraTelefone(evento.target.value);
});

// Envio do formulário
formAdocao.addEventListener('submit', (evento) => {
  evento.preventDefault();
  feedbackFormulario.hidden = true;

  if (!validarFormulario()) return;

  const dadosForm = new FormData(formAdocao);
  const petObj = petsDisponiveis.find((p) => p.id === dadosForm.get('pet'));

  feedbackFormulario.hidden = false;
  feedbackFormulario.textContent = `Solicitação enviada com sucesso, ${dadosForm.get('nome')}! Entraremos em contato pelo WhatsApp ${dadosForm.get('telefone')} para agendar a entrevista de adoção do(a) ${petObj?.nome}.`;
  feedbackFormulario.focus();

  formAdocao.reset();
});

// inicialização
document.getElementById('ano-atual').textContent = new Date().getFullYear();
renderizarVitrine();
