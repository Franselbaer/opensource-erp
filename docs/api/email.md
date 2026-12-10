<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul email

Endpunkt: `POST /api/email/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

56 Funktionen: 22 Aktionen (21 beschrieben) und 34 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`applyEmailRules`](#applyemailrules) | Filterregeln jetzt auf den Posteingang anwenden (die neuesten Nachrichten |
| [`checkSpam`](#checkspam) | Spamfilter laufen lassen: neue Nachrichten im Posteingang beurteilen und Spam |
| [`detectEmailMaxSize`](#detectemailmaxsize) | Höchstgröße einer E-Mail ermitteln: SMTP-Server (SIZE im EHLO) und PHP |
| [`draftEmailAi`](#draftemailai) | KI schreibt den Text einer E-Mail aus Stichworten — bei einer Antwort mit |
| [`emailAction`](#emailaction) | Nachrichten bearbeiten: markieren, verschieben, löschen, Spam / kein Spam |
| [`emailAutoconfig`](#emailautoconfig) | Servereinstellungen eines Postfachs automatisch ermitteln (wie Thunderbird) |
| [`getAllEmails`](#getallemails) | Alle E-Mails eines Ordners abrufen (für Hauptansicht) |
| [`getComposeContext`](#getcomposecontext) | Angaben für den Verfassen-Dialog: Absender, Signatur des Mitarbeiters |
| [`getEmail`](#getemail) | Einzelne E-Mail lesen (Body + Attachments) |
| [`getEmailRules`](#getemailrules) | Filterregeln der Firma: Liste wie in rules.php beschrieben |
| [`getEmails`](#getemails) | E-Mails abrufen (gefiltert nach Adressen eines Kunden/Lieferanten) |
| [`getEmailTags`](#getemailtags) | Schlagwörter der Firma: [{key, name, color}]. Der Schlüssel ist das IMAP-Keyword |
| [`getNewEmails`](#getnewemails) | Neue ungelesene E-Mails seit einem bestimmten Datum abrufen (leichtgewichtig fuer Info Bar) |
| [`getSpamOverview`](#getspamoverview) | Übersicht des Spamfilters: Schalter, Umfang des Gelernten, Protokoll |
| [`saveEmailRules`](#saveemailrules) | Filterregeln der Firma speichern (ganze Liste, Reihenfolge = Ablauf). Regeln |
| [`saveEmailSignature`](#saveemailsignature) | Signatur des angemeldeten Mitarbeiters speichern (HTML). Leer = keine eigene |
| [`saveEmailTags`](#saveemailtags) | Schlagwörter der Firma speichern (ganze Liste, Reihenfolge = Anzeige). Ein |
| [`saveSpamSettings`](#savespamsettings) | Schalter des Spamfilters speichern und die Übersicht zurückgeben |
| [`searchCvEmails`](#searchcvemails) | Kunden/Lieferanten mit Emailadressen suchen (für Compose-Dialog) |
| [`sendEmail`](#sendemail) | E-Mail senden |
| [`testEmailConnection`](#testemailconnection) | IMAP/SMTP-Verbindung testen |

## Einzelbeschreibungen

### applyEmailRules

Filterregeln jetzt auf den Posteingang anwenden (die neuesten Nachrichten
zuerst). Neue Nachrichten sortiert sonst der Dienst oserp-email-eingang beim
Eintreffen; diese Funktion räumt Vorhandenes auf und hilft, wenn er nicht läuft.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | höchstens so viele Nachrichten (Vorgabe 500, höchstens 2000) |

**Nicht beschriebene Parameter:** `days`

Beispiel (`POST /api/email/`):

```json
{
  "action": "applyEmailRules",
  "limit": 500
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 718</sub>

### checkSpam

Spamfilter laufen lassen: neue Nachrichten im Posteingang beurteilen und Spam
verschieben; außerdem aus dem Spamordner lernen (was dort mit einem anderen
Mailprogramm abgelegt wurde).

Der Dienst oserp-email-eingang erledigt das sofort beim Eintreffen; der Client
ruft diese Funktion zusätzlich nach dem Laden des Posteingangs — damit geht es
auch ohne den Dienst.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `days` | int | Nachrichten der letzten n Tage (Vorgabe 14) |

Beispiel (`POST /api/email/`):

```json
{
  "action": "checkSpam",
  "days": 14
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 749</sub>

### detectEmailMaxSize

Höchstgröße einer E-Mail ermitteln: SMTP-Server (SIZE im EHLO) und PHP
(post_max_size, weil Anhänge als Base64 im JSON-Request liegen).

Die SMTP-Daten kommen aus dem Formular der Firmenkonfiguration, damit auch
ungespeicherte Eingaben geprüft werden; leere Felder (z.B. das Passwort)
werden aus der gespeicherten Konfiguration ergänzt.

Rückgabe: smtp_max_bytes (null = Server meldet nichts), php_max_bytes,
recommended_mb = nutzbare Anhanggröße (kleinere Grenze, Base64-Zuschlag
von 37 % abgezogen, auf ganze MB abgerundet).
Ist PHP die engere Grenze, kommt php_fix dazu: die Datei, in der
post_max_size gesetzt ist, und der Befehl, der sie auf die Größe des
SMTP-Servers anhebt (phpLimitFix) — null, wenn er sich nicht bestimmen lässt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `email_smtp_host` | string |  |
| `email_smtp_port` | int |  |
| `email_smtp_encryption` | string | ssl \| starttls \| none |
| `email_username` | string |  |
| `email_password` | string |  |

Beispiel (`POST /api/email/`):

```json
{
  "action": "detectEmailMaxSize",
  "email_smtp_host": "smtp.example.com",
  "email_smtp_port": 465,
  "email_smtp_encryption": "ssl",
  "email_username": "",
  "email_password": ""
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 1089</sub>

### draftEmailAi

KI schreibt den Text einer E-Mail aus Stichworten — bei einer Antwort mit
Blick auf die Nachricht, auf die geantwortet wird. Liefert nur den Textteil
(HTML-Absätze), ohne Betreff und ohne Signatur.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `instruction` | string | Stichworte: was in der E-Mail stehen soll |
| `original` | string | Nachricht, auf die geantwortet wird (optional) |
| `draft` | string | bereits geschriebener Text, der überarbeitet werden soll (optional) |
| `recipient` | string | Name des Empfängers (optional) |

**Nicht beschriebene Parameter:** `folder`, `message_ids`, `op`, `tag`, `target`, `uids`

Beispiel (`POST /api/email/`):

```json
{
  "action": "draftEmailAi",
  "instruction": "Termin am Dienstag 9 Uhr bestätigen, Fahrzeugschein mitbringen",
  "original": "",
  "draft": "",
  "recipient": "Petra Sommer"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 420</sub>

### emailAction

Nachrichten bearbeiten: markieren, verschieben, löschen, Spam / kein Spam

op:
  seen | unseen | flag | unflag   Kennzeichen setzen
  tag | untag                     Schlagwort "tag" setzen bzw. entfernen
  move      in den Ordner "target" verschieben
  archive   ins Archiv (Ordner wird bei Bedarf angelegt)
  trash     in den Papierkorb; im Papierkorb selbst: endgültig löschen
  spam      als Spam lernen und in den Spamordner verschieben
  ham       als erwünscht lernen und in den Posteingang (bzw. "target") verschieben

Die Antwort nennt Zielordner und — wenn der Server sie meldet — die neuen UIDs
(uid_map alt → neu). Damit macht der Client den Schritt rückgängig; ohne
uid_map findet er die Nachrichten über "message_ids" wieder.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `op` | string | siehe oben |
| `folder` | string | Ordner, in dem die Nachrichten liegen |
| `uids` | int[] | UIDs |
| `message_ids` | string[] | statt uids: Message-IDs (werden im Ordner gesucht) |
| `target` | string | Zielordner (move; optional bei ham) |
| `tag` | string | Schlagwort (tag, untag) — Schlüssel aus getEmailTags |

Beispiel (`POST /api/email/`):

```json
{
  "action": "emailAction",
  "op": "seen",
  "folder": "INBOX",
  "uids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 524</sub>

### emailAutoconfig

Servereinstellungen eines Postfachs automatisch ermitteln (wie Thunderbird)

Gibt IMAP- und SMTP-Server samt Port, Verschlüsselung und Benutzername
zurück; gespeichert wird nichts — das macht die Firmenkonfiguration.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `email` | string | E-Mail-Adresse des Postfachs |

Beispiel (`POST /api/email/`):

```json
{
  "action": "emailAutoconfig",
  "email": "info@example.com"
}
```

<sub>Quelle: `backend/api/email/autoconfig.php`, Zeile 260</sub>

### getAllEmails

Alle E-Mails eines Ordners abrufen (für Hauptansicht)

Jede Zeile trägt zusätzlich, was die Datenbank zur Nachricht weiß (eine Abfrage
für die ganze Seite): "cv" = Kunde/Lieferant des Absenders {id, src, name},
"spam" = Einstufung des Spamfilters {verdict, source, reason, moved}.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `folder` | string | IMAP-Ordner (Standard: INBOX) |
| `page` | int | Seitennummer |
| `limit` | int | Anzahl pro Seite (10–100) |
| `search` | string | Suchtext (Von, An, Betreff — mit search_body auch im Text) |
| `search_body` | bool | auch den Nachrichtentext durchsuchen |
| `filter` | string | '' \| unseen \| flagged |
| `tag` | string | nur Nachrichten mit diesem Schlagwort (Schlüssel aus getEmailTags) |

Beispiel (`POST /api/email/`):

```json
{
  "action": "getAllEmails",
  "folder": "INBOX",
  "page": 1,
  "limit": 50,
  "search": "",
  "filter": "",
  "tag": ""
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 219</sub>

### getComposeContext

Angaben für den Verfassen-Dialog: Absender, Signatur des Mitarbeiters
(sonst die der Firma) und ob die KI Entwürfe schreiben kann

**Nicht beschriebene Parameter:** `signature`

Beispiel (`POST /api/email/`):

```json
{
  "action": "getComposeContext"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 361</sub>

### getEmail

Einzelne E-Mail lesen (Body + Attachments)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `uid` | int | UID der Nachricht |
| `folder` | string | IMAP-Ordner |

Beispiel (`POST /api/email/`):

```json
{
  "action": "getEmail",
  "uid": 1,
  "folder": "INBOX"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 325</sub>

### getEmailRules

Filterregeln der Firma: Liste wie in rules.php beschrieben

**Nicht beschriebene Parameter:** `rules`

Beispiel (`POST /api/email/`):

```json
{
  "action": "getEmailRules"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 695</sub>

### getEmails

E-Mails abrufen (gefiltert nach Adressen eines Kunden/Lieferanten)

Parameter:
  email_addresses: Array von E-Mail-Adressen
  folder: IMAP-Ordner (Standard: INBOX)
  page: Seitennummer (Standard: 1)
  limit: Anzahl pro Seite (Standard: 50)

**Nicht beschriebene Parameter:** `email_addresses`, `filter`, `folder`, `limit`, `page`, `search`, `search_body`, `tag`

<sub>Quelle: `backend/api/email/email.php`, Zeile 129</sub>

### getEmailTags

Schlagwörter der Firma: [{key, name, color}]. Der Schlüssel ist das IMAP-Keyword
an der Nachricht; Name und Farbe liegen in defaults_oserp.email_tags. Die
Schlagwörter selbst speichert der Mailserver an der Nachricht — andere
Mailprogramme am selben Postfach sehen sie ebenfalls.

**Nicht beschriebene Parameter:** `tags`

Beispiel (`POST /api/email/`):

```json
{
  "action": "getEmailTags"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 639</sub>

### getNewEmails

Neue ungelesene E-Mails seit einem bestimmten Datum abrufen (leichtgewichtig fuer Info Bar)

Parameter:
  since_date: Datum im Format "YYYY-MM-DD"
  folder: IMAP-Ordner (Standard: INBOX)
  limit: Max. Anzahl (Standard: 20)

**Nicht beschriebene Parameter:** `folder`, `limit`, `since_date`

<sub>Quelle: `backend/api/email/email.php`, Zeile 939</sub>

### getSpamOverview

Übersicht des Spamfilters: Schalter, Umfang des Gelernten, Protokoll

**Nicht beschriebene Parameter:** `blocklists`, `mode`, `threshold`

Beispiel (`POST /api/email/`):

```json
{
  "action": "getSpamOverview"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 784</sub>

### saveEmailRules

Filterregeln der Firma speichern (ganze Liste, Reihenfolge = Ablauf). Regeln
ohne Bedingung oder ohne Aktion bleiben erhalten, werden aber ausgeschaltet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `rules` | array | [{id, name, enabled, match, conditions: [{field, op, value}], actions: [{type, value}]}] |

**Nicht beschriebene Parameter:** `limit`

Beispiel (`POST /api/email/`):

```json
{
  "action": "saveEmailRules",
  "rules": [
    {
      "id": 1,
      "name": "Rechnungen",
      "enabled": true,
      "match": "all",
      "conditions": [
        {
          "field": "subject",
          "op": "contains",
          "value": "Rechnung"
        }
      ],
      "actions": [
        {
          "type": "tag",
          "value": "$label2"
        }
      ]
    }
  ]
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 706</sub>

### saveEmailSignature

Signatur des angemeldeten Mitarbeiters speichern (HTML). Leer = keine eigene
Signatur; es gilt dann wieder die der Firma (defaults_oserp.email_signature).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `signature` | string | Signatur als HTML |

**Nicht beschriebene Parameter:** `draft`, `instruction`, `original`, `recipient`

Beispiel (`POST /api/email/`):

```json
{
  "action": "saveEmailSignature",
  "signature": "<p>Mit freundlichen Grüßen<br>Max Mustermann</p>"
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 393</sub>

### saveEmailTags

Schlagwörter der Firma speichern (ganze Liste, Reihenfolge = Anzeige). Ein
Eintrag ohne Schlüssel ist neu; der Schlüssel entsteht aus dem Namen. Ein
gelöschtes Schlagwort wird nur nicht mehr angezeigt — an den Nachrichten bleibt
es stehen und erscheint wieder, wenn man es erneut anlegt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tags` | array | [{key, name, color}] |

Beispiel (`POST /api/email/`):

```json
{
  "action": "saveEmailTags",
  "tags": [
    {
      "key": "$label1",
      "name": "Wichtig",
      "color": "#FF0000"
    },
    {
      "key": "",
      "name": "Rückruf",
      "color": "#00897B"
    }
  ]
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 654</sub>

### saveSpamSettings

Schalter des Spamfilters speichern und die Übersicht zurückgeben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `mode` | string | off \| local \| ai |
| `threshold` | int | Sicherheit, ab der verschoben wird (50–99) |
| `blocklists` | bool | Sperrlisten (DNSBL) abfragen |

Beispiel (`POST /api/email/`):

```json
{
  "action": "saveSpamSettings",
  "mode": "ai",
  "threshold": 85,
  "blocklists": true
}
```

<sub>Quelle: `backend/api/email/email.php`, Zeile 797</sub>

### searchCvEmails

Kunden/Lieferanten mit Emailadressen suchen (für Compose-Dialog)

Parameter:
  query: Suchbegriff (min 2 Zeichen)

**Nicht beschriebene Parameter:** `query`

<sub>Quelle: `backend/api/email/email.php`, Zeile 34</sub>

### sendEmail

E-Mail senden

Parameter:
  to: Array [{email, name}] oder String
  cc: Array (optional)
  bcc: Array (optional)
  subject: Betreff
  body_html: HTML-Body
  body_text: Text-Body (optional, wird aus HTML generiert falls leer)
  attachments: Array [{filename, content_base64, content_type}] (optional)
  record_type: email_journal_record_type (optional, z.B. invoice, sales_order)
  record_table / record_id: Beleg (oe, ar, ap, delivery_orders + ID) für die
                Versandanzeige in der Faktura (optional)
  in_reply_to / references: Message-ID(s) der beantworteten Nachricht (optional)
  origin_uid / origin_folder / origin_mode: beantwortete (reply) bzw. weitergeleitete
                (forward) Nachricht — bekommt das passende Kennzeichen (optional)
  customer_id: Kunde (optional) – für {{portal_link}} in Betreff und Text, den
                persönlichen Link ins Kundenportal; fehlt er, gilt der Kunde
                zur Adresse des einzigen Empfängers

**Nicht beschriebene Parameter:** `attachments`, `bcc`, `body_html`, `body_text`, `cc`, `customer_id`, `employee_id`, `from_name`, `origin_folder`, `origin_mode`, `origin_uid`, `record_id`, `record_table`, `record_type`, `subject`, `to`

<sub>Quelle: `backend/api/email/email.php`, Zeile 839</sub>

### testEmailConnection

IMAP/SMTP-Verbindung testen

Parameter:
  test_type: 'imap', 'smtp' oder 'both'

**Nicht beschriebene Parameter:** `email_password`, `email_smtp_encryption`, `email_smtp_host`, `email_smtp_port`, `email_username`, `test_type`

<sub>Quelle: `backend/api/email/email.php`, Zeile 1022</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`getEmailFolders`

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_autoconfigBaseDomain` | Registrierbare Domain eines Hostnamens (mail.example.co.uk → example.co.uk) |
| `_autoconfigEncryption` | socketType aus der Autoconfig-XML auf unsere Werte abbilden |
| `_autoconfigFromDomain` | Die drei XML-Quellen einer Domain der Reihe nach abfragen |
| `_autoconfigFromMx` | Domain des Mailanbieters über den MX-Record finden und dort nachsehen |
| `_autoconfigFromSrv` | Servereinstellungen aus SRV-Records nach RFC 6186 |
| `_autoconfigGuess` | Letzter Ausweg: gängige Hostnamen und Ports durchprobieren |
| `_autoconfigHttpGet` | HTTP-GET mit kurzem Timeout; liefert den Body oder null |
| `_autoconfigParseXml` | Autoconfig-XML (Mozilla-Format config-v1.1) auswerten |
| `_autoconfigPortOpen` | Prüft, ob auf host:port ein Dienst antwortet (reiner TCP-Verbindungstest) |
| `_autoconfigSrv` | Ersten SRV-Record (nach Priorität) eines Dienstes lesen |
| `_autoconfigUsername` | Platzhalter in Benutzernamen der Autoconfig-XML ersetzen |
| `_createImapClient` | IMAP-Client erstellen und verbinden |
| `_createSmtpClient` | SMTP-Client erstellen |
| `_emailAnnotate` | Listenzeilen um Kunde/Lieferant des Absenders und die Spam-Einstufung ergänzen |
| `_emailApiCall` | RuntimeException in ApiError umwandeln (für saubere JSON-Responses) |
| `_emailSpamParams` | text[]-Parameter für PostgreSQL aus einem PHP-Array (über JSON, ohne Zeichenkettenbau) |
| `_getEmailConfig` | Email-Config laden (Kaskade: Employee → Company) |
| `_logToEmailJournal` | Email-Journal-Eintrag erstellen (interne Hilfsfunktion) |
| `emailRuleMatches` | Trifft die Regel auf die Nachricht zu? |
| `emailRulesApply` | Regeln auf Nachrichten des ausgewählten Posteingangs anwenden |
| `emailRulesClean` | Regeln aus einer Eingabe (Oberfläche, Datenbank) in die gültige Form bringen. |
| `emailRulesLoad` | Regeln der Firma laden (leer, wenn keine angelegt sind) |
| `emailRulesSave` | Regeln der Firma speichern; gibt die bereinigte Liste zurück |
| `emailRuleTest` | Eine Bedingung gegen einen Text prüfen (Groß-/Kleinschreibung egal) |
| `emailSpamAiConfig` | KI-Konfiguration des Mandanten (Schlüssel, Schalter, Modell) |
| `emailSpamAskAi` | KI fragen: Ist das Spam? Die ähnlichsten Entscheidungen des Benutzers gehen als |
| `emailSpamAssess` | Beurteilungsgrundlage aus der Datenbank (email_spam_assess) |
| `emailSpamBlocklistConfig` | Sperrlisten des Mandanten (defaults_oserp): email_spam_blocklists (1/0), |
| `emailSpamBlocklistLookup` | Sperrlisten per DNS abfragen (DNSBL) |
| `emailSpamCheck` | Nachrichten des ausgewählten Posteingangs prüfen und Spam verschieben |
| `emailSpamJudge` | Eine Nachricht beurteilen |
| `emailSpamLearnFolder` | Aus dem Spamordner lernen: Was dort liegt und dem Filter unbekannt ist, hat der |
| `emailSpamRecord` | Einstufung festhalten (und daraus lernen, siehe email_spam_record im crm-Upstall) |
| `emailSpamSource` | Nachricht für den Spamfilter aufbereiten: Listenzeile + Textanfang + Merkmale |
