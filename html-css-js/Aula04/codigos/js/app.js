"use strict";

// array simples
const linguagens = ["HTML", "CSS", "JavaScript", "SQL"];

const saidaArray = document.getElementById("saida-array");
saidaArray.textContent = `Total: ${linguagens.length} | Primeiro: ${linguagens[0]} | Todos: ${linguagens.join(", ")}`;
console.log("1. Array simples: ", linguagens);

// array de objetos --> coleção de registros estruturados
const alunos = [
  { id: 1, nome: "Ana Banana", nota: 9.0, ativo: true },
  { id: 2, nome: "Mafalda Souza", nota: 2.0, ativo: true },
  { id: 3, nome: "Pafúncio Maravilha", nota: 5.0, ativo: false },
  { id: 4, nome: "Pamela Silveira", nota: 10.0, ativo: true },
  { id: 5, nome: "Paula Silveira", nota: 8.0, ativo: true },
  { id: 6, nome: "Marcelo Madeira", nota: 4.0, ativo: false },
  { id: 7, nome: "Caio Silva Silveira", nota: 7.0, ativo: true },
];

const listaAlunos = document.getElementById("lista-alunos");
alunos.forEach((aluno) => {
  const item = document.createElement("li");
  const status = aluno.ativo ? "Ativo" : "Inativo";
  item.textContent = `${aluno.nome} --> Nota: ${aluno.nota} (${status})`;
  listaAlunos.appendChild(item);
});
console.log("2. Array de objetos: ", alunos);

// Tipos e retornos de função
// a) retorno de valor primitivo --> string, number, boolean + early return
function classificarNota(nota) {
  if (typeof nota !== "number" || Number.isNaN(nota)) {
    return "Nota Inválida!!"; // retorno antecipado -- early return
  }
  return nota >= 7
    ? `Aprovado(a) com a nota ${nota}`
    : `Em recuperação por nota: ${nota}`;
}

// outra forma
// function classificarNotas(nota) {
//   let resultado;
//   if (typeof nota == "number" && !Number.isNaN(nota)) {
//     if (nota >= 7) {
//       resultado = `Aprovado ...... ${nota}`;
//     } else {
//       resultado = `Em recuperação ....`;
//     }
//   } else {
//     resultado = `Nota invalida`;
//   }
// }

// -----------------------------------------------
// b) retorno de um novo objeto
function resumirAluno(lista, nomeBuscado) {
  const encontrado = lista.find((pessoa) => pessoa.nome === nomeBuscado); // busca no array ou no BD

  if (!encontrado) {
    return { encontrado: false, mensagem: "Aluno não encontrado!" };
  }

  return {
    encontrado: true,
    nome: encontrado.nome,
    situacao: encontrado.nota >= 7 ? "Aprovado" : "Recuperação",
  };
}

// c) retorno de um novo array --> filtrados aprovados
function filtrarAprovados(lista) {
  return lista.filter((pessoa) => pessoa.nota >= 6);
}

// d) sem retorno específico
function registrarLogConsole(texto) {
  console.log(
    "3. Função sem retorno --> executa ação mas não devolve valor: ",
    texto,
  );
}

// -----------------------------------------------------------

// Eventos para retornos no DOM
const saidaRetorno = document.getElementById("saida-retorno");

function exibirRetorno(titulo, valorRetornado) {
  //assinatura da função
  console.log(titulo, "->", valorRetornado);
  saidaRetorno.textContent =
    `${titulo}\n` +
    `Tipo (typeof): ${typeof valorRetornado}\n` +
    `Valor: ${JSON.stringify(valorRetornado, null, 2)}`; // método do Js q converte um valor (objeto, array, n, string, boolean) em uma string JSON
}

document.getElementById("btn-valor").addEventListener("click", () => {
  const retorno = classificarNota(alunos[0].nota);
  exibirRetorno("Retorno primitivo (string):", retorno);
});

document.getElementById("btn-objeto").addEventListener("click", () => {
  const retorno = resumirAluno(alunos, "Mafalda");
  exibirRetorno("Retorno de objeto:", retorno);
});

document.getElementById("btn-array").addEventListener("click", () => {
  const retorno = filtrarAprovados(alunos);
  exibirRetorno("Retorno de array filtrado:", retorno);
});

document.getElementById("btn-sem-retorno").addEventListener("click", () => {
  const retorno = registrarLogConsole("Botão clicado");
  exibirRetorno("Função sem return:", retorno); // undefined (JSON.stringify exibe undefined no texto acima)
  if (retorno === undefined) {
    saidaRetorno.textContent +=
      '\nObservação: como não há "return", o retorno em JS é undefined.';
  }
});

// undefined x null
let variavelSemValor; // Automaticamente undefined
let alunoSelecionado = null; // Ausência intencional de valor

const saidaNulos = document.getElementById("saida-nulos");

document.getElementById("btn-undefined").addEventListener("click", () => {
  const semPropriedade = alunos[0].turma; // Propriedade inexistente -> undefined
  const info = {
    variavelSemValor,
    semPropriedade,
    typeofVariavel: typeof variavelSemValor,
  };
  console.log("4a. undefined:", info);
  saidaNulos.textContent =
    `undefined (ausência acidental / padrão)\n` +
    `typeof: ${typeof variavelSemValor}\n` +
    `Propriedade inexistente (alunos[0].turma): ${semPropriedade}`;
});

document.getElementById("btn-null").addEventListener("click", () => {
  alunoSelecionado = alunos.find((a) => a.nome === "Inexistente") ?? null; //operador de coalescência nula
  console.log(
    "4b. null:",
    alunoSelecionado,
    "| typeof:",
    typeof alunoSelecionado,  0x00
  );
  saidaNulos.textContent =
    `null (ausência intencional / valor vazio definido)\n` +
    `typeof null: ${typeof alunoSelecionado} (bug histórico do JS!)\n` +
    `É estritamente null (=== null)?: ${alunoSelecionado === null}`;
});

document.getElementById("btn-comparacao").addEventListener("click", () => {
  const solta = null == undefined; // true
  const estrita = null === undefined; // false
  console.log(
    "4c. null == undefined:",
    solta,
    "| null === undefined:",
    estrita,
  );
  saidaNulos.textContent =
    `null == undefined  -> ${solta} (igualdade frouxa)\n` +
    `null === undefined -> ${estrita} (igualdade estrita: tipos diferentes)`;
});
