<?php
/* =========================================================
   TW Racer – Formularversand per E-Mail (für Strato & Co.)
   Wird vom Kontaktformular (kontakt.html) und von der
   Sponsorbewerbung (sponsoren.html#bewerbung) aufgerufen.
   ---------------------------------------------------------
   HIER ANPASSEN:
   EMPFAENGER: an diese Adresse gehen alle Anfragen.
   ABSENDER:   muss eine Adresse EURER Domain bei Strato sein
               (z. B. webseite@tw-racer.de), sonst landen die
               Mails im Spam oder werden gar nicht verschickt.
   ========================================================= */
const EMPFAENGER = 'twracer@tagewerk-familienhilfe.de';
const ABSENDER   = 'webseite@example.de';  // PLATZHALTER

/* Welche Felder gehören zu welchem Formular (Feldname => Bezeichnung) */
$FORMULARE = [
  'kontakt' => [
    'betreff' => 'Kontaktanfrage über die Webseite',
    'felder'  => ['name' => 'Name', 'email' => 'E-Mail', 'thema' => 'Thema', 'nachricht' => 'Nachricht'],
    'pflicht' => ['name', 'email', 'nachricht'],
  ],
  'sponsoring' => [
    'betreff' => 'Sponsorbewerbung über die Webseite',
    'felder'  => ['firma' => 'Unternehmen', 'webseite' => 'Webseite', 'ansprechperson' => 'Ansprechperson',
                  'funktion' => 'Funktion', 'email' => 'E-Mail', 'telefon' => 'Telefon',
                  'paket' => 'Interesse an', 'racer' => 'Racer: möchte mitfahren', 'start' => 'Ab wann', 'mappe' => 'Sponsoring-Mappe gewünscht',
                  'nachricht' => 'Nachricht'],
    'pflicht' => ['firma', 'ansprechperson', 'email'],
  ],
];

/* ---------- ab hier nichts ändern ---------- */

date_default_timezone_set('Europe/Berlin');

function zurueck($seite) {
  header('Location: ' . $seite, true, 303);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') zurueck('kontakt.html');

$art = $_POST['formular'] ?? '';
if (!isset($FORMULARE[$art])) zurueck('formular-fehler.html');
$f = $FORMULARE[$art];

// Spamschutz: dieses Feld ist für Menschen unsichtbar und bleibt leer
if (!empty($_POST['adresse_zusatz'])) zurueck('danke.html');

// Einwilligung zum Datenschutz ist Pflicht
if (empty($_POST['einwilligung'])) zurueck('formular-fehler.html');

// Felder einsammeln und säubern
$werte = [];
foreach ($f['felder'] as $feld => $bezeichnung) {
  $wert = trim((string)($_POST[$feld] ?? ''));
  if ($feld === 'mappe' || $feld === 'racer') $wert = $wert !== '' ? 'Ja' : 'Nein';
  $werte[$feld] = mb_substr($wert, 0, 5000);
}
foreach ($f['pflicht'] as $feld) {
  if ($werte[$feld] === '') zurueck('formular-fehler.html');
}
$email = filter_var($werte['email'], FILTER_VALIDATE_EMAIL);
if (!$email) zurueck('formular-fehler.html');

// Mailtext
$text = $f['betreff'] . "\n" . str_repeat('=', 40) . "\n\n";
foreach ($f['felder'] as $feld => $bezeichnung) {
  if ($werte[$feld] === '') continue;
  $text .= $bezeichnung . ":\n" . $werte[$feld] . "\n\n";
}
$text .= "--\nGesendet am " . date('d.m.Y \u\m H:i') . " Uhr über das Formular auf der Webseite.\n";

// Kopfzeilen (die E-Mail-Adresse ist oben geprüft, Zeilenumbrüche sind darin nicht möglich)
$kopf  = 'From: TW Racer Webseite <' . ABSENDER . ">\r\n";
$kopf .= 'Reply-To: ' . $email . "\r\n";   // „Antworten“ geht direkt an die Person
$kopf .= "MIME-Version: 1.0\r\n";
$kopf .= "Content-Type: text/plain; charset=UTF-8\r\n";
$kopf .= "Content-Transfer-Encoding: 8bit\r\n";

$betreff = mb_encode_mimeheader($f['betreff'], 'UTF-8');

$ok = mail(EMPFAENGER, $betreff, $text, $kopf, '-f' . ABSENDER);

zurueck($ok ? 'danke.html' : 'formular-fehler.html');
