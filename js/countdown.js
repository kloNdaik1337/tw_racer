/* Countdown bis zum nächsten Event.
   Das Datum steht im HTML der Startseite: data-ziel="2027-05-01T09:00:00"
   Ohne JavaScript bleiben einfach die Zahlen aus dem HTML stehen. */
(function () {
  var box = document.querySelector('[data-ziel]');
  if (!box) return;
  var ziel = new Date(box.getAttribute('data-ziel')).getTime();
  var t = box.querySelector('[data-t]'), s = box.querySelector('[data-s]'), m = box.querySelector('[data-m]');
  function zwei(n) { return (n < 10 ? '0' : '') + n; }
  function los() {
    var rest = Math.max(0, ziel - Date.now());
    var min = Math.floor(rest / 60000);
    t.textContent = Math.floor(min / 1440);
    s.textContent = zwei(Math.floor(min / 60) % 24);
    m.textContent = zwei(min % 60);
  }
  los(); setInterval(los, 30000);
})();
