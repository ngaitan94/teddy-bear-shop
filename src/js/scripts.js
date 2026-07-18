import { showToastNotification } from './toast.js';

//VARIABLES

//LISTENERS
document.addEventListener('DOMContentLoaded', () => {
    startApp();
    initNewsletterForm();
});

//FUNCTIONS
function startApp() {
    console.log('%cAgencia Inadaptado.cl - Inadapress V1', 'color: #ad0000; font-size:12px; font-weight: bold; background-color: #f5f5f5; padding: 10px; border-radius: 5px; text-transform: uppercase;');
}

function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = form.querySelector('input[name="email"]');
        const submitBtn = form.querySelector('button[type="submit"]');
        const email = input?.value?.trim() || '';

        if (!email) {
            showToastNotification('Error', 'Ingresa tu email.', 'error');
            return;
        }

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';
        }

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await res.json().catch(() => ({}));

            if (data.success) {
                showToastNotification('Listo', data.message || 'Te has suscrito correctamente.', 'success');
                form.reset();
            } else {
                showToastNotification('Error', data.message || 'No se pudo suscribir.', 'error');
            }
        } catch (err) {
            showToastNotification('Error', 'No se pudo conectar. Intenta más tarde.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Suscribirse';
            }
        }
    });
}

