const letter1 = document.getElementById('letter1').parentElement;
const letter2 = document.getElementById('letter2').parentElement;
const statusText = document.getElementById('status');
const loveSound = document.getElementById('loveSound');
const bgMusic = document.getElementById('bgMusic');
const toggleMusicBtn = document.getElementById('toggleMusic');
const counterDisplay = document.getElementById('counter');

let dragging = null;
let offsetX = 0;
let offsetY = 0;
let lovePlayed = false;
let encounterCount = 0;

function isTouching(el1, el2) {
  const rect1 = el1.getBoundingClientRect();
  const rect2 = el2.getBoundingClientRect();

  return !(
    rect1.right < rect2.left ||
    rect1.left > rect2.right ||
    rect1.bottom < rect2.top ||
    rect1.top > rect2.bottom
  );
}

function checkLove() {
  if (isTouching(letter1, letter2)) {
    statusText.textContent = '¡Están enamorados! ❤️';
    statusText.style.color = '#ff1493';
    letter1.querySelector('.lover').style.transform = 'scale(1.2) rotate(10deg)';
    letter2.querySelector('.lover').style.transform = 'scale(1.2) rotate(-10deg)';

    if (!lovePlayed) {
      loveSound.currentTime = 0;
      loveSound.play();
      encounterCount++;
      counterDisplay.textContent = `Encuentros: ${encounterCount}`;
      lovePlayed = true;
    }
  } else {
    statusText.textContent = 'Están tristes...';
    statusText.style.color = '#888';
    letter1.querySelector('.lover').style.transform = 'scale(1) rotate(0deg)';
    letter2.querySelector('.lover').style.transform = 'scale(1) rotate(0deg)';
    lovePlayed = false;
  }
}

function makeDraggable(container) {
  container.addEventListener('mousedown', (e) => {
    dragging = container;
    offsetX = e.clientX - container.getBoundingClientRect().left;
    offsetY = e.clientY - container.getBoundingClientRect().top;
  });

  document.addEventListener('mouseup', () => {
    dragging = null;
  });

  document.addEventListener('mousemove', (e) => {
    if (dragging) {
      dragging.style.left = (e.clientX - offsetX) + 'px';
      dragging.style.top = (e.clientY - offsetY) + 'px';
      checkLove();
    }
  });

  container.addEventListener('touchstart', (e) => {
    dragging = container;
    const touch = e.touches[0];
    offsetX = touch.clientX - container.getBoundingClientRect().left;
    offsetY = touch.clientY - container.getBoundingClientRect().top;
  });

  document.addEventListener('touchend', () => {
    dragging = null;
  });

  document.addEventListener('touchmove', (e) => {
    if (dragging && e.touches.length === 1) {
      const touch = e.touches[0];
      dragging.style.left = (touch.clientX - offsetX) + 'px';
      dragging.style.top = (touch.clientY - offsetY) + 'px';
      checkLove();
    }
  });
}

makeDraggable(letter1);
makeDraggable(letter2);

let musicPlaying = false;
toggleMusicBtn.addEventListener('click', () => {
  if (!musicPlaying) {
    bgMusic.volume = 0.5;
    bgMusic.play();
    toggleMusicBtn.textContent = '🎵 Música: Desactivar';
    musicPlaying = true;
  } else {
    bgMusic.pause();
    toggleMusicBtn.textContent = '🎵 Música: Activar';
    musicPlaying = false;
  }

function updateDisplay() {
  // Convierte el nombre actual a mayúsculas para buscar en el diccionario
  const nameUpper = currentName.toUpperCase();
  nameDisplay.textContent = currentName; // Puedes mostrarlo tal cual o en mayúsculas
  if (nameToPhoto[nameUpper]) {
    photo.src = nameToPhoto[nameUpper];
    photo.style.display = 'block';
  } else {
    photo.style.display = 'none';
  }
}





});
