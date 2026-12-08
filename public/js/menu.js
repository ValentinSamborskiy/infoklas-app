const burger = document.querySelector('.burger');
const menu = document.querySelector('#menu');

burger?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});