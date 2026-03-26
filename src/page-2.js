// page-2.js — сторінка обраних вправ

import './css/styles.css';

import { initQuote } from './js/quote.js';
import { initSubscribe } from './js/subscribe.js';
import { initMobileMenu } from './js/mobile-menu.js';
import { initScrollTop } from './js/scroll-top.js';
import { getFavorites, removeFavorite } from './js/favorites-storage.js';
import { openExerciseModal } from './js/modal.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('Favorites page loaded');
  initQuote();
  initSubscribe();
  initMobileMenu();
  initScrollTop();

  // активний пункт меню
  const navHome = document.getElementById('nav-home');
  const navFav = document.getElementById('nav-favorites');
  if (navHome) navHome.classList.remove('active');
  if (navFav) navFav.classList.add('active');

  renderFavorites();
});

function renderFavorites() {
  const container = document.getElementById('favorites-content');
  if (!container) return;

  const favorites = getFavorites();
  console.log('Favorites:', favorites.length);

  if (!favorites.length) {
    container.innerHTML = `
      <div class="favorites__empty">
        <span class="favorites__empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(27,27,27,0.3)" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </span>
        <p>It appears that you haven't added any exercises to your favorites yet. Start exploring and add exercises that you like to your favorites!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="exercises-grid__cards">${favorites.map(ex => `
    <div class="exercise-card" data-id="${ex._id}">
      <div class="exercise-card__top">
        <span class="exercise-card__badge">WORKOUT</span>
        <div class="exercise-card__top-right">
          <div class="exercise-card__rating">
            <span>${(ex.rating || 0).toFixed(1)}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#eea10c"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          </div>
          <button class="exercise-card__start" data-start-id="${ex._id}">
            Start <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
      <div class="exercise-card__middle">
        <img class="exercise-card__gif" src="${ex.gifUrl}" alt="${ex.name}" loading="lazy" />
        <span class="exercise-card__name">${ex.name}</span>
      </div>
      <div class="exercise-card__bottom">
        <div class="exercise-card__meta"><span class="exercise-card__meta-label">Burned calories:</span><span class="exercise-card__meta-value">${ex.burnedCalories} / ${ex.time} min</span></div>
        <div class="exercise-card__meta"><span class="exercise-card__meta-label">Body part:</span><span class="exercise-card__meta-value">${ex.bodyPart}</span></div>
        <div class="exercise-card__meta"><span class="exercise-card__meta-label">Target:</span><span class="exercise-card__meta-value">${ex.target}</span></div>
        <button class="exercise-card__fav active" data-remove-id="${ex._id}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#f44336" stroke="#f44336" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
    </div>
  `).join('')}</div>`;

  // обробники кнопок
  container.querySelectorAll('[data-start-id]').forEach(btn => {
    btn.addEventListener('click', () => openExerciseModal(btn.dataset.startId));
  });

  container.querySelectorAll('[data-remove-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFavorite(btn.dataset.removeId);
      renderFavorites();
    });
  });
}
