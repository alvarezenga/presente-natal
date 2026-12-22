// Personalize o presente editando os textos diretamente no index.html.
const intro = document.getElementById('intro');
const content = document.getElementById('siteContent');
const openGift = document.getElementById('openGift');
const music = document.getElementById('music');
const musicToggle = document.getElementById('musicToggle');
const curtain = document.querySelector('.transition-curtain');
let musicStarted = false;
let opening = false;

openGift.addEventListener('click', async () => {
  if (opening) return;
  opening = true;
  curtain.classList.add('active');
  createParticleBurst(window.innerWidth * .5, window.innerHeight * .5, 34);
  intro.style.transition = 'opacity 1.2s ease, transform 1.4s cubic-bezier(.2,.8,.2,1)';
  intro.style.opacity = '0';
  intro.style.transform = 'scale(1.07)';
  setTimeout(() => {
    intro.style.display = 'none';
    content.classList.add('visible');
    document.body.style.background = '#10251e';
    window.scrollTo({top: 0, behavior: 'instant'});
    observeReveals();
    setTimeout(() => curtain.classList.remove('active'), 250);
    setTimeout(() => createAmbientParticles(18), 900);
  }, 900);

  // A primeira interação permite ao navegador iniciar o áudio.
  if (!musicStarted) {
    try {
      await music.play();
      musicStarted = true;
      musicToggle.classList.add('playing');
    } catch (e) {
      // A visitante pode iniciar manualmente pelo botão de música.
    }
  }
});

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('playing');
    } catch (e) {
      alert('Adicione seu arquivo MP3 em assets/musica/nossa-musica.mp3.');
    }
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
  }
});

// Neve com profundidade e velocidades variadas.
const snow = document.querySelector('.snow');
for (let i = 0; i < 58; i++) {
  const flake = document.createElement('span');
  flake.className = 'flake';
  flake.textContent = Math.random() > .72 ? '❄' : '·';
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${5 + Math.random() * 13}px`;
  flake.style.animationDuration = `${8 + Math.random() * 17}s`;
  flake.style.animationDelay = `${-Math.random() * 22}s`;
  flake.style.opacity = `${.18 + Math.random() * .62}`;
  flake.style.setProperty('--drift', `${-90 + Math.random() * 180}px`);
  snow.appendChild(flake);
}

// Partículas douradas que sobem em momentos especiais.
const particleLayer = document.querySelector('.magic-particles');
function createParticle(x, y, symbol = '✦') {
  const p = document.createElement('span');
  p.className = 'magic-particle';
  p.textContent = symbol;
  p.style.left = `${x}px`;
  p.style.bottom = `${Math.max(0, window.innerHeight - y)}px`;
  p.style.setProperty('--duration', `${3 + Math.random() * 3}s`);
  p.style.setProperty('--side', `${-90 + Math.random() * 180}px`);
  p.style.fontSize = `${8 + Math.random() * 13}px`;
  particleLayer.appendChild(p);
  setTimeout(() => p.remove(), 6200);
}
function createParticleBurst(x, y, count = 20) {
  const symbols = ['✦', '✧', '♡', '·'];
  for (let i = 0; i < count; i++) {
    setTimeout(() => createParticle(x + (Math.random() - .5) * 230, y + (Math.random() - .5) * 90, symbols[i % symbols.length]), i * 24);
  }
}
function createAmbientParticles(count = 8) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => createParticle(Math.random() * innerWidth, innerHeight * (.65 + Math.random() * .3), Math.random() > .5 ? '✧' : '·'), i * 160);
  }
}
document.addEventListener('click', e => {
  if (e.target.closest('button') && !e.target.closest('.music-toggle') && !e.target.closest('.lightbox-close')) {
    createParticleBurst(e.clientX, e.clientY, 8);
  }
});

// Elementos surgem quando entram na tela.
let revealObserver;
function observeReveals() {
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {threshold: 0.13});
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// Barra fina de progresso no topo.
const progress = document.querySelector('#scrollProgress span');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, {passive: true});

// Galeria com ampliação e legenda.
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
document.querySelectorAll('.photo-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('img');
    lightboxImage.src = img.src;
    lightboxCaption.textContent = card.dataset.caption || card.querySelector('.photo-caption').textContent;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// O coração final espalha uma pequena chuva de corações dourados.
const heartButton = document.getElementById('heartBurst');
if (heartButton) {
  heartButton.addEventListener('click', e => {
    createParticleBurst(e.clientX || innerWidth / 2, e.clientY || innerHeight / 2, 42);
    heartButton.animate(
      [{transform:'scale(1)'},{transform:'scale(1.45)'},{transform:'scale(1)'}],
      {duration:650, easing:'cubic-bezier(.2,1.5,.5,1)'}
    );
  });
}

// Fecha a galeria com Escape; respeita usuários que preferem movimento reduzido via CSS.
