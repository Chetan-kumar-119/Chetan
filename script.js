/* ============================================
   💕 Romantic Surprise for Sowmya - JavaScript
   ============================================ */

// ── State ──
let currentEnvelope = 0;
let totalEnvelopes = 7;
let heartsInterval;

// ── Initialize on Load ──
document.addEventListener('DOMContentLoaded', () => {
  createStars('welcomeStars', 80);
  createFloatingHearts();
  createPetals();
  revealFirstEnvelope();
});

// ═══════════════════════════════════
// FLOATING HEARTS
// ═══════════════════════════════════
function createFloatingHearts() {
  const container = document.getElementById('heartsContainer');
  const heartEmojis = ['💕', '💗', '💖', '💝', '💘', '🌸', '✨', '💜', '🤍', '💫'];

  function spawnHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (14 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (6 + Math.random() * 8) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(heart);

    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, 16000);
  }

  // Initial burst
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnHeart, i * 400);
  }

  // Continuous spawning
  heartsInterval = setInterval(spawnHeart, 1800);
}

// ═══════════════════════════════════
// STARS BACKGROUND
// ═══════════════════════════════════
function createStars(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.width = (1 + Math.random() * 3) + 'px';
    star.style.height = star.style.width;
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (1.5 + Math.random() * 2) + 's';
    container.appendChild(star);
  }
}

// ═══════════════════════════════════
// PETAL ANIMATION
// ═══════════════════════════════════
function createPetals() {
  const body = document.body;

  function spawnPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.top = '-20px';
    petal.style.width = (8 + Math.random() * 10) + 'px';
    petal.style.height = petal.style.width;
    petal.style.animationDuration = (8 + Math.random() * 6) + 's';
    petal.style.animationDelay = Math.random() * 3 + 's';
    
    const hue = 330 + Math.random() * 30;
    petal.style.background = `radial-gradient(ellipse, hsl(${hue}, 80%, 85%) 0%, hsl(${hue}, 70%, 75%) 100%)`;
    
    body.appendChild(petal);

    setTimeout(() => {
      if (petal.parentNode) {
        petal.parentNode.removeChild(petal);
      }
    }, 16000);
  }

  setInterval(spawnPetal, 2500);
}

// ═══════════════════════════════════
// WELCOME → MAIN TRANSITION
// ═══════════════════════════════════
function enterSurprise() {
  const welcomeScreen = document.getElementById('welcome-screen');
  const mainContent = document.getElementById('mainContent');
  const btn = document.getElementById('enterBtn');

  // Button feedback
  btn.textContent = '💕 Opening...';
  btn.style.pointerEvents = 'none';

  // Create a burst of hearts
  burstHearts(window.innerWidth / 2, window.innerHeight / 2, 12);

  setTimeout(() => {
    welcomeScreen.classList.add('fade-out');

    setTimeout(() => {
      welcomeScreen.style.display = 'none';
      mainContent.classList.add('visible');
      updateProgress();
      initScrollReveal();

      // Smooth scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  }, 500);
}

// ═══════════════════════════════════
// ENVELOPE SYSTEM
// ═══════════════════════════════════
function revealFirstEnvelope() {
  const firstEnvelope = document.getElementById('envelope-1');
  if (firstEnvelope) {
    setTimeout(() => {
      firstEnvelope.classList.add('revealed');
    }, 500);
  }
}

function openEnvelope(num) {
  const envelope = document.getElementById(`envelope-${num}`);

  if (!envelope || envelope.classList.contains('locked')) return;

  // If already opened, toggle close
  if (envelope.classList.contains('opened')) {
    envelope.classList.remove('opened');
    return;
  }

  // Close other envelopes
  document.querySelectorAll('.envelope-card.opened').forEach(card => {
    card.classList.remove('opened');
  });

  // Open this envelope
  envelope.classList.add('opened');
  currentEnvelope = num;

  // Burst hearts from envelope position
  const rect = envelope.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);

  // Unlock next envelope
  if (num < totalEnvelopes) {
    const nextEnvelope = document.getElementById(`envelope-${num + 1}`);
    if (nextEnvelope && nextEnvelope.classList.contains('locked')) {
      setTimeout(() => {
        nextEnvelope.classList.remove('locked');
        nextEnvelope.classList.add('revealed');
        nextEnvelope.querySelector('.envelope-label p').textContent = 'Tap to open this envelope';
        
        // Smooth scroll to the next envelope
        setTimeout(() => {
          nextEnvelope.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 400);
      }, 800);
    }
  }

  // Show proposal trigger after last envelope
  if (num === totalEnvelopes) {
    setTimeout(() => {
      const trigger = document.getElementById('proposalTrigger');
      trigger.style.display = 'block';
      trigger.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 1200);
  }

  updateProgress();
}

// ═══════════════════════════════════
// PROPOSAL
// ═══════════════════════════════════
function showProposal() {
  const proposal = document.getElementById('proposalSection');
  proposal.classList.add('visible');
  createStars('proposalStars', 100);

  // Burst hearts
  setTimeout(() => {
    burstHearts(window.innerWidth / 2, window.innerHeight / 2, 20);
  }, 800);

  // Prevent background scroll
  document.body.style.overflow = 'hidden';
}

function sayYes() {
  const celebration = document.getElementById('celebrationOverlay');
  celebration.classList.add('visible');

  // Hide proposal
  document.getElementById('proposalSection').style.display = 'none';

  // Launch confetti
  launchConfetti();

  // Massive heart burst
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      burstHearts(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight,
        10
      );
    }, i * 300);
  }
}

function sayMaybe() {
  const btn = document.querySelector('.maybe-btn');
  const messages = [
    "Take your time, my love... 🥰",
    "I'll wait forever for you 💕",
    "My heart is patient... 💗",
    "You already know the answer 😊",
    "Just say yes already! 💍"
  ];

  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  btn.textContent = randomMsg;

  // Button runs away slightly (playful)
  const randomX = (Math.random() - 0.5) * 60;
  const randomY = (Math.random() - 0.5) * 30;
  btn.style.transform = `translate(${randomX}px, ${randomY}px)`;

  setTimeout(() => {
    btn.textContent = "Let me think... 🥰";
    btn.style.transform = 'translate(0, 0)';
  }, 2500);
}

// ═══════════════════════════════════
// CONFETTI
// ═══════════════════════════════════
function launchConfetti() {
  const colors = [
    '#f43f5e', '#ec4899', '#a855f7', '#f59e0b',
    '#fda4af', '#fbcfe8', '#c084fc', '#fde68a',
    '#ffffff', '#fecdd3'
  ];

  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.width = (6 + Math.random() * 8) + 'px';
      confetti.style.height = (8 + Math.random() * 16) + 'px';
      confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      confetti.style.animationDuration = (2 + Math.random() * 3) + 's';
      confetti.style.animationDelay = '0s';
      document.body.appendChild(confetti);

      setTimeout(() => {
        if (confetti.parentNode) {
          confetti.parentNode.removeChild(confetti);
        }
      }, 5000);
    }, i * 40);
  }
}

// ═══════════════════════════════════
// HEART BURST EFFECT
// ═══════════════════════════════════
function burstHearts(x, y, count) {
  const heartEmojis = ['💕', '💗', '💖', '💝', '💘', '✨', '🌸'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = (12 + Math.random() * 20) + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.transition = 'all 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    heart.style.opacity = '1';
    document.body.appendChild(heart);

    const angle = (Math.PI * 2 / count) * i;
    const distance = 60 + Math.random() * 100;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    requestAnimationFrame(() => {
      heart.style.transform = `translate(${dx}px, ${dy - 50}px) scale(0.3) rotate(${Math.random() * 360}deg)`;
      heart.style.opacity = '0';
    });

    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, 1600);
  }
}

// ═══════════════════════════════════
// PROGRESS BAR
// ═══════════════════════════════════
function updateProgress() {
  const progress = (currentEnvelope / totalEnvelopes) * 100;
  const bar = document.getElementById('progressBar');
  if (bar) {
    bar.style.width = progress + '%';
  }
}

// ═══════════════════════════════════
// SCROLL REVEAL
// ═══════════════════════════════════
function initScrollReveal() {
  const reveals = document.querySelectorAll('.scroll-reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ═══════════════════════════════════
// SPARKLE ON CLICK
// ═══════════════════════════════════
document.addEventListener('click', (e) => {
  // Small sparkle on every click
  for (let i = 0; i < 3; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = (e.clientX + (Math.random() - 0.5) * 30) + 'px';
    sparkle.style.top = (e.clientY + (Math.random() - 0.5) * 30) + 'px';
    sparkle.style.animationDelay = (Math.random() * 0.3) + 's';
    document.body.appendChild(sparkle);

    setTimeout(() => {
      if (sparkle.parentNode) {
        sparkle.parentNode.removeChild(sparkle);
      }
    }, 2000);
  }
});

// ═══════════════════════════════════
// PREVENT CONTEXT MENU (surprise!)
// ═══════════════════════════════════
document.addEventListener('contextmenu', (e) => {
  e.preventDefault();

  // Show a cute message instead
  const msg = document.createElement('div');
  msg.textContent = '💕 No peeking! This is a surprise! 💕';
  msg.style.cssText = `
    position: fixed;
    left: ${e.clientX}px;
    top: ${e.clientY}px;
    background: linear-gradient(135deg, #f43f5e, #ec4899);
    color: white;
    padding: 10px 20px;
    border-radius: 20px;
    font-family: 'Dancing Script', cursive;
    font-size: 1rem;
    z-index: 9999;
    pointer-events: none;
    animation: fadeInUp 0.5s ease;
    box-shadow: 0 4px 20px rgba(244, 63, 94, 0.3);
  `;
  document.body.appendChild(msg);

  setTimeout(() => {
    msg.style.opacity = '0';
    msg.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
      if (msg.parentNode) msg.parentNode.removeChild(msg);
    }, 500);
  }, 1500);
});

// ═══════════════════════════════════
// KONAMI CODE EASTER EGG (↑↑↓↓←→←→BA)
// ═══════════════════════════════════
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
  if (e.keyCode === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      // Secret mega heart burst!
      for (let i = 0; i < 10; i++) {
        setTimeout(() => {
          burstHearts(
            Math.random() * window.innerWidth,
            Math.random() * window.innerHeight,
            15
          );
        }, i * 200);
      }
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});