const views = ['menu','prices','address','booking'];
const main = document.querySelector('main');
const links = [...document.querySelectorAll('nav a')];
let current = -1;

document.querySelectorAll('section').forEach(s =>
  s.querySelectorAll('h2,li,tr,p,label,button').forEach((el, i) => el.style.setProperty('--i', i)));

function show(){
  const next = views.indexOf(location.hash.slice(1));
  main.style.setProperty('--dir', current < 0 ? 0 : Math.sign(next - current));
  current = next;
  document.querySelectorAll('section').forEach(s => s.hidden = s.dataset.view !== views[current]);
  links.forEach((a, n) => n === current ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
}
// повторне натискання на активну кнопку повертає на головну
links.forEach((a, n) => a.addEventListener('click', e => {
  if (n !== current) return;
  e.preventDefault();
  location.hash = '';
}));
addEventListener('hashchange', show);
show();

const form = document.getElementById('f');
const out = document.getElementById('out');
const now = new Date();
now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
form.elements.date.min = now.toISOString().slice(0,10);
form.addEventListener('submit', e => e.preventDefault());
document.getElementById('send').addEventListener('click', () => {
  if (!form.reportValidity()) return;
  const d = new FormData(form);
  const time = d.get('time');
  const day = new Date(d.get('date') + 'T00:00').toLocaleDateString('uk-UA', {day:'numeric', month:'long'});
  out.textContent = `${d.get('name')}, стіл на ${day} ${time.startsWith('11') ? 'об' : 'о'} ${time}, гостей: ${d.get('guests')}. Це демо: заявка поки нікуди не надсилається.`;
});
