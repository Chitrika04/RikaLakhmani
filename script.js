// Light / Dark theme toggle
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
  });
}

// AI Experiments category filter
const filterPills = document.querySelectorAll('.filter-pill');
const expCards = document.querySelectorAll('.exp-card');

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');

    const selected = pill.getAttribute('data-filter');
    expCards.forEach((card) => {
      const cats = (card.getAttribute('data-category') || '').split(' ');
      if (selected === 'all' || cats.includes(selected)) {
        card.classList.remove('is-hidden');
      } else {
        card.classList.add('is-hidden');
      }
    });
  });
});

// Scroll to contact when clicking Ask my agent / FAB (placeholder until agent widget is connected)
['openAgentBtn', 'fabBtn'].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('click', () => {
      const contact = document.getElementById('contact');
      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
