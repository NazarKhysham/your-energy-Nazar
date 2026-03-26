// quote.js - цитата дня з кешуванням в localStorage

import { fetchQuote } from './api.js';

export async function initQuote(containerId) {
  const container = document.getElementById(containerId || 'quote-card');
  if (!container) return;

  // перевіряємо чи є збережена цитата на сьогодні
  const today = new Date().toISOString().split('T')[0];
  const saved = localStorage.getItem('quoteOfTheDay');
  let data;

  if (saved) {
    data = JSON.parse(saved);
    if (data.date === today) {
      // використовуємо кешовану
      renderQuote(container, data);
      return;
    }
  }

  // якщо немає або стара - робимо запит
  try {
    const result = await fetchQuote();
    data = { quote: result.quote, author: result.author, date: today };
    localStorage.setItem('quoteOfTheDay', JSON.stringify(data));
    console.log('Цитата завантажена з сервера');
  } catch (err) {
    console.log('Помилка завантаження цитати:', err);
    if (saved) data = JSON.parse(saved);
    else return;
  }

  renderQuote(container, data);
}

function renderQuote(container, data) {
  container.innerHTML = `
    <div class="quote-card__header">
      <div class="quote-card__icon">✦</div>
      <span class="quote-card__label">Quote of the day</span>
    </div>
    <p class="quote-card__text">${data.quote}</p>
    <p class="quote-card__author">${data.author}</p>
  `;
}
