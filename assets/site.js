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

  // The year in the footer
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
