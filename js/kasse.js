/* =========================================================
   TW Racer – Warenkorbseite und Bezahlung mit PayPal
   ---------------------------------------------------------
   HIER ANPASSEN:
   PAYPAL_CLIENT_ID: 'test' ist PayPals Testmodus.
     Für echte Zahlungen die Client-ID aus dem PayPal-
     Entwicklerbereich (Live-App) eintragen.
   VERSAND: Versandkosten in Euro pro Bestellung.
   ========================================================= */
var PAYPAL_CLIENT_ID = 'test';
var VERSAND = 5.90; /* PLATZHALTER */

(function () {
  var K = window.TWKorb;
  if (!K || !K.offen || !document.querySelector('[data-korb]')) return;

  var $ = function (sel) { return document.querySelector(sel); };
  var bereich = $('[data-korb]'), liste = $('[data-korb-liste]'), leer = $('[data-korb-leer]');
  var haken = $('[data-agb]'), weiter = $('[data-zur-kasse]'), paypalBox = $('[data-paypal]'), fehler = $('[data-korb-fehler]');

  function summen(korb) {
    var waren = korb.reduce(function (s, p) { return s + p.preis * p.menge; }, 0);
    return { waren: waren, versand: VERSAND, gesamt: waren + VERSAND };
  }

  function zeigen() {
    var korb = K.lesen();
    leer.hidden = korb.length > 0;
    bereich.hidden = korb.length === 0;
    if (!korb.length) return;

    liste.innerHTML = '';
    korb.forEach(function (p, i) {
      var li = document.createElement('li');
      li.className = 'korb-posten';
      li.innerHTML =
        '<div class="korb-bild"><img alt=""></div>' +
        '<div class="korb-text"><h3></h3><p class="korb-variante"></p>' +
          '<div class="korb-menge">' +
            '<button type="button" data-minus aria-label="Eins weniger">–</button>' +
            '<span></span>' +
            '<button type="button" data-plus aria-label="Eins mehr">+</button>' +
            '<button type="button" class="korb-weg" data-weg>Entfernen</button>' +
          '</div></div>' +
        '<p class="korb-preis"></p>';
      li.querySelector('img').src = p.bild;
      li.querySelector('h3').textContent = p.name;
      li.querySelector('.korb-variante').textContent = p.variante;
      li.querySelector('.korb-menge span').textContent = p.menge;
      li.querySelector('.korb-preis').textContent = K.euro(p.preis * p.menge);
      li.querySelector('[data-minus]').onclick = function () { aendern(i, -1); };
      li.querySelector('[data-plus]').onclick = function () { aendern(i, 1); };
      li.querySelector('[data-weg]').onclick = function () { aendern(i, -p.menge); };
      liste.appendChild(li);
    });

    var s = summen(korb);
    $('[data-summe-waren]').textContent = K.euro(s.waren);
    $('[data-summe-versand]').textContent = K.euro(s.versand);
    $('[data-summe-gesamt]').textContent = K.euro(s.gesamt);
  }

  function aendern(i, um) {
    var korb = K.lesen();
    korb[i].menge += um;
    if (korb[i].menge <= 0) korb.splice(i, 1);
    K.speichern(korb);
    zeigen();
  }

  function fehlerZeigen(text) {
    fehler.textContent = text;
    fehler.hidden = false;
  }

  haken.addEventListener('change', function () { weiter.disabled = !haken.checked; });

  // PayPal erst nach dem Klick laden (Datenschutz)
  weiter.addEventListener('click', function () {
    weiter.disabled = true;
    weiter.textContent = 'PayPal wird geladen …';
    var skript = document.createElement('script');
    skript.src = 'https://www.paypal.com/sdk/js?client-id=' + encodeURIComponent(PAYPAL_CLIENT_ID) +
                 '&currency=EUR&intent=capture&locale=de_DE&components=buttons';
    skript.onload = paypalStarten;
    skript.onerror = function () {
      weiter.textContent = 'Zahlungspflichtig bestellen';
      weiter.disabled = false;
      fehlerZeigen('PayPal konnte nicht geladen werden. Bitte später noch einmal versuchen.');
    };
    document.head.appendChild(skript);
  });

  function paypalStarten() {
    weiter.hidden = true;
    haken.disabled = true;
    window.paypal.Buttons({
      style: { layout: 'vertical', color: 'gold', shape: 'rect', label: 'pay' },
      createOrder: function (daten, aktionen) {
        var korb = K.lesen(), s = summen(korb);
        return aktionen.order.create({
          purchase_units: [{
            description: 'TW Racer Shop',
            amount: {
              currency_code: 'EUR',
              value: s.gesamt.toFixed(2),
              breakdown: {
                item_total: { currency_code: 'EUR', value: s.waren.toFixed(2) },
                shipping: { currency_code: 'EUR', value: s.versand.toFixed(2) }
              }
            },
            items: korb.map(function (p) {
              return {
                name: p.name.slice(0, 127),
                description: p.variante.slice(0, 127),
                unit_amount: { currency_code: 'EUR', value: p.preis.toFixed(2) },
                quantity: String(p.menge),
                category: 'PHYSICAL_GOODS'
              };
            })
          }]
        });
      },
      onApprove: function (daten, aktionen) {
        return aktionen.order.capture().then(function (ergebnis) {
          K.speichern([]);
          bereich.hidden = true;
          leer.hidden = true;
          var name = ergebnis && ergebnis.payer && ergebnis.payer.name && ergebnis.payer.name.given_name;
          if (name) $('[data-danke-name]').textContent = ', ' + name;
          $('[data-korb-danke]').hidden = false;
          window.scrollTo(0, 0);
        });
      },
      onError: function () {
        fehlerZeigen('Bei der Zahlung ist etwas schiefgelaufen. Es wurde nichts abgebucht. Bitte versuch es noch einmal.');
      }
    }).render(paypalBox);
  }

  zeigen();
})();
