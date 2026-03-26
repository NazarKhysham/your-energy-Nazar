// rating-modal.js - модалка оцінки вправи

import { rateExercise } from './api.js';
import { openExerciseModal } from './modal.js';

let ratingOverlay = null;

export function openRatingModal(exerciseId) {
  ratingOverlay = document.createElement('div');
  ratingOverlay.className = 'modal-overlay';

  ratingOverlay.innerHTML = `
    <div class="modal" style="max-width:400px">
      <button class="modal__close" data-action="close">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
      <h2 class="rating-modal__title">Rating</h2>
      <p class="rating-modal__value" id="rating-display">0.0</p>
      <form id="rating-form">
        <div class="rating-modal__stars" id="rating-stars"></div>
        <div style="margin-bottom:16px">
          <input type="email" class="subscribe__input" id="rating-email" placeholder="Your email" required style="width:100%" />
          <p class="rating-modal__error" id="rating-email-error" style="color:#f44336;font-size:12px;margin-top:4px;display:none"></p>
        </div>
        <button type="submit" class="rating-modal__submit" id="rating-submit">Send</button>
      </form>
      <p class="rating-modal__msg" id="rating-msg" style="display:none"></p>
    </div>
  `;

  document.body.appendChild(ratingOverlay);
  document.body.style.overflow = 'hidden';

  let selectedRating = 0;

  // зірки
  const starsContainer = ratingOverlay.querySelector('#rating-stars');
  for (let i = 1; i <= 5; i++) {
    const label = document.createElement('label');
    label.className = 'rating-modal__star';
    label.innerHTML = `
      <input type="radio" name="rating" value="${i}" style="display:none" />
      <svg width="28" height="28" viewBox="0 0 24 24" fill="rgba(27,27,27,0.15)"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
    `;
    label.addEventListener('click', () => {
      selectedRating = i;
      ratingOverlay.querySelector('#rating-display').textContent = i.toFixed(1);
      starsContainer.querySelectorAll('.rating-modal__star').forEach((star, idx) => {
        star.querySelector('svg').setAttribute('fill', idx < i ? '#eea10c' : 'rgba(27,27,27,0.15)');
      });
    });
    starsContainer.appendChild(label);
  }

  // закриття
  ratingOverlay.addEventListener('click', (e) => {
    if (e.target === ratingOverlay) closeRatingModal();
  });
  ratingOverlay.querySelector('[data-action="close"]').addEventListener('click', closeRatingModal);
  document.addEventListener('keydown', handleEsc);

  // відправка форми
  ratingOverlay.querySelector('#rating-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = ratingOverlay.querySelector('#rating-email').value;
    const errorEl = ratingOverlay.querySelector('#rating-email-error');
    const msgEl = ratingOverlay.querySelector('#rating-msg');

    if (selectedRating === 0) {
      msgEl.style.display = 'block';
      msgEl.style.color = '#f44336';
      msgEl.textContent = 'Please select a rating';
      return;
    }

    // проста перевірка email
    if (!email || !email.includes('@')) {
      errorEl.style.display = 'block';
      errorEl.textContent = 'Invalid email';
      return;
    }
    errorEl.style.display = 'none';

    const submitBtn = ratingOverlay.querySelector('#rating-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      await rateExercise(exerciseId, selectedRating, email);
      console.log('Rating sent successfully');
      msgEl.style.display = 'block';
      msgEl.style.color = '#4caf50';
      msgEl.textContent = 'Thank you for your rating!';
      setTimeout(() => {
        closeRatingModal();
        openExerciseModal(exerciseId);
      }, 1500);
    } catch (err) {
      console.log('Rating error:', err);
      msgEl.style.display = 'block';
      msgEl.style.color = '#f44336';
      msgEl.textContent = 'Failed to send rating';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send';
    }
  });
}

function handleEsc(e) {
  if (e.key === 'Escape') closeRatingModal();
}

function closeRatingModal() {
  if (ratingOverlay) {
    document.removeEventListener('keydown', handleEsc);
    ratingOverlay.remove();
    ratingOverlay = null;
    document.body.style.overflow = '';
  }
}
