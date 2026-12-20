(() => {
  const tools = document.querySelector('#tag-tools');
  const search = tools.querySelector('input');
  const order = tools.querySelector('select');
  const list = document.querySelector('.tag-index');
  const status = document.querySelector('.tag-browser [role="status"]');
  const alphabetical = Array.from(list.children);

  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
      .replaceAll('œ', 'oe').replace(/[-\s]+/g, ' ').trim();
  }

  function filter() {
    const query = normalize(search.value);
    let count = 0;
    for (const item of alphabetical) {
      item.hidden = !normalize(item.querySelector('span').textContent).includes(query);
      if (!item.hidden) count++;
    }
    status.textContent = count === 0 ? 'Aucun mot-clé trouvé.'
      : count === 1 ? '1 mot-clé' : count + ' mots-clés';
  }

  function sort() {
    const items = order.value === 'count'
      ? alphabetical.slice().sort((a, b) => b.dataset.count - a.dataset.count)
      : alphabetical;
    list.append(...items);
  }

  tools.hidden = false;
  search.addEventListener('input', filter);
  order.addEventListener('change', sort);
  window.addEventListener('pageshow', () => {
    sort();
    filter();
  });
})();
