const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu(){
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Abrir menu');
  nav.classList.remove('is-open');
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  if (open) closeMenu();
  else {
    toggle.setAttribute('aria-expanded','true');
    toggle.setAttribute('aria-label','Fechar menu');
    nav.classList.add('is-open');
  }
});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', closeMenu));
document.addEventListener('click', e => {
  if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenu();
});
document.addEventListener('keydown', e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeMenu(); toggle.focus();}});
document.getElementById('year').textContent = new Date().getFullYear();
const portraitMain = document.getElementById('portrait-main');
const portraitThumbs = [...document.querySelectorAll('.portrait-thumb')];
portraitThumbs.forEach(button => {
  button.addEventListener('click', () => {
    portraitMain.src = button.dataset.src;
    portraitMain.alt = button.dataset.alt;
    portraitThumbs.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
