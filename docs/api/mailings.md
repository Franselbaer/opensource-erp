<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul mailings

Endpunkt: `POST /api/mailings/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

37 Funktionen: 37 Aktionen (37 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`deleteMailing`](#deletemailing) | Rundschreiben löschen (mit Empfängern). Laufende müssen zuerst abgebrochen werden. |
| [`deleteMailingList`](#deletemailinglist) | Verteiler löschen. Rundschreiben, die daraus entstanden sind, bleiben erhalten. |
| [`getMailing`](#getmailing) | Ein Rundschreiben mit seinen Empfängern (inklusive Kanal-Verfügbarkeit je |
| [`getMailingList`](#getmailinglist) | Verteiler mit Mitgliedern (inklusive Kanal-Verfügbarkeit) laden. |
| [`getMailingNotices`](#getmailingnotices) | Hinweise für die Info-Leiste: Rundschreiben, die in den letzten sieben Tagen |
| [`getMailings`](#getmailings) | Übersicht: alle Rundschreiben mit Zählern je Status, alle Verteiler mit |
| [`mailingConfigJson`](#mailingconfigjson) | JSON-Ausdruck mit der Kanal-Verfügbarkeit der Firma (für Oberfläche und |
| [`mailingCriteriaClean`](#mailingcriteriaclean) | Kriterien eines Vorschlags bzw. dynamischen Verteilers auf das gespeicherte Format bringen. |
| [`mailingEnsureTelegramBotName`](#mailingensuretelegrambotname) | Bot-Name für den Hinweis „t.me/&lt;Bot&gt;“ nachtragen, falls in der Konfiguration |
| [`mailingFill`](#mailingfill) | Platzhalter füllen: {{anrede}}, {{name}}, {{kundennummer}}, {{firma}}, {{mitarbeiter}}, |
| [`mailingInfoCtes`](#mailinginfoctes) | CTE-Kette, die zu einer Menge src(cv_src, cv_id) alles liefert, was ein |
| [`mailingLearnReach`](#mailinglearnreach) | Lernen, worüber ein Kunde erreichbar ist: der zuletzt erfolgreiche Messenger |
| [`mailingListRefresh`](#mailinglistrefresh) | Dynamischen Verteiler auffrischen: Mitglieder aus den Kriterien neu ermitteln |
| [`mailingNextMessenger`](#mailingnextmessenger) | Nächster verfügbarer Messenger in der Reihenfolge des Rundschreibens, der |
| [`mailingNotify`](#mailingnotify) | Statuswechsel (abgeschlossen / automatisch pausiert) an die offenen Browser melden: |
| [`mailingPermit`](#mailingpermit) | Recht wie bei den Briefen: Verkaufs- oder Einkaufsbriefe. |
| [`mailingPortalLink`](#mailingportallink) | Persönlicher Link ins Kundenportal für einen Empfänger ({{portal_link}}): |
| [`mailingProcessDue`](#mailingprocessdue) | Fällige Etappen senden. Beansprucht die Rundschreiben atomar (next_batch_at |
| [`mailingRefreshDynamicLists`](#mailingrefreshdynamiclists) | Vor dem Start: dynamische Verteiler des Rundschreibens auffrischen — |
| [`mailingResolveChannels`](#mailingresolvechannels) | Kanal und Ziel je wartendem Empfänger festlegen: der erste verfügbare Kanal |
| [`mailingSendBatch`](#mailingsendbatch) | Eine Etappe eines Rundschreibens senden: die nächsten batch_size wartenden |
| [`mailingSendEmail`](#mailingsendemail) | E-Mail über den Firmen-SMTP; Eintrag im E-Mail-Journal. Ohne HTML wird der |
| [`mailingSendLetter`](#mailingsendletter) | E-Brief über den Postdienst (PIN AG / LetterXpress): legt einen kivitendo- |
| [`mailingSendSms`](#mailingsendsms) | SMS über seven.io – Kern in backend/api/sms/sms_lib.php; die SMS landet wie |
| [`mailingSendTelegram`](#mailingsendtelegram) | Textnachricht über den Firmen-Bot an eine Telegram-Chat-ID – landet im |
| [`mailingSendVia`](#mailingsendvia) | Eine Nachricht über einen bestimmten Kanal senden (Hauptkanal oder Ausweichkanal). |
| [`mailingSendWhatsAppTemplate`](#mailingsendwhatsapptemplate) | WhatsApp-Vorlagennachricht (kostenpflichtig) für Empfänger ohne offenes |
| [`mailingSendWhatsAppText`](#mailingsendwhatsapptext) | WhatsApp-Freitext (nur im offenen 24-Stunden-Fenster kostenlos und zulässig). |
| [`mailingSuggestQuery`](#mailingsuggestquery) | Kern des Vorschlags (auch für dynamische Verteiler): Gesamtzahl der Treffer |
| [`processMailings`](#processmailings) | Fällige Etappen verarbeiten — für alle laufenden Rundschreiben oder eines. |
| [`saveMailing`](#savemailing) | Rundschreiben speichern (Text, Kanäle, Etappen) und Empfängerliste |
| [`saveMailingList`](#savemailinglist) | Verteiler anlegen oder ändern; die Mitgliederliste wird vollständig ersetzt. |
| [`searchMailingRecipients`](#searchmailingrecipients) | Kunden/Lieferanten für die Empfängerliste suchen (Name, Nummer, Ort, E-Mail, |
| [`sendMailingTest`](#sendmailingtest) | Testnachricht an eine eigene Adresse oder Nummer — mit Beispielwerten für |
| [`setMailingStatus`](#setmailingstatus) | Versand pausieren, fortsetzen oder abbrechen. |
| [`startMailing`](#startmailing) | Versand starten oder fortsetzen: Kanäle festlegen, Status auf „läuft" |
| [`suggestMailingRecipients`](#suggestmailingrecipients) | Empfänger vorschlagen: nach Kunde/Lieferant, Kundentyp, letztem Umsatz |

## Einzelbeschreibungen

### deleteMailing

Rundschreiben löschen (mit Empfängern). Laufende müssen zuerst abgebrochen werden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `search`, `src`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "deleteMailing",
  "id": 1
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 531</sub>

### deleteMailingList

Verteiler löschen. Rundschreiben, die daraus entstanden sind, bleiben erhalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "deleteMailingList",
  "id": 1
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 885</sub>

### getMailing

Ein Rundschreiben mit seinen Empfängern (inklusive Kanal-Verfügbarkeit je
Empfänger), die genehmigten WhatsApp-Vorlagen, Verteiler, Kundentypen und
die Kanal-Verfügbarkeit der Firma. id = 0 liefert die Vorgaben für ein
neues Rundschreiben; copy_of übernimmt Text und Empfänger eines anderen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Rundschreiben (0 = neu) |
| `copy_of` | int | Vorlage: Text und Empfänger dieses Rundschreibens übernehmen |

**Nicht beschriebene Parameter:** `mailing`, `recipients`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "getMailing",
  "id": 0
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 326</sub>

### getMailingList

Verteiler mit Mitgliedern (inklusive Kanal-Verfügbarkeit) laden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `criteria`, `description`, `members`, `name`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "getMailingList",
  "id": 1
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 779</sub>

### getMailingNotices

Hinweise für die Info-Leiste: Rundschreiben, die in den letzten sieben Tagen
abgeschlossen wurden oder wegen Fehlern pausiert sind — mit Zählern je Weg.
Ohne Rundschreiben-Recht kommt eine leere Liste, kein Fehler.

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "getMailingNotices"
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 228</sub>

### getMailings

Übersicht: alle Rundschreiben mit Zählern je Status, alle Verteiler mit
Mitgliederzahl und die Kanal-Verfügbarkeit.

**Nicht beschriebene Parameter:** `copy_of`, `id`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "getMailings"
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 263</sub>

### mailingConfigJson

JSON-Ausdruck mit der Kanal-Verfügbarkeit der Firma (für Oberfläche und
Kanalplanung): WhatsApp (Zugang + Nummer), Telegram (eingeschaltet + Token),
E-Mail (SMTP), dazu die Kosten je WhatsApp-Vorlage, falls hinterlegt.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 170</sub>

### mailingCriteriaClean

Kriterien eines Vorschlags bzw. dynamischen Verteilers auf das gespeicherte Format bringen.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 625</sub>

### mailingEnsureTelegramBotName

Bot-Name für den Hinweis „t.me/&lt;Bot&gt;“ nachtragen, falls in der Konfiguration
nur das Token steht: einmalig bei Telegram erfragen und in defaults_oserp
(telegram_bot_username) ablegen, damit kein weiterer Aufruf nötig ist.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 204</sub>

### mailingFill

Platzhalter füllen: {{anrede}}, {{name}}, {{kundennummer}}, {{firma}}, {{mitarbeiter}},
{{portal_link}} (persönlicher Link ins Kundenportal, nur Kunden — $r['portal_link']
aus mailingPortalLink; Lieferanten bekommen keinen).

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1292</sub>

### mailingInfoCtes

CTE-Kette, die zu einer Menge src(cv_src, cv_id) alles liefert, was ein
Rundschreiben über einen Empfänger wissen muss: Name, Nummer, Anrede,
Telegram-Chat-ID, WhatsApp-taugliche Rufnummer (offenes Fenster? bekannt?)
und E-Mail-Adresse. Wird an eine WITH-Kette angehängt, die `src` definiert.

WhatsApp-Nummer: bevorzugt eine Nummer, über die schon WhatsApp lief
(offenes Fenster zuerst), dann als mobil bezeichnete Nummern, dann Nummern,
die nach Mobilfunk aussehen. Festnetz wird nie als WhatsApp-Ziel gewählt.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 49</sub>

### mailingLearnReach

Lernen, worüber ein Kunde erreichbar ist: der zuletzt erfolgreiche Messenger
wird beim nächsten Rundschreiben bevorzugt, ein gescheiterter nachrangig gewählt.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1447</sub>

### mailingListRefresh

Dynamischen Verteiler auffrischen: Mitglieder aus den Kriterien neu ermitteln
und die gespeicherte Mitgliederliste angleichen (Zähler, Snapshot).

**Rückgabe:** array|null Mitglieder [{cv_src, cv_id, ...}] oder null bei festem Verteiler

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 713</sub>

### mailingNextMessenger

Nächster verfügbarer Messenger in der Reihenfolge des Rundschreibens, der
noch nicht versucht wurde (WhatsApp zählt als ein Versuch, egal ob Freitext
oder Vorlage).

**Rückgabe:** array{0:string,1:string}|null [Kanal, Ziel]

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1426</sub>

### mailingNotify

Statuswechsel (abgeschlossen / automatisch pausiert) an die offenen Browser melden:
über den vorhandenen SSE-Kanal, die Info-Leiste holt sich dann die Hinweise.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 212</sub>

### mailingPermit

Recht wie bei den Briefen: Verkaufs- oder Einkaufsbriefe.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 35</sub>

### mailingPortalLink

Persönlicher Link ins Kundenportal für einen Empfänger ({{portal_link}}):
Konto freischalten (30 Tage gültig) oder, mit Konto, die Anmeldung.
Lieferanten und Empfänger ohne Kundennummer bekommen keinen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$r` | array | Empfänger mit cv_src und cv_id |

**Rückgabe:** string

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1313</sub>

### mailingProcessDue

Fällige Etappen senden. Beansprucht die Rundschreiben atomar (next_batch_at
wird vor dem Senden auf die nächste Etappe gesetzt), damit Hintergrunddienst
und offene Seite sich nicht in die Quere kommen.

**Rückgabe:** array{mailings:int, sent:int, failed:int, emails:int, letters:int}

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1124</sub>

### mailingRefreshDynamicLists

Vor dem Start: dynamische Verteiler des Rundschreibens auffrischen —
weggefallene Mitglieder (noch nicht gesendet) entfernen, neue aufnehmen.

**Nicht beschriebene Parameter:** `id`

**Rückgabe:** string|null Fehlertext, wenn die Obergrenze überschritten würde

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 739</sub>

### mailingResolveChannels

Kanal und Ziel je wartendem Empfänger festlegen: der erste verfügbare Kanal
in der Reihenfolge des Rundschreibens. WhatsApp zählt nur mit offenem
24-Stunden-Fenster (kostenlos) oder — wenn eine Vorlage gewählt ist — als
Vorlagennachricht. Gleiche Ziele bekommen die Nachricht nur einmal; wer
keinen Kanal hat, wird übersprungen (error = no_channel).

**Nicht beschriebene Parameter:** `id`

**Rückgabe:** array{planned:int, no_channel:int, duplicate:int}

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 912</sub>

### mailingSendBatch

Eine Etappe eines Rundschreibens senden: die nächsten batch_size wartenden
Empfänger, mit zufälligem Abstand zwischen zwei Nachrichten. Nach fünf
Fehlern in Folge wird pausiert, damit ein kaputter Zugang nicht die ganze
Liste verbrennt.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1165</sub>

### mailingSendEmail

E-Mail über den Firmen-SMTP; Eintrag im E-Mail-Journal. Ohne HTML wird der
Text mit Zeilenumbrüchen als HTML aufbereitet.

**Nicht beschriebene Parameter:** `body_html`, `body_text`, `channel`, `subject`, `target`, `whatsapp_template_id`

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1515</sub>

### mailingSendLetter

E-Brief über den Postdienst (PIN AG / LetterXpress): legt einen kivitendo-
Brief für den Kunden an (erscheint in dessen Briefliste) und liefert ihn über
das Postmodul ein. Die Anrede wandert ins Anrede-Feld des Briefs, damit sie
nicht doppelt steht.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1484</sub>

### mailingSendSms

SMS über seven.io – Kern in backend/api/sms/sms_lib.php; die SMS landet wie
jede andere im SMS-Verlauf und in der Kontakthistorie (source = mailing).
Kostenpflichtig je SMS-Teil (160 Zeichen).

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1471</sub>

### mailingSendTelegram

Textnachricht über den Firmen-Bot an eine Telegram-Chat-ID – landet im
Telegram-Verlauf des Kunden. Bei 429 liefert Telegram retry_after; ein
gesperrter Bot („Forbidden: bot was blocked by the user") ist ein dauerhafter
Fehler für diesen Empfänger.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1323</sub>

### mailingSendVia

Eine Nachricht über einen bestimmten Kanal senden (Hauptkanal oder Ausweichkanal).

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1392</sub>

### mailingSendWhatsAppTemplate

WhatsApp-Vorlagennachricht (kostenpflichtig) für Empfänger ohne offenes
Fenster. Konvention wie im Chat: {{1}} = Name, {{2}} = Text; bei nur einem
Platzhalter steht dort der Text. Zeilenumbrüche werden von Meta nicht
erlaubt und zu Leerzeichen.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1376</sub>

### mailingSendWhatsAppText

WhatsApp-Freitext (nur im offenen 24-Stunden-Fenster kostenlos und zulässig).
Landet wie jede Nachricht in whatsapp_messages und damit in der Kontakthistorie.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1332</sub>

### mailingSuggestQuery

Kern des Vorschlags (auch für dynamische Verteiler): Gesamtzahl der Treffer
und höchstens $limit Empfänger mit Kanal-Verfügbarkeit, erreichbare zuerst.

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 641</sub>

### processMailings

Fällige Etappen verarbeiten — für alle laufenden Rundschreiben oder eines.
Wird vom Hintergrunddienst (backend/cli/mailings.php) und von der offenen
Rundschreiben-Seite aufgerufen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Nur dieses Rundschreiben (0 = alle fälligen) |

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "processMailings",
  "id": 0
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1111</sub>

### saveMailing

Rundschreiben speichern (Text, Kanäle, Etappen) und Empfängerliste
abgleichen. Empfänger und Einstellungen sind nur änderbar, solange das
Rundschreiben nicht läuft; der Text bleibt auch pausiert änderbar.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `mailing` | array | id, title, subject, body_text, body_html, channels[] (Messenger-Reihenfolge), email_mode (always\|fallback\|off), letter_mode (off\|fallback\|always), list_ids[] (gewählte Verteiler), whatsapp_template_id, batch_size, batch_pause_minutes, send_from, send_until, mailing_list_id |
| `recipients` | array | [{cv_src, cv_id, origin}] — vollständige Liste (höchstens 300); origin = manual \| suggest \| list:&lt;id&gt; |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "saveMailing",
  "mailing": {
    "id": 0,
    "title": "Neujahrsgrüße",
    "subject": "Frohes neues Jahr",
    "body_text": "{{anrede}}, wir wünschen ein gutes neues Jahr!",
    "channels": [
      "whatsapp",
      "telegram"
    ],
    "email_mode": "always",
    "batch_size": 20,
    "batch_pause_minutes": 10,
    "send_from": "09:00",
    "send_until": "20:00"
  },
  "recipients": [
    {
      "cv_src": "C",
      "cv_id": 1
    }
  ]
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 414</sub>

### saveMailingList

Verteiler anlegen oder ändern; die Mitgliederliste wird vollständig ersetzt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | 0 = neu |
| `name` | string |  |
| `description` | string |  |
| `members` | array | [{cv_src, cv_id}] (höchstens 300) – bei festen Verteilern |
| `criteria` | array | {src, business_id, months, city, channel} – dynamischer Verteiler, Mitglieder ergeben sich daraus |

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "saveMailingList",
  "id": 0,
  "name": "Weihnachtsfeier",
  "description": "",
  "members": [
    {
      "cv_src": "C",
      "cv_id": 1
    }
  ]
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 816</sub>

### searchMailingRecipients

Kunden/Lieferanten für die Empfängerliste suchen (Name, Nummer, Ort, E-Mail,
Rufnummer, Stichworte) — mit Kanal-Verfügbarkeit je Treffer.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff (ab 2 Zeichen) |
| `src` | string | C = Kunden, V = Lieferanten, leer = beide |

**Nicht beschriebene Parameter:** `business_id`, `channel`, `city`, `limit`, `months`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "searchMailingRecipients",
  "search": "Müller",
  "src": ""
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 550</sub>

### sendMailingTest

Testnachricht an eine eigene Adresse oder Nummer — mit Beispielwerten für
die Platzhalter. WhatsApp nur im offenen Fenster oder mit Vorlage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel` | string | email \| whatsapp \| sms |
| `target` | string | E-Mail-Adresse oder Rufnummer |
| `subject` | string |  |
| `body_text` | string |  |
| `body_html` | string |  |
| `whatsapp_template_id` | int |  |

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "sendMailingTest",
  "channel": "email",
  "target": "test@example.com",
  "subject": "Test",
  "body_text": "{{anrede}}, Test."
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1544</sub>

### setMailingStatus

Versand pausieren, fortsetzen oder abbrechen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |
| `status` | string | paused \| cancelled \| draft (abgebrochenes zurück in den Entwurf) |

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "setMailingStatus",
  "id": 1,
  "status": "paused"
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1065</sub>

### startMailing

Versand starten oder fortsetzen: Kanäle festlegen, Status auf „läuft"
setzen und die erste Etappe sofort anstoßen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `status`

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "startMailing",
  "id": 1
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 1022</sub>

### suggestMailingRecipients

Empfänger vorschlagen: nach Kunde/Lieferant, Kundentyp, letztem Umsatz
(Rechnung in den letzten N Monaten), Ort und erreichbarem Kanal. Liefert
die Gesamtzahl der Treffer und höchstens 300 Empfänger mit Kanal-Verfügbarkeit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `src` | string | C, V oder leer |
| `business_id` | int | Kundentyp (nur Kunden) |
| `months` | int | Umsatz in den letzten N Monaten (0 = egal) |
| `city` | string | Ort beginnt mit |
| `channel` | string | any \| telegram \| whatsapp_window \| whatsapp \| email \| none |
| `limit` | int | höchstens 300 |

Beispiel (`POST /api/mailings/`):

```json
{
  "action": "suggestMailingRecipients",
  "src": "C",
  "business_id": 0,
  "months": 12,
  "city": "",
  "channel": "any",
  "limit": 300
}
```

<sub>Quelle: `backend/api/mailings/mailings.php`, Zeile 617</sub>
