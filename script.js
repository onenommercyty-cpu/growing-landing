/* ============ Задание 01. Массив проектов (12 штук: 4 landing, 4 shop, 4 app) ============ */
const projects = [
  // --- landing (React нет ни в одном: так проверяем Empty State) ---
  { id: 1,  title: "Travel Landing",   description: "Лендинг туристического сервиса.",       category: "landing", technologies: ["HTML", "CSS"],                       rating: 5, year: 2024, image: "https://images.pexels.com/photos/4698019/pexels-photo-4698019.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200"},
  { id: 2,  title: "Coffee House",     description: "Одностраничный сайт кофейни.",          category: "landing", technologies: ["HTML", "CSS", "JavaScript"],         rating: 4, year: 2023, image: "https://img.magnific.com/premium-photo/cafe-emblem-coffee-symbol-cafe-branding_1029473-198837.jpg?semt=ais_hybrid" },
  { id: 3,  title: "Fitness Promo",    description: "Промо-страница фитнес-клуба.",          category: "landing", technologies: ["HTML", "CSS"],                       rating: 3, year: 2022, image: "https://motionarray.imgix.net/preview-248832-ZX2emguezl-high_0016.jpg?w=660&q=60&fit=max&auto=format" },
  { id: 4,  title: "Growing Landing",  description: "Лендинг для продвижения продукта.",     category: "landing", technologies: ["HTML", "CSS", "JavaScript"],         rating: 5, year: 2025, image: "https://i.ytimg.com/vi/DZTq3bIMG-A/maxresdefault.jpg" },

  // --- shop ---
  { id: 5,  title: "Smart Shop",       description: "Интернет-магазин с корзиной.",          category: "shop",    technologies: ["HTML", "CSS", "JavaScript"],         rating: 4, year: 2025, image: "https://play-lh.googleusercontent.com/bOJIPcEMv6AJkopT3dwx2fMF3-l4ZeJYwMBXJ6LfY7Ip_bWILYfMCtoSO_a0iiu5ylI" },
  { id: 6,  title: "Book Store",       description: "Магазин книг с каталогом.",             category: "shop",    technologies: ["HTML", "CSS"],                       rating: 3, year: 2023, image: "https://thumbs.dreamstime.com/b/book-store-logo-icon-isolated-black-background-simple-vector-logo-book-store-logo-icon-isolated-black-background-417804390.jpg" },
  { id: 7,  title: "Sneaker Market",   description: "Магазин кроссовок с фильтрами.",        category: "shop",    technologies: ["HTML", "CSS", "JavaScript", "React"], rating: 5, year: 2026, image: "https://i.ytimg.com/vi/KwClE_zAuOA/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGDwgXyhyMA8=&rs=AOn4CLB_wDIW2OfIUsswF78bzupvhL5UWQ" },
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
let query = "";                       // ЛАБ 13 (задание 05): текст поиска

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
const searchInput = document.getElementById("project-search");   // ЛАБ 13
const searchClear = document.getElementById("search-clear");     // ЛАБ 13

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

/* ============ ЛАБ 13. Задания 03–04. Поиск (title + description + technologies) ============ */
function searchProjects(projects, query = "") {
  query = query.trim().toLowerCase();
  return projects.filter(project =>
    project.title.toLowerCase().includes(query) ||
    project.description.toLowerCase().includes(query) ||
    project.technologies.some(tech => tech.toLowerCase().includes(query))
  ); // пустой запрос: includes("") всегда true, вернутся все проекты
}

/* ============ Задание 15 (лаб.12) + ЛАБ 13 задание 05. Единое обновление ============ */
function updateProjects() {
  let result = searchProjects(projects, query);      // 0. поиск (ЛАБ 13)
  result = filterProjects(result, category);         // 1. категория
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

// ЛАБ 13, задание 02: поиск при вводе
searchInput.addEventListener("input", () => {
  query = searchInput.value;
  limit = LIMIT_STEP;                // при новом запросе сбрасываем лимит
  updateProjects();
});

// ЛАБ 13, задание 02: кнопка «Очистить»
searchClear.addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  limit = LIMIT_STEP;
  updateProjects();                  // обновляем вручную
  searchInput.focus();
});

// Начальный вызов — после подключения событий
updateProjects();


/* =====================================================================
   ЛАБ 13. ФОРМА ОБРАТНОЙ СВЯЗИ
   ===================================================================== */

/* ---------- Элементы формы ---------- */
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const nameError = document.querySelector("#name-error");
const emailInput = document.querySelector("#email");
const emailError = document.querySelector("#email-error");
const phoneInput = document.querySelector("#phone");
const phoneError = document.querySelector("#phone-error");
const serviceSelect = document.querySelector("#service");
const serviceError = document.querySelector("#service-error");
const messageInput = document.querySelector("#message");
const messageError = document.querySelector("#message-error");
const messageCount = document.querySelector("#message-count");
const agreeInput = document.querySelector("#agree");
const agreeError = document.querySelector("#agree-error");
const formSuccess = document.querySelector("#form-success");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

/* ---------- Показ результата проверки ---------- */
function showResult(input, error, message) {
  error.textContent = message;
  input.classList.toggle("invalid", message !== "");
  input.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

/* ---------- Задания 08–10, 12: валидаторы (каждый возвращает boolean) ---------- */
function validateName() {
  const value = nameInput.value.trim();
  let message = "";
  if (value === "") message = "Введите имя";
  else if (value.length < 2) message = "Имя минимум 2 символа";
  else if (value.length > 50) message = "Имя не больше 50 символов";
  else if (!nameRe.test(value)) message = "Только буквы, пробел и дефис";
  return showResult(nameInput, nameError, message);
}

function validateEmail() {
  const valid = emailRe.test(emailInput.value.trim());
  return showResult(emailInput, emailError, valid ? "" : "Введите корректный email");
}

function validatePhone() {
  const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");
  const valid = phoneRe.test(phone);
  return showResult(phoneInput, phoneError,
    valid ? "" : "Введите номер: +996 (XXX) XXX-XXX");
}

function validateService() {
  const valid = serviceSelect.value !== "";
  return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу");
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  let message = "";
  if (length < 10) message = "Сообщение минимум 10 символов";
  else if (length > 500) message = "Сообщение не больше 500 символов";
  return showResult(messageInput, messageError, message);
}

function validateAgreement() {
  return showResult(agreeInput, agreeError,
    agreeInput.checked ? "" : "Необходимо согласие с условиями");
}

// проверка поля при уходе из него (события blur / change)
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
serviceSelect.addEventListener("change", validateService);
messageInput.addEventListener("blur", validateMessage);
agreeInput.addEventListener("change", validateAgreement);

/* ---------- Задание 11: маска телефона +996 (XXX) XXX-XXX ---------- */
phoneInput.addEventListener("input", () => {
  let digits = phoneInput.value.replace(/\D/g, "");          // 1. только цифры

  // 2. убираем код страны (при вставке полного номера или из самой маски)
  if (phoneInput.value.startsWith("+996") ||
      (digits.length > 9 && digits.startsWith("996"))) {
    digits = digits.slice(3);
  }

  digits = digits.slice(0, 9);                               // 3. максимум 9 цифр

  // 4. собираем по частям (пустое поле остаётся пустым: очистка и Backspace работают)
  let result = digits ? `+996 (${digits.slice(0, 3)}` : "";
  if (digits.length > 3) result += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) result += `-${digits.slice(6, 9)}`;

  phoneInput.value = result;
});

/* ---------- Задание 12: счётчик сообщения ---------- */
messageInput.addEventListener("input", () => {
  const length = messageInput.value.length;
  messageCount.textContent = length;
  messageCount.parentElement.classList.toggle("is-limit", length >= 500);
});

/* ---------- Задания 07 и 13: отправка формы ---------- */
function resetFormStates() {
  form.querySelectorAll(".invalid, .valid").forEach(el => {
    el.classList.remove("invalid", "valid");
    el.removeAttribute("aria-invalid");
  });
  form.querySelectorAll(".field-error").forEach(el => {
    el.textContent = "";
  });
  messageCount.textContent = "0";
  messageCount.parentElement.classList.remove("is-limit");
}

form.addEventListener("submit", event => {
  event.preventDefault();
  formSuccess.textContent = "";

  // вызываем ВСЕ валидаторы отдельно, чтобы все ошибки были видны сразу
  const a = validateName(), b = validateEmail();
  const c = validatePhone(), e = validateService();
  const f = validateMessage(), g = validateAgreement();
  if (!(a && b && c && e && f && g)) return;                 // при ошибке форму не очищаем

  const data = Object.fromEntries(new FormData(form));
  console.log("Данные формы:", data);                        // «отправка» без сервера

  form.reset();
  resetFormStates();
  formSuccess.textContent = "Сообщение успешно отправлено!";
});

// когда пользователь снова начал печатать — прячем сообщение об успехе
form.addEventListener("input", () => {
  formSuccess.textContent = "";
});

/* ---------- Задание 14: кнопка «Заказать» -> форма ---------- */
document.querySelectorAll(".order-btn").forEach(button => {
  button.addEventListener("click", () => {
    serviceSelect.value = button.dataset.service;            // совпадает с option.value
    validateService();
    form.scrollIntoView({ behavior: "smooth" });
    nameInput.focus({ preventScroll: true });
  });
});