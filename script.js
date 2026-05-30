// script.js

// Loader

window.addEventListener("load", () => {

  const loader = document.querySelector(".loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);

});

// Typing Effect

const words = [
  "Frontend Developer",
  "AI Enthusiast",
  "Vibe Coder",
  "Future Engineer"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function type(){

  currentWord = words[i];

  if(isDeleting){
    j--;
  }else{
    j++;
  }

  document.querySelector(".typing").textContent =
    currentWord.substring(0, j);

  if(!isDeleting && j === currentWord.length){

    isDeleting = true;

    setTimeout(type, 1200);

    return;
  }

  if(isDeleting && j === 0){

    isDeleting = false;

    i++;

    if(i === words.length){
      i = 0;
    }

  }

  setTimeout(type, isDeleting ? 60 : 120);

}

type();

// Reveal Animation

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }

  });

},{
  threshold:0.2
});

reveals.forEach(el => observer.observe(el));

// Cursor

const cursor = document.querySelector(".cursor");
const blur = document.querySelector(".cursor-blur");

document.addEventListener("mousemove", e => {

  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";

  blur.style.left = e.clientX + "px";
  blur.style.top = e.clientY + "px";

});

// Parallax

document.addEventListener("mousemove", e => {

  const x = (window.innerWidth / 2 - e.pageX) / 40;
  const y = (window.innerHeight / 2 - e.pageY) / 40;

  document.querySelector(".hero-content").style.transform =
    `translate(${x}px, ${y}px)`;

});

// Interactive Cards

const cards = document.querySelectorAll(".skill-card");

cards.forEach(card => {

  card.addEventListener("mousemove", e => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(circle at ${x}px ${y}px,
      rgba(0,240,255,0.15),
      rgba(255,255,255,0.05))
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.background = "rgba(255,255,255,0.05)";

  });

});