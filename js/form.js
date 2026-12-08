document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('order-form');
    const message = document.getElementById('form-message');

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Отменяем перезагрузку страницы

            // Собираем данные из формы
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Проверка на пустые значения (хотя required уже помогает)
            if (!data.customerName || !data.quantity || !data.payment) {
                message.textContent = 'Пожалуйста, заполните все поля.';
                message.style.color = 'red';
                return;
            }

            // Отправляем на тестовый сервер (httpbin.org)
            fetch('https://httpbin.org/post', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })
            .then(response => {
                if (!response.ok) throw new Error('Ошибка отправки');
                return response.json();
            })
            .then(() => {
                message.textContent = `Спасибо, ${data.customerName}! Заказ на ${data.quantity} шт. принят.`;
                message.style.color = 'green';
                form.reset(); // Очищаем форму
            })
            .catch(error => {
                message.textContent = 'Ошибка отправки. Попробуйте позже.';
                message.style.color = 'red';
                console.error(error);
            });
        });
    }
});