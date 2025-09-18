// Basit konfeti animasyonu
function launchConfetti() {
  const confettiContainer = document.createElement('div');
  confettiContainer.id = 'confetti-container';
  document.body.appendChild(confettiContainer);
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.background = getRandomColor();
    confetti.style.animationDelay = (Math.random() * 0.7) + 's';
    confettiContainer.appendChild(confetti);
  }
  setTimeout(() => {
    confettiContainer.remove();
  }, 1800);
}
function getRandomColor() {
  const colors = ['#ffeb3b', '#e91e63', '#4caf50', '#2196f3', '#ff9800', '#9c27b0', '#00bcd4', '#f44336'];
  return colors[Math.floor(Math.random() * colors.length)];
}
