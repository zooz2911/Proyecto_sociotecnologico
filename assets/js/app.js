document.addEventListener('DOMContentLoaded', () => {
    // 1. Animación Reveal al hacer scroll
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    reveals.forEach((el) => revealObserver.observe(el));

    // 2. Contadores animados para métricas
    const counters = document.querySelectorAll('.metric-number');
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'), 10);
            let current = 0;
            const increment = Math.max(1, Math.ceil(target / 30));

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    el.textContent = target;
                    clearInterval(timer);
                } else {
                    el.textContent = current;
                }
            }, 35);

            counterObserver.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach((c) => counterObserver.observe(c));

    // 3. Modal de Declaración del Proyecto
    const scopeModal = document.getElementById('scopeModal');
    const openBtn = document.getElementById('openScopeModal');
    const closeBtn = document.getElementById('closeScopeModal');

    if (openBtn && scopeModal && closeBtn) {
        openBtn.addEventListener('click', () => scopeModal.classList.add('open'));
        closeBtn.addEventListener('click', () => scopeModal.classList.remove('open'));
        scopeModal.addEventListener('click', (e) => {
            if (e.target === scopeModal) scopeModal.classList.remove('open');
        });
    }

    // 4. Notificación elegante para secciones aún en desarrollo
    const lockedCards = document.querySelectorAll('.locked-card');
    const toast = document.getElementById('toastMsg');
    let toastTimeout;

    lockedCards.forEach((card) => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const title = card.getAttribute('data-locked');
            if (!toast) return;
            toast.textContent = `La ${title} se habilitará en las próximas entregas del trayecto.`;
            toast.classList.add('show');
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => toast.classList.remove('show'), 3200);
        });
    });

    // 5. Resaltar enlace activo en el menú según el scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.main-nav .nav-link');

    window.addEventListener('scroll', () => {
        let currentId = '';
        sections.forEach((sec) => {
            const top = sec.offsetTop - 140;
            if (window.scrollY >= top) {
                currentId = sec.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (currentId && link.getAttribute('href').includes(`#${currentId}`)) {
                link.classList.add('active');
            }
        });
    });
});