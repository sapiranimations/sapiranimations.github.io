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

  // When a Vimeo video ends, put the thumbnail button back in its place
  if (url.indexOf('vimeo.com') !== -1) {
    loadVimeoApi(function () {
      var player = new Vimeo.Player(iframe);
      player.on('ended', function () {
        iframe.replaceWith(button); // the button still has its click handler
      });
    });
  }
}

/* Loads Vimeo's helper script (player.js) once, only when a video is shown.
   It lets the page know when the video has finished. */
var vimeoApiCallbacks = [];
function loadVimeoApi(callback) {
  if (window.Vimeo) { callback(); return; }
  vimeoApiCallbacks.push(callback);
  if (vimeoApiCallbacks.length > 1) { return; } // script already loading
  var script = document.createElement('script');
  script.src = 'https://player.vimeo.com/api/player.js';
  script.onload = function () {
    vimeoApiCallbacks.forEach(function (cb) { cb(); });
    vimeoApiCallbacks = [];
  };
  document.head.appendChild(script);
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

/* ---------- PENCIL LOOK ----------
   Adds an invisible SVG "filter" that wobbles edges slightly and adds a little
   grain, so text and lines look drawn with a pencil. CSS applies it with
   filter: url(#pencil), but only once this class is on <html>, so the page
   still looks right if the script doesn't run. */
(function () {
  var svg =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">' +
    '<filter id="pencil" x="-5%" y="-10%" width="110%" height="120%" color-interpolation-filters="sRGB">' +
      /* slow wobble: moves the edges by up to ~2px */
      '<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="wobble"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="shaky"/>' +
      /* fine grain: very slightly thins the line in spots, like graphite on paper */
      '<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="8" result="grain"/>' +
      '<feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.8 0 0 0 0.68" result="grainAlpha"/>' +
      '<feComposite in="shaky" in2="grainAlpha" operator="in" result="grainy"/>' +
      /* a few gentle spots: bigger, soft gaps here and there, like a grainy pencil lead */
      '<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="37" result="spots"/>' +
      '<feColorMatrix in="spots" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  14 0 0 0 -3.51" result="spotsAlpha"/>' +
      '<feComposite in="grainy" in2="spotsAlpha" operator="in" result="holes"/>' +
      /* a few bigger holes (twice the size, about 1 in 5 of all holes) */
      '<feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="53" result="bigSpots"/>' +
      '<feColorMatrix in="bigSpots" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  14 0 0 0 -3.51" result="bigSpotsAlpha"/>' +
      '<feComposite in="holes" in2="bigSpotsAlpha" operator="in"/>' +
    '</filter></svg>';
  var holder = document.createElement('div');
  holder.innerHTML = svg;
  document.body.insertBefore(holder.firstChild, document.body.firstChild);
  document.documentElement.classList.add('pencil');
})();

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
