document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('order-form');
    const message = document.getElementById('form-message');

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            if (!data.customerName || !data.quantity || !data.payment) {
                message.textContent = 'Пожалуйста, заполните все поля.';
                message.style.color = 'red';
                return;
            }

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
                form.reset();
            })
            .catch(error => {
                message.textContent = 'Ошибка отправки. Попробуйте позже.';
                message.style.color = 'red';
                console.error(error);
            });
        });
    }
});