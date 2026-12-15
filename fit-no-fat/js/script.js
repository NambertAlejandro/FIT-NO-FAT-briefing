// FIT NO FAT — única interação JavaScript do site:
// filtrar os produtos do cardápio por categoria.

// 1. Pegamos todos os botões de filtro e todos os cards de produto.
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('.menu-card');

// 2. Para cada botão, esperamos um clique.
filters.forEach(function (button) {
  button.addEventListener('click', function () {
    // Categoria escolhida (vem do atributo data-filter do botão).
    const selectedCategory = button.dataset.filter;

    // 3. Desmarcamos todos os botões e marcamos só o clicado.
    filters.forEach(function (filter) {
      filter.setAttribute('aria-pressed', 'false');
    });
    button.setAttribute('aria-pressed', 'true');

    // 4. Mostramos os cards da categoria (ou todos) e escondemos o resto.
    cards.forEach(function (card) {
      const matches = selectedCategory === 'todos' ||
        card.dataset.category === selectedCategory;
      card.hidden = !matches;
    });
  });
});
