const movies = [
    { title: "Интерстеллар", rating: "8.6", img: "https://via.placeholder.com/300x450?text=Interstellar" },
    { title: "Начало", rating: "8.8", img: "https://via.placeholder.com/300x450?text=Inception" },
    { title: "Темный рыцарь", rating: "9.0", img: "https://via.placeholder.com/300x450?text=Dark+Knight" },
    { title: "Форрест Гамп", rating: "8.8", img: "https://via.placeholder.com/300x450?text=Forrest+Gump" },
    { title: "Властелин колец", rating: "8.8", img: "https://via.placeholder.com/300x450?text=LOTR" },
    { title: "Матрица", rating: "8.7", img: "https://via.placeholder.com/300x450?text=Matrix" },
    { title: "Титаник", rating: "7.8", img: "https://via.placeholder.com/300x450?text=Titanic" },
    { title: "Спасти рядового Райана", rating: "8.6", img: "https://via.placeholder.com/300x450?text=Saving+Private+Ryan" }
];

let currentIndex = 0;
const cardsPerLoad = 3;
const grid = document.getElementById('movies-grid');
const loadMoreBtn = document.getElementById('load-more');
function renderMovies() {
    const end = currentIndex + cardsPerLoad;
    const toRender = movies.slice(currentIndex, end);

    toRender.forEach(movie => {
        const card = document.createElement('article');
        card.className = 'movie-card';
        card.innerHTML = `
            <img src="${movie.img}" alt="${movie.title}" loading="lazy">
            <div class="movie-info">
                <h3 class="movie-title">\${movie.title}</h3>
                <span class="movie-rating">Рейтинг: \${movie.rating}</span>
            </div>
        `;
        grid.appendChild(card);
    });

    currentIndex = end;

    if (currentIndex >= movies.length) {
        loadMoreBtn.style.display = 'none';
    }
}

loadMoreBtn.addEventListener('click', renderMovies);

const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    updateButtonText(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateButtonText(newTheme);
});

function updateButtonText(theme) {
    if (theme === 'dark') {
        themeToggle.textContent = '☀️ Светлая тема';
    } else {
        themeToggle.textContent = '🌙 Тёмная тема';
    }
}

const form = document.getElementById('feedback-form');

form.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+\$/;
    if (!emailPattern.test(email)) {
        alert('Пожалуйста, введите корректный email адрес.');
        return;
    }

    const feedbackData = { name, email, message };
    console.log('Данные формы:', feedbackData);

    alert('Спасибо! Ваше сообщение отправлено.');
    form.reset();
});

renderMovies();