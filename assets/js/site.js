// Highlight the sidebar entry of the section currently in view.
(function () {
    const links = new Map();
    document.querySelectorAll('.nav a[href^="#"]').forEach((a) => links.set(a.getAttribute('href').slice(1), a));
    const sections = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const visible = new Set();
    let last = null;
    const update = () => {
        // At the very bottom the last section may be too short to reach the
        // trigger band, so select it explicitly.
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        const current = atBottom ? sections[sections.length - 1]
            : sections.find((s) => visible.has(s.id)) || null;
        if (current === last) return;
        last = current;
        links.forEach((a, id) => a.classList.toggle('on', current !== null && id === current.id));
        const on = current && links.get(current.id);
        if (on && on.parentElement.scrollWidth > on.parentElement.clientWidth) {
            on.parentElement.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' });
        }
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        update();
    }, { rootMargin: '-20% 0px -60% 0px' });
    sections.forEach((s) => observer.observe(s));
    window.addEventListener('scroll', update, { passive: true });
})();

// Light/dark toggle. With no saved choice the page follows the system setting;
// choosing the theme the system already uses clears the saved choice again.
(function () {
    const root = document.documentElement;
    const button = document.querySelector('.theme-toggle');
    const system = window.matchMedia('(prefers-color-scheme: light)');
    if (!button) return;

    const effective = () => root.getAttribute('data-theme') || (system.matches ? 'light' : 'dark');
    const render = () => {
        const theme = effective();
        root.classList.toggle('is-light', theme === 'light');
        const label = theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
        button.setAttribute('aria-label', label);
        button.title = label;
        document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
            m.content = theme === 'light' ? '#f6f7f9' : '#0b0f17';
        });
    };

    button.addEventListener('click', () => {
        const next = effective() === 'light' ? 'dark' : 'light';
        const systemTheme = system.matches ? 'light' : 'dark';
        try {
            if (next === systemTheme) {
                root.removeAttribute('data-theme');
                localStorage.removeItem('theme');
            } else {
                root.setAttribute('data-theme', next);
                localStorage.setItem('theme', next);
            }
        } catch (e) {
            root.setAttribute('data-theme', next);
        }
        render();
    });
    system.addEventListener('change', render);
    button.hidden = false;
    render();
})();
