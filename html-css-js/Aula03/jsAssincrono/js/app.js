const URL_API = "https://jsonplaceholder.typicode.com/users?_limit=3";
const URL_CAT_API = "https://api.thecatapi.com/v1/images/search";
const statusE1 = document.getElementById("status");
const listaE1 = document.getElementById("resultado");

function renderLista(itens) {
  listaE1.innerHTML = itens
    .map((user) => `<li><strong>${user.name}</strong> - ${user.email}</li>`)
    .join("");
}

// 1. Promise
function buscarComPromise() {
  statusE1.textContent = "Buscando com Promise";
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const ok = true;
      ok
        ? resolve([{ name: "Ana Banana", email: "ana@email.com" }])
        : reject(new Error("Falha na Promise"));
    }, 600);
  })
    .then((dados) => {
      renderLista(dados);
      statusE1.textContent = "Resolvido com Promise";
    })
    .catch((erro) => {
      statusE1.textContent = erro.message;
    });
}

// 2. Fetch nativo do Js (Async/await)
async function buscarComFetch() {
  statusE1.textContent = "Buscando com Fetch";

  try {
    const response = await fetch(URL_API);
    if (!response.ok) throw new Error(`Errp HTTP: ${response.status}`);

    const dados = await response.json();
    renderLista(dados);
    statusE1.textContent = "Resolvido com Fetch";
  } catch (erro) {
    statusE1.textContent = `Erro no Fetch: ${erro.message}`;
  }
}

// 3 com Axios
async function buscarComAxios() {
  statusE1.textContent = "Buscando com Axios";

  try {
    const response = await axios.get(URL_API);
    renderLista(response.data);
    statusE1.textContent = "Resolvido com Axios";
  } catch (erro) {
    statusE1.textContent = `Erro no axios: ${erro.message}`;
  }
}

// 4. Fetch com API de img
async function buscarGatosComFetch() {
  statusE1.textContent = "Buscando gatos com Fetch - img";

  try {
    const response = await fetch(URL_CAT_API);
    if (!response.ok) throw new Error(`Erro HTTP: ${response.status}`);

    const data = await response.json();
    const gato = data[0];

    listaE1.innerHTML = `
        <li>
        <strong>Gato ${gato.id}</strong>
        <img src="${gato.url}" alt="Gato fofo"/>
        </li>        
        `;
    statusE1.textContent = "Gato carregado";
  } catch (erro) {
    statusE1.textContent = `Erro na Cats API: ${erro.message}`;
  }
}

document.getElementById('btn-promise').addEventListener('click', buscarComPromise);
document.getElementById('btn-fetch').addEventListener('click', buscarComFetch);
document.getElementById('btn-axios').addEventListener('click', buscarComAxios);
document.getElementById('btn-cat').addEventListener('click', buscarGatosComFetch);