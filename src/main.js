// main.js — головна сторінка

import './css/styles.css';

import { initQuote } from './js/quote.js';
import { initExercises } from './js/exercises.js';
import { initSubscribe } from './js/subscribe.js';
import { initMobileMenu } from './js/mobile-menu.js';
import { initScrollTop } from './js/scroll-top.js';

document.addEventListener('DOMContentLoaded', () => {
  console.log('Page loaded');
  initQuote();
  initExercises();
  initSubscribe();
  initMobileMenu();
  initScrollTop();
});
