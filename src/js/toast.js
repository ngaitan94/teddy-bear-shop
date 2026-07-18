const TOAST_DURATION_MS = 5000;

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function removeToast(toastEl) {
    if (!toastEl || !toastEl.parentNode) return;
    toastEl.classList.add('toast--hiding');

    function handleAnimationEnd() {
        toastEl.removeEventListener('animationend', handleAnimationEnd);
        if (toastEl.dataset.timeoutId) {
            clearTimeout(Number(toastEl.dataset.timeoutId));
        }
        toastEl.remove();
    }
    toastEl.addEventListener('animationend', handleAnimationEnd);
}

export function showToastNotification(title, message = '', type = 'alert') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<h3>${escapeHtml(title)}</h3>${message ? `<p>${escapeHtml(message)}</p>` : ''}`;

    container.appendChild(toast);

    const timeoutId = setTimeout(() => removeToast(toast), TOAST_DURATION_MS);
    toast.dataset.timeoutId = timeoutId;
}
