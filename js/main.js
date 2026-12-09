document.addEventListener('DOMContentLoaded', () => {

    // --- Мобилка ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }

    // --- Загрузка JSON ---
    async function loadJSON(url, callback) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Ошибка HTTP: ' + response.status);
            const data = await response.json();
            callback(data);
        } catch (error) {
            console.error('Ошибка загрузки:', error);
        }
    }

    // --- Каталог + корзина ---
    const container = document.getElementById('items-container');
    if (container) {
        loadJSON('data/items.json', (items) => {
            container.innerHTML = '';
            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="card-img">
                    <div class="card-content">
                        <h3>${item.name}</h3>
                        <p>${item.price} ₽</p>
                        <p>${item.description}</p>
                        <div class="cart-controls">
                            <label for="qty-${item.id}">Кол-во:</label>
                            <input type="number" id="qty-${item.id}" name="quantity" value="1" min="1" max="10" class="qty-input">
                            <button class="add-to-cart-btn" data-product-name="${item.name}">В корзину</button>
                        </div>
                    </div>
                `;
                container.appendChild(card);
            });
        });

        // Корзина »
        container.addEventListener('click', (event) => {
            const btn = event.target.closest('.add-to-cart-btn');
            if (!btn) return;

            const productName = btn.dataset.productName;
            const qtyInput = btn.parentElement.querySelector('.qty-input');
            const quantity = qtyInput.value;

            let cart = JSON.parse (localStorage.getItem('cart')
        const
                
            
            
            const searchQuery = `Купить ${productName} ${quantity} шт.`;
            window.location.href = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
        });
    }

    // --- Обо мне ---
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
