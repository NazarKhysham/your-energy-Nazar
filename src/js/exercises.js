// exercises.js — каталог вправ (фільтри + картки)

import { fetchFilters, fetchExercises } from './api.js';
import { renderPagination } from './pagination.js';
import { openExerciseModal } from './modal.js';
import { isFavorite, toggleFavorite } from './favorites-storage.js';

const FILTER_OPTIONS = ['Muscles', 'Body parts', 'Equipment'];
const FILTERS_PER_PAGE = 12;
const EXERCISES_PER_PAGE = 9;

let activeFilter = 'Muscles';
let filterPage = 1;
let selectedCategory = null;
let exercisePage = 1;
let searchKeyword = '';

// ініціалізація
export function initExercises() {
  const tabsContainer = document.getElementById('filter-tabs');
  const contentContainer = document.getElementById('exercises-content');
  const paginationContainer = document.getElementById('exercises-pagination');

  if (!tabsContainer || !contentContainer) return;

  renderFilterTabs(tabsContainer);
  loadFilters(contentContainer, paginationContainer);
}

// рендер вкладок Muscles / Body parts / Equipment
function renderFilterTabs(container) {
  container.innerHTML = FILTER_OPTIONS.map(f =>
    `<button class="filters__btn ${f === activeFilter ? 'active' : ''}" data-filter="${f}">${f}</button>`
  ).join('');

  container.querySelectorAll('.filters__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterPage = 1;
      selectedCategory = null;
      searchKeyword = '';

      container.querySelectorAll('.filters__btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const contentContainer = document.getElementById('exercises-content');
      const paginationContainer = document.getElementById('exercises-pagination');
      removeBreadcrumbAndSearch();
      loadFilters(contentContainer, paginationContainer);
    });
  });
}

// завантаження категорій
async function loadFilters(content, pagination) {
  content.innerHTML = '<div class="loading"><div class="loading__spinner"></div></div>';

  try {
    const data = await fetchFilters(activeFilter, filterPage, FILTERS_PER_PAGE);
    console.log('Filters loaded:', data);
    renderFilterCards(content, data.results || []);
    renderPagination(pagination, filterPage, data.totalPages || 1, (page) => {
      filterPage = page;
      loadFilters(content, pagination);
    });
  } catch (err) {
    console.log('Error loading filters:', err);
    content.innerHTML = '<p class="exercises__empty">Failed to load categories</p>';
  }
}

// картки категорій
function renderFilterCards(container, items) {
  if (!items.length) {
    container.innerHTML = '<p class="exercises__empty">No categories found</p>';
    return;
  }

  container.innerHTML = `<div class="filters-grid__cards">${items.map(item => `
    <div class="filter-card" data-name="${item.name}" data-filter="${item.filter}">
      <img class="filter-card__img" src="${item.imgURL}" alt="${item.name}" loading="lazy" />
      <div class="filter-card__overlay">
        <span class="filter-card__name">${item.name}</span>
        <span class="filter-card__filter">${item.filter}</span>
      </div>
    </div>
  `).join('')}</div>`;

  container.querySelectorAll('.filter-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedCategory = { name: card.dataset.name, filter: card.dataset.filter };
      exercisePage = 1;
      searchKeyword = '';
      showExercisesView();
    });
  });
}

// показати вправи вибраної категорії
function showExercisesView() {
  const content = document.getElementById('exercises-content');
  const pagination = document.getElementById('exercises-pagination');
  const header = document.getElementById('exercises-header');

  // breadcrumb + пошук
  let breadcrumbEl = document.getElementById('exercises-breadcrumb');
  if (!breadcrumbEl) {
    breadcrumbEl = document.createElement('div');
    breadcrumbEl.id = 'exercises-breadcrumb';
    const container = header.parentNode;
    const layout = container.querySelector('.exercises__layout');
    container.insertBefore(breadcrumbEl, layout);
  }

  breadcrumbEl.innerHTML = `
    <div class="exercises__breadcrumb">
      <button class="exercises__breadcrumb-back" id="breadcrumb-back">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        ${activeFilter}
      </button>
      <span class="exercises__breadcrumb-sep">/</span>
      <span class="exercises__breadcrumb-current">${selectedCategory.name}</span>
    </div>
    <form class="exercises__search" id="exercise-search-form">
      <input type="text" class="exercises__search-input" id="exercise-search-input" placeholder="Search exercises..." value="${searchKeyword}" />
      <button type="submit" class="exercises__search-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/><path d="M21 21L16.65 16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </form>
  `;

  document.getElementById('breadcrumb-back').addEventListener('click', () => {
    selectedCategory = null;
    removeBreadcrumbAndSearch();
    loadFilters(content, pagination);
  });

  document.getElementById('exercise-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    searchKeyword = document.getElementById('exercise-search-input').value;
    exercisePage = 1;
    loadExercises(content, pagination);
  });

  // ховаємо sidebar
  const sidebar = document.getElementById('exercises-sidebar');
  if (sidebar) sidebar.style.display = 'none';

  loadExercises(content, pagination);
}

// завантаження вправ
async function loadExercises(content, pagination) {
  content.innerHTML = '<div class="loading"><div class="loading__spinner"></div></div>';

  const params = { page: exercisePage, limit: EXERCISES_PER_PAGE };
  if (selectedCategory) {
    const type = selectedCategory.filter.toLowerCase();
    if (type === 'muscles') params.muscles = selectedCategory.name;
    else if (type === 'body parts') params.bodypart = selectedCategory.name;
    else if (type === 'equipment') params.equipment = selectedCategory.name;
  }
  if (searchKeyword.trim()) params.keyword = searchKeyword.trim();

  try {
    const data = await fetchExercises(params);
    console.log('Exercises loaded:', data.results?.length);
    renderExerciseCards(content, data.results || []);
    renderPagination(pagination, exercisePage, data.totalPages || 1, (page) => {
      exercisePage = page;
      loadExercises(content, pagination);
    });
  } catch (err) {
    console.log('Error:', err);
    content.innerHTML = '<p class="exercises__empty">Failed to load exercises</p>';
  }
}

// рендер карток вправ
function renderExerciseCards(container, exercises) {
  if (!exercises.length) {
    container.innerHTML = '<p class="exercises__empty">No exercises found</p>';
    return;
  }

  container.innerHTML = `<div class="exercises-grid__cards">${exercises.map(ex => `
    <div class="exercise-card">
      <div class="exercise-card__top">
        <span class="exercise-card__badge">WORKOUT</span>
        <div class="exercise-card__top-right">
          <div class="exercise-card__rating">
            <span>${(ex.rating || 0).toFixed(1)}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#eea10c"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          </div>
          <button class="exercise-card__start" data-id="${ex._id}">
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
        <button class="exercise-card__fav ${isFavorite(ex._id) ? 'active' : ''}" data-fav-id="${ex._id}" data-exercise='${JSON.stringify(ex).replace(/'/g, "&#39;")}'>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFavorite(ex._id) ? '#f44336' : 'none'}" stroke="${isFavorite(ex._id) ? '#f44336' : 'rgba(244,244,244,0.4)'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
    </div>
  `).join('')}</div>`;

  // обробники
  container.querySelectorAll('.exercise-card__start').forEach(btn => {
    btn.addEventListener('click', () => openExerciseModal(btn.dataset.id));
  });

  container.querySelectorAll('.exercise-card__fav').forEach(btn => {
    btn.addEventListener('click', () => {
      const exercise = JSON.parse(btn.dataset.exercise);
      const added = toggleFavorite(exercise);
      const svg = btn.querySelector('svg');
      svg.setAttribute('fill', added ? '#f44336' : 'none');
      svg.setAttribute('stroke', added ? '#f44336' : 'rgba(244,244,244,0.4)');
      btn.classList.toggle('active', added);
    });
  });
}

// видалити breadcrumb і показати sidebar
function removeBreadcrumbAndSearch() {
  const el = document.getElementById('exercises-breadcrumb');
  if (el) el.remove();
  const sidebar = document.getElementById('exercises-sidebar');
  if (sidebar) sidebar.style.display = '';
}
