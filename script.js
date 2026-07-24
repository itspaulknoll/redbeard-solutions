document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.site-nav');
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('primary-nav');

    if (!nav || !toggle || !menu) {
        return;
    }

    const closeMenu = ({ returnFocus = false } = {}) => {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('nav-open');

        if (returnFocus) {
            toggle.focus();
        }
    };

    const openMenu = () => {
        toggle.setAttribute('aria-expanded', 'true');
        menu.classList.add('is-open');
        document.body.classList.add('nav-open');
    };

    toggle.addEventListener('click', () => {
        if (toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu();
        } else {
            openMenu();
        }
    });

    menu.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            closeMenu({ returnFocus: true });
        }
    });

    document.addEventListener('click', (event) => {
        if (toggle.getAttribute('aria-expanded') === 'true' && !nav.contains(event.target)) {
            closeMenu();
        }
    });

    const desktopQuery = window.matchMedia('(min-width: 981px)');
    desktopQuery.addEventListener('change', (event) => {
        if (event.matches) {
            closeMenu();
        }
    });
});
