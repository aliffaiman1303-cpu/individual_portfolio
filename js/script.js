
// ========================================
// AA.DEV - PORTFOLIO JAVASCRIPT
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");


// 1. MOBILE MENU
if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });

}


// 2. UPDATE ACTIVE NAVIGATION
function setActiveLink(sectionId) {

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + sectionId) {
            link.classList.add("active");
        }

    });

}


// 3. DETECT CURRENT SECTION
function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

        const position = section.getBoundingClientRect().top;

        if (position <= 180) {
            currentSection = section.id;
        }

    });

    setActiveLink(currentSection);

}


// 4. NAVIGATION CLICK
navLinks.forEach(link => {

    link.addEventListener("click", function() {

        const sectionId = this.getAttribute("href").substring(1);

        setActiveLink(sectionId);

        if (navMenu) {
            navMenu.classList.remove("active");
        }

    });

});


// 5. SCROLL EVENT
window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);
window.addEventListener("hashchange", updateActiveNavigation);


// 6. SCROLL REVEAL
const revealElements = document.querySelectorAll(
    ".section-heading, .info-card, .career-card, " +
    ".future-card, .skills-panel, .roadmap-item, " +
    ".project-card, .reflection-box"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// 7. CONSOLE MESSAGE
console.log(
    "%cAA.DEV Portfolio Loaded Successfully",
    "color: #00d5df; font-size: 16px; font-weight: bold;"
);

/* =================================
   CYBER MATRIX RAIN EFFECT
================================= */

const matrixCanvas = document.getElementById("matrix-bg");
const matrixCtx = matrixCanvas.getContext("2d");

const characters =
    "0101010101ABCDEFGHIJKLMNOPQRSTUVWXYZ{}[]<>/\\$#";

let matrixColumns = 0;
let matrixDrops = [];
let matrixFontSize = 15;
let matrixAnimation;

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

function resizeMatrix() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    matrixCanvas.width = window.innerWidth * dpr;
    matrixCanvas.height = window.innerHeight * dpr;

    matrixCanvas.style.width = window.innerWidth + "px";
    matrixCanvas.style.height = window.innerHeight + "px";

    matrixCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    matrixColumns = Math.ceil(
        window.innerWidth / matrixFontSize
    );

    matrixDrops = Array.from(
        { length: matrixColumns },
        () => Math.random() * -100
    );
}

function drawMatrix() {

    const width = window.innerWidth;
    const height = window.innerHeight;

    // Fade previous frames to create trails
    matrixCtx.fillStyle = "rgba(11, 14, 17, 0.075)";
    matrixCtx.fillRect(0, 0, width, height);

    matrixCtx.font = matrixFontSize + "px monospace";

    for (let i = 0; i < matrixDrops.length; i++) {

        const character = characters[
            Math.floor(Math.random() * characters.length)
        ];

        const x = i * matrixFontSize;
        const y = matrixDrops[i] * matrixFontSize;

        matrixCtx.fillStyle = Math.random() > 0.96
            ? "#aaffff"
            : "#00aeb8";

        matrixCtx.fillText(character, x, y);

        if (y > height && Math.random() > 0.975) {
            matrixDrops[i] = 0;
        }

        matrixDrops[i] += 0.35 + Math.random() * 0.3;
    }

    matrixAnimation = requestAnimationFrame(drawMatrix);
}

function startMatrix() {

    if (reduceMotion.matches) return;

    resizeMatrix();

    cancelAnimationFrame(matrixAnimation);

    drawMatrix();
}

startMatrix();

window.addEventListener("resize", resizeMatrix);

reduceMotion.addEventListener("change", () => {

    if (reduceMotion.matches) {
        cancelAnimationFrame(matrixAnimation);

        matrixCtx.clearRect(
            0, 0,
            window.innerWidth,
            window.innerHeight
        );
    } else {
        startMatrix();
    }

});

/* =================================
   HERO TYPING ANIMATION
================================= */

const typingElement = document.getElementById("typingName");

const fullName = "MUHAMMAD ALIFF AIMAN BIN AHMAD SHUKRI";

let nameIndex = 0;

if (typingElement) {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
        typingElement.textContent = fullName;
    } else {

        function typeName() {

            if (nameIndex < fullName.length) {

                typingElement.textContent += fullName.charAt(nameIndex);

                nameIndex++;

                setTimeout(typeName, 75);
            }

        }

        typeName();
    }
}
