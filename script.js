const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('#nav-links');
menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',open);});
document.querySelectorAll('#nav-links a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const form=document.querySelector('#contact-form');
const status=document.querySelector('#form-status');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.querySelector('#name').value.trim();
  const email=document.querySelector('#email').value.trim();
  const message=document.querySelector('#message').value.trim();
  if(!name||!email||!message){status.textContent='Please complete your name, email, and message.';status.className='form-status';return;}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.textContent='Please enter a valid email address.';status.className='form-status';return;}
  status.textContent='Thanks! The form is ready to connect to your email service or backend.';
  status.className='form-status success';
  form.reset();
});
document.querySelectorAll('.disabled-link').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));