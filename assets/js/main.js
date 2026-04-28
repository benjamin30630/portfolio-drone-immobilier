// Nav scroll
const nav=document.querySelector('.nav');
const onScroll=()=>nav.classList.toggle('scrolled',window.scrollY>30);
window.addEventListener('scroll',onScroll,{passive:true});onScroll();

// Burger
const burger=document.querySelector('.burger');
const menu=document.querySelector('.nav ul');
burger?.addEventListener('click',()=>menu.classList.toggle('open'));

// Reveal on scroll
const io=new IntersectionObserver((es)=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Contact form
const form=document.querySelector('#contactForm');
if(form){
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    document.querySelector('.success').classList.add('show');
    form.style.display='none';
    window.scrollTo({top:form.offsetTop-120,behavior:'smooth'});
  });
}
