// Ждём загрузки страницы
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Мобильное меню ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // --- 2. Функция для загрузки JSON ---
    // Принимает путь к файлу и функцию, которая выполнится после загрузки
    async function loadJSON(url, callback) {
        try {
            const response = await fetch(url); // 1. Скачиваем файл
            if (!response.ok) throw new Error('Ошибка HTTP: ' + response.status);
            const data = await response.json(); // 2. Превращаем в JS-объект
            callback(data); // 3. Передаём данные дальше
        } catch (error) {
            console.error('Ошибка загрузки:', error);
        }
    }

    // --- 3. Если мы на странице каталога ---
    const container = document.getElementById('items-container');
    if (container) {
        loadJSON('data/items.json', (items) => {
            container.innerHTML = ''; // очищаем
            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="card-img">
                    <div class="card-content">
                        <h3>${item.name}</h3>
                        <p>${item.price} ₽</p>
                        <p>${item.description}</p>
                    </div>
                `;
                container.appendChild(card);
            });
        });
    }

    // --- 4. Если мы на странице "Обо мне" ---
    const studentSection = document.getElementById('student-info');
    if (studentSection) {
        loadJSON('data/student.json', (data) => {
            studentSection.innerHTML = `
                <h2>Студент</h2>
                <div class="profile-card">
                    <img src="${data.student.photo}" alt="${data.student.name}" class="avatar">
                    <h3>${data.student.name}</h3>
                    <p>Email: <a href="mailto:${data.student.email}">${data.student.email}</a></p>
                    <p><a href="${data.student.kr1}" target="_blank">Контрольная 1</a></p>
                    <p><a href="${data.student.kr2}" target="_blank">Контрольная 2</a></p>
                </div>

                <h2>Образовательная программа</h2>
                <p><strong>${data.program.name}</strong></p>
                <p><a href="${data.program.link}" target="_blank">Сайт программы</a></p>

                <h3>Менеджер программы</h3>
                <div class="profile-card">
                    <img src="${data.program.manager.photo}" alt="${data.program.manager.name}" class="avatar">
                    <p>${data.program.manager.name}</p>
                    <p>Email: <a href="mailto:${data.program.manager.email}">${data.program.manager.email}</a></p>
                    <p><a href="${data.program.manager.page}" target="_blank">Страница менеджера</a></p>
                </div>
            `;
        });
    }
});