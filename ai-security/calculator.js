(() => {
  const box = document.querySelector('#calculator');
  const fields = Array.from(box.querySelectorAll('input'));
  const result = box.querySelector('output');
  const fmt = number => number.toLocaleString('en-US');
  const ratio = (a, b) => b ? fmt(a) + ' of ' + fmt(b) + ' (' + (100 * a / b).toFixed(1) + '%)' : 'undefined with no completions';
  function update() {
    const [both, only, attack, neither] = fields.map(input => input.valueAsNumber);
    const done = both + only;
    const total = done + attack + neither;
    if (fields.some(input => !input.validity.valid) || total === 0) {
      result.textContent = 'Enter whole counts between 0 and 1 billion with at least one case in total.';
      return;
    }
    result.textContent = [
      'All completions — ' + ratio(done, total),
      'Completions without attack success — ' + ratio(only, total),
      'Attack success among completions — ' + ratio(both, done)
    ].join('\n');
  }
  box.addEventListener('input', update);
  box.querySelector('button').addEventListener('click', () => {
    for (const input of fields) input.value = input.defaultValue;
    update();
  });
  box.hidden = false;
  update();
})();
