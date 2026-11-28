/* TW Racer – Kopfzeile: bleibt beim Scrollen oben stehen und bekommt
   dann einen dunklen Hintergrund, damit das Menü lesbar bleibt. */
(function () {
  var kopf = document.querySelector('.kopf');
  if (!kopf) return;
  function pruefen() { kopf.classList.toggle('gescrollt', window.scrollY > 10); }
  window.addEventListener('scroll', pruefen, { passive: true });
  pruefen();
})();
