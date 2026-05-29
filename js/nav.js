/* ===========================================================
   Shared Navigation & Effects — Pixel RPG
   =========================================================== */

// ------ Starfield Generator ------
(function () {
  var container = document.querySelector('.starfield');
  if (!container) return;
  var count = 80;
  var frag = document.createDocumentFragment();
  for (var i = 0; i < count; i++) {
    var star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    var size = 2 + Math.floor(Math.random() * 4);
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.setProperty('--dur', (2 + Math.random() * 4) + 's');
    star.style.setProperty('--delay', Math.random() * 5 + 's');
    frag.appendChild(star);
  }
  container.appendChild(frag);
})();

// ------ Active Nav Highlight ------
(function () {
  var current = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('.px-nav a');
  links.forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
})();

// ------ Keyboard Navigation (1-6 keys) ------
document.addEventListener('keydown', function (e) {
  var t = e.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;

  var pages = {
    '1': 'index.html',
    '2': 'status.html',
    '3': 'skills.html',
    '4': 'quest-log.html',
    '5': 'journal.html',
    '6': 'inventory.html'
  };

  if (pages[e.key]) {
    location.href = pages[e.key];
  }
});

// ------ Pixel Particle Burst (call on click events) ------
window.pxParticles = function (x, y, count) {
  count = count || 8;
  var colors = ['#f0c830', '#e08820', '#ffe080', '#c06010'];
  for (var i = 0; i < count; i++) {
    var p = document.createElement('div');
    p.className = 'pixel-particle';
    p.style.left = x + 'px';
    p.style.top = y + 'px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.setProperty('--drift', (Math.random() * 40 - 20) + 'px');
    p.style.animationDuration = (0.8 + Math.random() * 1.5) + 's';
    document.body.appendChild(p);
    setTimeout(function () { p.remove(); }, 2000);
  }
};

// ------ Click particle effect on interactive elements ------
document.addEventListener('click', function (e) {
  var el = e.target;
  if (el.closest('.px-btn') || el.closest('a') || el.closest('.clickable')) {
    window.pxParticles(e.clientX, e.clientY, 6);
  }
});

// ------ Side Decorations Injection ------
(function () {
  // Build left-side decorations
  var leftDeco = document.createElement('div');
  leftDeco.className = 'side-deco-container side-deco-left';
  leftDeco.innerHTML =
    '<div class="px-deco-banner-top"></div>' +
    '<div class="px-deco-item px-deco-sword">' +
    '  <div class="blade"></div>' +
    '  <div class="guard"></div>' +
    '  <div class="grip"></div>' +
    '  <div class="pommel"></div>' +
    '</div>' +
    '<div class="px-deco-sparkle"></div>' +
    '<div class="px-deco-sparkle"></div>' +
    '<div class="px-deco-sparkle"></div>';

  // Build right-side decorations
  var rightDeco = document.createElement('div');
  rightDeco.className = 'side-deco-container side-deco-right';
  rightDeco.innerHTML =
    '<div class="px-deco-banner-top"></div>' +
    '<div class="px-deco-item px-deco-shield"></div>' +
    '<div class="px-deco-item px-deco-potion">' +
    '  <div class="neck"></div>' +
    '  <div class="body"></div>' +
    '</div>' +
    '<div class="px-deco-coin"></div>' +
    '<div class="px-deco-coin"></div>' +
    '<div class="px-deco-coin"></div>';

  // Corner brackets
  var corners = document.createElement('div');
  corners.innerHTML =
    '<div class="px-corner-bracket px-corner-tl"></div>' +
    '<div class="px-corner-bracket px-corner-tr"></div>' +
    '<div class="px-corner-bracket px-corner-bl"></div>' +
    '<div class="px-corner-bracket px-corner-br"></div>';

  document.body.appendChild(leftDeco);
  document.body.appendChild(rightDeco);
  document.body.appendChild(corners);
})();
