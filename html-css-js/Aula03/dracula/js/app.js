/**
 * AULA 03: JavaScript Assíncrono — Fetch API vs. Axios
 * Tema: Crônicas da Transilvânia (A Lenda de Drácula)
 */

// 1. Seleção de elementos do DOM
const btnFetch = document.getElementById('btn-fetch');
const btnAxios = document.getElementById('btn-axios');
const btnParalelo = document.getElementById('btn-paralelo');
const btnErro = document.getElementById('btn-erro');

const statusBar = document.getElementById('status-bar');
const listaRelatos = document.getElementById('lista-relatos');
const listaPersonagens = document.getElementById('lista-personagens');

const todosBotoes = [btnFetch, btnAxios, btnParalelo, btnErro];

// 2. Instância configurada do Axios --> recurso exclusivo e muito útil do Axios
const apiTransilvania = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000, // cancela automaticamente se passar de 5 segundos
  headers: {
    'Accept': 'application/json',
    'X-Origem-Arquivo': 'Castelo-Bran-1897'
  }
});

// Dicionário temático para enriquecer os dados reais vindos da API
const relatosTematicos = [
  {
    data: '3 de Maio — Bistritz',
    titulo: 'O Aviso na Estalagem Coroa Dourada',
    trecho: 'A estalajadeira suplicou para que eu não seguisse ao Passo Borgo na véspera de São Jorge, entregando-me um crucifixo.',
    autor: 'Diário de Jonathan Harker'
  },
  {
    data: '5 de Maio — Castelo Drácula',
    titulo: 'O Anfitrião Sem Reflexo',
    trecho: 'Ao me barbear diante do pequeno espelho, o Conde estava logo atrás de mim, mas o vidro refletia apenas o quarto vazio.',
    autor: 'Diário de Jonathan Harker'
  },
  {
    data: '24 de Julho — Whitby',
    titulo: 'A Chegada do Navio Deméter',
    trecho: 'O navio russo encalhou durante uma tempestade súbita. O capitão estava amarrado ao leme e um grande cão negro saltou à terra.',
    autor: 'Recorte do Dailygraph'
  },
  {
    data: '18 de Setembro — Londres',
    titulo: 'As Transfusões e o Alho',
    trecho: 'O Prof. Van Helsing examinou as duas pequenas marcas no pescoço de Lucy e ordenou que flores de alho selassem cada janela.',
    autor: 'Diário do Dr. John Seward'
  }
];

const dossiePersonagens = [
  { nome: 'Conde Drácula', papel: 'Nobre Szekely / Nosferatu', origem: 'Castelo Drácula, Cárpatos', fraqueza: 'Luz solar, alho, estaca e símbolos sagrados' },
  { nome: 'Abraham Van Helsing', papel: 'Médico, Filósofo e Caçador', origem: 'Amsterdã, Países Baixos', fraqueza: 'Obsessão em proteger seus pupilos' },
  { nome: 'Mina Murray (Harker)', papel: 'Preceptora e Arquivista', origem: 'Exeter / Londres, Inglaterra', fraqueza: 'Ligação telepática involuntária com o Conde' },
  { nome: 'Jonathan Harker', papel: 'Solicitador (Advogado)', origem: 'Londres, Inglaterra', fraqueza: 'Trauma do cativeiro na Transilvânia' }
];

// 3. fn utilitárias de UI
function atualizarStatus(mensagem, tipo = 'padrao') {
  statusBar.textContent = mensagem;
  statusBar.className = 'status-bar';

  if (tipo === 'carregando') statusBar.classList.add('status-bar--carregando');
  if (tipo === 'sucesso') statusBar.classList.add('status-bar--sucesso');
  if (tipo === 'erro') statusBar.classList.add('status-bar--erro');
}

function alternarBotoes(desabilitar) {
  todosBotoes.forEach((botao) => {
    botao.disabled = desabilitar;
  });
}


// EXEMPLO 1: FETCH API NATIVA (async/await + checagem explícita de response.ok)
async function buscarRelatosComFetch() {
  const inicio = performance.now();
  alternarBotoes(true);
  atualizarStatus('Consultando arquivos via Fetch API nativa...', 'carregando');

  try {
    // O fetch() resolve a Promise mesmo se o servidor retornar 404 ou 500.
    // Por isso, verificar "response.ok" é obrigatório.
    const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=4');

    if (!response.ok) {
      throw new Error(`Falha HTTP no Fetch: Status ${response.status}`);
    }

    // 2º passo assíncrono necessário no Fetch: converter o stream para JSON
    const dadosApi = await response.json();

    // mescla os IDs reais retornados pela rede com o conteúdo literário
    const relatosCombinados = dadosApi.map((item, indice) => ({
      idRegistro: item.id,
      ...relatosTematicos[indice]
    }));

    renderizarRelatos(relatosCombinados);

    const duracao = Math.round(performance.now() - inicio);
    atualizarStatus(`Fetch concluído com sucesso! ${relatosCombinados.length} relatos carregados em ${duracao}ms.`, 'sucesso');
  } catch (erro) {
    console.error('[Erro Fetch]:', erro);
    atualizarStatus(`Erro na requisição Fetch: ${erro.message}`, 'erro');
  } finally {
    alternarBotoes(false);
  }
}


// EXEMPLO 2: AXIOS --> Parse JSON automático + rejeição automática em status >= 400
async function buscarPersonagensComAxios() {
  const inicio = performance.now();
  alternarBotoes(true);
  atualizarStatus('Consultando dossiê via Axios...', 'carregando');

  try {
    // com Axios, não precisamos chamar .json() nem checar response.ok manualmente.
    // o corpo já vem convertido em "response.data".
    const response = await apiTransilvania.get('/users', {
      params: { _limit: 4 }
    });

    const personagensCombinados = response.data.map((usuario, indice) => ({
      codigoArquivo: `DOC-0${usuario.id}`,
      contatoRede: usuario.email.toLowerCase(),
      ...dossiePersonagens[indice]
    }));

    renderizarPersonagens(personagensCombinados);

    const duracao = Math.round(performance.now() - inicio);
    atualizarStatus(`Axios concluído com sucesso! ${personagensCombinados.length} dossiês carregados em ${duracao}ms.`, 'sucesso');
  } catch (erro) {
    console.error('[Erro Axios]:', erro);
    const statusHttp = erro.response ? ` (HTTP ${erro.response.status})` : '';
    atualizarStatus(`Erro na requisição Axios${statusHttp}: ${erro.message}`, 'erro');
  } finally {
    alternarBotoes(false);
  }
}


// EXEMPLO 3: EXECUÇÃO PARALELA --> Promise.all combinando Fetch e Axios
async function carregarTudoEmParalelo() {
  const inicio = performance.now();
  alternarBotoes(true);
  atualizarStatus('Disparando Fetch e Axios simultaneamente com Promise.all()...', 'carregando');

  try {
    const [respostaFetch, respostaAxios] = await Promise.all([
      fetch('https://jsonplaceholder.typicode.com/posts?_limit=4').then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      }),
      apiTransilvania.get('/users', { params: { _limit: 4 } })
    ]);

    const relatos = respostaFetch.map((item, i) => ({
      idRegistro: item.id,
      ...relatosTematicos[i]
    }));

    const personagens = respostaAxios.data.map((user, i) => ({
      codigoArquivo: `DOC-0${user.id}`,
      contatoRede: user.email.toLowerCase(),
      ...dossiePersonagens[i]
    }));

    renderizarRelatos(relatos);
    renderizarPersonagens(personagens);

    const duracao = Math.round(performance.now() - inicio);
    atualizarStatus(`Promise.all finalizado! Ambas as fontes carregadas em paralelo (${duracao}ms).`, 'sucesso');
  } catch (erro) {
    atualizarStatus(`Falha no carregamento paralelo: ${erro.message}`, 'erro');
  } finally {
    alternarBotoes(false);
  }
}


// EXEMPLO 4: TRATAMENTO DE ERRO HTTP --> demonstrando diferença entre Fetch e Axios
async function simularErroHttp() {
  alternarBotoes(true);
  atualizarStatus('Testando endpoint inexistente (/castelo-secreto) com Axios...', 'carregando');

  try {
    // o Axios entra diretamente no bloco catch() quando recebe status 404
    await apiTransilvania.get('/castelo-secreto-inexistente');
  } catch (erro) {
    const codigo = erro.response?.status ?? 'Sem resposta';
    atualizarStatus(
      `Erro capturado no catch()! O Axios rejeitou automaticamente o status HTTP ${codigo}.`,
      'erro'
    );
  } finally {
    alternarBotoes(false);
  }
}

// 4. fn de renderização no DOM --> prevenindo XSS via textContent
function renderizarRelatos(relatos) {
  listaRelatos.innerHTML = '';

  relatos.forEach((relato) => {
    const article = document.createElement('article');
    article.className = 'card';

    const topo = document.createElement('div');
    topo.className = 'card__topo';

    const spanData = document.createElement('span');
    spanData.className = 'card__tag';
    spanData.textContent = relato.data;

    const spanId = document.createElement('span');
    spanId.className = 'card__tag';
    spanId.textContent = `Registro #${relato.idRegistro}`;

    topo.append(spanData, spanId);

    const h3 = document.createElement('h3');
    h3.textContent = relato.titulo;

    const p = document.createElement('p');
    p.textContent = relato.trecho;

    const rodape = document.createElement('div');
    rodape.className = 'card__rodape';
    rodape.textContent = `Fonte: ${relato.autor}`;

    article.append(topo, h3, p, rodape);
    listaRelatos.appendChild(article);
  });
}

function renderizarPersonagens(personagens) {
  listaPersonagens.innerHTML = '';

  personagens.forEach((pessoa) => {
    const article = document.createElement('article');
    article.className = 'card';

    const topo = document.createElement('div');
    topo.className = 'card__topo';

    const spanPapel = document.createElement('span');
    spanPapel.className = 'card__tag';
    spanPapel.textContent = pessoa.papel;

    const spanCodigo = document.createElement('span');
    spanCodigo.className = 'card__tag';
    spanCodigo.textContent = pessoa.codigoArquivo;

    topo.append(spanPapel, spanCodigo);

    const h3 = document.createElement('h3');
    h3.textContent = pessoa.nome;

    const pOrigem = document.createElement('p');
    pOrigem.textContent = `Origem: ${pessoa.origem}`;

    const pFraqueza = document.createElement('p');
    pFraqueza.textContent = `Vulnerabilidade: ${pessoa.fraqueza}`;

    const rodape = document.createElement('div');
    rodape.className = 'card__rodape';
    rodape.textContent = `Telégrafo: ${pessoa.contatoRede}`;

    article.append(topo, h3, pOrigem, pFraqueza, rodape);
    listaPersonagens.appendChild(article);
  });
}

// 5. Registro de Eventos
btnFetch.addEventListener('click', buscarRelatosComFetch);
btnAxios.addEventListener('click', buscarPersonagensComAxios);
btnParalelo.addEventListener('click', carregarTudoEmParalelo);
btnErro.addEventListener('click', simularErroHttp);
