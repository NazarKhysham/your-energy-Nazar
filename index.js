import{f,d as b,e as m,o as x,t as h,i as y,a as E,b as L,c as $}from"./assets/modal-D9KSA9Y_.js";function g(s,t,e,i){if(!s)return;if(e<=1){s.innerHTML="";return}let a="";for(let r=1;r<=e;r++)a+=`<button class="pagination__btn ${r===t?"active":""}" data-page="${r}">${r}</button>`;s.innerHTML=a,s.querySelectorAll(".pagination__btn").forEach(r=>{r.addEventListener("click",()=>{const _=Number(r.dataset.page);i(_)})})}const k=["Muscles","Body parts","Equipment"],B=12,M=9;let o="Muscles",d=1,c=null,l=1,n="";function w(){const s=document.getElementById("filter-tabs"),t=document.getElementById("exercises-content"),e=document.getElementById("exercises-pagination");!s||!t||(I(s),u(t,e))}function I(s){s.innerHTML=k.map(t=>`<button class="filters__btn ${t===o?"active":""}" data-filter="${t}">${t}</button>`).join(""),s.querySelectorAll(".filters__btn").forEach(t=>{t.addEventListener("click",()=>{o=t.dataset.filter,d=1,c=null,n="",s.querySelectorAll(".filters__btn").forEach(a=>a.classList.remove("active")),t.classList.add("active");const e=document.getElementById("exercises-content"),i=document.getElementById("exercises-pagination");v(),u(e,i)})})}async function u(s,t){s.innerHTML='<div class="loading"><div class="loading__spinner"></div></div>';try{const e=await f(o,d,B);console.log("Filters loaded:",e),S(s,e.results||[]),g(t,d,e.totalPages||1,i=>{d=i,u(s,t)})}catch(e){console.log("Error loading filters:",e),s.innerHTML='<p class="exercises__empty">Failed to load categories</p>'}}function S(s,t){if(!t.length){s.innerHTML='<p class="exercises__empty">No categories found</p>';return}s.innerHTML=`<div class="filters-grid__cards">${t.map(e=>`
    <div class="filter-card" data-name="${e.name}" data-filter="${e.filter}">
      <img class="filter-card__img" src="${e.imgURL}" alt="${e.name}" loading="lazy" />
      <div class="filter-card__overlay">
        <span class="filter-card__name">${e.name}</span>
        <span class="filter-card__filter">${e.filter}</span>
      </div>
    </div>
  `).join("")}</div>`,s.querySelectorAll(".filter-card").forEach(e=>{e.addEventListener("click",()=>{c={name:e.dataset.name,filter:e.dataset.filter},l=1,n="",T()})})}function T(){const s=document.getElementById("exercises-content"),t=document.getElementById("exercises-pagination"),e=document.getElementById("exercises-header");let i=document.getElementById("exercises-breadcrumb");if(!i){i=document.createElement("div"),i.id="exercises-breadcrumb";const r=e.parentNode,_=r.querySelector(".exercises__layout");r.insertBefore(i,_)}i.innerHTML=`
    <div class="exercises__breadcrumb">
      <button class="exercises__breadcrumb-back" id="breadcrumb-back">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        ${o}
      </button>
      <span class="exercises__breadcrumb-sep">/</span>
      <span class="exercises__breadcrumb-current">${c.name}</span>
    </div>
    <form class="exercises__search" id="exercise-search-form">
      <input type="text" class="exercises__search-input" id="exercise-search-input" placeholder="Search exercises..." value="${n}" />
      <button type="submit" class="exercises__search-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="8" stroke="currentColor" stroke-width="2"/><path d="M21 21L16.65 16.65" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>
    </form>
  `,document.getElementById("breadcrumb-back").addEventListener("click",()=>{c=null,v(),u(s,t)}),document.getElementById("exercise-search-form").addEventListener("submit",r=>{r.preventDefault(),n=document.getElementById("exercise-search-input").value,l=1,p(s,t)});const a=document.getElementById("exercises-sidebar");a&&(a.style.display="none"),p(s,t)}async function p(s,t){var i;s.innerHTML='<div class="loading"><div class="loading__spinner"></div></div>';const e={page:l,limit:M};if(c){const a=c.filter.toLowerCase();a==="muscles"?e.muscles=c.name:a==="body parts"?e.bodypart=c.name:a==="equipment"&&(e.equipment=c.name)}n.trim()&&(e.keyword=n.trim());try{const a=await b(e);console.log("Exercises loaded:",(i=a.results)==null?void 0:i.length),C(s,a.results||[]),g(t,l,a.totalPages||1,r=>{l=r,p(s,t)})}catch(a){console.log("Error:",a),s.innerHTML='<p class="exercises__empty">Failed to load exercises</p>'}}function C(s,t){if(!t.length){s.innerHTML='<p class="exercises__empty">No exercises found</p>';return}s.innerHTML=`<div class="exercises-grid__cards">${t.map(e=>`
    <div class="exercise-card">
      <div class="exercise-card__top">
        <span class="exercise-card__badge">WORKOUT</span>
        <div class="exercise-card__top-right">
          <div class="exercise-card__rating">
            <span>${(e.rating||0).toFixed(1)}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#eea10c"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg>
          </div>
          <button class="exercise-card__start" data-id="${e._id}">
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
        <button class="exercise-card__fav ${m(e._id)?"active":""}" data-fav-id="${e._id}" data-exercise='${JSON.stringify(e).replace(/'/g,"&#39;")}'>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${m(e._id)?"#f44336":"none"}" stroke="${m(e._id)?"#f44336":"rgba(244,244,244,0.4)"}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
      </div>
    </div>
  `).join("")}</div>`,s.querySelectorAll(".exercise-card__start").forEach(e=>{e.addEventListener("click",()=>x(e.dataset.id))}),s.querySelectorAll(".exercise-card__fav").forEach(e=>{e.addEventListener("click",()=>{const i=JSON.parse(e.dataset.exercise),a=h(i),r=e.querySelector("svg");r.setAttribute("fill",a?"#f44336":"none"),r.setAttribute("stroke",a?"#f44336":"rgba(244,244,244,0.4)"),e.classList.toggle("active",a)})})}function v(){const s=document.getElementById("exercises-breadcrumb");s&&s.remove();const t=document.getElementById("exercises-sidebar");t&&(t.style.display="")}document.addEventListener("DOMContentLoaded",()=>{console.log("Page loaded"),y(),w(),E(),L(),$()});
//# sourceMappingURL=index.js.map
