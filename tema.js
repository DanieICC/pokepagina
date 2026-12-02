/* Interruptor compartido para mostrar u ocultar el patrón del fondo. */
(() => {
    const body = document.body;
    const buttons = document.querySelectorAll('[data-pattern-toggle]');
    const storageKey = 'poke-estacion-pattern-enabled';
    let enabled = true;

    try {
        const saved = localStorage.getItem(storageKey);
        if (saved === 'false') enabled = false;
    } catch (_) {
        // La página sigue funcionando aunque el navegador bloquee localStorage.
    }

    function apply(value) {
        enabled = Boolean(value);
        body.classList.toggle('pattern-hidden', !enabled);
        buttons.forEach(button => {
            button.setAttribute('aria-pressed', String(enabled));
            button.setAttribute('aria-label', enabled
                ? 'Desactivar patrón de Poké Balls'
                : 'Activar patrón de Poké Balls');
            button.title = enabled ? 'Desactivar patrón' : 'Activar patrón';
        });
        try { localStorage.setItem(storageKey, String(enabled)); } catch (_) {}
    }

    buttons.forEach(button => button.addEventListener('click', () => apply(!enabled)));
    apply(enabled);
})();
