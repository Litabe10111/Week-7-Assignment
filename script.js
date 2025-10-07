// script.js

// Global scope variable
const box = document.getElementById("box");
const button = document.getElementById("animateBtn");

// Event listener
button.addEventListener("click", () => {
  toggleMove();
  triggerPulse(box);
});

/**
 * Function to toggle a class using scope and no parameters
 */
function toggleMove() {
  // Demonstrates local scope
  let moved = box.classList.contains("move");

  if (moved) {
    box.classList.remove("move");
  } else {
    box.classList.add("move");
  }
}

/**
 * Function using parameter and return value
 * Triggers a pulse animation by adding/removing a class
 * @param {HTMLElement} element - The DOM element to animate
 * @returns {string} - Status message
 */
function triggerPulse(element) {
  element.classList.remove("pulse"); // Reset if already active

  // Force reflow to allow animation to restart
  void element.offsetWidth;

  element.classList.add("pulse");
  return "Pulse animation triggered";
}
