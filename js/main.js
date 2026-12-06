/* ==========================================================
   main.js — the one shared script
   1 Click-to-load video embeds · 2 Footer year · 3 Reduced motion
   ========================================================== */

/* ---------- 1. CLICK-TO-LOAD VIDEO EMBEDS ----------
   Each embed is a button with data-embed="https://player.vimeo.com/video/ID".
   The heavy iframe is only created when the visitor clicks. */
document.querySelectorAll('.video-play').forEach(function (button) {
  button.addEventListener('click', function () {
    var url = button.dataset.embed;
    if (!url || url.indexOf('[') !== -1) {
      return; // still a placeholder like [REEL URL]: do nothing
    }
    var iframe = document.createElement('iframe');
    iframe.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'autoplay=1';
    iframe.title = button.dataset.title || 'Video';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    button.replaceWith(iframe);
  });
});

/* ---------- 2. FOOTER YEAR ---------- */
document.querySelectorAll('.js-year').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

/* ---------- 3. REDUCED MOTION ----------
   Pause looping clips for visitors who asked for less motion. */
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[loop]').forEach(function (v) {
    v.removeAttribute('autoplay');
    v.pause();
  });
}
