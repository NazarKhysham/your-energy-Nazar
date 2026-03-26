// subscribe.js - підписка на розсилку

import { subscribe } from './api.js';

export function initSubscribe() {
  const form = document.getElementById('subscribe-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('subscribe-email');
    const msgEl = document.getElementById('subscribe-msg');
    const errorEl = document.getElementById('subscribe-error');
    const email = emailInput.value.trim();

    // проста перевірка
    if (!email || !email.includes('@')) {
      if (errorEl) {
        errorEl.style.display = 'block';
        errorEl.textContent = 'Please enter a valid email';
      }
      return;
    }
    if (errorEl) errorEl.style.display = 'none';

    try {
      const result = await subscribe(email);
      console.log('Subscribe result:', result);
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.className = 'subscribe__msg subscribe__msg--success';
        msgEl.textContent = 'Thank you for subscribing!';
      }
      emailInput.value = '';
    } catch (err) {
      console.log('Subscribe error:', err);
      if (msgEl) {
        msgEl.style.display = 'block';
        msgEl.className = 'subscribe__msg subscribe__msg--error';
        msgEl.textContent = 'Something went wrong, try again';
      }
    }
  });
}
