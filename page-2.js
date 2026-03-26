import{i,a as r,b as d,c,g as o,o as n,r as l}from"./assets/modal-D9KSA9Y_.js";document.addEventListener("DOMContentLoaded",()=>{console.log("Favorites page loaded"),i(),r(),d(),c();const a=document.getElementById("nav-home"),s=document.getElementById("nav-favorites");a&&a.classList.remove("active"),s&&s.classList.add("active"),t()});function t(){const a=document.getElementById("favorites-content");if(!a)return;const s=o();if(console.log("Favorites:",s.length),!s.length){a.innerHTML=`
      <div class="favorites__empty">
        <span class="favorites__empty-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(27,27,27,0.3)" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </span>
        <p>It appears that you haven't added any exercises to your favorites yet. Start exploring and add exercises that you like to your favorites!</p>
      </div>
    `;return}a.innerHTML=`<div class="exercises-grid__cards">${s.map(e=>`
    <div class="exercise-card" data-id="${e._id}">
      <div class="exercise-card__top">
        <span class="exercise-card__badge">WORKOUT</span>
        <div class="exercise-card__top-right">
          <div class="exercise-card__rating">
            <span>${(e.rating||0).toFixed(1)}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#eea10c"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          </div>
          <button class="exercise-card__start" data-start-id="${e._id}">
            Start <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M5 12H19M12 5L19 12L12 19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
      </div>
      <div class="exercise-card__middle">
        <img class="exercise-card__gif" src="${e.gifUrl}" alt="${e.name}" loading="lazy" />
        <span class="exercise-card__name">${e.name}</span>
      </div>
      <div class="exercise-card__bottom">
        <div class="exercise-card__meta"><span class="exercise-card__meta-label">Burned calories:</span><span class="exercise-card__meta-value">${e.burnedCalories} / ${e.time} min</span></div>
        <div class="exercise-card__meta"><span class="exercise-card__meta-label">Body part:</span><span class="exercise-card__meta-value">${e.bodyPart}</span></div>
        <div class="exercise-card__meta"><span class="exercise-card__meta-label">Target:</span><span class="exercise-card__meta-value">${e.target}</span></div>
        <button class="exercise-card__fav active" data-remove-id="${e._id}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#f44336" stroke="#f44336" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
    </div>
  `).join("")}</div>`,a.querySelectorAll("[data-start-id]").forEach(e=>{e.addEventListener("click",()=>n(e.dataset.startId))}),a.querySelectorAll("[data-remove-id]").forEach(e=>{e.addEventListener("click",()=>{l(e.dataset.removeId),t()})})}
//# sourceMappingURL=page-2.js.map
