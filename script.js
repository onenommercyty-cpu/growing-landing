
/* ============ Задание 01. Массив проектов (12 штук: 4 landing, 4 shop, 4 app) ============ */
const projects = [
  // --- landing (React нет ни в одном: так проверяем Empty State) ---
  { id: 1,  title: "Travel Landing",   description: "Лендинг туристического сервиса.",       category: "landing", technologies: ["HTML", "CSS"],                       rating: 5, year: 2024, image: "https://images.pexels.com/photos/4698019/pexels-photo-4698019.jpeg?auto=compress&amp;cs=tinysrgb&amp;h=627&amp;fit=crop&amp;w=1200"},
  { id: 2,  title: "Coffee House",     description: "Одностраничный сайт кофейни.",          category: "landing", technologies: ["HTML", "CSS", "JavaScript"],         rating: 4, year: 2023, image: "https://img.magnific.com/premium-photo/cafe-emblem-coffee-symbol-cafe-branding_1029473-198837.jpg?semt=ais_hybrid" },
  { id: 3,  title: "Fitness Promo",    description: "Промо-страница фитнес-клуба.",          category: "landing", technologies: ["HTML", "CSS"],                       rating: 3, year: 2022, image: "https://motionarray.imgix.net/preview-248832-ZX2emguezl-high_0016.jpg?w=660&q=60&fit=max&auto=format" },
  { id: 4,  title: "Growing Landing",  description: "Лендинг для продвижения продукта.",     category: "landing", technologies: ["HTML", "CSS", "JavaScript"],         rating: 5, year: 2025, image: "https://i.ytimg.com/vi/DZTq3bIMG-A/maxresdefault.jpg" },

  // --- shop ---
  { id: 5,  title: "Smart Shop",       description: "Интернет-магазин с корзиной.",          category: "shop",    technologies: ["HTML", "CSS", "JavaScript"],         rating: 4, year: 2025, image: "https://play-lh.googleusercontent.com/bOJIPcEMv6AJkopT3dwx2fMF3-l4ZeJYwMBXJ6LfY7Ip_bWILYfMCtoSO_a0iiu5ylI" },
  { id: 6,  title: "Book Store",       description: "Магазин книг с каталогом.",             category: "shop",    technologies: ["HTML", "CSS"],                       rating: 3, year: 2023, image: "https://thumbs.dreamstime.com/b/book-store-logo-icon-isolated-black-background-simple-vector-logo-book-store-logo-icon-isolated-black-background-417804390.jpg" },
  { id: 7,  title: "Sneaker Market",   description: "Магазин кроссовок с фильтрами.",        category: "shop",    technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "https://i.ytimg.com/vi/KwClE_zAuOA/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGDwgXyhyMA8=&amp;rs=AOn4CLB_wDIW2OfIUsswF78bzupvhL5UWQ" },
  { id: 8,  title: "Flower Shop",      description: "Доставка цветов.",                      category: "shop",    technologies: ["HTML", "CSS"],                       rating: 2, year: 2022, image: "https://static.tildacdn.info/tild6235-3337-4530-b765-306531346566/photo.png" },

  // --- app ---
  { id: 9,  title: "Task Manager",     description: "Менеджер задач со списками.",           category: "app",     technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "https://freesoft.ru/storage/images/781/7802/780190/780190_normal.png" },
  { id: 10, title: "Weather App",      description: "Приложение прогноза погоды.",           category: "app",     technologies: ["HTML", "CSS", "JavaScript"],         rating: 4, year: 2024, image: "https://play-lh.googleusercontent.com/ri0iMl7X1CVZGi1OKUcTFRxcjxJX0dgOk5DvBVH3JQgWlyL-lwyEvg_XqbEMgEEE54pUm2HP-25DfM-Mbv89Hc8" },
  { id: 11, title: "Budget Tracker",   description: "Учёт доходов и расходов.",              category: "app",     technologies: ["JavaScript", "React"],               rating: 4, year: 2025, image: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/e4/19/ea/e419ea90-bb43-7566-f3cf-cadf13e93a91/Placeholder.mill/1200x630wa.jpg" },
  { id: 12, title: "Notes",            description: "Простое приложение для заметок.",       category: "app",     technologies: ["HTML", "CSS", "JavaScript"],         rating: 3, year: 2023, image: "https://play-lh.googleusercontent.com/ozbZqPLuKM8cVETMfhF-GuxNJ0tyzdq3NCY2Zqqs5XO6rzSRNIU4zu_EUMnDfdQ5Ihc" }
];

/* ============ Задания 04-06. Упражнения в консоли ============ */

// 04. map() — новый массив названий (исходные объекты не меняются)
const titles = projects.map(project => project.title);
console.log("Названия:", titles, "длина:", titles.length === projects.length);

// 05. find() — поиск по ID
const foundProject = projects.find(project => project.id === 3);
console.log("Найден:", foundProject); // объект

const missingProject = projects.find(project => project.id === 999);
console.log("Не найден:", missingProject); // undefined
// missingProject.title вызвало бы TypeError: у undefined нет свойств.
// Поэтому сначала проверяем результат:
if (missingProject) {
  console.log(missingProject.title);
} else {
  console.log("Проект с таким ID не найден");
}

// 06. some() + includes() — есть ли проект с технологией
const hasReact = projects.some(project => project.technologies.includes("React"));
const hasVue = projects.some(project => project.technologies.includes("Vue"));
console.log("Есть React:", hasReact); // true
console.log("Есть Vue:", hasVue);     // false

/* ============ Состояние приложения (задание 15) ============ */
const LIMIT_STEP = 4;

let category = "all";
let technology = "all";
let sortBy = "default";
let limit = LIMIT_STEP;

/* ============ Ссылки на элементы ============ */
const projectsList = document.getElementById("projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.getElementById("tech");
const sortSelect = document.getElementById("sort");
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const visibleEl = document.getElementById("visible");
const emptyState = document.getElementById("empty-state");
const showMoreBtn = document.getElementById("show-more");

/* ============ Задание 07. Создание одной карточки ============ */
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("project-card");

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.title;
  img.classList.add("project-card__image");

  const title = document.createElement("h3");
  title.classList.add("project-card__title");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.classList.add("project-card__desc");
  desc.textContent = project.description;

  // Теги технологий берём из массива
  const techList = document.createElement("div");
  techList.classList.add("project-card__techs");
  project.technologies.forEach(tech => {
    const tag = document.createElement("span");
    tag.classList.add("tech-tag");
    tag.textContent = tech;
    techList.appendChild(tag);
  });

  // Рейтинг и год
  const meta = document.createElement("div");
  meta.classList.add("project-card__meta");

  const rating = document.createElement("span");
  rating.classList.add("project-card__rating");
  rating.textContent = "★ " + project.rating + "/5";

  const year = document.createElement("span");
  year.classList.add("project-card__year");
  year.textContent = project.year;

  meta.appendChild(rating);
  meta.appendChild(year);

  // Собираем в нужном порядке
  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(techList);
  card.appendChild(meta);

  return card; // возвращаем DOM-элемент
}

/* ============ Задание 08. Вывод карточек ============ */
function renderProjects(list, limit = 4) {
  projectsList.textContent = ""; // очищаем контейнер (без innerHTML)

  const visibleProjects = list.slice(0, limit); //вырезает первые limit проектов
  visibleProjects.forEach(project => {
    projectsList.appendChild(createProjectCard(project));//для каждого проекта создаем карточку (createProjectCard) и вставляем в контейнер на странице
  });
}

/* ============ Задание 09. Фильтр по категории ============ */
function filterProjects(list, category = "all") {
  if (category === "all") {
    return list;
  }
  return list.filter(project => project.category === category);
}

/* ============ Задание 10. Фильтр по технологии ============ */
function filterByTechnology(list, technology = "all") {
  if (technology === "all") {
    return list;
  }
  // includes() сравнивает точно (с учётом регистра)
  return list.filter(project => project.technologies.includes(technology));
}

/* ============ Задание 11. Сортировка (на копии) ============ */
function sortProjects(list, sortBy = "default") {
  const result = [...list]; // Spread: копия, исходный массив не трогаем

  switch (sortBy) {
    case "name-asc":
      result.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "name-desc":
      result.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "rating-desc":
      result.sort((a, b) => b.rating - a.rating);
      break;
    case "year-desc":
      result.sort((a, b) => b.year - a.year);
      break;
    default:
      break; // исходный порядок
  }

  return result;
}

/* ============ Задание 12. Счётчик ============ */
function updateCounter(count) {
  countEl.textContent = count;                      // найдено
  totalEl.textContent = projects.length;            // всего 12
  visibleEl.textContent = Math.min(count, limit);   // отображается
}

/* ============ Задание 14. Empty State ============ */
function updateEmptyState(list) {
  const isEmpty = list.length === 0;

  // Сообщение видно только при пустом результате
  emptyState.classList.toggle("hidden", !isEmpty);

  // Кнопка скрыта, если показано всё (в том числе при 0)
  showMoreBtn.classList.toggle("hidden", limit >= list.length);
}

/* ============ Задание 15. Единое обновление ============ */
function updateProjects() {
  let result = filterProjects(projects, category);   // 1. категория
  result = filterByTechnology(result, technology);   // 2. технология
  result = sortProjects(result, sortBy);             // 3. сортировка

  renderProjects(result, limit);                     // 4. карточки
  updateCounter(result.length);                      // 5. счётчик
  updateEmptyState(result);                          // 6. Empty State
}

/* ============ Задание 13. Показать ещё ============ */
function showMore() {
  limit += LIMIT_STEP; // 4 → 8 → 12
  updateProjects();
}

/* ============ Обработчики событий (по одному на элемент) ============ */

// Категории (задание 09)
categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    category = btn.dataset.category; // читаем data-category
    limit = LIMIT_STEP;              // сброс лимита
    updateProjects();
  });
});

// Технология (задание 10)
techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = LIMIT_STEP;
  updateProjects();
});

// Сортировка (задание 11)
sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = LIMIT_STEP;
  updateProjects();
});

// Показать ещё (задание 13)
showMoreBtn.addEventListener("click", showMore);

// Начальный вызов — после подключения событий
updateProjects();