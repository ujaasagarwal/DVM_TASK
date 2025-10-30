// hamburger menu
let ham = document.getElementById('ham');
let menu = document.getElementById('menu');

ham.addEventListener('click', function(){
  menu.classList.toggle('active');
});

// simple auto slider
let slides = document.querySelectorAll('.slide');
let idx = 0;

function changeSlide(){
  slides.forEach(s => s.classList.remove('show'));
  idx = (idx + 1) % slides.length;
  slides[idx].classList.add('show');
}

setInterval(changeSlide, 3000);
