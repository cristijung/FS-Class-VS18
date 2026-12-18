// 1.Ts: tipagen
// Tipagem de variáveis e funções
type CategoriaFlor = "buque" | "vaso"; // Union Types: permite que uma variável receba um conjunto de alternativas válidas
type FiltroAtivo = CategoriaFlor | "todos";

// 2. Interface: define a estrutura de um objeto --> contrato do objeto
interface ProdutoFlor {
  id: number;
  nome: string;
  categoria: CategoriaFlor;
  preco: number;
  disponivel: boolean;
  descricao?: string; // Propriedade opcional
}

// 3. Array tipado --> catálogo tipado de produtos
const produtos: ProdutoFlor[] = [
  {
    id: 1,
    nome: "Buquê de Girassóis",
    categoria: "buque",
    preco: 120.0,
    disponivel: true,
    descricao: "Alegria em forma de flores frescas do campo.",
  },
  {
    id: 2,
    nome: "Orquídea Phalaenopsis",
    categoria: "vaso",
    preco: 145.5,
    disponivel: true,
  },
  {
    id: 3,
    nome: "Buquê Rosas do Campo",
    categoria: "buque",
    preco: 98.0,
    disponivel: false,
    descricao: "Esgotado temporariamente.",
  },
];

// 4. fn com parâmetros tipados e retorno tipado
function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// 5. Seletores tipados de elementos do DOM
const containerProdutos =
  document.querySelector<HTMLDivElement>("#lista-produtos");
const botoesFiltro =
  document.querySelectorAll<HTMLButtonElement>("[data-filtro]");
const formPedido = document.querySelector<HTMLFormElement>("#form-pedido");
const feedbackPedido =
  document.querySelector<HTMLDivElement>("#feedback-pedido");

// 6. renderização usando union types e filtragem de produtos
function renderizarProdutos(filtro: FiltroAtivo = "todos"): void {
  if (!containerProdutos) return;

  const filtrados: ProdutoFlor[] =
    filtro === "todos"
      ? produtos
      : produtos.filter((item) => item.categoria === filtro);

  containerProdutos.innerHTML = filtrados
    .map((produto) => {
      // p lidar com a propriedade opcional descricao, podemos usar o operador de coalescência nula (??) 
      // para fornecer um valor padrão caso a propriedade seja undefined
      const textoDescricao =
        produto.descricao ?? "Arranjo selecionado com carinho.";
      const badgeClasse = produto.disponivel ? "bg-success" : "bg-secondary";
      const badgeTexto = produto.disponivel ? "Disponível" : "Indisponível";

      return `
        <div class="col-12 col-md-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h3 class="h5 card-title mb-0">${produto.nome}</h3>
                <span class="badge ${badgeClasse}">${badgeTexto}</span>
              </div>
              <p class="card-text text-muted small flex-grow-1">${textoDescricao}</p>
              <p class="fw-bold text-success fs-5 mb-0">${formatarMoeda(produto.preco)}</p>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

// 7. eventos tipados nos btns de filtro
botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("active"));
    botao.classList.add("active");

    const valorFiltro = botao.dataset.filtro as FiltroAtivo; // Type Assertion
    renderizarProdutos(valorFiltro);    
  });

});

// 8. evento tipado no form de pedido
formPedido?.addEventListener("submit", (evento: SubmitEvent) => {
  evento.preventDefault();

  const inputNome = document.querySelector<HTMLInputElement>("#nome");
  const inputObs = document.querySelector<HTMLInputElement>("#observacao");

  if (!inputNome || !inputObs || !feedbackPedido) return;

  feedbackPedido.textContent = `Obrigado, ${inputNome.value}! Seu pedido foi recebido. Observação: ${inputObs.value}`;  
  feedbackPedido.classList.remove("d-none");
  formPedido.reset();
});

// 9. renderização inicial de produtos
renderizarProdutos('todos');