// =========================================================================
// 1. БАЗА ДАННЫХ ВЫПОЛНЕННЫХ ПРОЕКТОВ (PORTFOLIO)
// =========================================================================
const portfolioProjects = [
    {
        id: 1,
        name: "Apple Store Clone",
        description: "Премиальный интернет-магазин с выбором памяти (128GB - 1TB), автоматическим пересчетом цен, корзиной с изменением количества и выбором систем оплаты.",
        icon: "",
        tags: ["HTML5", "CSS3", "JavaScript"]
    },
    {
        id: 2,
        name: "Minecraft Staff Applications",
        description: "Автоматизированный сайт для подачи заявлений на должность модератора/администратора майнкрафт-сервера с валидацией анкет и отправкой в логи.",
        icon: "⛏️",
        tags: ["HTML5", "CSS3", "JS Logic"]
    },
    {
        id: 3,
        name: "Portugal National Team Hub",
        description: "Информационный портал о сборной Португалии по футболу с историческими фактами, составом команды и таймлайном турнирных путешествий.",
        icon: "⚽",
        tags: ["HTML", "CSS", "UI/UX Design"]
    },
    {
        id: 4,
        name: "Landing Page для бизнеса",
        description: "Высококонверсионный одностраничный сайт на платформе Tilda с кастомными блоками в Zero Block, мессенджерами и адаптацией под сотовые телефоны.",
        icon: "🚀",
        tags: ["Tilda", "Zero Block", "CRM"]
    }
];

// Функция автоматической отрисовки карточек проектов
function renderPortfolio() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = portfolioProjects.map(project => `
        <div class="project-card">
            <div class="project-banner">
                <span style="font-size: 60px;">${project.icon}</span>
            </div>
            <div class="project-info">
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags.map(tag => `<span>${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}


// =========================================================================
// 2. ЛОГИКА ИНТЕРАКТИВНЫХ ОТЗЫВОВ СО ЗВЕЗДАМИ
// =========================================================================

// Начальные отзывы, чтобы страница не пустовала
const defaultReviews = [
    { name: "Александр", text: "Заказывал сайт для своего игрового сервера. Работа выполнена в срок, кастомные скрипты работают без багов!", rating: 5, date: "15.04.2026" },
    { name: "Мария", text: "Отличный лендинг на Тильде! itzw1ntezzz учел все пожелания по дизайну Zero Block.", rating: 5, date: "02.05.2026" }
];

let reviews = JSON.parse(localStorage.getItem('portfolio_reviews_stars_final')) || defaultReviews;
let selectedRating = 5; // По умолчанию выбрано 5 звезд

// Логика переключения визуальных звезд в самой форме (при клике)
function setRating(rating) {
    selectedRating = rating;
    const stars = document.querySelectorAll('.star-rating-form .star-item');
    
    stars.forEach(star => {
        const val = parseInt(star.getAttribute('data-value'));
        if (val <= rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Функция генерации золотых звезд для текста добавленного отзыва
function getStarsHtml(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '<span style="color: #ffcc00; margin-right: 2px;">★</span>';
        } else {
            stars += '<span style="color: #444446; margin-right: 2px;">★</span>';
        }
    }
    return stars;
}

// Отрисовка списка отзывов на странице
function renderReviews() {
    const container = document.getElementById('reviews-container');
    if (!container) return;

    if (reviews.length === 0) {
        container.innerHTML = '<p style="color:#86868b; text-align:center;">Отзывов пока нет. Будьте первым!</p>';
        return;
    }

    container.innerHTML = reviews.map(rev => `
        <div class="review-item">
            <div class="review-header">
                <div>
                    <strong>${escapeHtml(rev.name)}</strong>
                    <div class="review-stars-display" style="margin-top: 4px;">${getStarsHtml(rev.rating)}</div>
                </div>
                <span>${rev.date}</span>
            </div>
            <p class="review-text" style="margin-top: 10px;">${escapeHtml(rev.text)}</p>
        </div>
    `).join('');
}

// Добавление нового отзыва из формы
function addReview(event) {
    event.preventDefault();

    const nameInput = document.getElementById('rev-name');
    const textInput = document.getElementById('rev-text');

    if (!nameInput.value.trim() || !textInput.value.trim()) return;

    const today = new Date();
    const formattedDate = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${today.getFullYear()}`;

    const newReview = {
        name: nameInput.value,
        text: textInput.value,
        rating: selectedRating,
        date: formattedDate
    };

    reviews.unshift(newReview);
    localStorage.setItem('portfolio_reviews_stars_final', JSON.stringify(reviews));

    renderReviews();
    
    // Полная очистка полей формы после отправки
    nameInput.value = '';
    textInput.value = '';
    setRating(5);
}

// Экранирование HTML-тегов для защиты сайта от XSS-атак
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}


// =========================================================================
// 3. ИНИЦИАЛИЗАЦИЯ И СИНХРОНИЗАЦИЯ ЗАПУСКА СТРАНИЦЫ
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    renderPortfolio();
    renderReviews();
});
