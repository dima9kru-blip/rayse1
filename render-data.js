// Пример: подтягиваем data/site-data.json и заполняем блок с ценами на ногтевой сервис.
// Это заменяет захардкоженные .price-row в services.html на динамические.
// Тот же принцип нужно повторить для laser / makeup / brows и для контактов в футере.

async function renderNailsPrices() {
  const res = await fetch('/data/site-data.json');
  const data = await res.json();

  const container = document.querySelector('#nails .price-table');
  if (!container) return;

  container.innerHTML = data.prices.nails.map(item => `
    <div class="price-row">
      <span class="name">${item.name}</span>
      <span class="dots"></span>
      <span class="value">${item.value}</span>
    </div>
  `).join('');
}

document.addEventListener('DOMContentLoaded', renderNailsPrices);
