<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul telegram

Endpunkt: `POST /api/telegram/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

13 Funktionen: 13 Aktionen (13 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`deleteTelegramMessage`](#deletetelegrammessage) | Nachricht ausblenden (bleibt in der Datenbank) |
| [`getTelegramChat`](#gettelegramchat) | Verlauf eines Chats bzw. eines Kunden; eingehende werden dabei gelesen |
| [`getTelegramConfig`](#gettelegramconfig) | Einstellungen für die Oberfläche (ohne Token) |
| [`getTelegramConversations`](#gettelegramconversations) | Gespräche: je Chat die letzte Nachricht, Anzahl ungelesener, Kunde |
| [`getTelegramMedia`](#gettelegrammedia) | Datei einer Nachricht ausliefern (Bild in der Vorschau, sonst Download) |
| [`getTelegramNotices`](#gettelegramnotices) | Info-Leiste: ungelesene eingehende Nachrichten und gescheiterte Antworten der letzten 7 Tage |
| [`linkTelegramChat`](#linktelegramchat) | Unbekannten Chat einem Kunden/Lieferanten zuordnen (z. B. andere Rufnummer |
| [`sendTelegram`](#sendtelegram) | Antwort senden – Text, optional mit Datei (Bilder als Foto, sonst als Dokument) |
| [`tgBotLink`](#tgbotlink) | Kurzer Link auf den Bot (t.me/&lt;Bot&gt;), '' ohne eingerichteten Bot |
| [`tgDbName`](#tgdbname) | Name der Mandanten-Datenbank (Datenverzeichnis) |
| [`tgDeliver`](#tgdeliver) | Nachricht an einen Telegram-Chat senden und im Verlauf ablegen |
| [`tgRequest`](#tgrequest) | Anfrage an die Bot-API |
| [`tgSettings`](#tgsettings) | Bot-Zugang in einer Abfrage; lernt den Bot-Namen einmalig per getMe |

## Einzelbeschreibungen

### deleteTelegramMessage

Nachricht ausblenden (bleibt in der Datenbank)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `message_id` | int | telegram_messages.id |

**Nicht beschriebene Parameter:** `chat_id`, `customer_id`, `document_base64`, `employee_id`, `filename`, `message`

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "deleteTelegramMessage",
  "message_id": 1
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 110</sub>

### getTelegramChat

Verlauf eines Chats bzw. eines Kunden; eingehende werden dabei gelesen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `chat_id` | string | Telegram-Chat-ID, oder |
| `customer_id` | int | Kunde/Lieferant – dann sein verknüpfter Chat und alle ihm zugeordneten Nachrichten |

**Nicht beschriebene Parameter:** `message_id`

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "getTelegramChat",
  "customer_id": 1126
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 75</sub>

### getTelegramConfig

Einstellungen für die Oberfläche (ohne Token)

**Nicht beschriebene Parameter:** `limit`, `search`

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "getTelegramConfig"
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 13</sub>

### getTelegramConversations

Gespräche: je Chat die letzte Nachricht, Anzahl ungelesener, Kunde

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suche in Name und Text (optional) |
| `limit` | int | Höchstzahl (Vorgabe 100) |

**Nicht beschriebene Parameter:** `chat_id`, `customer_id`

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "getTelegramConversations",
  "search": "",
  "limit": 50
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 29</sub>

### getTelegramMedia

Datei einer Nachricht ausliefern (Bild in der Vorschau, sonst Download)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `message_id` | int | telegram_messages.id |

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "getTelegramMedia",
  "message_id": 1
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 220</sub>

### getTelegramNotices

Info-Leiste: ungelesene eingehende Nachrichten und gescheiterte Antworten der letzten 7 Tage

**Nicht beschriebene Parameter:** `message_id`

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "getTelegramNotices"
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 197</sub>

### linkTelegramChat

Unbekannten Chat einem Kunden/Lieferanten zuordnen (z. B. andere Rufnummer
als im Stamm): Chat-ID an den Kunden, bisherige Nachrichten mit

| Parameter | Typ | Beschreibung |
|---|---|---|
| `chat_id` | string | Telegram-Chat-ID |
| `customer_id` | int | Kunde/Lieferant |
| `src` | string | C \| V |

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "linkTelegramChat",
  "chat_id": "5088903108",
  "customer_id": 1126,
  "src": "C"
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 171</sub>

### sendTelegram

Antwort senden – Text, optional mit Datei (Bilder als Foto, sonst als Dokument)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `chat_id` | string | Telegram-Chat-ID (oder customer_id mit verknüpftem Chat) |
| `customer_id` | int | Kunde/Lieferant (optional) |
| `message` | string | Text |
| `document_base64` | string | Datei (optional) |
| `filename` | string | Dateiname der Datei |
| `employee_id` | int | Absender (kommt aus dem Store) |

**Nicht beschriebene Parameter:** `src`

Beispiel (`POST /api/telegram/`):

```json
{
  "action": "sendTelegram",
  "chat_id": "5088903108",
  "message": "Ihr Fahrzeug ist fertig."
}
```

<sub>Quelle: `backend/api/telegram/telegram.php`, Zeile 129</sub>

### tgBotLink

Kurzer Link auf den Bot (t.me/&lt;Bot&gt;), '' ohne eingerichteten Bot

<sub>Quelle: `backend/api/telegram/telegram_lib.php`, Zeile 55</sub>

### tgDbName

Name der Mandanten-Datenbank (Datenverzeichnis)

<sub>Quelle: `backend/api/telegram/telegram_lib.php`, Zeile 186</sub>

### tgDeliver

Nachricht an einen Telegram-Chat senden und im Verlauf ablegen

Die Zeile entsteht vor dem Versand (wie bei SMS), damit ein Abbruch sichtbar
bleibt. Eine Datei geht als Foto (Bilder) bzw. Dokument mit dem Text als
Bildunterschrift; längere Texte (über 1024 Zeichen) gehen vorab als eigene
Nachricht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase des Mandanten |
| `$chatId` | string | Telegram-Chat-ID |
| `$text` | string | Nachricht |
| `$opts` | array | customer_id, source, employee_id, media_url (relativ zum Datenverzeichnis), media_name |

**Rückgabe:** array success, id, error, customer_id

<sub>Quelle: `backend/api/telegram/telegram_lib.php`, Zeile 97</sub>

### tgRequest

Anfrage an die Bot-API

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$token` | string | Bot-Token |
| `$method` | string | z. B. sendMessage, sendDocument, getMe |
| `$params` | array | Felder; ein CURLFile schickt die Anfrage als multipart |

**Rückgabe:** array [Antwort (decodiert), curlFehler]

<sub>Quelle: `backend/api/telegram/telegram_lib.php`, Zeile 68</sub>

### tgSettings

Bot-Zugang in einer Abfrage; lernt den Bot-Namen einmalig per getMe

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | ApiDatabase des Mandanten |

**Rückgabe:** array token, username, enabled ('' bzw. false, wenn nicht eingerichtet)

<sub>Quelle: `backend/api/telegram/telegram_lib.php`, Zeile 23</sub>
