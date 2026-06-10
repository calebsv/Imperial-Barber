const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  reveals.forEach(el => obs.observe(el));


function animateOnScroll() {
  const elements = document.querySelectorAll('.fade-in');
  
  elements.forEach(element => {
    const position = element.getBoundingClientRect();
    
    if (position.top < window.innerHeight - 50) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', animateOnScroll);

const slider = document.getElementById("slider");
const card = document.querySelector(".card-cut");

const scrollAmount = card.offsetWidth + 25;
document.querySelector(".next").addEventListener("click", () => {
  slider.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
});

document.querySelector(".prev").addEventListener("click", () => {
  slider.scrollBy({
    left: -scrollAmount,
    behavior: "smooth"
  });
});

