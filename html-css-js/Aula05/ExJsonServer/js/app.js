const API_URL = "http://localhost:3000/tarefas";

// OPERADOR SPREAD (...) e OPERADOR REST (...)
function testarSpreadERest() {
  const tarefaBase = { titulo: "Estudar JS", concluida: false, prioridade: "média" };

  // Spread: clona o objeto e sobrescreve/adiciona propriedades sem mutar o original
  const tarefaAtualizada = { ...tarefaBase, concluida: true, responsavel: "Ana" };

  // Spread em arrays: combina listas sem alterar as originais
  const front = ["HTML", "CSS"];
  const stackCompleta = [...front, "JS", "Bootstrap"];

  // Rest: agrupa o restante das propriedades em um novo objeto
  const { prioridade, ...resumoTarefa } = tarefaAtualizada;

  // Rest em função: recebe quantidade variável de argumentos como array
  const mediaNotas = (...notas) => {
    const soma = notas.reduce((acc, n) => acc + n, 0);
    return notas.length ? (soma / notas.length).toFixed(1) : "0.0";
  };

  document.getElementById("saida-spread-rest").textContent = JSON.stringify(
    {
      tarefaAtualizada,
      stackCompleta,
      prioridadeExtraida: prioridade,
      resumoTarefa,
      media: mediaNotas(8, 9, 10)
    },
    null,
    2
  );
}

// DESESTRUTURAÇÃO (Objeto e Array)
function testarDestruturacao() {
  const curso = {
    nome: "Desenvolvimento Web",
    modulo: "JavaScript",
    cargaHoraria: 40
  };

  // Desestruturação de objeto com renomeação e valor padrão
  const { nome: tituloCurso, cargaHoraria, nivel = "Iniciante" } = curso;

  // Desestruturação de array ignorando o segundo item
  const [primeira, , terceira] = ["HTML", "CSS", "JavaScript"];

  document.getElementById("saida-destruturacao").textContent = JSON.stringify(
    {
      tituloCurso,
      cargaHoraria,
      nivel,
      primeira,
      terceira
    },
    null,
    2
  );
}

// --------------- Tarefas ---------------------------

// Gera o próximo ID sequencial como string ("1", "2", "3"...) com base no maior ID numérico atual
async function proximoIdTarefa() {
  const resposta = await fetch(API_URL);
  if (!resposta.ok) return "1";

  const tarefas = await resposta.json();
  const maiorId = tarefas.reduce((max, { id }) => {
    const numero = Number(id);
    return Number.isInteger(numero) && numero > max ? numero : max;
  }, 0);

  return String(maiorId + 1);
}

// JSON-SERVER (GET, POST, PATCH e DELETE)
async function carregarTarefas() {
  const listaEl = document.getElementById("lista-tarefas");
  listaEl.innerHTML = "";

  try {
    const resposta = await fetch(API_URL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status} ao buscar tarefas`);
    }

    const tarefas = await resposta.json();

    tarefas.forEach(({ id, titulo, concluida }, indice) => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center gap-2 flex-wrap";

      const esquerdaDiv = document.createElement("div");
      esquerdaDiv.className = "d-flex align-items-center gap-2 flex-grow-1";

      const ordemSpan = document.createElement("span");
      ordemSpan.className = "text-muted small fw-semibold";
      ordemSpan.textContent = `${indice + 1}.`;

      const tituloSpan = document.createElement("span");
      tituloSpan.textContent = titulo;
      if (concluida) {
        tituloSpan.classList.add("text-decoration-line-through", "text-muted");
      }

      const inputEdicao = document.createElement("input");
      inputEdicao.type = "text";
      inputEdicao.className = "form-control form-control-sm d-none";
      inputEdicao.value = titulo;
      inputEdicao.setAttribute("aria-label", `Editar título da tarefa ${titulo}`);

      esquerdaDiv.append(ordemSpan, tituloSpan, inputEdicao);

      const acoesDiv = document.createElement("div");
      acoesDiv.className = "d-flex align-items-center gap-2";

      const badgeBtn = document.createElement("button");
      badgeBtn.type = "button";
      badgeBtn.className = `badge border-0 ${concluida ? "text-bg-success" : "text-bg-secondary"}`;
      badgeBtn.textContent = concluida ? "Concluída" : "Pendente";
      badgeBtn.title = "Clique para alternar status";
      badgeBtn.addEventListener("click", () => alternarConcluida(id, concluida));

      const editarBtn = document.createElement("button");
      editarBtn.type = "button";
      editarBtn.className = "btn btn-outline-primary btn-sm";
      editarBtn.textContent = "Editar";

      const salvarEdicaoBtn = document.createElement("button");
      salvarEdicaoBtn.type = "button";
      salvarEdicaoBtn.className = "btn btn-primary btn-sm d-none";
      salvarEdicaoBtn.textContent = "Salvar";

      const cancelarEdicaoBtn = document.createElement("button");
      cancelarEdicaoBtn.type = "button";
      cancelarEdicaoBtn.className = "btn btn-outline-secondary btn-sm d-none";
      cancelarEdicaoBtn.textContent = "Cancelar";

      const ativarEdicao = () => {
        inputEdicao.value = tituloSpan.textContent;
        tituloSpan.classList.add("d-none");
        inputEdicao.classList.remove("d-none");
        editarBtn.classList.add("d-none");
        salvarEdicaoBtn.classList.remove("d-none");
        cancelarEdicaoBtn.classList.remove("d-none");
        inputEdicao.focus();
      };

      const desativarEdicao = () => {
        inputEdicao.classList.add("d-none");
        tituloSpan.classList.remove("d-none");
        salvarEdicaoBtn.classList.add("d-none");
        cancelarEdicaoBtn.classList.add("d-none");
        editarBtn.classList.remove("d-none");
      };

      editarBtn.addEventListener("click", ativarEdicao);
      cancelarEdicaoBtn.addEventListener("click", desativarEdicao);
      salvarEdicaoBtn.addEventListener("click", () => salvarTituloInline(id, inputEdicao.value));
      inputEdicao.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter") {
          evento.preventDefault();
          salvarTituloInline(id, inputEdicao.value);
        } else if (evento.key === "Escape") {
          desativarEdicao();
        }
      });

      const excluirBtn = document.createElement("button");
      excluirBtn.type = "button";
      excluirBtn.className = "btn btn-outline-danger btn-sm";
      excluirBtn.textContent = "Excluir";
      excluirBtn.addEventListener("click", () => excluirTarefa(id));

      acoesDiv.append(badgeBtn, editarBtn, salvarEdicaoBtn, cancelarEdicaoBtn, excluirBtn);
      li.append(esquerdaDiv, acoesDiv);
      listaEl.appendChild(li);
    });
  } catch (erro) {
    listaEl.innerHTML = `
      <li class="list-group-item list-group-item-danger">
        Não foi possível conectar ao json-server em ${API_URL}. Verifique se ele está rodando.
      </li>
    `;
  }
}

async function adicionarTarefa(evento) {
  evento.preventDefault();
  const input = document.getElementById("input-titulo");
  const listaEl = document.getElementById("lista-tarefas");
  const titulo = input.value.trim();
  if (!titulo) return;

  try {
    const id = await proximoIdTarefa();
    const novaTarefa = { id, titulo, concluida: false };

    const resposta = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novaTarefa)
    });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status} ao salvar tarefa`);
    }

    input.value = "";
    await carregarTarefas();
  } catch (erro) {
    listaEl.innerHTML = `
      <li class="list-group-item list-group-item-danger">
        Não foi possível salvar a tarefa em ${API_URL}. Verifique se o json-server está rodando.
      </li>
    `;
  }
}

async function alternarConcluida(id, concluidaAtual) {
  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ concluida: !concluidaAtual })
    });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status} ao atualizar status`);
    }

    await carregarTarefas();
  } catch (erro) {
    console.error(erro);
  }
}

async function salvarTituloInline(id, novoTitulo) {
  const tituloLimpo = novoTitulo.trim();
  if (!tituloLimpo) return;

  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: tituloLimpo })
    });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status} ao editar tarefa`);
    }

    await carregarTarefas();
  } catch (erro) {
    console.error(erro);
  }
}

async function excluirTarefa(id) {
  try {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status} ao excluir tarefa`);
    }

    await carregarTarefas();
  } catch (erro) {
    console.error(erro);
  }
}

document.getElementById("btn-spread-rest").addEventListener("click", testarSpreadERest);
document.getElementById("btn-destruturacao").addEventListener("click", testarDestruturacao);
document.getElementById("form-tarefa").addEventListener("submit", adicionarTarefa);

carregarTarefas();