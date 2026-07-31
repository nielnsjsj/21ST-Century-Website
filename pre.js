// ======================================
// PRE-COLONIAL PAGE SCRIPT
// File: pre.js
// ======================================

// ===============================
// TAB SWITCHING
// ===============================

function openTab(event, tabId) {

    // Hide all tab panels
    const panels = document.querySelectorAll(".tab-panel");
    panels.forEach(panel => {
        panel.classList.remove("active");
    });

    // Remove active button
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(button => {
        button.classList.remove("active");
    });

    // Show selected tab
    document.getElementById(tabId).classList.add("active");

    // Highlight selected button
    event.currentTarget.classList.add("active");
}


// ===============================
// READING PROGRESS BAR
// ===============================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


// ===============================
// MOUSE SPOTLIGHT
// ===============================

const spotlight = document.getElementById("spotlight");

document.addEventListener("mousemove", (e) => {

    spotlight.style.left = e.clientX + "px";
    spotlight.style.top = e.clientY + "px";

});


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".feature-box, .epic-card").forEach(item => {

    item.classList.add("hidden");

    observer.observe(item);

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// PAGE FADE-IN
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});