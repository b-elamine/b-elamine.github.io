/* ── THEME TOGGLE ── */
const root = document.documentElement;
const btn  = document.getElementById('theme-toggle');
const label = document.getElementById('toggle-label');

// Determine initial state: saved preference, or fall back to system
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
let isDark = saved === 'light' || (!saved && prefersDark);

function applyTheme(dark) {
  root.classList.toggle('dark', dark);
  root.classList.toggle('light', !dark);
  label.textContent = dark ? 'Dark' : 'Light';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

// Apply on load (no flash)
applyTheme(isDark);

btn.addEventListener('click', () => {
  isDark = !isDark;
  applyTheme(isDark);
});

/* ── NAV ACTIVE HIGHLIGHT ── */
const navLinks = document.querySelectorAll('nav a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`nav a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
