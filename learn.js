// ==========================================
// LEARN PAGE JAVASCRIPT
// File: learn.js
// ==========================================

// -----------------------------
// Reading Progress Bar
// -----------------------------
window.addEventListener("scroll", () => {

    const winScroll =
        document.documentElement.scrollTop ||
        document.body.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (winScroll / height) * 100;

    const bar = document.getElementById("progress-bar");

    if(bar){
        bar.style.width = progress + "%";
    }

});

// -----------------------------
// Mouse Spotlight
// -----------------------------
const spotlight = document.getElementById("spotlight");

if(spotlight){

    document.addEventListener("mousemove",(e)=>{

        spotlight.style.left = e.clientX + "px";
        spotlight.style.top = e.clientY + "px";

    });

}

// -----------------------------
// Fade In On Scroll
// -----------------------------
const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.15
});

document.querySelectorAll(
".period-card,.timeline-item,.importance-image,.importance-text,.intro,.quote-section,.cta-section"
).forEach(item=>{

    item.classList.add("hidden");
    observer.observe(item);

});

// -----------------------------
// Smooth Scrolling
// -----------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

// -----------------------------
// Navbar Background
// -----------------------------
const navbar=document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY>80){

        navbar.classList.add("nav-scrolled");

    }else{

        navbar.classList.remove("nav-scrolled");

    }

});

// -----------------------------
// Card Hover Glow
// -----------------------------
document.querySelectorAll(".period-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect=card.getBoundingClientRect();

        const x=e.clientX-rect.left;
        const y=e.clientY-rect.top;

        card.style.setProperty("--x",x+"px");
        card.style.setProperty("--y",y+"px");

    });

});

// -----------------------------
// Hero Fade
// -----------------------------
window.addEventListener("scroll",()=>{

    const hero=document.querySelector(".hero");

    if(hero){

        hero.style.opacity=
        1-window.scrollY/700;

    }

});

// -----------------------------
// Floating Background Motion
// -----------------------------
const orbs=document.querySelectorAll(".bg-orbs span");

window.addEventListener("mousemove",(e)=>{

    const x=e.clientX/window.innerWidth;
    const y=e.clientY/window.innerHeight;

    orbs.forEach((orb,index)=>{

        const speed=(index+1)*15;

        orb.style.transform=
        `translate(${x*speed}px,${y*speed}px)`;

    });

});

// -----------------------------
// Page Fade In
// -----------------------------
window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});