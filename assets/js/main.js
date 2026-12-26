(() => {
  const filter = document.querySelector('#category-filter');
  if (filter) {
    const cards = [...document.querySelectorAll('.filter-item')];
    const count = document.querySelector('#filter-count');
    const update = () => {
      let visible = 0;
      cards.forEach(card => {
        card.hidden = filter.value !== 'all' && card.dataset.category !== filter.value;
        if (!card.hidden) visible++;
      });
      count.textContent = visible + (visible === 1 ? ' entry' : ' entries');
    };
    filter.addEventListener('change', update);
    update();
  }
  const dialog = document.querySelector('#lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const image = document.querySelector('#lightbox-image');
    const title = document.querySelector('#lightbox-title');
    document.querySelectorAll('.gallery-button').forEach(button => {
      button.addEventListener('click', () => {
        image.src = button.dataset.src;
        image.alt = button.dataset.alt;
        title.textContent = button.dataset.title;
        dialog.showModal();
      });
    });
    dialog.querySelector('.close-button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  }
})();
