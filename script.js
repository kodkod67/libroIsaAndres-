const checks = [...document.querySelectorAll('input[type="checkbox"][data-id]')];
const CHECK_KEY = 'isa-andres-book-checks';
const NOTE_KEY = 'isa-andres-book-notes';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(CHECK_KEY) || '{}'); } catch {}
checks.forEach(box => {
  box.checked = !!saved[box.dataset.id];
  box.addEventListener('change', () => {
    saved[box.dataset.id] = box.checked;
    localStorage.setItem(CHECK_KEY, JSON.stringify(saved));
  });
});

const title = document.getElementById('noteTitle');
const body = document.getElementById('noteBody');
const list = document.getElementById('notesList');
let notes = [];
try { notes = JSON.parse(localStorage.getItem(NOTE_KEY) || '[]'); } catch {}

function renderNotes() {
  list.innerHTML = '';
  notes.forEach((note, index) => {
    const card = document.createElement('article');
    card.className = 'note';
    const h = document.createElement('h3'); h.textContent = note.title;
    const p = document.createElement('p'); p.textContent = note.body;
    const b = document.createElement('button'); b.textContent = 'Quitar nota';
    b.addEventListener('click', () => {
      notes.splice(index, 1);
      localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
      renderNotes();
    });
    card.append(h, p, b); list.append(card);
  });
}
document.getElementById('addNote').addEventListener('click', () => {
  const t = title.value.trim();
  const b = body.value.trim();
  if (!t) { title.focus(); return; }
  notes.unshift({title:t, body:b || 'Una idea para escribir juntos.'});
  localStorage.setItem(NOTE_KEY, JSON.stringify(notes));
  title.value = ''; body.value = ''; renderNotes();
});
renderNotes();


// Aparición suave de capítulos y tarjetas al entrar en pantalla.
document.documentElement.classList.add('has-motion');
const revealTargets = document.querySelectorAll(
  '.section, .closing, .dream-card, .memory-card, .symbol, .wish-card, .note'
);
revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  if (i % 4) el.classList.add(`reveal-delay-${i % 4}`);
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('visible'));
}

// Línea superior que acompaña el avance de lectura.
const progress = document.createElement('div');
progress.className = 'scroll-progress';
document.body.appendChild(progress);
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}
window.addEventListener('scroll', updateProgress, {passive:true});
updateProgress();

// Pétalos discretos y pequeños corazones que flotan por la página.
const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (motionOK) {
  const symbols = ['✿','♡','✧','❀'];
  function floatPetal() {
    const el = document.createElement('span');
    el.className = 'cover-petal';
    el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left = `${Math.random()*100}vw`;
    el.style.fontSize = `${12+Math.random()*12}px`;
    el.style.animationDuration = `${11+Math.random()*10}s`;
    el.style.setProperty('--drift', `${Math.random()*150-75}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 22000);
  }
  function floatHeart() {
    const el = document.createElement('span');
    el.className = 'heart-float';
    el.textContent = '♡';
    el.style.left = `${Math.random()*100}vw`;
    el.style.fontSize = `${14+Math.random()*16}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  }
  setInterval(floatPetal, 2100);
  setInterval(floatHeart, 6200);
}
