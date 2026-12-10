// variáveis Js
// var nome = 'Ana Banana';
// let sobrenome = 'Souza';
// const idade = 12;
// const CIDADE = 'Porto Alegre';
// ----------------------------------------------------

// 1. Aumentar e diminuir tamanho da fonte
const btnAumentarFonte = document.getElementById("btn-aumentar-fonte");
const btnDiminuirFonte = document.getElementById("btn-diminuir-fonte");

let tamanhoFontePercentual = 100;
const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

function aplicarTamanhoFonte() {
  document.documentElement.style.fontSize = `${tamanhoFontePercentual}%`;
}

btnAumentarFonte?.addEventListener("click", () => {
  if (tamanhoFontePercentual < MAX_FONTE) {
    tamanhoFontePercentual += PASSO_FONTE;
    aplicarTamanhoFonte();
  }
});

btnDiminuirFonte?.addEventListener("click", () => {
  if (tamanhoFontePercentual > MIN_FONTE) {
    tamanhoFontePercentual -= PASSO_FONTE;
    aplicarTamanhoFonte();
  }
});

// 2. Alterar filtro da img
const btnFiltroImagem = document.getElementById("btn-filtro-imagem");
const imagemCurso = document.getElementById("imagem-curso");
const filtrosImagem = [
  "none",
  "grayScale(100%)",
  "contrasts(1.25) saturate(1.2)",
];
let indiceFiltro = 0;

btnFiltroImagem?.addEventListener("click", () => {
  if (!imagemCurso) return;

  indiceFiltro = (indiceFiltro + 1) % filtrosImagem.length;
  imagemCurso.style.filter = filtrosImagem[indiceFiltro];
  btnFiltroImagem.setAttribute("aria-pressed", String(indiceFiltro !== 0));
});
