// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.nav ul');
navToggle && navToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});

// Smooth scroll for anchors (CSS already sets scroll-behavior: smooth)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior: 'smooth', block: 'start'});
      // close mobile nav if open
      if(nav.classList.contains('open')) nav.classList.remove('open');
    }
  });
});

// Active nav link on scroll
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav a');

function onScroll(){
  const scrollPos = window.scrollY + 120;
  sections.forEach(sec => {
    if(scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight){
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector('.nav a[href="#' + sec.id + '"]');
      if(active) active.classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll);
onScroll();
