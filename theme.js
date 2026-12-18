console.log('Theme file loaded');
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(isNightMode) {

    document.body.classList.toggle('night-mode', isNightMode);

    themeToggle.textContent = isNightMode
        ? 'Day Mode'
        : 'Night Mode';

    themeToggle.setAttribute('aria-pressed', String(isNightMode));

    localStorage.setItem(
        'dreamteem-theme',
        isNightMode ? 'night' : 'day'
    );

}

themeToggle.addEventListener('click', () => {

    const isNightMode =
        !document.body.classList.contains('night-mode');

    applyTheme(isNightMode);

});

const savedTheme = localStorage.getItem('dreamteem-theme');

applyTheme(savedTheme === 'night');