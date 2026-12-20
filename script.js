if (/Android/i.test(navigator.userAgent)) {
  const hint = document.querySelector('#hint');
  hint.hidden = false;
  hint.after(document.querySelector('#phone'));
}

const video = document.querySelector('video');
const motion = document.querySelector('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function updateMotion() {
  motion.classList.toggle('playing', !video.paused);
  motion.setAttribute('aria-label', video.paused ? 'Play preview' : 'Pause preview');
}

function toggleMotion() {
  if (video.paused) video.play().catch(updateMotion);
  else video.pause();
}

video.addEventListener('play', updateMotion);
video.addEventListener('pause', updateMotion);
motion.hidden = false;
motion.addEventListener('click', toggleMotion);
reduced.addEventListener('change', () => {
  if (reduced.matches) video.pause();
});
if (!reduced.matches) toggleMotion();
