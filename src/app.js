import { news, getCategories, filterNews } from './catalog.js';

const input = document.querySelector('#search');
const select = document.querySelector('#category');
const list = document.querySelector('#items');
const status = document.querySelector('#status');

for (const name of getCategories(news)) {
  select.append(new Option(name, name));
}

function render() {
  const found = filterNews(news, input.value, select.value);
  list.replaceChildren();
  for (const item of found) {
    const li = document.createElement('li');
    li.textContent = `${item.title} - ${item.category}`;
    list.append(li);
  }
  status.textContent = `Знайдено: ${found.length}`;
}

input.addEventListener('input', render);
select.addEventListener('change', render);
render();
