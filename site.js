// Four Stripes site: fills in the links from config.js. No tracking, no cookies.
(function () {
  var cfg = window.FOUR_STRIPES || {};
  var discord = String(cfg.discord || '').trim();
  var email = String(cfg.email || '').trim();
  var video = String(cfg.video || '').trim();

  // "Join the beta" buttons: Discord if it's set, otherwise the support page
  document.querySelectorAll('[data-discord]').forEach(function (a) {
    if (discord) {
      a.href = discord;
      a.rel = 'noopener';
    } else {
      a.href = 'support.html#beta';
    }
  });

  // Discord mentions in text: hidden until there's an invite
  document.querySelectorAll('[data-if-discord]').forEach(function (el) {
    el.hidden = !discord;
  });

  // Email: written into [data-email] links, rows hidden until it's set
  document.querySelectorAll('[data-email]').forEach(function (a) {
    if (email) {
      a.href = 'mailto:' + email + (a.dataset.subject ? '?subject=' + encodeURIComponent(a.dataset.subject) : '');
      if (!a.dataset.keepText) a.textContent = email;
    }
  });
  document.querySelectorAll('[data-if-email]').forEach(function (el) {
    el.hidden = !email;
  });
  document.querySelectorAll('[data-if-no-contact]').forEach(function (el) {
    el.hidden = !!(email || discord);
  });

  // Early access: once there's a shop link, "Buy early access" replaces "Join the beta"
  var buy = String(cfg.buy || '').trim();
  var price = String(cfg.price || '').trim();
  if (!/^https:\/\//.test(buy)) buy = '';
  document.querySelectorAll('[data-buy]').forEach(function (a) {
    if (buy) { a.href = buy; a.rel = 'noopener'; }
  });
  // the price joins the button's own words ("Buy early access, £15"), so the button's spacing can't split them
  document.querySelectorAll('[data-price-tag]').forEach(function (el) {
    var words = el.previousSibling;
    if (price && words && words.nodeType === 3) words.textContent = words.textContent.replace(/\s+$/, '') + ', ' + price;
    el.remove();
  });
  document.querySelectorAll('[data-if-buy]').forEach(function (el) { el.hidden = !buy; });
  document.querySelectorAll('[data-if-no-buy]').forEach(function (el) { el.hidden = !!buy; });

  // The clip: nothing loads from YouTube until the visitor presses play
  var section = document.querySelector('[data-video-section]');
  if (section && /^[\w-]{6,20}$/.test(video)) {
    section.hidden = false;
    var btn = section.querySelector('button');
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + video + '?autoplay=1&rel=0';
      f.title = 'Four Stripes: a check flown in the iFly 737 MAX';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      btn.replaceWith(f);
    });
  }

  // discord.html: straight on to the invite (the app's "Ask on Discord" button comes here, so a new
  // invite in config.js needs no new release of the app)
  if (document.body && document.body.hasAttribute('data-go-discord')) {
    if (/^https:\/\//.test(discord)) window.location.replace(discord);
    else document.querySelectorAll('[data-if-no-discord]').forEach(function (el) { el.hidden = false; });
  }

  // The year in the footer
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

// ------------------------------------------------------------------
// The line check report fills itself in: typed entries, then the pen
(function () {
  var form = document.querySelector('.form[data-animate]');
  if (!form) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var steps = [];
  form.querySelectorAll('.typed, .pen').forEach(function (el) {
    if (el.classList.contains('pen')) {
      el.querySelectorAll('path').forEach(function (p) {
        var len = Math.ceil(p.getTotalLength ? p.getTotalLength() : 60) + 2;
        p.style.setProperty('--len', len);
      });
      steps.push({ pen: el });
      return;
    }
    var text = el.textContent;
    el.textContent = '';
    var spans = [];
    for (var i = 0; i < text.length; i++) {
      var s = document.createElement('span');
      s.className = 'c';
      s.textContent = text[i];
      el.appendChild(s);
      spans.push(s);
    }
    el.setAttribute('aria-label', text);
    steps.push({ chars: spans });
  });
  var stamp = form.querySelector('.stamp');
  form.classList.add('is-writing');

  var i = 0, j = 0;
  function next() {
    if (i >= steps.length) {
      if (stamp) setTimeout(function () { stamp.classList.add('on'); }, 220);
      return;
    }
    var st = steps[i];
    if (st.pen) {
      st.pen.classList.add('drawn');
      i++; j = 0;
      return setTimeout(next, 200);
    }
    if (j < st.chars.length) {
      st.chars[j++].classList.add('on');
      return setTimeout(next, st.chars[j - 1].textContent === ' ' ? 4 : 11);
    }
    i++; j = 0;
    setTimeout(next, 70);
  }
  setTimeout(next, 450);
})();

// ------------------------------------------------------------------
// Catch the FO: four callouts, three of them wrong
(function () {
  var box = document.getElementById('fo-game');
  if (!box) return;
  var fallback = document.querySelector('.fo-fallback');

  var TICK = '<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M2 8.5 6.5 13 16 3"/></svg>';
  var CROSS = '<svg viewBox="0 0 18 16" aria-hidden="true"><path d="M3 3 15 14 M15 3 3 14"/></svg>';

  var rounds = [
    {
      phase: 'Before takeoff, at the holding point',
      seeLabel: 'Your FMC, takeoff page',
      see: 'Flaps\u00a05   V1\u00a0140   VR\u00a0142   V2\u00a0148',
      fo: 'Takeoff data, my side: flaps 5, V1 134, VR 142, V2 148.',
      slip: true,
      caught: 'Good catch, V1 is 140. My mistake.',
      missed: 'His V1 was six knots low. It goes on your debrief.',
      item: 'Takeoff data cross-check'
    },
    {
      phase: 'In the cruise, FL360',
      seeLabel: 'Fuel on board',
      see: '6.9 t',
      fo: 'Fuel check: 6.9 tonnes on board. All good.',
      slip: false,
      caught: 'Checked it again. I’m happy that’s right, but thanks for asking.',
      missed: 'He was right this time. Nothing to challenge.',
      item: 'Fuel check'
    },
    {
      phase: 'Descending through transition',
      seeLabel: 'Palma ATIS',
      see: 'QNH 1011',
      fo: 'Transition level. QNH 1016 hPa set my side.',
      slip: true,
      caught: 'Good catch, it’s 1011. Setting it now.',
      missed: 'His side was 5 hPa out all the way down. That’s a major.',
      item: 'Altimeter setting'
    },
    {
      phase: 'On the approach, slowing',
      seeLabel: 'Speed tape',
      see: '212\u00a0kt, flaps\u00a05   (flaps\u00a015 limit 200\u00a0kt)',
      fo: 'Speed checks. Flaps 15.',
      slip: true,
      caught: 'You’re right, we’re still at 212. I’ll call it below 200.',
      missed: 'You took flaps 15 at 212 knots, above the limit. That’s a major.',
      item: 'Flaps on a speed check'
    }
  ];

  var at = 0, results = [];

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function bar(label) {
    var pips = rounds.map(function (_, k) {
      return '<i class="' + (k < at ? 'done' : k === at ? 'now' : '') + '"></i>';
    }).join('');
    return '<div class="game-bar"><span><b>Catch the FO</b>, ' + label + '</span><span class="pips" aria-hidden="true">' + pips + '</span></div>';
  }

  function show() {
    var r = rounds[at];
    box.innerHTML = bar('callout ' + (at + 1) + ' of ' + rounds.length) +
      '<div class="game-body">' +
      '<p class="game-phase">' + esc(r.phase) + '</p>' +
      '<div class="game-see"><span>' + esc(r.seeLabel) + '</span><b>' + esc(r.see).replace(/ {3}/g, '&emsp;') + '</b></div>' +
      '<div class="game-fo"><span class="who" aria-hidden="true">FO</span><q>' + esc(r.fo) + '</q></div>' +
      '<div class="game-out" aria-live="polite"></div>' +
      '<div class="game-actions">' +
      '<button type="button" class="btn" data-pick="challenge">Challenge him</button>' +
      '<button type="button" class="btn ghost" data-pick="accept">That&rsquo;s right</button>' +
      '</div></div>';
    box.querySelector('.game-out').hidden = true;
    box.querySelectorAll('[data-pick]').forEach(function (b) {
      b.addEventListener('click', function () { pick(b.getAttribute('data-pick') === 'challenge'); });
    });
  }

  function pick(challenged) {
    var r = rounds[at];
    var right = challenged === r.slip;
    results.push({ item: r.item, right: right, slip: r.slip, challenged: challenged });
    var out = box.querySelector('.game-out');
    var verdict = right
      ? (r.slip ? 'Caught it.' : 'Right call.')
      : (r.slip ? 'Missed it.' : 'He was right.');
    var body = challenged
      ? '<p class="reply">FO: “' + esc(r.caught) + '”</p>'
      : '<p>' + esc(r.missed) + '</p>';
    out.innerHTML = '<p class="verdict ' + (right ? 'good' : 'bad') + '">' + (right ? TICK : CROSS) + verdict + '</p>' + body;
    out.hidden = false;
    var actions = box.querySelector('.game-actions');
    var last = at === rounds.length - 1;
    actions.innerHTML = '<button type="button" class="btn">' + (last ? 'See your debrief' : 'Next callout') + '</button>';
    var nb = actions.querySelector('button');
    nb.addEventListener('click', function () { at++; if (last) summary(); else show(); });
    nb.focus({ preventScroll: true });
  }

  function summary() {
    var score = results.filter(function (x) { return x.right; }).length;
    var lines = results.map(function (x) {
      var what = x.slip ? (x.right ? 'caught' : 'missed') : (x.right ? 'trusted him, correctly' : 'challenged when he was right');
      return '<li class="' + (x.right ? 'good' : 'bad') + '">' + (x.right ? TICK : CROSS) + '<span>' + esc(x.item) + ': ' + what + '</span></li>';
    }).join('');
    var note = score === rounds.length
      ? 'Clean sheet. In the sim he picks his moment, and he doesn’t tell you there’s a quiz.'
      : 'In the sim he picks his moment, and he doesn’t tell you there’s a quiz.';
    box.innerHTML = bar('your debrief') +
      '<div class="game-body" aria-live="polite">' +
      '<p class="game-score">' + score + ' of ' + rounds.length + ' right</p>' +
      '<p class="game-note">' + note + '</p>' +
      '<ul class="game-sum">' + lines + '</ul>' +
      '<div class="game-actions">' +
      '<a class="btn" href="support.html#beta" data-discord>Fly the real thing</a>' +
      '<button type="button" class="btn ghost" data-again>Try again</button>' +
      '</div></div>';
    var cfg = window.FOUR_STRIPES || {};
    var a = box.querySelector('[data-discord]');
    var shop = /^https:\/\//.test(String(cfg.buy || '').trim()) ? String(cfg.buy).trim() : '';
    if (shop) { a.href = shop; a.rel = 'noopener'; a.textContent = 'Fly the real thing' + (cfg.price ? ', ' + cfg.price : ''); }
    else if (cfg.discord) { a.href = cfg.discord; a.rel = 'noopener'; }
    box.querySelector('[data-again]').addEventListener('click', function () { at = 0; results = []; show(); });
  }

  if (fallback) fallback.hidden = true;
  box.hidden = false;
  show();
})();

// ------------------------------------------------------------------
// The screenshot gallery: a thumbnail, the arrows or the arrow keys change the big one.
// Without JS every thumbnail is a link to the full-size screen.
(function () {
  var g = document.querySelector('.gallery');
  if (!g) return;
  var links = Array.prototype.slice.call(g.querySelectorAll('.g-thumbs a'));
  var main = g.querySelector('.g-main');
  var img = main.querySelector('img');
  var count = g.querySelector('.g-count');
  var cap = g.querySelector('.g-cap');
  var at = 0;

  function go(i, focusThumb) {
    at = (i + links.length) % links.length;
    var a = links[at];
    var full = a.getAttribute('href');
    var mid = a.getAttribute('data-mid');
    img.srcset = mid + ' 960w, ' + full + ' 1600w';
    img.src = mid;
    img.alt = a.getAttribute('data-alt');
    main.href = full;
    count.textContent = (at + 1) + ' of ' + links.length;
    cap.textContent = a.getAttribute('data-cap');
    links.forEach(function (l, k) { if (k === at) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); });
    if (focusThumb) a.focus({ preventScroll: true });
    if (a.scrollIntoView && window.matchMedia('(max-width: 860px)').matches) a.parentNode.parentNode.scrollTo({ left: a.parentNode.offsetLeft - 20, behavior: 'smooth' });
    // the next one's ready before it's asked for
    var next = new Image();
    next.src = links[(at + 1) % links.length].getAttribute('data-mid');
  }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); go(i); });
  });
  g.querySelectorAll('.g-step').forEach(function (b) {
    b.hidden = false;
    b.addEventListener('click', function () { go(at + (b.classList.contains('g-next') ? 1 : -1)); });
  });
  g.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    go(at + (e.key === 'ArrowRight' ? 1 : -1), !!(e.target.closest && e.target.closest('.g-thumbs')));
  });
})();
