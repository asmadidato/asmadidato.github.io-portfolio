const menu = document.getElementById('menu');
const links = document.getElementById('links');

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// Typing effect
const titles = ['System Developer', 'UI Designer', 'BSIS Student', 'Poster Designer'];
const typing = document.getElementById('typing');
let t = 0, c = 0, deleting = false;

function type() {
  c += deleting ? -1 : 1;
  typing.textContent = titles[t].slice(0, c);
  let delay = deleting ? 55 : 100;
  if (!deleting && c === titles[t].length) { deleting = true; delay = 1800; }
  else if (deleting && c === 0) { deleting = false; t = (t + 1) % titles.length; delay = 300; }
  setTimeout(type, delay);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) type();

document.getElementById('year').textContent = new Date().getFullYear();
