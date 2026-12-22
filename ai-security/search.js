(() => {
  const field = document.querySelector('#query');
  const sections = Array.from(document.querySelectorAll('.topic'));
  const list = sections.map(section => ({
    section, link: document.querySelector('.topics a[href="#' + section.id + '"]'),
    entries: Array.from(section.querySelectorAll('li'), el => ({
      el, text: [section.querySelector('h2').textContent, el.textContent, el.dataset.text].join(' ').toLowerCase()
    }))
  }));
  function filter() {
    const words = field.value.trim().toLowerCase().split(/\s+/);
    let matches = 0;
    for (const {section, link, entries} of list) {
      let shown = 0;
      for (const {el, text} of entries) {
        el.hidden = !words.every(word => text.includes(word));
        if (!el.hidden) shown++;
      }
      section.hidden = link.hidden = !shown;
      matches += shown;
    }
    document.querySelector('#count').textContent = matches
      ? matches + (matches === 1 ? ' note' : ' notes') : 'No matches. Try a shorter term or clear your search.';
  }
  field.addEventListener('input', filter);
  document.querySelector('#clear').addEventListener('click', () => {
    field.value = '';
    filter();
    field.focus();
  });
  document.querySelector('.search').hidden = false;
  filter();
})();
