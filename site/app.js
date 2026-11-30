import { event } from './config.js';

const cover = document.querySelector('#cover');
const card = document.querySelector('main');
const openButton = document.querySelector('#open');
const skipButton = document.querySelector('#skip');
const music = document.querySelector('#music');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const audio = new Audio();
audio.loop = true;
audio.preload = 'none';
const settings = await fetch('./playback.json').then(response => response.ok ? response.json() : {}).catch(() => ({}));
const hasMusic = settings.music === true;
if (hasMusic) audio.src = event.audio;

let introTimer;
let fadeFrame;
function playMusic(fade) {
  if (!hasMusic) return;
  cancelAnimationFrame(fadeFrame);
  audio.volume = fade ? .12 : .78;
  audio.play().then(() => {
    if (!fade) return;
    const start = performance.now();
    function tick(now) {
      if (audio.paused) return;
      const progress = Math.min((now - start) / 1900, 1);
      audio.volume = .12 + progress * .66;
      if (progress < 1) fadeFrame = requestAnimationFrame(tick);
    }
    fadeFrame = requestAnimationFrame(tick);
  }).catch(updateMusic);
}
function updateMusic() {
  const playing = !audio.paused;
  music.setAttribute('aria-pressed', String(playing));
  music.setAttribute('aria-label', playing ? 'Jeda muzik' : 'Mainkan muzik');
  document.querySelector('#music-state').textContent = playing ? 'Ⅱ' : '▶';
}
audio.addEventListener('play', updateMusic);
audio.addEventListener('pause', updateMusic);
music.addEventListener('click', () => {
  if (audio.paused) playMusic(false);
  else {
    audio.pause();
    updateMusic();
  }
});
updateMusic();

function enter(animated) {
  clearTimeout(introTimer);
  card.hidden = false;
  cover.hidden = true;
  music.hidden = !hasMusic;
  document.body.classList.toggle('intro', animated);
  card.focus({preventScroll:true});
  window.scrollTo(0,0);
}
openButton.addEventListener('click', () => {
  playMusic(true);
  if (motion.matches) return enter(false);
  cover.classList.add('opening-state');
  openButton.disabled = true;
  skipButton.focus({preventScroll:true});
  introTimer = setTimeout(() => enter(true), 3030);
});
skipButton.addEventListener('click', () => enter(false));
if (!location.hash || !card.querySelector('[id="' + CSS.escape(location.hash.slice(1)) + '"]')) {
  card.hidden = true;
  cover.hidden = false;
} else {
  music.hidden = !hasMusic;
}

for (const garden of document.querySelectorAll('.garden')) {
  for (const corner of ['tl','tr','bl','br']) {
    const flowers = document.createElement('div');
    flowers.className = 'floral ' + corner;
    garden.append(flowers);
  }
  for (const [kind, x, y] of [['bloom',5,38],['bloom',88,66],['leaf',9,59],['leaf',83,29]]) {
    const sprig = document.createElement('div');
    sprig.className = kind;
    sprig.style.left = x + '%';
    sprig.style.top = y + '%';
    garden.append(sprig);
  }
  for (const [index, x, y] of [[0,10,35],[1,80,49],[2,15,84]]) {
    const butterfly = document.createElement('div');
    butterfly.className = index % 2 ? 'butterfly second' : 'butterfly';
    butterfly.style.left = x + '%';
    butterfly.style.top = y + '%';
    butterfly.append(...Array.from({length:2}, () => {
      const wing = document.createElement('span');
      wing.className = 'wing';
      return wing;
    }));
    garden.append(butterfly);
  }
  for (let index = 0; index < 6; index++) {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = Math.round((index * 17 + 6) % 95) + '%';
    petal.style.setProperty('--duration', (13 + index * 2) + 's');
    petal.style.setProperty('--delay', (-index * 3.7) + 's');
    petal.style.setProperty('--drift', (index % 2 ? 54 : -40) + 'px');
    garden.append(petal);
  }
}
document.addEventListener('visibilitychange', () => {
  document.body.classList.toggle('page-hidden', document.hidden);
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  }, {threshold:.14});
  for (const section of document.querySelectorAll('.reveal:not(.opening)')) observer.observe(section);
}

const time = Date.parse(event.time);
const fields = Object.fromEntries([...document.querySelectorAll('[data-unit]')].map(node => [node.dataset.unit,node]));
let countdownTimer;
function updateCountdown() {
  const seconds = Math.max(0, Math.ceil((time - Date.now()) / 1000));
  document.querySelector('#clock').hidden = seconds === 0;
  document.querySelector('#arrived').hidden = seconds !== 0;
  if (seconds === 0) {
    clearInterval(countdownTimer);
    return;
  }
  const values = {days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24, minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60};
  for (const [unit,value] of Object.entries(values)) {
    fields[unit].textContent = String(value).padStart(2,'0');
  }
}
countdownTimer = setInterval(updateCountdown, 250);
updateCountdown();
document.querySelector('#kiraan').hidden = false;
document.querySelector('.maps').href = event.maps;
const address = document.querySelector('address');
address.replaceChildren(...event.address.flatMap((line, index) => index ? [document.createElement('br'),line] : [line]));
