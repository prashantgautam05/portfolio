const filters = document.querySelector('.filters');
const projects = document.querySelectorAll('article');
filters.hidden = false;
for (const button of filters.children) {
  button.onclick = () => {
    for (const item of filters.children) item.setAttribute('aria-pressed', String(button === item));
    for (const card of projects) {
      card.hidden = button !== filters.firstElementChild && !card.dataset.area.includes(button.textContent);
    }
  };
}
const copy = document.querySelector('#copy');
if (navigator.clipboard && copy) {
  copy.hidden = false;
  copy.onclick = async () => {
    const email = document.querySelector('a[href^="mailto:"]');
    const status = document.querySelector('[role=status]');
    try {
      await navigator.clipboard.writeText(email.href.slice(7));
      status.textContent = 'Email copied';
    } catch {
      status.textContent = 'Select the email address to copy it manually.';
    }
  };
}
