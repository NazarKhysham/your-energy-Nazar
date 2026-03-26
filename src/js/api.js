// api.js - запити до серверу

const BASE_URL = 'https://your-energy.b.goit.study/api';

// отримати цитату
export async function fetchQuote() {
  const resp = await fetch(`${BASE_URL}/quote`);
  return resp.json();
}

// отримати фільтри
export async function fetchFilters(filter, page, limit) {
  const resp = await fetch(`${BASE_URL}/filters?filter=${filter}&page=${page}&limit=${limit}`);
  return resp.json();
}

// отримати вправи
export async function fetchExercises(params) {
  const query = new URLSearchParams();
  if (params.bodypart) query.set('bodypart', params.bodypart);
  if (params.muscles) query.set('muscles', params.muscles);
  if (params.equipment) query.set('equipment', params.equipment);
  if (params.keyword) query.set('keyword', params.keyword);
  query.set('page', params.page || 1);
  query.set('limit', params.limit || 9);
  
  const resp = await fetch(`${BASE_URL}/exercises?${query}`);
  return resp.json();
}

// отримати одну вправу по id
export async function fetchExerciseById(id) {
  const resp = await fetch(`${BASE_URL}/exercises/${id}`);
  return resp.json();
}

// поставити рейтинг
export async function rateExercise(id, rating, email) {
  const resp = await fetch(`${BASE_URL}/exercises/${id}/rating`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ rate: rating, email: email, review: 'Good' }),
  });
  return resp.json();
}

// підписка
export async function subscribe(email) {
  const resp = await fetch(`${BASE_URL}/subscription`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  return resp.json();
}
