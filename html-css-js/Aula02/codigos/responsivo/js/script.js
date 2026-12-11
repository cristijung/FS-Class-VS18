const btnMenu = document.getElementById('btn-menu');
const menuPrincipal = document.getElementById('menu-principal');
const btnFiltro = document.getElementById('btn-filtro');
const gradeCards = document.querySelector('.cards');

// Menu mobile responsivo
btnMenu.addEventListener('click', () => {
  const estaAberto = menuPrincipal.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', String(estaAberto));
  btnMenu.textContent = estaAberto ? '✕ Fechar' : '☰ Menu';
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 768 && menuPrincipal.classList.contains('aberto')) {
    menuPrincipal.classList.remove('aberto');
    btnMenu.setAttribute('aria-expanded', 'false');
    btnMenu.textContent = '☰ Menu';
  }
});

// Alterna filtro de contraste nas imagens dos cards
btnFiltro.addEventListener('click', () => {
  const ativo = gradeCards.classList.toggle('imagens-destaque');
  btnFiltro.textContent = ativo
    ? 'Remover filtro alto contraste'
    : 'Aplicar filtro alto contraste';
});

// console: compara resolução real (naturalWidth) vs exibida (clientWidth)
window.addEventListener('load', () => {
  const imagens = document.querySelectorAll('img');
  imagens.forEach((img) => {
    img.addEventListener('load', () => {
      console.info(
        `[Img] ${img.alt.slice(0, 28)}... | Real: ${img.naturalWidth}px | Exibida: ${img.clientWidth}px | loading="${img.loading}"`
      );
    });
  });
});
