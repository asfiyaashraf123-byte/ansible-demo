// Select elements from the HTML
const countDisplay = document.getElementById('count-display');
const decreaseBtn = document.getElementById('decrease-btn');
const resetBtn = document.getElementById('reset-btn');
const increaseBtn = document.getElementById('increase-btn');

let count = 0;

// Update the number and color on screen
function updateDisplay() {
  countDisplay.textContent = count;
  
  if (count > 0) {
    countDisplay.style.color = '#28a745'; // Green
  } else if (count < 0) {
    countDisplay.style.color = '#dc3545'; // Red
  } else {
    countDisplay.style.color = '#333';    // Default dark gray
  }
}

// Add click events to buttons
increaseBtn.addEventListener('click', () => {
  count++;
  updateDisplay();
});

decreaseBtn.addEventListener('click', () => {
  count--;
  updateDisplay();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateDisplay();
});
