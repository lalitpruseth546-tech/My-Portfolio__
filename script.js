// script.js

// Typing Effect

const typing = document.getElementById("typing");

const text = [
    "Frontend Developer",
    "Web Designer",
    "JavaScript Learner"
];
const cards = document.querySelectorAll(".edu-card");

window.addEventListener("scroll", () => {

    cards.forEach((card) => {

        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 50) {
            card.classList.add("show");
        }

    });

});

let index = 0;
let charIndex = 0;

function typeEffect() {

    if (charIndex < text[index].length) {

        typing.innerHTML += text[index].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (typing.innerHTML.length > 0) {

        typing.innerHTML = typing.innerHTML.slice(0, -1);

        setTimeout(eraseEffect, 50);
    }
    else {

        index++;

        if (index >= text.length) {
            index = 0;
        }

        charIndex = 0;

        setTimeout(typeEffect, 500);
    }
}

typeEffect();


// Mobile Menu

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});
function showContact() {

    document.getElementById("popup").style.display = "flex";

}

function closeContact() {

    document.getElementById("popup").style.display = "none";

}