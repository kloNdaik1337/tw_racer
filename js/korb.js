/* =========================================================
   TW Racer – Warenkorb
   Speichert den Warenkorb nur im Browser der Besucher
   (localStorage). Es gibt keinen Server und kein Konto.
   Preise stehen in shop.html (data-preis am Produkt).
   ========================================================= */
/* SHOP-SCHALTER: false = „Bald erhältlich“ (Shop nur ansehen, kein Kauf).
   true  = Warenkorb und PayPal sind aktiv. */
var SHOP_OFFEN = false;
if (SHOP_OFFEN) document.documentElement.classList.add('shop-offen');

(function () {
  var SCHLUESSEL = 'twr-warenkorb';

  function lesen() {
    try { return JSON.parse(localStorage.getItem(SCHLUESSEL)) || []; }
    catch (e) { return []; }
  }

  function speichern(korb) {
    try { localStorage.setItem(SCHLUESSEL, JSON.stringify(korb)); } catch (e) {}
    zaehlen();
    document.dispatchEvent(new CustomEvent('korb-geaendert'));
  }

  function zaehlen() {
    var n = lesen().reduce(function (s, p) { return s + p.menge; }, 0);
    document.querySelectorAll('[data-korb-zahl]').forEach(function (el) {
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  function euro(betrag) {
    return betrag.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
  }

  function hinzufuegen(produktEl) {
    // Gewählte Optionen (Größe, Schriftzug …) einsammeln
    var teile = [];
    produktEl.querySelectorAll('fieldset').forEach(function (fs) {
      var an = fs.querySelector('input:checked');
      if (an) teile.push(fs.querySelector('legend').textContent + ': ' + an.parentNode.textContent.trim());
    });
    var variante = teile.join(' · ');

    // Das gerade sichtbare Produktbild merken
    var bild = '';
    produktEl.querySelectorAll('.produkt-bild img').forEach(function (img) {
      if (!bild && getComputedStyle(img).display !== 'none') bild = img.getAttribute('src');
    });

    var korb = lesen();
    var schluessel = produktEl.dataset.id + '|' + variante;
    var vorhanden = korb.filter(function (p) { return p.schluessel === schluessel; })[0];
    if (vorhanden) {
      vorhanden.menge += 1;
    } else {
      korb.push({
        schluessel: schluessel,
        id: produktEl.dataset.id,
        name: produktEl.dataset.name,
        variante: variante,
        preis: parseFloat(produktEl.dataset.preis),
        bild: bild,
        menge: 1
      });
    }
    speichern(korb);
  }

  // Knöpfe „In den Warenkorb“ auf der Shopseite
  document.querySelectorAll('[data-in-korb]').forEach(function (knopf) {
    var text = knopf.textContent;
    knopf.addEventListener('click', function () {
      hinzufuegen(knopf.closest('.produkt'));
      knopf.textContent = 'Im Warenkorb ✓';
      knopf.classList.add('ist-drin');
      clearTimeout(knopf._t);
      knopf._t = setTimeout(function () {
        knopf.textContent = text;
        knopf.classList.remove('ist-drin');
      }, 1600);
    });
  });

  window.TWKorb = { lesen: lesen, speichern: speichern, euro: euro, offen: SHOP_OFFEN };
  zaehlen();
})();
