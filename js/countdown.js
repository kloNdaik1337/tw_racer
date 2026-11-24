/* Countdown auf der Startseite.
   Hier die Events eintragen: Name, Datum (wird angezeigt) und Zielzeit.
   Die Anzeige wechselt alle 3 Sekunden zum nächsten Event.
   Ohne JavaScript bleibt einfach das erste Event aus dem HTML stehen. */
var EVENTS = [
  { name: 'Ötztaler – Sölden',     datum: '31.08.2027', ziel: '2027-08-31T00:00:00+02:00' },
  { name: 'Rad Race One-Twenty',   datum: '13.06.2027', ziel: '2027-06-13T00:00:00+02:00' } /* PLATZHALTER: echtes Datum eintragen */
];
var WECHSEL_MS = 3000;

(function () {
  var box = document.querySelector('[data-countdown]');
  if (!box) return;
  var el = {
    name: box.querySelector('[data-name]'), datum: box.querySelector('[data-datum]'),
    t: box.querySelector('[data-t]'), s: box.querySelector('[data-s]'), m: box.querySelector('[data-m]')
  };
  var ruhig = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nr = 0;

  function zwei(n) { return (n < 10 ? '0' : '') + n; }
  function werte(ev) {
    var min = Math.max(0, Math.floor((new Date(ev.ziel).getTime() - Date.now()) / 60000));
    return { t: String(Math.floor(min / 1440)), s: zwei(Math.floor(min / 60) % 24), m: zwei(min % 60) };
  }
  // Text austauschen und Animation neu starten
  function setze(knoten, text, klasse) {
    if (knoten.textContent === text) return;
    knoten.textContent = text;
    if (ruhig) return;
    knoten.classList.remove(klasse); void knoten.offsetWidth; knoten.classList.add(klasse);
  }
  function zeige(animiert) {
    var ev = EVENTS[nr], w = werte(ev);
    var k = animiert ? 'klappt' : 'x', b = animiert ? 'blendet' : 'x';
    setze(el.name, ev.name, b); setze(el.datum, ev.datum, b);
    setze(el.t, w.t, k); setze(el.s, w.s, k); setze(el.m, w.m, k);
  }
  zeige(false);
  setInterval(function () { nr = (nr + 1) % EVENTS.length; zeige(true); }, WECHSEL_MS);
})();
