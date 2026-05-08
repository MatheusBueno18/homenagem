/* NAV SCROLL */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
});

/* SCROLL REVEAL */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .tl-item, .flower-card').forEach(el => observer.observe(el));

/* JARDIM VIRTUAL */
const mensagens = [
  { flower: '🌸', q: 'Você me ensinou que cuidar é a mais nobre das artes.',               c: 'Com amor eterno' },
  { flower: '🌺', q: 'Cada paciente que você visita leva um pedacinho do seu coração.',     c: 'Da família toda' },
  { flower: '🌹', q: 'Mãe: a palavra mais bonita que existe em qualquer idioma.',           c: 'Seu filho(a)' },
  { flower: '🌻', q: 'Você é a prova de que heróis usam jaleco e saem de casa todos os dias.', c: 'Com admiração' },
  { flower: '💐', q: 'Obrigado por me ensinar que o amor se mostra em ações, não em palavras.', c: 'Sempre seu(sua)' },
  { flower: '🌼', q: 'O mundo precisa de mais Julianas. Eu tive a sorte de ter a original.', c: 'Com orgulho' },
];

const jardimGrid = document.getElementById('jardimGrid');

mensagens.forEach((m, i) => {
  const card = document.createElement('div');
  card.className = 'flower-card';
  card.setAttribute('data-flower', m.flower);
  card.style.transitionDelay = `${i * 0.1}s`;
  card.innerHTML = `<blockquote>"${m.q}"</blockquote><cite>— ${m.c}</cite>`;
  jardimGrid.appendChild(card);
  observer.observe(card);
});

/* MUSIC PLAYER */
const tracks = [
  { name: 'Evidências',            artist: 'Chitãozinho & Xororó', dur: '4:02', emoji: '🎵' },
  { name: 'Amor Perfeito',         artist: 'Padre Zezinho',         dur: '3:45', emoji: '💛' },
  { name: 'Relicário',             artist: 'Roberta Miranda',        dur: '4:18', emoji: '🌹' },
  { name: 'Nunca Vou te Esquecer', artist: 'Paula Fernandes',        dur: '3:57', emoji: '🌸' },
  { name: 'Coração de Mãe',        artist: 'Chitãozinho & Xororó', dur: '3:33', emoji: '❤️' },
];

let currentTrack = 0;
let playing = false;
let progress = 0;
let progressTimer = null;

const playerBox    = document.getElementById('playerBox');
const playerAlbum  = document.getElementById('playerAlbum');
const trackName    = document.getElementById('trackName');
const trackArtist  = document.getElementById('trackArtist');
const progressFill = document.getElementById('progressFill');
const timeNow      = document.getElementById('timeNow');
const timeTotal    = document.getElementById('timeTotal');
const btnPlay      = document.getElementById('btnPlay');
const playlist     = document.getElementById('playlist');

function parseDuration(dur) {
  const [m, s] = dur.split(':').map(Number);
  return m * 60 + s;
}

function formatTime(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function updateProgress() {
  progressFill.style.width = progress + '%';
  const total = parseDuration(tracks[currentTrack].dur);
  timeNow.textContent = formatTime(Math.round(total * progress / 100));
}

function buildPlaylist() {
  playlist.innerHTML = tracks.map((t, i) => `
    <div class="playlist-item ${i === currentTrack ? 'active' : ''}" data-idx="${i}">
      <span class="track-num">${i + 1}</span>
      <span>${t.name} — <em style="opacity:.7; font-style:normal; font-size:.82rem">${t.artist}</em></span>
      <span class="track-dur">${t.dur}</span>
    </div>
  `).join('');

  playlist.querySelectorAll('.playlist-item').forEach(item => {
    item.addEventListener('click', () => loadTrack(Number(item.dataset.idx)));
  });
}

function loadTrack(idx) {
  currentTrack = idx;
  const t = tracks[currentTrack];
  trackName.textContent   = t.name;
  trackArtist.textContent = t.artist;
  playerAlbum.textContent = t.emoji;
  timeTotal.textContent   = t.dur;
  progress = 0;
  updateProgress();
  buildPlaylist();
  if (playing) startProgress();
}

function startProgress() {
  clearInterval(progressTimer);
  const stepSize = 100 / parseDuration(tracks[currentTrack].dur);
  progressTimer = setInterval(() => {
    progress += stepSize;
    if (progress >= 100) {
      progress = 0;
      loadTrack((currentTrack + 1) % tracks.length);
      return;
    }
    updateProgress();
  }, 1000);
}

btnPlay.addEventListener('click', () => {
  playing = !playing;
  btnPlay.textContent = playing ? '⏸' : '▶';
  playerBox.classList.toggle('playing', playing);
  if (playing) startProgress();
  else clearInterval(progressTimer);
});

document.getElementById('btnNext').addEventListener('click', () => {
  loadTrack((currentTrack + 1) % tracks.length);
});

document.getElementById('btnPrev').addEventListener('click', () => {
  loadTrack((currentTrack - 1 + tracks.length) % tracks.length);
});

document.getElementById('btnFwd').addEventListener('click', () => {
  progress = Math.min(100, progress + 10);
  updateProgress();
});

document.getElementById('btnRew').addEventListener('click', () => {
  progress = Math.max(0, progress - 10);
  updateProgress();
});

document.getElementById('progressBar').addEventListener('click', e => {
  const rect = e.currentTarget.getBoundingClientRect();
  progress = ((e.clientX - rect.left) / rect.width) * 100;
  updateProgress();
});

buildPlaylist();
updateProgress();