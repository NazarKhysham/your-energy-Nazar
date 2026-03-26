# Шпаргалка для захисту проєкту "Your Energy"

## Структура проєкту

```
your-energy-student/
├── .github/workflows/deploy.yml  ← автоматичний деплой на GitHub Pages
├── .editorconfig                 ← налаштування форматування коду
├── .prettierrc.json              ← налаштування Prettier
├── .gitignore                    ← файли які git ігнорує
├── package.json                  ← залежності проєкту (Vite + плагіни)
├── vite.config.js                ← конфігурація збирача Vite
├── README.md                     ← інструкція від GoIT (залишив як є)
└── src/
    ├── index.html                ← головна сторінка (Home)
    ├── page-2.html               ← сторінка обраних (Favorites)
    ├── main.js                   ← точка входу для index.html
    ├── page-2.js                 ← точка входу для page-2.html
    ├── js/                       ← JavaScript модулі
    │   ├── api.js                ← запити до API
    │   ├── exercises.js          ← логіка каталогу вправ
    │   ├── favorites-storage.js  ← робота з localStorage
    │   ├── modal.js              ← модалка деталей вправи
    │   ├── rating-modal.js       ← модалка оцінки вправи
    │   ├── quote.js              ← цитата дня
    │   ├── subscribe.js          ← форма підписки
    │   ├── mobile-menu.js        ← бургер-меню
    │   ├── scroll-top.js         ← кнопка "вгору"
    │   └── pagination.js         ← пагінація
    ├── css/                      ← стилі
    │   ├── styles.css            ← головний файл (імпортує решту)
    │   ├── reset.css             ← обнулення стилів браузера
    │   ├── base.css              ← шрифти та CSS-змінні
    │   ├── container.css         ← контейнер з responsive ширинами
    │   ├── header.css            ← стилі хедера
    │   ├── hero.css              ← секція Hero
    │   ├── exercises.css         ← секція вправ + пагінація
    │   ├── sidebar.css           ← бокова панель (цитата, BMI)
    │   ├── cards.css             ← картки категорій та вправ
    │   ├── modal.css             ← стилі модальних вікон
    │   └── footer.css            ← стилі футера + кнопка scroll-top
    ├── partials/                 ← HTML-фрагменти (Vite інжектить через плагін)
    │   ├── header.html           ← шапка сайту
    │   ├── hero.html             ← герой-секція
    │   ├── exercises.html        ← секція вправ
    │   └── footer.html           ← підвал сайту
    └── img/                      ← зображення
```

---

## Як це працює (для пояснення на захисті)

### 1. Vite та шаблон

Проєкт створено на основі шаблону `vanilla-app-template` від GoIT. Vite — це збирач (bundler), який:
- Обробляє імпорти JavaScript модулів
- Обробляє CSS імпорти (коли пишемо `import './css/styles.css'` в JS)
- Має Hot Module Replacement — автоматично оновлює сторінку при зміні файлів
- Збирає фінальну версію командою `npm run build`

Плагін `vite-plugin-html-inject` дозволяє використовувати `<load src="..." />` в HTML для підключення партіалів (фрагментів).

### 2. Точки входу

**main.js** — для `index.html` (головна сторінка):
```js
import './css/styles.css';       // підключаємо стилі
import { initQuote } from './js/quote.js';
// ... інші імпорти

document.addEventListener('DOMContentLoaded', () => {
  initQuote();       // завантажити цитату
  initExercises();   // ініціалізувати каталог вправ
  initSubscribe();   // обробник форми підписки
  initMobileMenu();  // бургер-меню
  initScrollTop();   // кнопка "вгору"
});
```

**page-2.js** — для `page-2.html` (сторінка Favorites).

### 3. API запити (api.js)

Всі запити до серверу GoIT зібрані в одному файлі. Використовую `fetch`:

```js
const BASE_URL = 'https://your-energy.b.goit.study/api';

export async function fetchQuote() {
  const resp = await fetch(`${BASE_URL}/quote`);
  return resp.json();
}
```

**Які ендпоінти є:**
- `GET /quote` — цитата дня
- `GET /filters?filter=Muscles&page=1&limit=12` — категорії фільтрів
- `GET /exercises?muscles=biceps&page=1&limit=9` — вправи за категорією
- `GET /exercises/:id` — деталі однієї вправи
- `PATCH /exercises/:id/rating` — поставити оцінку вправі
- `POST /subscription` — підписка на розсилку

### 4. Каталог вправ (exercises.js)

Є два режими відображення:

**Режим 1 — Фільтри (категорії):**
- Показує сітку карток з фоновими зображеннями (Muscles, Body parts, Equipment)
- При кліку на вкладку — завантажуються відповідні категорії
- Є пагінація

**Режим 2 — Вправи:**
- Після кліку на категорію — показуються картки вправ
- З'являється breadcrumb (шлях назад) і поле пошуку
- Кожна картка має кнопку Start (відкриває модалку) та серце (додати в обрані)

### 5. Модальні вікна (modal.js, rating-modal.js)

**Модалка вправи:**
- Створюю оверлей через `document.createElement('div')`
- Додаю до `document.body`
- Завантажую дані через `fetchExerciseById(id)`
- Закриття: клік на оверлей, кнопка ✕, клавіша Escape

**Модалка рейтингу:**
- Відкривається з модалки вправи (кнопка "Give a rating")
- Є зірки (radio-кнопки) та поле email
- Відправляє PATCH запит через `rateExercise()`

### 6. Обрані вправи (favorites-storage.js)

Використовую `localStorage` для збереження:

```js
export function getFavorites() {
  return JSON.parse(localStorage.getItem('favorites') || '[]');
}

export function addFavorite(exercise) {
  const favs = getFavorites();
  if (!favs.find(f => f._id === exercise._id)) {
    favs.push(exercise);
    localStorage.setItem('favorites', JSON.stringify(favs));
  }
}
```

`localStorage` — це вбудоване сховище браузера. Дані зберігаються навіть після перезавантаження сторінки. Зберігаю масив об'єктів вправ як JSON-рядок.

### 7. Цитата дня (quote.js)

- Перевіряю чи є збережена цитата на сьогодні в localStorage
- Якщо дата збігається — використовую кешовану
- Якщо ні — роблю запит до API і зберігаю
- Це оптимізація щоб не робити зайвих запитів

### 8. CSS

Стилі розбиті по файлах для зручності. Є CSS-змінні в `base.css`:
```css
:root {
  --bg-primary: #f7f7f7;
  --bg-dark: #1b1b1b;
  --text-primary: #1b1b1b;
  --text-light: #f7f7f7;
}
```

Для адаптивності використовую `@media`:
```css
.container { max-width: 375px; }
@media(min-width: 768px) { .container { max-width: 768px; } }
@media(min-width: 1440px) { .container { max-width: 1440px; } }
```

Три брейкпоінти: мобілка (375px), планшет (768px), десктоп (1440px).

### 9. HTML партіали

Завдяки плагіну `vite-plugin-html-inject` можна розбити HTML на частини:
```html
<load src="./partials/header.html" />
```
Vite при збірці автоматично вставляє вміст файлу на місце тегу `<load>`.

### 10. Деплой на GitHub Pages

В папці `.github/workflows/deploy.yml` є конфігурація GitHub Actions:
- При пуші в гілку `main` автоматично запускається збірка
- Файли з папки `dist` публікуються на GitHub Pages у гілку `gh-pages`
- В `package.json` потрібно вказати назву свого репозиторію в прапорі `--base`

---

## Можливі питання на захисті

**Q: Чому використовуєш import/export?**
A: Це ES-модулі. Vite підтримує їх нативно. Кожен файл — окремий модуль зі своїм scope. Export — щоб інші файли могли використовувати функцію, import — щоб підключити.

**Q: Що таке async/await?**
A: Це синтаксис для роботи з асинхронними операціями (промісами). `await` зупиняє виконання функції поки проміс не завершиться. Замість `.then()` — більш читабельний код.

**Q: Як працює fetch?**
A: `fetch()` — це вбудована функція для HTTP-запитів. Повертає проміс. `resp.json()` — парсить відповідь як JSON.

**Q: Навіщо localStorage?**
A: Для збереження обраних вправ між сесіями. Дані зберігаються в браузері і не зникають при перезавантаженні сторінки. Працює як key-value сховище.

**Q: Як працює модальне вікно?**
A: Створюю div-елемент через JavaScript, додаю його в body. Встановлюю CSS position:fixed щоб він був поверх всього. Закриваю — видаляю елемент з DOM.

**Q: Що таке event delegation?**
A: Замість того щоб навішувати обробник на кожну кнопку окремо, можна навісити один обробник на батьківський елемент і перевіряти `event.target`. Але в цьому проєкті я навішую обробники напряму на кнопки через `querySelectorAll`.

**Q: Як працює пагінація?**
A: API повертає `totalPages`. Я рендерю кнопки від 1 до totalPages. При кліку — викликаю callback з номером сторінки, який перезавантажує дані.
