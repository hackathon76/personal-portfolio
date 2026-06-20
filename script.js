const roles = [
  "Front-End Developer",
  "Web Designer",
  "Cybersecurity Enthusiast"
];

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let charIndex = 0;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (charIndex < currentRole.length) {
    typingElement.textContent += currentRole.charAt(charIndex);
    charIndex++;

    setTimeout(typeEffect, 100);
  } else {
    setTimeout(() => {
      typingElement.textContent = "";
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;

      typeEffect();
    }, 2000);
  }
}

typeEffect();

document
  .getElementById("themeToggle")
  .addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
  });

document
  .getElementById("menuBtn")
  .addEventListener("click", () => {
    document
      .getElementById("navLinks")
      .classList.toggle("active");
  });

const revealElements = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  revealElements.forEach((element) => {
    const position = element.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {
      element.classList.add("active");
    }
  });
});

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  alert("Thank you for reaching out!");

  form.reset();
});