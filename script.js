/********************************************
 * Part 2: Functions, Scope, Parameters, Return
 ********************************************/

// Function with parameter & return value
function doubleNumber(num) {
  return num * 2;
}

// Demonstrating global vs local scope
let globalMessage = "Hello from Global Scope!";
function showMessage(localMessage) {
  console.log("Global:", globalMessage);
  console.log("Local:", localMessage);
}

// Reusable function to toggle a CSS class
function toggleAnimation(element, className) {
  element.classList.toggle(className);
}

// Reusable animation manager: add class, auto-remove when done
function runAnimation(element, animationClass) {
  element.classList.add(animationClass);
  element.addEventListener("animationend", () => {
    element.classList.remove(animationClass);
  }, { once: true });
}


/********************************************
 * Part 3: JS + CSS Integration
 ********************************************/

// Animate the box
const animateBtn = document.getElementById("animateBtn");
const animateBox = document.getElementById("animateBox");
animateBtn.addEventListener("click", () => {
  toggleAnimation(animateBox, "move");
});

// Pulse button (uses reusable manager)
const pulseBtn = document.getElementById("pulseBtn");
pulseBtn.addEventListener("click", () => {
  runAnimation(pulseBtn, "pulse");
});

// Modal controls
const modal = document.getElementById("modal");
const showModalBtn = document.getElementById("showModalBtn");
const closeModal = document.getElementById("closeModal");

showModalBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});
closeModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Example function calls in console
console.log("Double 8 =", doubleNumber(8)); // 16
showMessage("Hello from Local Scope!");
