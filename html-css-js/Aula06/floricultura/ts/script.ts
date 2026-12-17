// Ts: tipagen
// Tipagem de variáveis e funções
type CategoriaFlor = "buque" | "vaso"; // Union Types: permite que uma variável tenha mais de um tipo
type FiltroAtivo = CategoriaFlor | "todos";

// Interface: define a estrutura de um objeto --> contrato do objeto
interface ProdutoFlor {
  id: number;
  nome: string;
  categoria: CategoriaFlor;
  preco: number;
  disponivel: boolean;
  descricao?: string; // Propriedade opcional
}

// Array tipado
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

// fn com parâmetros tipados e retorno tipado
function formatarMoeda(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}


