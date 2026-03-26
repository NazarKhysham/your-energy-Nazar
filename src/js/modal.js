// modal.js - модалка деталей вправи

import { fetchExerciseById } from './api.js';
import { isFavorite, toggleFavorite } from './favorites-storage.js';
import { openRatingModal } from './rating-modal.js';

let overlay = null;

export function openExerciseModal(id) {
  // створюємо оверлей
  overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = '<div class="modal"><p>Завантаження...</p></div>';
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  // закриття
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', escHandler);

  // завантажуємо дані
  fetchExerciseById(id).then(ex => {
    console.log('Вправа завантажена:', ex.name);
    const modal = overlay.querySelector('.modal');
    const fav = isFavorite(ex._id);

    modal.innerHTML = `
      <button class="modal__close" id="modal-close-btn">✕</button>
      <img class="exercise-modal__gif" src="${ex.gifUrl}" alt="${ex.name}" />
      <h2 class="exercise-modal__name">${ex.name}</h2>
      <div class="exercise-modal__rating">
        ${(ex.rating || 0).toFixed(1)} ${'★'.repeat(Math.round(ex.rating || 0))}${'☆'.repeat(5 - Math.round(ex.rating || 0))}
      </div>
      <div class="exercise-modal__info">
        <div><span class="exercise-modal__info-label">Target</span><span class="exercise-modal__info-value">${ex.target}</span></div>
        <div><span class="exercise-modal__info-label">Body Part</span><span class="exercise-modal__info-value">${ex.bodyPart}</span></div>
        <div><span class="exercise-modal__info-label">Equipment</span><span class="exercise-modal__info-value">${ex.equipment}</span></div>
        <div><span class="exercise-modal__info-label">Popularity</span><span class="exercise-modal__info-value">${ex.popularity}</span></div>
        <div><span class="exercise-modal__info-label">Burned calories</span><span class="exercise-modal__info-value">${ex.burnedCalories} / ${ex.time} min</span></div>
      </div>
      <p class="exercise-modal__desc">${ex.description || ''}</p>
      <div class="exercise-modal__actions">
        <button class="exercise-modal__btn exercise-modal__btn--primary" id="modal-fav-btn">${fav ? 'Remove from favorites' : 'Add to favorites'}</button>
        <button class="exercise-modal__btn exercise-modal__btn--secondary" id="modal-rate-btn">Give a rating</button>
      </div>
    `;

    document.getElementById('modal-close-btn').addEventListener('click', closeModal);
    document.getElementById('modal-fav-btn').addEventListener('click', () => {
      const result = toggleFavorite(ex);
      document.getElementById('modal-fav-btn').textContent = result ? 'Remove from favorites' : 'Add to favorites';
    });
    document.getElementById('modal-rate-btn').addEventListener('click', () => {
      closeModal();
      openRatingModal(id);
    });
  });
}

function escHandler(e) {
  if (e.key === 'Escape') closeModal();
}

function closeModal() {
  if (overlay) {
    overlay.remove();
    overlay = null;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', escHandler);
  }
}

export { closeModal };
