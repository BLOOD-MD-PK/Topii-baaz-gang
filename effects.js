// Visual Effects & Animations Logic
function moveButton() {
  const noBtn = document.getElementById("noBtn");
  const card = document.getElementById("mainCard");
  const cardRect = card.getBoundingClientRect();

  const maxX = cardRect.width - noBtn.offsetWidth - 40;
  const maxY = cardRect.height - noBtn.offsetHeight - 60;

  const randomX = Math.floor(Math.random() * maxX) + 20;
  const randomY = Math.floor(Math.random() * maxY) + 30;

  noBtn.style.position = "absolute";
  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  if (typeof playBhaagSound === 'function') {
    playBhaagSound();
  }
}
