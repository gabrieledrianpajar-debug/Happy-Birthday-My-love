const tree = document.querySelector('#tree');
const garden = document.querySelector('#garden');
const startHeart = document.querySelector('#startHeart');
const surprise = document.querySelector('#surprise');
const envelope = document.querySelector('#envelope');
const instruction = document.querySelector('#instruction');
const tapMessage = document.querySelector('#tapMessage');
const fullLetter = document.querySelector('#fullLetter');
const backgroundHearts = document.querySelector('.background-hearts');
const flowerStorm = document.querySelector('#flowerStorm');
const loveScene = document.querySelector('.love-scene');
const giftLock = document.querySelector('#giftLock');
const giftCard = document.querySelector('.gift-card');
const giftDate = document.querySelector('#giftDate');
const unlockButton = document.querySelector('#unlockButton');
const giftFeedback = document.querySelector('#giftFeedback');
const giftTitle = document.querySelector('#giftTitle');
const giftSubtitle = document.querySelector('#giftSubtitle');
const lockIcon = document.querySelector('#lockIcon');
const unlockParticles = document.querySelector('#unlockParticles');
const loveCounter = document.querySelector('#loveCounter');
const counterValues = {
  days: document.querySelector('#daysValue'),
  hours: document.querySelector('#hoursValue'),
  minutes: document.querySelector('#minutesValue'),
  seconds: document.querySelector('#secondsValue'),
};
const memoriesSection = document.querySelector('#memoriesSection');
const memoryCards = document.querySelectorAll('.memory-card');
const birthdayCounterSection = document.querySelector('#birthdayCounterSection');
const loveLetterSection = document.querySelector('#loveLetterSection');
const loveEnvelope = document.querySelector('#loveEnvelope');
const envelopePrompt = document.querySelector('#envelopePrompt');
const birthCounterValues = {
  days: document.querySelector('#birthDaysValue'),
  hours: document.querySelector('#birthHoursValue'),
  minutes: document.querySelector('#birthMinutesValue'),
  seconds: document.querySelector('#birthSecondsValue'),
};
const backgroundMusic = document.querySelector('#backgroundMusic');
const musicToggle = document.querySelector('#musicToggle');
const musicVolume = document.querySelector('#musicVolume');

let treeTaps = 0;
let envelopeTaps = 0;
let loveTimerId;
let birthTimerId;
let memoriesObserver;

// A soft stream of floating hearts keeps the pink sky alive.
for (let i = 0; i < 26; i += 1) {
  const heart = document.createElement('span');
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.setProperty('--duration', `${9 + Math.random() * 10}s`);
  heart.style.setProperty('--delay', `${-Math.random() * 18}s`);
  heart.style.setProperty('--drift', `${-45 + Math.random() * 90}px`);
  heart.style.fontSize = `${10 + Math.random() * 24}px`;
  heart.style.opacity = `${0.16 + Math.random() * 0.36}`;
  backgroundHearts.appendChild(heart);
}

memoryCards.forEach((card, index) => {
  const image = card.querySelector('img');
  card.style.setProperty('--memory-index', index);
  image.addEventListener('error', () => card.classList.add('empty'), { once: true });
  if (image.complete && image.naturalWidth === 0) card.classList.add('empty');
});

function bloomTheScreen() {
  const petals = ['#ff82ae', '#ffc2d8', '#e83278', '#ff9cc0', '#f45d99', '#fff0f6'];
  const centers = ['#ffde7b', '#fff6fb', '#d82768', '#ffd4e1'];
  const columns = 15;
  const rows = 12;

  flowerStorm.replaceChildren();
  for (let i = 0; i < columns * rows; i += 1) {
    const flower = document.createElement('span');
    const column = i % columns;
    const row = Math.floor(i / columns);
    const x = column * (100 / (columns - 1)) - 2 + Math.random() * 4;
    const y = row * (100 / (rows - 1)) - 3 + Math.random() * 6;
    const variants = ['flower', 'flower flower-rose', 'flower flower-daisy'];

    flower.className = variants[i % variants.length];
    flower.style.left = `${x}%`;
    flower.style.top = `${y}%`;
    flower.style.setProperty('--size', `${78 + Math.random() * 46}px`);
    flower.style.setProperty('--petal', petals[i % petals.length]);
    flower.style.setProperty('--center', centers[i % centers.length]);
    flower.style.setProperty('--turn', `${-32 + Math.random() * 64}deg`);
    flower.style.setProperty('--from-x', `${57 - x}vw`);
    flower.style.setProperty('--from-y', `${70 - y}vh`);
    flower.style.setProperty('--delay', `${Math.random() * 0.18 + i * 0.007}s`);
    flowerStorm.appendChild(flower);
  }

  flowerStorm.classList.add('blooming');
  instruction.textContent = 'A garden of love is blooming…';

  window.setTimeout(() => {
    loveScene.classList.add('swept-away');
    flowerStorm.classList.add('sweeping');
  }, 1700);

  window.setTimeout(() => {
    giftLock.classList.add('show');
    giftLock.setAttribute('aria-hidden', 'false');
  }, 2900);
}

function showGiftFeedback(message) {
  giftFeedback.textContent = message;
  giftCard.classList.remove('shake');
  void giftCard.offsetWidth;
  giftCard.classList.add('shake');
}

function releaseUnlockHearts() {
  unlockParticles.replaceChildren();
  for (let i = 0; i < 16; i += 1) {
    const heart = document.createElement('span');
    heart.className = 'unlock-particle';
    heart.textContent = i % 3 === 0 ? '✦' : '♥';
    heart.style.left = `${15 + Math.random() * 70}%`;
    heart.style.bottom = `${18 + Math.random() * 28}%`;
    heart.style.setProperty('--particle-size', `${12 + Math.random() * 16}px`);
    heart.style.setProperty('--particle-delay', `${Math.random() * 0.22}s`);
    unlockParticles.appendChild(heart);
  }
}

function unlockGift() {
  if (giftLock.classList.contains('unlocked')) return;

  if (!giftDate.value) {
    showGiftFeedback('Please enter a date first 💗');
    return;
  }

  const expectedDate = ['2009', '08', '20'].join('-');
  if (giftDate.value !== expectedDate) {
    showGiftFeedback("That's not the right date, sweetheart 💕");
    return;
  }

  giftLock.classList.add('unlocking');
  unlockButton.disabled = true;
  giftFeedback.textContent = 'Unlocking your surprise…';
  releaseUnlockHearts();

  window.setTimeout(() => {
    giftLock.classList.remove('unlocking');
    giftLock.classList.add('unlocked');
    lockIcon.textContent = '🔓';
    giftTitle.textContent = '🎁 You unlocked my heart! 🎁';
    giftSubtitle.textContent = 'Happy Birthday, my love. Your gift is waiting…';
    giftFeedback.textContent = 'Forever yours 💗';
    unlockButton.textContent = 'Unlocked ♥';
    giftDate.disabled = true;
    releaseUnlockHearts();

    window.setTimeout(() => {
      giftLock.classList.add('leaving');
      window.setTimeout(showLoveCounter, 640);
    }, 900);
  }, 760);
}

function calculateElapsedTime() {
  return calculateDurationSince(new Date(2025, 1, 8, 0, 0, 0));
}

function calculateDurationSince(startDate) {
  const totalSeconds = Math.max(0, Math.floor((Date.now() - startDate.getTime()) / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function animateCounterValue(element, value) {
  const nextValue = String(value);
  if (element.textContent === nextValue) return;
  element.textContent = nextValue;
  element.classList.remove('changing');
  void element.offsetWidth;
  element.classList.add('changing');
}

function updateLoveCounter() {
  const elapsed = calculateElapsedTime();
  Object.entries(elapsed).forEach(([unit, value]) => animateCounterValue(counterValues[unit], value));
}

function updateBirthCounter() {
  const elapsed = calculateDurationSince(new Date(2009, 7, 20, 0, 0, 0));
  Object.entries(elapsed).forEach(([unit, value]) => animateCounterValue(birthCounterValues[unit], value));
}

function showLoveCounter() {
  giftLock.classList.remove('show', 'leaving');
  giftLock.setAttribute('aria-hidden', 'true');
  loveScene.classList.add('memories-enabled');
  loveCounter.classList.add('show');
  loveCounter.setAttribute('aria-hidden', 'false');
  updateLoveCounter();
  updateBirthCounter();
  if (!loveTimerId) loveTimerId = window.setInterval(updateLoveCounter, 1000);
  if (!birthTimerId) birthTimerId = window.setInterval(updateBirthCounter, 1000);
  window.requestAnimationFrame(setupMemoriesReveal);
}

function setupMemoriesReveal() {
  if (memoriesObserver) return;
  if (!('IntersectionObserver' in window)) {
    memoriesSection.classList.add('is-near');
    return;
  }

  memoriesObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-near', entry.isIntersecting);
    });
  }, { rootMargin: '-8% 0px -8% 0px', threshold: 0.08 });
  memoriesObserver.observe(memoriesSection);
  memoriesObserver.observe(birthdayCounterSection);
}

loveEnvelope.addEventListener('click', () => {
  if (loveEnvelope.classList.contains('open')) return;
  loveEnvelope.classList.add('open');
  loveEnvelope.setAttribute('aria-expanded', 'true');
  envelopePrompt.textContent = 'A little piece of my heart, just for you 💗';
  loveLetterSection.classList.add('letter-opened');
});

musicToggle.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicToggle.textContent = '♫ Playing';
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-label', 'Pause background music');
    } catch {
      musicToggle.textContent = 'Add music file';
    }
    return;
  }

  backgroundMusic.pause();
  musicToggle.textContent = '♫ Music';
  musicToggle.classList.remove('playing');
  musicToggle.setAttribute('aria-label', 'Play background music');
});

backgroundMusic.volume = Number(musicVolume.value) / 100;
musicVolume.addEventListener('input', () => {
  backgroundMusic.volume = Number(musicVolume.value) / 100;
});

startHeart.addEventListener('click', () => {
  startHeart.disabled = true;
  startHeart.classList.add('planting');
  garden.classList.add('planting');
  instruction.textContent = 'A little heart is becoming a seed…';

  window.setTimeout(() => {
    instruction.textContent = 'It found a place to grow…';
  }, 2200);

  window.setTimeout(() => {
    tree.classList.add('growing');
    instruction.textContent = 'Watch our love grow…';
  }, 2850);

  window.setTimeout(() => {
    tree.classList.add('grown');
    tree.disabled = false;
    surprise.classList.add('hanging');
    instruction.textContent = 'Tap the heart tree three times';
  }, 5600);
});

tree.addEventListener('click', () => {
  if (treeTaps >= 3) return;
  treeTaps += 1;

  if (treeTaps < 3) {
    const remaining = 3 - treeTaps;
    instruction.textContent = `Tap the heart tree ${remaining} more time${remaining === 1 ? '' : 's'}`;
    return;
  }

  instruction.textContent = 'A love letter is on its way…';
  tree.disabled = true;
  surprise.classList.remove('hanging');
  surprise.classList.add('visible', 'released');
  tapMessage.textContent = 'Your letter is falling…';
  window.setTimeout(() => {
    surprise.classList.add('ready');
    envelope.disabled = false;
    tapMessage.textContent = 'Your letter is waiting — tap it to pick it up';
  }, 1500);
});

envelope.addEventListener('click', () => {
  if (envelopeTaps >= 3) return;
  envelopeTaps += 1;
  const words = ['I Love You', 'So', 'much'];
  if (envelopeTaps === 1) envelope.classList.add('picked-up');
  tapMessage.textContent = words[envelopeTaps - 1];

  if (envelopeTaps === 3) {
    envelope.classList.add('open');
    envelope.disabled = true;
    window.setTimeout(bloomTheScreen, 450);
  }
});

unlockButton.addEventListener('click', unlockGift);
giftDate.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') unlockGift();
});
