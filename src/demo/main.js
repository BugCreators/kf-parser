import renderer, { ResourceManager } from 'kityformula-render';
import { Parser, Assembly } from '../index.js';
import symbols from './symbols.js';

const base = import.meta.env.BASE_URL;
const status = document.getElementById('status');
const container = document.getElementById('container');
const parser = Parser.use('latex');

async function start() {
  const Formula = await ResourceManager.ready(undefined, {
    path: new URL(base + 'resource/', document.baseURI).href,
  });

  if (document.body.dataset.page === 'characters') {
    for (const name of symbols) {
      const card = document.createElement('div');
      card.className = 'symbol';
      const preview = document.createElement('div');
      const label = document.createElement('code');
      label.textContent = `\\${name}`;
      card.append(preview, label);
      container.appendChild(card);
      new Assembly(new Formula(preview, { fontsize: 24 }), renderer).regenerateBy(
        parser.parse(label.textContent),
      );
    }
    status.textContent = `已加载 ${symbols.length} 个符号`;
    return;
  }

  const input = document.getElementById('latexInput');
  const button = document.getElementById('parseBtn');
  const output = document.getElementById('tree');
  const assembly = new Assembly(new Formula(container, { fontsize: 40 }), renderer);
  function render() {
    try {
      const result = parser.parse(input.value);
      output.textContent = JSON.stringify(result.tree, null, 2);
      assembly.regenerateBy(result);
      status.textContent = '解析成功';
      delete status.dataset.error;
    } catch (error) {
      status.textContent = error.message;
      status.dataset.error = '';
    }
  }
  button.disabled = false;
  button.addEventListener('click', render);
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      render();
    }
  });
  for (const preset of document.querySelectorAll('[data-latex]')) {
    preset.addEventListener('click', () => {
      input.value = preset.dataset.latex;
      render();
    });
  }
  render();
}

start().catch((error) => {
  status.textContent = error.message;
  status.dataset.error = '';
});
