// pagination.js - пагінація

export function renderPagination(container, currentPage, totalPages, onPageChange) {
  if (!container) return;

  // якщо тільки одна сторінка - не показуємо
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="pagination__btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
  }
  container.innerHTML = html;

  container.querySelectorAll('.pagination__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = Number(btn.dataset.page);
      onPageChange(page);
    });
  });
}
