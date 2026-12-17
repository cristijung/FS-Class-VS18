// Base de dados: Array de Objetos
const alunos = [
  { id: 1, nome: "Ana", nota: 9.5, trilha: "Frontend" },
  { id: 2, nome: "Bruno", nota: 7.0, trilha: "Backend" },
  { id: 3, nome: "Carla", nota: 8.8, trilha: "QA" }
];

// Mostra o array original na tela ao carregar
document.getElementById("base-dados").textContent = JSON.stringify(alunos, null, 2);


// 1. DESESTRUTURAÇÃO (Destructuring)

document.getElementById("btn-desestruturar").addEventListener("click", () => {
  // Pegando o primeiro e o segundo objeto do array
  const [primeiroAluno, segundoAluno] = alunos;

  // Pegando propriedades específicas de dentro do primeiro objeto
  const { nome, trilha } = primeiroAluno;

  // Também dá para fazer direto em uma linha (array + objeto):
  const [, , { nome: nomeTerceiro, nota: notaTerceiro }] = alunos;

  const resultado = `
Primeiro objeto: ${primeiroAluno.nome}
Propriedades extraídas: ${nome} (${trilha})
Segundo objeto: ${segundoAluno.nome}
Terceiro direto: ${nomeTerceiro} - Nota ${notaTerceiro}
  `.trim();

  document.getElementById("saida-desestruturar").textContent = resultado;
});


// 2. SPREAD (Espalhar itens)

document.getElementById("btn-spread").addEventListener("click", () => {
  const novoAluno = { id: 4, nome: "Diego", nota: 9.0, trilha: "Dados" };

  // Cria um NOVO array copiando os objetos de 'alunos' + o 'novoAluno'
  const listaAtualizada = [...alunos, novoAluno];

  // Exemplo de Spread dentro de um objeto (atualizando sem mutar o original)
  const brunoAtualizado = { ...alunos[1], nota: 10, aprovado: true };

  const resultado = `
Total original: ${alunos.length} alunos
Total com Spread: ${listaAtualizada.length} alunos

Objeto atualizado com Spread:
${JSON.stringify(brunoAtualizado, null, 2)}
  `.trim();

  document.getElementById("saida-spread").textContent = resultado;
});


// 3. REST (Agrupar o restante)


// Caso B: Função que aceita quantos objetos forem passados e agrupa num array
function listarNomes(...grupoDeAlunos) {
  return grupoDeAlunos.map(aluno => aluno.nome).join(", ");
}

document.getElementById("btn-rest").addEventListener("click", () => {
  // Caso A: Separa o líder (1º item) e agrupa o RESTANTE dos objetos em 'demaisAlunos'
  const [lider, ...demaisAlunos] = alunos;

  // Chamando a função passando objetos soltos
  const nomesChamada = listarNomes(alunos[0], alunos[2]);

  const resultado = `
Líder da turma: ${lider.nome}
Restante agrupado (${demaisAlunos.length} objetos):
${JSON.stringify(demaisAlunos, null, 2)}

Função com Rest (...grupo):
${nomesChamada}
  `.trim();

  document.getElementById("saida-rest").textContent = resultado;
});
