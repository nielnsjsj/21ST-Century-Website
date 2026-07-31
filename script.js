// ==========================
// LOADER
// ==========================

window.addEventListener("DOMContentLoaded", () => {

    const loader = document.querySelector(".loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1000);

});
// ==========================
// NAVBAR
// ==========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 60){

        navbar.style.background="rgba(7,19,31,.85)";

        navbar.style.padding="15px 40px";

        navbar.style.backdropFilter="blur(22px)";

    }

    else{

        navbar.style.background="rgba(255,255,255,.08)";

        navbar.style.padding="18px 40px";

    }

});

// ==========================
// HERO PARALLAX
// ==========================

const hero=document.querySelector(".hero");

document.addEventListener("mousemove",(e)=>{

    let x=e.clientX/window.innerWidth;

    let y=e.clientY/window.innerHeight;

    hero.style.backgroundPosition=

    `${50+x*5}% ${50+y*5}%`;

});

// ==========================
// BUTTON EFFECT
// ==========================

document.querySelectorAll("a").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-5px) scale(1.04)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0) scale(1)";

    });

});

// ==========================
// SCROLL REVEAL
// ==========================

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

});

document.querySelectorAll("section").forEach(section=>{

    section.style.opacity="0";

    section.style.transform="translateY(80px)";

    section.style.transition=".8s";

    observer.observe(section);

});
/* =====================================
   FLOATING PARTICLES
===================================== */

const particlesContainer = document.getElementById("particles");

for(let i = 0; i < 35; i++){

    const particle = document.createElement("div");

    particle.classList.add("particle");

    const size = Math.random() * 5 + 2;

    particle.style.width = size + "px";
    particle.style.height = size + "px";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (Math.random() * 15 + 12) + "s";

    particle.style.animationDelay =
        Math.random() * 15 + "s";

    particle.style.opacity =
        Math.random() * .7 + .2;

    particlesContainer.appendChild(particle);

}const spotlight = document.getElementById("spotlight");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove",(e)=>{

    mouseX = e.clientX;
    mouseY = e.clientY;

});

function animateSpotlight(){

    currentX += (mouseX-currentX)*0.08;
    currentY += (mouseY-currentY)*0.08;

    spotlight.style.left = currentX+"px";
    spotlight.style.top = currentY+"px";

    requestAnimationFrame(animateSpotlight);

}

animateSpotlight();
/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});const text = "Echoes of\nPhilippine Literature";
const title = document.getElementById("typewriter");

let i = 0;

function typeWriter() {
    if (i < text.length) {

        if (text.charAt(i) === "\n") {
            title.innerHTML += "<br>";
        } else {
            title.innerHTML += text.charAt(i);
        }

        i++;
        setTimeout(typeWriter, 90);
    }
}

window.addEventListener("load", () => {

    title.innerHTML = "";
    i = 0;

    setTimeout(typeWriter, 1600);

});