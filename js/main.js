/* ==========================================================
   main.js — the one shared script
   1 Click-to-load video embeds · 2 Footer year · 3 Reduced motion
   ========================================================== */

/* ---------- 1. CLICK-TO-LOAD VIDEO EMBEDS ----------
   Each embed is a button with data-embed="https://player.vimeo.com/video/ID".
   The heavy iframe is only created when the visitor clicks. */
/* Swaps the thumbnail button for the real video player.
   muted = true starts the video silently (browsers only allow silent autoplay). */
function loadVideo(button, muted) {
  var url = button.dataset.embed;
  if (!url || url.indexOf('[') !== -1) {
    return; // still a placeholder like [REEL URL]: do nothing
  }
  var iframe = document.createElement('iframe');
  iframe.src = url + (url.indexOf('?') === -1 ? '?' : '&') + 'autoplay=1' + (muted ? '&muted=1' : '');
  iframe.title = button.dataset.title || 'Video';
  iframe.allow = 'autoplay; fullscreen; picture-in-picture';
  iframe.allowFullscreen = true;
  button.replaceWith(iframe);
}

var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.video-play').forEach(function (button) {
  // Clicking always loads the video (with sound, since the visitor chose to play)
  button.addEventListener('click', function () { loadVideo(button, false); });

  // Buttons marked data-autoplay start by themselves, muted, on page load.
  // Visitors who asked for less motion still get click-to-play.
  if (button.hasAttribute('data-autoplay') && !reducedMotion) {
    loadVideo(button, true);
  }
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
