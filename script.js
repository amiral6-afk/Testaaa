const themeToggle = document.getElementById('themeToggle');
const mobileMenu = document.getElementById('mobileMenu');
const nav = document.querySelector('.nav-links');
const modal = document.getElementById('loginModal');
const openLogin = document.getElementById('openLogin');
const closeLogin = document.getElementById('closeLogin');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '☾' : '☼';
});
mobileMenu.addEventListener('click', () => nav.classList.toggle('show'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('show')));
function showModal(){ modal.classList.add('open'); modal.setAttribute('aria-hidden','false'); }
function hideModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
openLogin.addEventListener('click', showModal);
closeLogin.addEventListener('click', hideModal);
modal.addEventListener('click', e => { if(e.target === modal) hideModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') hideModal(); });
document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('این فرم در نسخه نمایشی است و هنوز به سامانه حساب کاربری متصل نشده است.');
});
