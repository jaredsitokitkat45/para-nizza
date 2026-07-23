document.addEventListener('DOMContentLoaded', () => {

  // --- ESTADO GLOBAL ---
  const state = {
    currentChapter: 1,
    gameScore: 0,
    gameTimeLeft: 20,
    musicStarted: false
  };

  // --- ELEMENTOS DOM ---
  const loader = document.getElementById('loader');
  const progressBar = document.querySelector('.loader-progress');
  const bgMusic = document.getElementById('bg-music');
  const skyCanvas = document.getElementById('sky-canvas');
  const ctx = skyCanvas.getContext('2d');

  // Textos
  const chapter2Text = [
    "Nos conocimos en la universidad...",
    "Un simple mensaje respondiendo a una historia inició todo el 23 de marzo.",
    "Desde ese primer día, lo que más me atrajo fue tu inteligencia.",
    "Hoy, nuestro viaje continúa..."
  ];

  const letterText = `Nizzi,

Escribo estas líneas pensando en ti.

Desde el 23 de marzo, conocerte ha sido un viaje increíble. Admiro tu inteligencia y la forma tan única en que ves el mundo ademas de que admiro todo lo que eres.

Esta pequeña experiencia web es solo una muestra de lo especial que eres para mí...
TE QUIERO MUCHOO MUCHOTEEE <3`;

  // ==========================================
  // 1. LOADER
  // ==========================================
  function initLoader() {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      progressBar.style.width = `${progress}%`;
      
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          loader.classList.add('fade-out');
        }, 500);
      }
    }, 200);
  }

  // ==========================================
  // 2. CANVAS ESTRELLAS (PARA CREPÚSCULO Y NOCHE)
  // ==========================================
  let width, height;
  let stars = [];
  let starsVisible = false;

  function resizeCanvas() {
    width = skyCanvas.width = window.innerWidth;
    height = skyCanvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < 180; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.65,
        size: Math.random() * 1.6,
        alpha: Math.random(),
        speed: 0.005 + Math.random() * 0.012
      });
    }
  }

  function renderSky() {
    if (!starsVisible) return;
    
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#FFFFFF";
    
    stars.forEach(star => {
      star.alpha += star.speed;
      if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed;
      
      ctx.globalAlpha = Math.abs(star.alpha);
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(renderSky);
  }

  window.addEventListener('resize', resizeCanvas);

  // ==========================================
  // 3. CAMBIO DE AMBIENTE PROGRESIVO
  // ==========================================
  function goToChapter(chapterNum) {
    const currentElem = document.getElementById(`chapter-${state.currentChapter}`);
    const nextElem = document.getElementById(`chapter-${chapterNum}`) || document.getElementById('epilogue');

    if (currentElem) currentElem.classList.add('hidden');

    setTimeout(() => {
      state.currentChapter = chapterNum;
      if (nextElem) {
        nextElem.classList.remove('hidden');
        triggerChapterLogic(chapterNum);
      }
    }, 1000);
  }

  function triggerChapterLogic(num) {
    // Transición gradual de Atardecer -> Crepúsculo -> Noche
    if (num === 3) {
      // Entra al Crepúsculo (Capítulo III)
      document.body.className = 'sky-twilight';
      starsVisible = true;
      createStars();
      renderSky();
      startPetMiniGame();
    } else if (num === 4) {
      // Llega la Noche Azul (Capítulo IV, V y Epílogo)
      document.body.className = 'sky-night';
      typeWriterEffect(letterText, 'letter-content', () => {
        document.getElementById('btn-next-4').classList.remove('hidden');
      });
    } else if (num === 2) {
      playDialogueStream(chapter2Text, 'story-text', () => {
        document.getElementById('btn-next-2').classList.remove('hidden');
      });
    } else if (num === 5) {
      playAudioSafe();
    }
  }

  // ==========================================
  // 4. EFECTOS DE TEXTO
  // ==========================================
  function playDialogueStream(textArray, targetId, callback) {
    const target = document.getElementById(targetId);
    target.innerHTML = '';
    let index = 0;

    function showNextParagraph() {
      if (index < textArray.length) {
        const p = document.createElement('p');
        p.style.opacity = '0';
        p.style.transition = 'opacity 1s ease';
        p.style.marginBottom = '15px';
        p.textContent = textArray[index];
        target.appendChild(p);

        setTimeout(() => { p.style.opacity = '1'; }, 50);
        index++;
        setTimeout(showNextParagraph, 3000);
      } else if (callback) {
        callback();
      }
    }
    showNextParagraph();
  }

  function typeWriterEffect(text, targetId, callback) {
    const target = document.getElementById(targetId);
    target.innerHTML = '';
    let i = 0;

    function type() {
      if (i < text.length) {
        target.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 40);
      } else if (callback) {
        callback();
      }
    }
    type();
  }

  // ==========================================
  // 5. MINIJUEGO DE MASCOTAS (ALENAR, PANTERITA, ROXANA)
  // ==========================================
  function startPetMiniGame() {
    const arena = document.getElementById('game-arena');
    const scoreElem = document.getElementById('score');
    const timerElem = document.getElementById('timer');
    
    arena.innerHTML = '';
    state.gameScore = 0;
    state.gameTimeLeft = 20;
    scoreElem.textContent = '0';
    timerElem.textContent = '20';

    const petDesigns = [
      {
        name: 'Alenar',
        x: 18, y: 50,
        svg: `
          <svg class="pet-svg" viewBox="0 0 100 110">
            <path d="M 28 32 L 18 8 Q 30 18 38 25 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M 72 32 L 82 8 Q 70 18 62 25 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M 26 28 L 20 12 L 32 23 Z" fill="#fbcfe8"/>
            <path d="M 74 28 L 80 12 L 68 23 Z" fill="#fbcfe8"/>
            <path d="M 32 65 C 25 72 25 95 35 98 L 65 98 C 75 95 75 72 68 65 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>
            <path d="M 30 75 Q 38 78 40 85" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
            <path d="M 70 75 Q 62 78 60 85" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="50" cy="42" rx="34" ry="28" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>
            <ellipse cx="26" cy="48" rx="6" ry="3.5" fill="#fbcfe8" opacity="0.8"/>
            <ellipse cx="74" cy="48" rx="6" ry="3.5" fill="#fbcfe8" opacity="0.8"/>
            <circle cx="37" cy="42" r="12" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
            <circle cx="63" cy="42" r="12" fill="none" stroke="#38bdf8" stroke-width="3.5"/>
            <line x1="49" y1="42" x2="51" y2="42" stroke="#38bdf8" stroke-width="3.5"/>
            <path d="M 37 37 L 38 41 L 42 42 L 38 43 L 37 47 L 36 43 L 32 42 L 36 41 Z" fill="#1e293b"/>
            <path d="M 63 37 L 64 41 L 68 42 L 64 43 L 63 47 L 62 43 L 58 42 L 62 41 Z" fill="#1e293b"/>
            <ellipse cx="50" cy="49" rx="2" ry="1.5" fill="#1e293b"/>
            <line x1="20" y1="45" x2="28" y2="46" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="19" y1="51" x2="27" y2="50" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="80" y1="45" x2="72" y2="46" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
            <line x1="81" y1="51" x2="73" y2="50" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`
      },
      {
        name: 'Panterita',
        x: 46, y: 46,
        svg: `
          <svg class="pet-svg" viewBox="0 0 100 110">
            <path d="M 32 30 C 22 -10 40 -10 42 30 Z" fill="#1e293b" stroke="#020617" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M 68 30 C 78 -10 60 -10 58 30 Z" fill="#1e293b" stroke="#020617" stroke-width="3.5" stroke-linejoin="round"/>
            <path d="M 33 24 C 27 0 37 0 39 25 Z" fill="#f43f5e" opacity="0.7"/>
            <path d="M 67 24 C 73 0 63 0 61 25 Z" fill="#f43f5e" opacity="0.7"/>
            <path d="M 32 65 C 25 72 25 95 35 98 L 65 98 C 75 95 75 72 68 65 Z" fill="#1e293b" stroke="#020617" stroke-width="3.5"/>
            <ellipse cx="50" cy="44" rx="34" ry="26" fill="#1e293b" stroke="#020617" stroke-width="3.5"/>
            <ellipse cx="26" cy="48" rx="6" ry="3.5" fill="#fb7185"/>
            <ellipse cx="74" cy="48" rx="6" ry="3.5" fill="#fb7185"/>
            <path d="M 34 40 Q 40 33 44 40" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M 56 40 Q 60 33 66 40" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M 47 47 L 50 49 L 53 47" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M 50 49 L 50 53 Q 46 56 43 54 M 50 53 Q 54 56 57 54" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
            <ellipse cx="40" cy="72" rx="5" ry="8" fill="#1e293b" stroke="#020617" stroke-width="2.5"/>
            <ellipse cx="60" cy="72" rx="5" ry="8" fill="#1e293b" stroke="#020617" stroke-width="2.5"/>
          </svg>`
      },
      {
        name: 'Roxana',
        x: 74, y: 50,
        svg: `
          <svg class="pet-svg" viewBox="0 0 100 110">
            <circle cx="24" cy="20" r="10" fill="#1e293b" stroke="#020617" stroke-width="3"/>
            <circle cx="76" cy="20" r="10" fill="#1e293b" stroke="#020617" stroke-width="3"/>
            <path d="M 32 65 Q 50 60 68 65 L 72 96 L 28 96 Z" fill="#38bdf8" stroke="#1e293b" stroke-width="3.5"/>
            <path d="M 28 68 Q 38 72 38 82" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <path d="M 72 68 Q 62 72 62 82" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
            <ellipse cx="50" cy="42" rx="34" ry="27" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>
            <ellipse cx="35" cy="42" rx="9" ry="11" fill="#1e293b" transform="rotate(-10 35 42)"/>
            <ellipse cx="65" cy="42" rx="9" ry="11" fill="#1e293b" transform="rotate(10 65 42)"/>
            <path d="M 30 42 Q 35 36 39 42" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
            <path d="M 61 42 Q 65 36 70 42" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
            <ellipse cx="50" cy="48" rx="3" ry="2" fill="#1e293b"/>
            <path d="M 44 51 Q 50 59 56 51 Z" fill="#1e293b"/>
          </svg>`
      }
    ];

    petDesigns.forEach(pet => {
      const el = document.createElement('div');
      el.className = 'pet-avatar';
      el.innerHTML = pet.svg;
      el.style.left = `${pet.x}%`;
      el.style.top = `${pet.y}%`;
      arena.appendChild(el);
    });

    spawnStarCollectible(arena);

    state.gameTimerInterval = setInterval(() => {
      state.gameTimeLeft--;
      timerElem.textContent = state.gameTimeLeft;

      if (state.gameTimeLeft <= 0) {
        clearInterval(state.gameTimerInterval);
        goToChapter(4);
      }
    }, 1000);
  }

  function spawnStarCollectible(arena) {
    if (state.gameTimeLeft <= 0) return;

    const star = document.createElement('div');
    star.className = 'star-collectible';
    star.textContent = '✦';
    star.style.left = `${10 + Math.random() * 80}%`;
    star.style.top = `${15 + Math.random() * 50}%`;

    star.addEventListener('click', () => {
      state.gameScore++;
      document.getElementById('score').textContent = state.gameScore;
      star.remove();

      if (state.gameScore >= 5) {
        clearInterval(state.gameTimerInterval);
        setTimeout(() => goToChapter(4), 500);
      } else {
        spawnStarCollectible(arena);
      }
    });

    arena.appendChild(star);
  }

  // ==========================================
  // 6. AUDIO
  // ==========================================
  function playAudioSafe() {
    if (!state.musicStarted && bgMusic) {
      bgMusic.play().then(() => {
        state.musicStarted = true;
      }).catch(e => console.log("Audio bloqueado por navegador"));
    }
  }

  // ==========================================
  // 7. EVENT LISTENERS
  // ==========================================
  document.getElementById('btn-start').addEventListener('click', () => {
  playAudioSafe(); // Inicia la música con el primer clic del usuario
  goToChapter(2);
});
  document.getElementById('btn-next-2').addEventListener('click', () => goToChapter(3));
  document.getElementById('btn-skip-game').addEventListener('click', () => {
    clearInterval(state.gameTimerInterval);
    goToChapter(4);
  });
  document.getElementById('btn-next-4').addEventListener('click', () => goToChapter(5));
  document.getElementById('btn-epilogue').addEventListener('click', () => goToChapter(6));
  
  document.getElementById('btn-restart').addEventListener('click', () => {
    location.reload();
  });

  // INICIALIZACIÓN
  initLoader();
  resizeCanvas();
});