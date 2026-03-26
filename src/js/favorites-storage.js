// favorites-storage.js - робота з обраним

const KEY = 'favorites';

export function getFavorites() {
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

export function addFavorite(exercise) {
  const favs = getFavorites();
  if (!favs.find(f => f._id === exercise._id)) {
    favs.push(exercise);
    localStorage.setItem(KEY, JSON.stringify(favs));
  }
}

export function removeFavorite(id) {
  const favs = getFavorites().filter(f => f._id !== id);
  localStorage.setItem(KEY, JSON.stringify(favs));
}

export function isFavorite(id) {
  return getFavorites().some(f => f._id === id);
}

export function toggleFavorite(exercise) {
  if (isFavorite(exercise._id)) {
    removeFavorite(exercise._id);
    return false;
  } else {
    addFavorite(exercise);
    return true;
  }
}
