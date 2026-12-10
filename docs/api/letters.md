<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul letters

Endpunkt: `POST /api/letters/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

43 Funktionen: 32 Aktionen (32 beschrieben) und 11 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`cancelPostalDispatch`](#cancelpostaldispatch) | Einlieferung stornieren bzw. Protokollzeile entfernen. |
| [`deleteLetter`](#deleteletter) | Brief löschen (mit Versandprotokoll; E-Mail-Verknüpfungen räumt kivitendos |
| [`deleteLetterTemplate`](#deletelettertemplate) | Textbaustein löschen. |
| [`getLetter`](#getletter) | Ein Brief für den Editor — vorhandener Brief, Kopie eines Briefs oder ein |
| [`getLetterPdf`](#getletterpdf) | Brief als PDF — gespeicherter Brief (id) oder Vorschau aus den |
| [`getLetters`](#getletters) | Briefliste mit Volltextsuche (UND-verknüpfte Begriffe), Filtern und |
| [`getPostalDispatches`](#getpostaldispatches) | Einlieferungen eines Dokuments. |
| [`getPostalPdf`](#getpostalpdf) | Versandexemplar (PDF) einer Einlieferung. |
| [`getPostalPrice`](#getpostalprice) | Preis beim Anbieter abfragen (LetterXpress), wenn der Benutzer im Dialog |
| [`letterFillPlaceholders`](#letterfillplaceholders) | Platzhalter in Betreff und Text ersetzen: &lt;%name%&gt;, &lt;%customernumber%&gt;, |
| [`letterPdfToImages`](#letterpdftoimages) | PDF für die Live-Vorschau in Seitenbilder wandeln. Bilder statt PDF, weil |
| [`letterPermit`](#letterpermit) | Briefrecht (Verkaufs- oder Einkaufsbriefe, kivitendo-Rechte). |
| [`letterPrintData`](#letterprintdata) | Druckdaten eines Briefs in einem Aufruf: Brief, Empfänger, Ansprechperson, |
| [`letterRenderPdf`](#letterrenderpdf) | Brief als PDF rendern. |
| [`letterTemplateContent`](#lettertemplatecontent) | Vorlage für den Brief: letter.tex bzw. brief.tex im Vorlagensatz der |
| [`postalDispatch`](#postaldispatch) | Kern des Postversands, auch für Rundschreiben: Dokument rendern, Einlieferung |
| [`postalDispatchList`](#postaldispatchlist) | Alle Einlieferungen eines Dokuments (neueste zuerst). |
| [`postalDispatchRow`](#postaldispatchrow) | Eine Einlieferung als Protokollzeile (ohne PDF). |
| [`postalPdfPages`](#postalpdfpages) | Seitenzahl eines PDFs (pdfinfo) — der Dienstleister rechnet je Blatt ab. |
| [`postalPermit`](#postalpermit) | Rechte: Briefe brauchen das Briefrecht, Belege ein Belegrecht. |
| [`postalRecordTable`](#postalrecordtable) | kivitendo-Tabelle zu einer Belegart (record_type der Druckvorlage). |
| [`postalRefreshOne`](#postalrefreshone) | Einen LetterXpress-Auftrag abfragen und die Zeile fortschreiben. |
| [`postalRefreshOpenDispatches`](#postalrefreshopendispatches) | Alle offenen LetterXpress-Aufträge dieses Mandanten aktualisieren (Cron). |
| [`postalRenderDocument`](#postalrenderdocument) | Dokument als PDF erzeugen — genau so, wie es der Druck erzeugt. |
| [`postalShipping`](#postalshipping) | Inland oder Ausland — entscheidet über Porto und ob Einschreiben möglich ist. |
| [`preparePostal`](#preparepostal) | Postversand vorbereiten: Seitenzahl, Empfängeradresse, Anbieter, |
| [`refreshPostalStatus`](#refreshpostalstatus) | Status einer Einlieferung beim Anbieter aktualisieren (LetterXpress: |
| [`saveLetter`](#saveletter) | Brief speichern. Ein neuer Brief bekommt seine Nummer aus |
| [`saveLetterTemplate`](#savelettertemplate) | Textbaustein anlegen oder ändern. |
| [`sendLetterEmail`](#sendletteremail) | Brief per E-Mail senden (PDF als Anhang) und im E-Mail-Journal mit |
| [`sendPostal`](#sendpostal) | Dokument per Post einliefern (oder als selbst gedruckt vermerken). |
| [`testPostalConnection`](#testpostalconnection) | Verbindung zum eingerichteten Briefdienstleister prüfen (Konfiguration): |

## Einzelbeschreibungen

### cancelPostalDispatch

Einlieferung stornieren bzw. Protokollzeile entfernen.

LetterXpress nimmt ein Storno nur in den ersten 15 Minuten an; danach ist
der Brief im Druck. Bei PIN AG lässt sich eine hochgeladene Datei nicht
über die Schnittstelle zurückrufen. Fehlgeschlagene und händische Einträge
werden gelöscht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Einlieferung |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "cancelPostalDispatch",
  "id": 1
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 515</sub>

### deleteLetter

Brief löschen (mit Versandprotokoll; E-Mail-Verknüpfungen räumt kivitendos
Trigger auf, das E-Mail-Journal bleibt).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Brief |

**Nicht beschriebene Parameter:** `body`, `name`, `subject`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "deleteLetter",
  "id": 1
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 351</sub>

### deleteLetterTemplate

Textbaustein löschen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Baustein |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "deleteLetterTemplate",
  "id": 1
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 395</sub>

### getLetter

Ein Brief für den Editor — vorhandener Brief, Kopie eines Briefs oder ein
neuer Brief an einen Kunden/Lieferanten. Liefert in einem Aufruf alles,
was der Editor braucht: Brief, Empfänger mit Adresse, Ansprechpersonen,
Mitarbeiter, Textbausteine, Versandprotokoll und einen Anredevorschlag
(aus Geschlecht der Ansprechperson bzw. Anrede des Kunden, in der Sprache
des Kunden).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Vorhandener Brief |
| `copy_of` | int | Alternativ: Brief, der als Vorlage kopiert wird |
| `customer_id` | int | Neuer Brief an diesen Kunden … |
| `vendor_id` | int | … oder an diesen Lieferanten |
| `cp_id` | int | Ansprechperson (optional) |

**Nicht beschriebene Parameter:** `letter`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "getLetter",
  "customer_id": 1
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 137</sub>

### getLetterPdf

Brief als PDF — gespeicherter Brief (id) oder Vorschau aus den
Editorfeldern (letter-Objekt ohne id, erscheint mit Aufdruck VORSCHAU).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Gespeicherter Brief |
| `letter` | array | Alternativ: Felder aus dem Editor |
| `content-type` | string | 'application/pdf' für Binärausgabe statt base64 |
| `as_images` | bool | Seiten als PNG statt PDF (Live-Vorschau im Editor, höchstens 6 Seiten) |

**Nicht beschriebene Parameter:** `body_html`, `cc`, `subject`, `to`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "getLetterPdf",
  "id": 1
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 649</sub>

### getLetters

Briefliste mit Volltextsuche (UND-verknüpfte Begriffe), Filtern und
Versandstatus je Brief.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriffe (Nummer, Betreff, Empfänger, Text) |
| `src` | string | C = Kunden, V = Lieferanten, leer = alle |
| `cv_id` | int | Nur Briefe dieses Kunden/Lieferanten |
| `status` | string | draft (nicht versendet) \| sent \| leer |
| `date_from` | string | Datum ab (YYYY-MM-DD) |
| `date_to` | string | Datum bis |
| `limit` | int | Seitengröße |
| `offset` | int | Seitenanfang |

**Nicht beschriebene Parameter:** `copy_of`, `cp_id`, `customer_id`, `id`, `vendor_id`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "getLetters",
  "search": "",
  "limit": 50,
  "offset": 0
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 39</sub>

### getPostalDispatches

Einlieferungen eines Dokuments.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `record_type` | string | Belegart |
| `record_id` | int | ID |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "getPostalDispatches",
  "record_type": "invoice",
  "record_id": 1
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 419</sub>

### getPostalPdf

Versandexemplar (PDF) einer Einlieferung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Einlieferung |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "getPostalPdf",
  "id": 1
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 433</sub>

### getPostalPrice

Preis beim Anbieter abfragen (LetterXpress), wenn der Benutzer im Dialog
Farbe, Duplex oder Einschreiben umschaltet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `pages` | int | Seitenzahl |
| `color` | bool | Farbdruck |
| `duplex` | bool | Beidseitig |
| `shipping` | string | national \| international |
| `registered` | string | '' \| r1 \| r2 |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "getPostalPrice",
  "pages": 2,
  "color": false,
  "duplex": true,
  "shipping": "national",
  "registered": ""
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 267</sub>

### letterFillPlaceholders

Platzhalter in Betreff und Text ersetzen: &lt;%name%&gt;, &lt;%customernumber%&gt;,
&lt;%cp_givenname%&gt;, &lt;%cp_name%&gt;, &lt;%date%&gt;, &lt;%letternumber%&gt;, &lt;%employee_name%&gt;,
&lt;%company%&gt;. Im Brieftext stehen sie als Bausteine des Editors
(&lt;span data-placeholder="name"&gt;Name&lt;/span&gt;), in Textbausteinen und im
Betreff als &lt;%name%&gt; bzw. HTML-kodiert (&lt;%name%&gt;) — alle drei
Schreibweisen werden ersetzt.

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 482</sub>

### letterPdfToImages

PDF für die Live-Vorschau in Seitenbilder wandeln. Bilder statt PDF, weil
ein eingebettetes PDF bei jeder Aktualisierung flackert und an den Anfang
springt; Bilder lassen sich im Editor nahtlos austauschen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdf` | string | PDF-Inhalt |

**Nicht beschriebene Parameter:** `as_images`, `id`, `letter`

**Rückgabe:** array ['pages' =&gt; [base64-PNG, …], 'page_count' =&gt; Seitenzahl des Briefs]

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 620</sub>

### letterPermit

Briefrecht (Verkaufs- oder Einkaufsbriefe, kivitendo-Rechte).

**Nicht beschriebene Parameter:** `cv_id`, `date_from`, `date_to`, `limit`, `offset`, `search`, `src`, `status`

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 21</sub>

### letterPrintData

Druckdaten eines Briefs in einem Aufruf: Brief, Empfänger, Ansprechperson,
Unterzeichner, Firma, Vorlagensatz. Für die Vorschau eines noch nicht
gespeicherten Briefs kommen die Felder aus $override (id = 0).

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 406</sub>

### letterRenderPdf

Brief als PDF rendern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$print` | array | Ergebnis von letterPrintData() |

**Rückgabe:** array ['pdf' =&gt; bytes, 'filename' =&gt; string] oder ['error' =&gt; string]

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 539</sub>

### letterTemplateContent

Vorlage für den Brief: letter.tex bzw. brief.tex im Vorlagensatz der
Firma, sonst die Master-Vorlage. kivitendos mitgelieferte letter.tex in
Template-Toolkit-Syntax ($( … )$) kann die PHP-Engine nicht lesen und
wird übersprungen — sie bleibt unangetastet liegen.

**Rückgabe:** string Vorlageninhalt

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 521</sub>

### postalDispatch

Kern des Postversands, auch für Rundschreiben: Dokument rendern, Einlieferung
protokollieren und beim Anbieter abgeben. Wirft ApiError bei Fehlern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$opts` | array | channel (provider\|manual), color, duplex, registered (r1\|r2\|null) |

**Nicht beschriebene Parameter:** `channel`, `color`, `duplex`, `record_id`, `record_type`, `registered`

**Rückgabe:** array{id:int, provider:string, doc:array}

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 289</sub>

### postalDispatchList

Alle Einlieferungen eines Dokuments (neueste zuerst).

**Nicht beschriebene Parameter:** `record_id`, `record_type`

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 178</sub>

### postalDispatchRow

Eine Einlieferung als Protokollzeile (ohne PDF).

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 153</sub>

### postalPdfPages

Seitenzahl eines PDFs (pdfinfo) — der Dienstleister rechnet je Blatt ab.

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 72</sub>

### postalPermit

Rechte: Briefe brauchen das Briefrecht, Belege ein Belegrecht.

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 48</sub>

### postalRecordTable

kivitendo-Tabelle zu einer Belegart (record_type der Druckvorlage).

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 22</sub>

### postalRefreshOne

Einen LetterXpress-Auftrag abfragen und die Zeile fortschreiben.

**Rückgabe:** string neuer Status

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 468</sub>

### postalRefreshOpenDispatches

Alle offenen LetterXpress-Aufträge dieses Mandanten aktualisieren (Cron).

**Nicht beschriebene Parameter:** `id`

**Rückgabe:** array ['checked' =&gt; int, 'done' =&gt; int, 'errors' =&gt; string[]]

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 490</sub>

### postalRenderDocument

Dokument als PDF erzeugen — genau so, wie es der Druck erzeugt.

**Rückgabe:** array pdf, filename, recipient_name, recipient_address, country, cv (id/src), label

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 88</sub>

### postalShipping

Inland oder Ausland — entscheidet über Porto und ob Einschreiben möglich ist.

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 61</sub>

### preparePostal

Postversand vorbereiten: Seitenzahl, Empfängeradresse, Anbieter,
Vorbelegung der Druckoptionen, Preis und bisherige Einlieferungen — alles,
was der Versanddialog zeigt, bevor der Benutzer auf „Einliefern" klickt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `record_type` | string | Belegart: letter, invoice, order, quotation … |
| `record_id` | int | ID des Briefs bzw. Belegs |

**Nicht beschriebene Parameter:** `color`, `duplex`, `pages`, `registered`, `shipping`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "preparePostal",
  "record_type": "invoice",
  "record_id": 1
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 209</sub>

### refreshPostalStatus

Status einer Einlieferung beim Anbieter aktualisieren (LetterXpress:
Auftragsstatus und Sendungsverfolgung). Bei PIN AG gibt es keine
Rückmeldung über die Schnittstelle — die Sendungsverfolgung läuft dort
über das Kundenportal.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Einlieferung |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "refreshPostalStatus",
  "id": 1
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 450</sub>

### saveLetter

Brief speichern. Ein neuer Brief bekommt seine Nummer aus
defaults.letternumber — atomar im selben Statement wie das INSERT.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `letter` | array | id?, customer_id \| vendor_id, cp_id, date, reference, subject, greeting, body, intnotes, employee_id, salesman_id |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/letters/`):

```json
{
  "action": "saveLetter",
  "letter": {
    "customer_id": 1,
    "date": "2026-10-11",
    "subject": "Testbrief",
    "greeting": "Sehr geehrte Damen und Herren,",
    "body": "<p>Text</p>"
  }
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 294</sub>

### saveLetterTemplate

Textbaustein anlegen oder ändern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Vorhandener Baustein (optional) |
| `name` | string | Anzeigename |
| `subject` | string | Betreff |
| `body` | string | Text (HTML) |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "saveLetterTemplate",
  "name": "Terminbestätigung",
  "subject": "Ihr Termin",
  "body": "<p>Sehr geehrte …</p>"
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 369</sub>

### sendLetterEmail

Brief per E-Mail senden (PDF als Anhang) und im E-Mail-Journal mit
Verknüpfung zum Brief (record_links) vermerken — so erscheint der Versand
in der Kontakthistorie des Kunden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Brief (muss gespeichert sein) |
| `to` | string | Empfänger (mehrere mit Komma) |
| `cc` | string | Kopie (optional) |
| `subject` | string | Betreff |
| `body_html` | string | Nachrichtentext (HTML) |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "sendLetterEmail",
  "id": 1,
  "to": "kunde@example.com",
  "subject": "Unser Schreiben",
  "body_html": "<p>Anbei unser Schreiben.</p>"
}
```

<sub>Quelle: `backend/api/letters/letters.php`, Zeile 688</sub>

### sendPostal

Dokument per Post einliefern (oder als selbst gedruckt vermerken).

Ablauf: PDF erzeugen → Zeile anlegen (queued) → beim Anbieter einliefern →
Zeile mit Auftragsnummer, Status, Preis fortschreiben. Schlägt die
Einlieferung fehl, bleibt die Zeile mit status = error und Fehlertext
stehen, damit der Vorgang nachvollziehbar ist und wiederholt werden kann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `record_type` | string | Belegart: letter, invoice, order … |
| `record_id` | int | ID des Briefs bzw. Belegs |
| `channel` | string | provider (Dienstleister aus der Konfiguration) \| manual (selbst drucken und frankieren) |
| `color` | bool | Farbdruck |
| `duplex` | bool | Beidseitig |
| `registered` | string | '' \| r1 (Einwurf-Einschreiben) \| r2 (Einschreiben) |

Beispiel (`POST /api/letters/`):

```json
{
  "action": "sendPostal",
  "record_type": "invoice",
  "record_id": 1,
  "channel": "manual",
  "color": false,
  "duplex": true,
  "registered": ""
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 387</sub>

### testPostalConnection

Verbindung zum eingerichteten Briefdienstleister prüfen (Konfiguration):
LetterXpress → Anmeldung und Guthaben, PIN AG → Anmeldung und Ordner.

Beispiel (`POST /api/letters/`):

```json
{
  "action": "testPostalConnection"
}
```

<sub>Quelle: `backend/api/letters/postal.php`, Zeile 543</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `postalConfig` | Konfiguration des Postversands aus defaults_oserp. |
| `postalConfigProblem` | Ist der konfigurierte Anbieter vollständig eingerichtet? |
| `postalLxpJobToRow` | Antwort eines LetterXpress-Auftrags auf unsere Spalten abbilden. |
| `postalSftpCurl` | Gemeinsame curl-Optionen für SFTP/FTPS. |
| `postalSftpFolderPath` | Pfad eines Ordners auf dem Server (absolut, ohne Dateinamen). |
| `postalSftpPort` | Effektiver Port: konfiguriert oder Standard des Protokolls. |
| `postalSftpQuotePath` | Absoluter Pfad für SFTP-Kommandos (rename) — ohne URL-Kodierung, mit Anführungszeichen. |
| `postalSftpTest` | Anmeldung und Ordner prüfen (Verbindungstest in der Konfiguration). |
| `postalSftpUpload` | PDF in den Einlieferungsordner hochladen. |
| `postalSftpUrl` | Ziel-URL für curl aus der Konfiguration bauen. |
| `postalSsh2Connect` | SFTP-Verbindung über ssh2 aufbauen und anmelden. |
