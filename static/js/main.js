// Copy BibTeX
(function () {
  var btn = document.getElementById('copy-bib');
  var pre = document.getElementById('bibtex');
  if (!btn || !pre) return;
  btn.addEventListener('click', function () {
    var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(done, function () {});
  });
})();

// A video whose file is not in static/videos/ yet shows a labelled placeholder instead of a black box.
document.querySelectorAll('video[data-slot]').forEach(function (v) {
  var src = v.querySelector('source');
  var markMissing = function () {
    var holder = v.closest('.player');
    if (!holder || holder.classList.contains('missing')) return;
    holder.classList.add('missing');
    var ph = document.createElement('div');
    ph.className = 'ph';
    ph.textContent = 'video coming soon\n' + (src ? src.getAttribute('src') : '');
    ph.style.whiteSpace = 'pre-line';
    v.insertAdjacentElement('afterend', ph);
  };
  if (src) src.addEventListener('error', markMissing);
  v.addEventListener('error', markMissing);
});

// Muted looping result clips play only while on screen.
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { var p = v.play(); if (p) p.catch(function () {}); } else { v.pause(); }
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('video[loop][muted]').forEach(function (v) { io.observe(v); });
}
