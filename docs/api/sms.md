<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul sms

Endpunkt: `POST /api/sms/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

23 Funktionen: 22 Aktionen (22 beschrieben) und 1 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`deleteSmsMessage`](#deletesmsmessage) | SMS ausblenden (bleibt in der Datenbank) |
| [`getSmsChat`](#getsmschat) | Verlauf einer Rufnummer bzw. eines Kunden; eingehende werden dabei gelesen |
| [`getSmsConfig`](#getsmsconfig) | Einstellungen für die Oberfläche (ohne Schlüssel) |
| [`getSmsConversations`](#getsmsconversations) | Gespräche: je Rufnummer die letzte Nachricht, Anzahl ungelesener, Kunde |
| [`getSmsNotices`](#getsmsnotices) | Info-Leiste: ungelesene eingehende SMS und Ausweich-SMS (statt WhatsApp) der letzten 7 Tage |
| [`getSmsSetup`](#getsmssetup) | Einrichtung: Guthaben bei seven.io, Webhook-Stand, öffentliche Adresse |
| [`registerSmsWebhook`](#registersmswebhook) | Webhook bei seven.io anmelden: eingehende SMS (sms_mo) und Zustellberichte (dlr) |
| [`sendSms`](#sendsms) | SMS senden – Text frei, optional mit Datei (geht als Link mit) |
| [`sendSmsDocument`](#sendsmsdocument) | Beleg per SMS: PDF ablegen, Link in den Text, Verknüpfung zum Beleg |
| [`smsDeliver`](#smsdeliver) | SMS senden und im Verlauf ablegen |
| [`smsFallbackPayload`](#smsfallbackpayload) | Antwort-Nutzlast für das Frontend nach einer Ausweich-SMS (globaler Hinweis in main.js) |
| [`smsFindCv`](#smsfindcv) | Kunde/Lieferant zu einer Rufnummer (Datenbankfunktion cv_by_phone) |
| [`smsLinkUrl`](#smslinkurl) | Link auf eine mitgeschickte Datei |
| [`smsNewToken`](#smsnewtoken) | Zufälliger, nicht erratbarer Link-Schlüssel (16 Zeichen, ~95 Bit) |
| [`smsNormalizePhone`](#smsnormalizephone) | Rufnummer ins Format +49… bringen (00… und 0… werden umgesetzt) |
| [`smsPublicBase`](#smspublicbase) | Öffentliche Basisadresse (https://host) für Links und Webhook |
| [`smsReplyHint`](#smsreplyhint) | Antwort-Hinweis für das Ende jeder SMS (Absender mit Firmennamen lassen keine |
| [`smsSettings`](#smssettings) | SMS-Einstellungen in einer Abfrage |
| [`smsSevenErrorText`](#smssevenerrortext) | Bekannte Rückgabecodes von seven.io in Klartext (für Protokoll und Chat) |
| [`smsSevenRequest`](#smssevenrequest) | Anfrage an seven.io |
| [`smsStoreFile`](#smsstorefile) | Datei für den Versand ablegen: im Ordner des Kunden/Lieferanten unter sms/ |
| [`smsWhatsAppFallback`](#smswhatsappfallback) | Ausweich-SMS für eine WhatsApp, die nicht zugestellt werden kann |

## Einzelbeschreibungen

### deleteSmsMessage

SMS ausblenden (bleibt in der Datenbank)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `message_id` | int | sms_messages.id |

**Nicht beschriebene Parameter:** `customer_id`, `document_base64`, `employee_id`, `filename`, `message`, `to`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "deleteSmsMessage",
  "message_id": 1
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 132</sub>

### getSmsChat

Verlauf einer Rufnummer bzw. eines Kunden; eingehende werden dabei gelesen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `phone_number` | string | Rufnummer (+49…), oder |
| `customer_id` | int | Kunde/Lieferant – dann alle seine Nummern |
| `phone_numbers` | array | weitere Nummern des Kunden (Reiter in der Kundenmaske) |

**Nicht beschriebene Parameter:** `message_id`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "getSmsChat",
  "phone_number": "+4915202847411"
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 93</sub>

### getSmsConfig

Einstellungen für die Oberfläche (ohne Schlüssel)

**Nicht beschriebene Parameter:** `limit`, `search`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "getSmsConfig"
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 26</sub>

### getSmsConversations

Gespräche: je Rufnummer die letzte Nachricht, Anzahl ungelesener, Kunde

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suche in Name, Nummer und Text (optional) |
| `limit` | int | Höchstzahl (Vorgabe 100) |

**Nicht beschriebene Parameter:** `customer_id`, `phone_number`, `phone_numbers`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "getSmsConversations",
  "search": "",
  "limit": 50
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 49</sub>

### getSmsNotices

Info-Leiste: ungelesene eingehende SMS und Ausweich-SMS (statt WhatsApp) der letzten 7 Tage

Beispiel (`POST /api/sms/`):

```json
{
  "action": "getSmsNotices"
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 204</sub>

### getSmsSetup

Einrichtung: Guthaben bei seven.io, Webhook-Stand, öffentliche Adresse

**Nicht beschriebene Parameter:** `public_url`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "getSmsSetup"
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 226</sub>

### registerSmsWebhook

Webhook bei seven.io anmelden: eingehende SMS (sms_mo) und Zustellberichte (dlr)
gehen an backend/webhook/sms.php dieses Servers. Bereits angemeldete Hooks
dieses Mandanten werden vorher abgemeldet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `public_url` | string | Öffentliche Adresse (optional, sonst die bekannte) |

Beispiel (`POST /api/sms/`):

```json
{
  "action": "registerSmsWebhook",
  "public_url": "https://melissa.spdns.de"
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 261</sub>

### sendSms

SMS senden – Text frei, optional mit Datei (geht als Link mit)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Rufnummer |
| `message` | string | Text; {link} markiert, wo der Link stehen soll |
| `customer_id` | int | Kunde/Lieferant (optional, sonst über die Nummer) |
| `document_base64` | string | Datei (optional) |
| `filename` | string | Dateiname der Datei |
| `employee_id` | int | Absender (kommt aus dem Store) |

**Nicht beschriebene Parameter:** `record_id`, `record_table`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "sendSms",
  "to": "+4915202847411",
  "message": "Ihr Fahrzeug ist fertig.",
  "customer_id": 0
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 151</sub>

### sendSmsDocument

Beleg per SMS: PDF ablegen, Link in den Text, Verknüpfung zum Beleg

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Rufnummer |
| `message` | string | Text mit {link} |
| `customer_id` | int | Kunde/Lieferant |
| `document_base64` | string | PDF |
| `filename` | string | Dateiname |
| `record_table` | string | oe \| ar \| ap \| delivery_orders |
| `record_id` | int | Beleg |

**Nicht beschriebene Parameter:** `employee_id`

Beispiel (`POST /api/sms/`):

```json
{
  "action": "sendSmsDocument",
  "to": "+4915202847411",
  "message": "Ihr Angebot: {link}",
  "customer_id": 98499,
  "document_base64": "JVBERi0xLjQK",
  "filename": "Angebot_1.pdf",
  "record_table": "oe",
  "record_id": 1
}
```

<sub>Quelle: `backend/api/sms/sms.php`, Zeile 179</sub>

### smsDeliver

SMS senden und im Verlauf ablegen

Die Zeile entsteht VOR dem Versand (status pending) – so steht die SMS auch
bei einem Abbruch im Verlauf, und eine Ausweich-SMS je WhatsApp kann über den
eindeutigen whatsapp_message_id nur einmal entstehen. Ein Platzhalter {link}
im Text wird durch den Link auf die mitgeschickte Datei ersetzt; fehlt er,
kommt der Link ans Ende. Darunter steht der Antwort-Hinweis (smsReplyHint).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase des Mandanten |
| `$phone` | string | Rufnummer (beliebige Schreibweise) |
| `$text` | string | Nachricht |
| `$opts` | array | customer_id, source, employee_id, whatsapp_message_id, whatsapp_error,<br>                     media_url (relativ zum Datenverzeichnis), media_name, record_table, record_id,<br>                     reply_hint (false = ohne Antwort-Hinweis) |

**Rückgabe:** array success, id, error, code, phone, text, link, parts, price, duplicate

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 235</sub>

### smsFallbackPayload

Antwort-Nutzlast für das Frontend nach einer Ausweich-SMS (globaler Hinweis in main.js)

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 417</sub>

### smsFindCv

Kunde/Lieferant zu einer Rufnummer (Datenbankfunktion cv_by_phone)

**Rückgabe:** array|null cv_id, cv_src, cv_name

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 213</sub>

### smsLinkUrl

Link auf eine mitgeschickte Datei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase |
| `$token` | string | link_token der SMS |

**Rückgabe:** string '' wenn keine öffentliche Adresse bekannt ist

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 119</sub>

### smsNewToken

Zufälliger, nicht erratbarer Link-Schlüssel (16 Zeichen, ~95 Bit)

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 128</sub>

### smsNormalizePhone

Rufnummer ins Format +49… bringen (00… und 0… werden umgesetzt)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$phone` | string | Rufnummer in beliebiger Schreibweise |
| `$countryCode` | string | Landesvorwahl ohne + |

**Rückgabe:** string '' bei leerer/ungültiger Nummer

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 70</sub>

### smsPublicBase

Öffentliche Basisadresse (https://host) für Links und Webhook

Eingestellte Adresse gewinnt; sonst der Host der laufenden Anfrage, der beim
ersten Mal gespeichert wird – Webhooks und Cron haben keinen eigenen Host.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase |

**Rückgabe:** string '' wenn unbekannt

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 91</sub>

### smsReplyHint

Antwort-Hinweis für das Ende jeder SMS (Absender mit Firmennamen lassen keine
Antwort zu): {telegram} wird zu t.me/&lt;Bot&gt;. Ohne eingerichteten Bot entfällt
ein Hinweis, der auf Telegram verweist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase |

**Rückgabe:** string '' = kein Hinweis

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 201</sub>

### smsSettings

SMS-Einstellungen in einer Abfrage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase des Mandanten |

**Rückgabe:** array api_key, sender, cost, fallback, link_days, public_url, country_code, dbname, …

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 35</sub>

### smsSevenErrorText

Bekannte Rückgabecodes von seven.io in Klartext (für Protokoll und Chat)

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 171</sub>

### smsSevenRequest

Anfrage an seven.io

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$apiKey` | string | Zugang |
| `$method` | string | GET \| POST \| DELETE |
| `$path` | string | z. B. 'sms', 'balance', 'hooks' |
| `$params` | array | Formularfelder bzw. Abfrageparameter |

**Rückgabe:** array [httpCode, body (decodiert oder roh), curlFehler]

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 144</sub>

### smsStoreFile

Datei für den Versand ablegen: im Ordner des Kunden/Lieferanten unter sms/
(bzw. telegram/), ohne Zuordnung unter sms/&lt;Jahr-Monat&gt;/. Liefert den Pfad
relativ zum Datenverzeichnis des Mandanten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase |
| `$cvId` | int | Kunde/Lieferant (0 = keiner) |
| `$binary` | string | Dateiinhalt |
| `$filename` | string | gewünschter Dateiname |
| `$sub` | string | Unterordner: sms \| telegram |

**Rückgabe:** string relativer Pfad

**Fehler:** ApiError wenn die Datei nicht gespeichert werden kann

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 354</sub>

### smsWhatsAppFallback

Ausweich-SMS für eine WhatsApp, die nicht zugestellt werden kann

Greift nur, wenn SMS eingerichtet und die Ausweiche nicht abgeschaltet ist.
Belege und Dateien, die als WhatsApp-Anhang gedacht waren, gehen als Link mit,
sofern eine lokale Kopie im Datenverzeichnis liegt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase |
| `$wa` | array | phone, text, reason, customer_id, whatsapp_message_id, media_url, media_name,<br>                   record_table, record_id, employee_id |

**Rückgabe:** array|null Ergebnis von smsDeliver, null wenn die Ausweiche nicht greift

<sub>Quelle: `backend/api/sms/sms_lib.php`, Zeile 388</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_smsRespond` | Antwort nach smsDeliver: Erfolg mit der neuen Nachricht, sonst Fehlercode |
