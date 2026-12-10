<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul whatsapp

Endpunkt: `POST /api/whatsapp/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

58 Funktionen: 31 Aktionen (31 beschrieben) und 27 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`deleteWhatsAppMessage`](#deletewhatsappmessage) | WhatsApp-Nachricht ausblenden (Soft-Delete) |
| [`deleteWhatsAppTemplate`](#deletewhatsapptemplate) | WhatsApp-Template loeschen |
| [`forwardWhatsAppMessage`](#forwardwhatsappmessage) | Nachricht an einen anderen Empfänger weiterleiten |
| [`getApprovedTemplates`](#getapprovedtemplates) | Nur genehmigte Templates laden (fuer Auswahl beim Senden) |
| [`getNewWhatsAppMessages`](#getnewwhatsappmessages) | Neue WhatsApp-Nachrichten seit Datum (für InfoBar) |
| [`getWhatsAppChat`](#getwhatsappchat) | Alle Nachrichten für eine Telefonnummer laden (Chatverlauf) |
| [`getWhatsAppConversations`](#getwhatsappconversations) | Alle WhatsApp-Konversationen laden (gruppiert nach Telefonnummer) |
| [`getWhatsAppMedia`](#getwhatsappmedia) | WhatsApp-Mediendatei abrufen (Bild, Audio, Video, Dokument) |
| [`getWhatsAppMediaSaveFolders`](#getwhatsappmediasavefolders) | Ordnerstruktur fuer Speichern-Dialog laden |
| [`getWhatsAppMessages`](#getwhatsappmessages) | WhatsApp-Nachrichten für einen Kunden laden |
| [`getWhatsAppProfilePicture`](#getwhatsappprofilepicture) | Aktuelles WhatsApp-Profilbild abrufen |
| [`getWhatsAppTemplates`](#getwhatsapptemplates) | Alle WhatsApp-Templates laden |
| [`loadDefaultTemplates`](#loaddefaulttemplates) | Standard-Templates laden (Vorbelegung) |
| [`markWhatsAppRead`](#markwhatsappread) | Eingehende Nachrichten einer oder mehrerer Telefonnummern als gelesen markieren |
| [`markWhatsAppUnread`](#markwhatsappunread) | Konversationen wieder als ungelesen markieren |
| [`processHuWhatsAppReminders`](#processhuwhatsappreminders) | HU-WhatsApp-Erinnerungen automatisch versenden (Cronjob) |
| [`processWhatsAppReminders`](#processwhatsappreminders) | Terminerinnerungen verarbeiten und versenden |
| [`saveWhatsAppMediaToFolder`](#savewhatsappmediatofolder) | WhatsApp-Mediendatei im Kunden-/Lieferantenordner speichern |
| [`saveWhatsAppTemplate`](#savewhatsapptemplate) | WhatsApp-Template speichern und bei Meta einreichen |
| [`searchCvPhones`](#searchcvphones) | Kunde/Lieferant mit Telefonnummern suchen (für Compose-Dialog) |
| [`searchWhatsAppRecipients`](#searchwhatsapprecipients) | Empfänger für das Weiterleiten suchen: bestehende Chats sowie Kunden und |
| [`sendWhatsAppAddressMessage`](#sendwhatsappaddressmessage) | Adresse (Kartenlink, Telefonnummern) per Vorlage senden; Ausweiche: SMS mit |
| [`sendWhatsAppChatDocument`](#sendwhatsappchatdocument) | Datei im Chat senden (im 24-h-Fenster frei, sonst Vorlage); Ausweiche: SMS mit Link |
| [`sendWhatsAppDocument`](#sendwhatsappdocument) | Beleg per WhatsApp-Vorlage mit Dokument senden (Faktura); Ausweiche: SMS mit |
| [`sendWhatsAppLocation`](#sendwhatsapplocation) | Standort per WhatsApp senden; Ausweiche: SMS mit Kartenlink |
| [`sendWhatsAppMessage`](#sendwhatsappmessage) | WhatsApp-Nachricht senden (Meta Cloud API); außerhalb des 24-h-Fensters als |
| [`sendWhatsAppTemplateMessage`](#sendwhatsapptemplatemessage) | Genehmigte Vorlage senden; Ausweiche: Vorlagentext als SMS |
| [`submitTemplateToMeta`](#submittemplatetometa) | Template bei Meta einreichen |
| [`syncWhatsAppTemplates`](#syncwhatsapptemplates) | Templates von Meta synchronisieren (Status aktualisieren) |
| [`updateWhatsAppProfilePicture`](#updatewhatsappprofilepicture) | WhatsApp-Profilbild hochladen und bei Meta einreichen |
| [`whatsappSendTemplate`](#whatsappsendtemplate) | Versand einer Vorlagennachricht — ohne Ausgabe, für andere Module |

## Einzelbeschreibungen

### deleteWhatsAppMessage

WhatsApp-Nachricht ausblenden (Soft-Delete)

Setzt hidden=true, damit die Nachricht nicht mehr angezeigt wird.
Wiederherstellung nur per Datenbank: UPDATE whatsapp_messages SET hidden=false WHERE id=...

| Parameter | Typ | Beschreibung |
|---|---|---|
| `message_id` | int | Nachrichten-ID |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "deleteWhatsAppMessage",
  "message_id": 1
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 463</sub>

### deleteWhatsAppTemplate

WhatsApp-Template loeschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Template-ID |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "deleteWhatsAppTemplate",
  "id": 1
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1672</sub>

### forwardWhatsAppMessage

Nachricht an einen anderen Empfänger weiterleiten

Die Cloud API kennt kein Weiterleiten: Text, Standort bzw. Datei werden als
neue Nachricht gesendet. Es gelten dieselben Regeln wie beim Senden im Chat
(24-h-Fenster, sonst Vorlage, Ausweiche SMS).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `message_id` | int | ID der Nachricht (whatsapp_messages.id) |
| `to` | string | Rufnummer des Empfängers |
| `customer_id` | int | Kunde/Lieferant des Empfängers (optional) |
| `customer_name` | string | Name des Empfängers für die Chat-Vorlage (optional) |

**Nicht beschriebene Parameter:** `employee_id`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "forwardWhatsAppMessage",
  "message_id": 1,
  "to": "+491234567890",
  "customer_id": 0,
  "customer_name": "Max Mustermann"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 654</sub>

### getApprovedTemplates

Nur genehmigte Templates laden (fuer Auswahl beim Senden)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `template_type` | string | Optional: Filter nach Typ (invoice, reminder, etc.) |

**Nicht beschriebene Parameter:** `body_text`, `category`, `display_name`, `footer_text`, `header_text`, `id`, `language`, `name`, `submit_to_meta`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "getApprovedTemplates",
  "template_type": ""
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1552</sub>

### getNewWhatsAppMessages

Neue WhatsApp-Nachrichten seit Datum (für InfoBar)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | since_date, limit |

**Nicht beschriebene Parameter:** `limit`, `since_date`

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 252</sub>

### getWhatsAppChat

Alle Nachrichten für eine Telefonnummer laden (Chatverlauf)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | phone_number, limit |

**Nicht beschriebene Parameter:** `limit`, `phone_number`

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 335</sub>

### getWhatsAppConversations

Alle WhatsApp-Konversationen laden (gruppiert nach Telefonnummer)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | search, limit |

**Nicht beschriebene Parameter:** `limit`, `search`

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 282</sub>

### getWhatsAppMedia

WhatsApp-Mediendatei abrufen (Bild, Audio, Video, Dokument)
Laedt die Datei von der Meta Cloud API und gibt sie als Base64 zurueck

| Parameter | Typ | Beschreibung |
|---|---|---|
| `media_id` | string | Meta Media-ID |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "getWhatsAppMedia",
  "media_id": "123456789"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 2800</sub>

### getWhatsAppMediaSaveFolders

Ordnerstruktur fuer Speichern-Dialog laden

Ermittelt automatisch ob Kunde oder Lieferant und gibt die Ordner zurueck.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunden- oder Lieferanten-ID |
| `path` | string | Optionaler Unterpfad (relativ zum Kundenordner) |

**Nicht beschriebene Parameter:** `filename`, `media_id`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "getWhatsAppMediaSaveFolders",
  "customer_id": 1,
  "path": ""
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3082</sub>

### getWhatsAppMessages

WhatsApp-Nachrichten für einen Kunden laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | customer_id, phone_numbers[], page, limit |

**Nicht beschriebene Parameter:** `customer_id`, `limit`, `page`, `phone_numbers`

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 156</sub>

### getWhatsAppProfilePicture

Aktuelles WhatsApp-Profilbild abrufen

**Nicht beschriebene Parameter:** `filename`, `image_base64`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "getWhatsAppProfilePicture"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3247</sub>

### getWhatsAppTemplates

Alle WhatsApp-Templates laden

**Nicht beschriebene Parameter:** `template_type`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "getWhatsAppTemplates"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1532</sub>

### loadDefaultTemplates

Standard-Templates laden (Vorbelegung)

**Nicht beschriebene Parameter:** `customer_id`, `parameters`, `template_id`, `to`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "loadDefaultTemplates"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1821</sub>

### markWhatsAppRead

Eingehende Nachrichten einer oder mehrerer Telefonnummern als gelesen markieren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `phone_number` | string | Telefonnummer |
| `phone_numbers` | array | Mehrere Telefonnummern (Sammelaktion der Übersicht) |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "markWhatsAppRead",
  "phone_number": "+491234567890"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 396</sub>

### markWhatsAppUnread

Konversationen wieder als ungelesen markieren

Setzt je Telefonnummer die letzte eingehende Nachricht (auch eine Reaktion,
z. B. Daumen hoch) zurück auf 'received' —
die Konversation trägt damit wieder die Ungelesen-Marke, bis sie erneut geöffnet wird.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `phone_number` | string | Telefonnummer |
| `phone_numbers` | array | Mehrere Telefonnummern (Sammelaktion der Übersicht) |

**Nicht beschriebene Parameter:** `message_id`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "markWhatsAppUnread",
  "phone_number": "+491234567890"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 427</sub>

### processHuWhatsAppReminders

HU-WhatsApp-Erinnerungen automatisch versenden (Cronjob)

Findet Fahrzeuge mit faelliger HU im konfigurierten Vorlaufzeitraum
und sendet Template-Nachrichten an Kunden, die nicht ausgeschlossen sind.

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "processHuWhatsAppReminders"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 2596</sub>

### processWhatsAppReminders

Terminerinnerungen verarbeiten und versenden

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "processWhatsAppReminders"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 2511</sub>

### saveWhatsAppMediaToFolder

WhatsApp-Mediendatei im Kunden-/Lieferantenordner speichern

Laedt die Datei (lokal oder von Meta) und speichert sie im gewaehlten
Unterordner des zugeordneten Kunden bzw. Lieferanten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `media_id` | string | Meta Media-ID oder lokaler Pfad |
| `customer_id` | int | Kunden- oder Lieferanten-ID |
| `filename` | string | Gewuenschter Dateiname |
| `path` | string | Optionaler Unterpfad (Zielordner relativ zum Kundenordner) |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "saveWhatsAppMediaToFolder",
  "media_id": "customers/1/whatsapp/test.pdf",
  "customer_id": 1,
  "filename": "test.pdf",
  "path": ""
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3161</sub>

### saveWhatsAppTemplate

WhatsApp-Template speichern und bei Meta einreichen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Template-ID (0 fuer neu) |
| `name` | string | Template-Name (lowercase, underscores) |
| `display_name` | string | Anzeigename |
| `category` | string | UTILITY oder MARKETING |
| `language` | string | Sprachcode (de, en) |
| `header_text` | string | Header-Text (optional) |
| `body_text` | string | Body mit {{1}}, {{2}} Platzhaltern |
| `footer_text` | string | Footer-Text (optional) |
| `template_type` | string | general, invoice, order, reminder, info |
| `submit_to_meta` | bool | Bei Meta einreichen |

**Nicht beschriebene Parameter:** `template`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "saveWhatsAppTemplate",
  "id": 0,
  "name": "test_template",
  "display_name": "Test",
  "body_text": "Hallo {{1}}",
  "submit_to_meta": false
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1589</sub>

### searchCvPhones

Kunde/Lieferant mit Telefonnummern suchen (für Compose-Dialog)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | query |

**Nicht beschriebene Parameter:** `limit`, `query`

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 485</sub>

### searchWhatsAppRecipients

Empfänger für das Weiterleiten suchen: bestehende Chats sowie Kunden und
Lieferanten mit Rufnummer

Ohne Suchtext kommen die zuletzt genutzten Chats. Rufnummern, zu denen es
schon einen Chat gibt, erscheinen nur als Chat.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchtext (Name oder Rufnummer), optional |
| `limit` | int | Höchstzahl der Treffer (Standard 40) |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "searchWhatsAppRecipients",
  "query": "Müller",
  "limit": 20
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 543</sub>

### sendWhatsAppAddressMessage

Adresse (Kartenlink, Telefonnummern) per Vorlage senden; Ausweiche: SMS mit
Kartenlink und Rufnummern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Telefonnummer |
| `customer_id` | int | Kunden-ID |
| `customer_name` | string | Name des Kunden |
| `maps_url` | string | Google-Maps-URL der Adresse |
| `phone_list` | string | Telefonnummern mit tel:-Präfix |
| `employee_name` | string | Name des Mitarbeiters |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "sendWhatsAppAddressMessage",
  "to": "+491234567890",
  "customer_id": 1,
  "customer_name": "Max Mustermann",
  "maps_url": "https://www.google.com/maps/search/?api=1&query=Musterstr+1",
  "phone_list": "tel:+491234567890 (Werkstatt)",
  "employee_name": "Hans Meier"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3675</sub>

### sendWhatsAppChatDocument

Datei im Chat senden (im 24-h-Fenster frei, sonst Vorlage); Ausweiche: SMS mit Link

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Telefonnummer |
| `message` | string | Begleittext (optional) |
| `customer_id` | int | Kunden-ID (optional) |
| `document_base64` | string | Datei als Base64 |
| `filename` | string | Dateiname |

**Nicht beschriebene Parameter:** `parameters`, `template_id`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "sendWhatsAppChatDocument",
  "to": "+491234567890",
  "document_base64": "JVBERi0xLjQK",
  "filename": "Dokument.pdf"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3642</sub>

### sendWhatsAppDocument

Beleg per WhatsApp-Vorlage mit Dokument senden (Faktura); Ausweiche: SMS mit
dem Vorlagentext und einem Link auf das PDF

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Telefonnummer |
| `customer_id` | int | Kunden-ID |
| `document_base64` | string | PDF als Base64 |
| `filename` | string | Dateiname |
| `template_id` | int | Template-ID (Dokument-Header) |
| `parameters` | array | Template-Platzhalter-Werte |
| `record_table` | string | oe \| ar \| ap \| delivery_orders (Versandanzeige) |
| `record_id` | int | Beleg-ID |

**Nicht beschriebene Parameter:** `message`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "sendWhatsAppDocument",
  "to": "+491234567890",
  "customer_id": 1,
  "document_base64": "JVBERi0xLjQK",
  "filename": "Rechnung_123.pdf",
  "template_id": 1,
  "parameters": [
    "Herr Mueller",
    "R-123",
    "137.00"
  ],
  "record_table": "ar",
  "record_id": 1
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3623</sub>

### sendWhatsAppLocation

Standort per WhatsApp senden; Ausweiche: SMS mit Kartenlink

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Ziel-Telefonnummer |
| `latitude` | float | Breitengrad |
| `longitude` | float | Längengrad |
| `customer_id` | int | Kunden-ID (optional) |

**Nicht beschriebene Parameter:** `document_base64`, `filename`, `parameters`, `record_id`, `record_table`, `template_id`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "sendWhatsAppLocation",
  "to": "+491234567890",
  "latitude": 52.52,
  "longitude": 13.405,
  "customer_id": 0
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3603</sub>

### sendWhatsAppMessage

WhatsApp-Nachricht senden (Meta Cloud API); außerhalb des 24-h-Fensters als
Chat-Vorlage. Geht das nicht, wird die Nachricht als SMS gesendet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Rufnummer |
| `message` | string | Text |
| `customer_id` | int | Kunde (optional) |
| `customer_name` | string | Name für die Chat-Vorlage (optional) |

**Nicht beschriebene Parameter:** `latitude`, `longitude`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "sendWhatsAppMessage",
  "to": "+491234567890",
  "message": "Ihr Fahrzeug ist fertig.",
  "customer_id": 0
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3588</sub>

### sendWhatsAppTemplateMessage

Genehmigte Vorlage senden; Ausweiche: Vorlagentext als SMS

| Parameter | Typ | Beschreibung |
|---|---|---|
| `to` | string | Telefonnummer |
| `template_id` | int | Template-ID |
| `parameters` | array | Platzhalter-Werte |
| `customer_id` | int | Kunden-ID (optional) |

**Nicht beschriebene Parameter:** `customer_name`, `employee_name`, `maps_url`, `phone_list`

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "sendWhatsAppTemplateMessage",
  "to": "+491234567890",
  "template_id": 1,
  "parameters": [
    "Herr Müller",
    "MOL-LX10",
    "137"
  ]
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3657</sub>

### submitTemplateToMeta

Template bei Meta einreichen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Template-ID |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "submitTemplateToMeta",
  "id": 1
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1703</sub>

### syncWhatsAppTemplates

Templates von Meta synchronisieren (Status aktualisieren)

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "syncWhatsAppTemplates"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1723</sub>

### updateWhatsAppProfilePicture

WhatsApp-Profilbild hochladen und bei Meta einreichen

Validiert Bildformat (JPEG/PNG), Groesse (max 5MB) und Abmessungen (640x640).
Laedt das Bild ueber die Resumable Upload API hoch und aktualisiert das Business-Profil.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `image_base64` | string | Base64-kodiertes Bild (JPEG oder PNG) |
| `filename` | string | Dateiname mit Endung |

Beispiel (`POST /api/whatsapp/`):

```json
{
  "action": "updateWhatsAppProfilePicture",
  "image_base64": "",
  "filename": "profilbild.jpg"
}
```

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 3299</sub>

### whatsappSendTemplate

Versand einer Vorlagennachricht — ohne Ausgabe, für andere Module

Die Vorlage wird über template_id oder über template_type (erste genehmigte
Vorlage dieses Typs) gefunden. Platzhalter im Text kommen aus parameters;
Schaltflächen mit veränderlichem Suffix ({{1}} in der Adresse) aus
button_parameters, in der Reihenfolge der Schaltflächen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$daten` | array | to, template_id \| template_type, parameters, button_parameters, customer_id |

**Nicht beschriebene Parameter:** `customer_id`, `customer_name`, `employee_name`, `maps_url`, `phone_list`, `to`

**Rückgabe:** array{success: bool, code: string, error: string, wa_message_id: string, rendered_text: string}

<sub>Quelle: `backend/api/whatsapp/whatsapp.php`, Zeile 1936</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_cacheWhatsAppMedia` | Heruntergeladene Meta-Medien lokal cachen und media_url in der DB aktualisieren |
| `_convertToNumberedPlaceholders` | Benannte und nummerierte Platzhalter sequentiell durchnummerieren fuer Meta API |
| `_deleteTemplateFromMeta` | Template bei Meta loeschen (interne Hilfsfunktion) |
| `_fetchWhatsAppMediaData` | WhatsApp-Mediendatei von Meta laden oder lokale Datei lesen |
| `_findCustomerByPhone` | Kunde anhand Telefonnummer suchen |
| `_getWhatsAppConfig` | WhatsApp-Config laden (aus defaults_oserp) |
| `_normalizePhone` | Telefonnummer normalisieren (E.164 Format) |
| `_replaceSystemPlaceholders` | System-Platzhalter in Texten ersetzen |
| `_resolveCustomerSrc` | Kunden-/Lieferanten-Typ und Ordner-Basispfad ermitteln |
| `_sendTemplateMessageInternal` | Template-Nachricht intern senden (Hilfsfunktion fuer Reminder) |
| `_sendTemplateMessageInternalWa` | Vorlage über die Meta Cloud API senden (ohne Ausweiche) |
| `_sendWhatsAppAddressMessageRaw` | Adresse per WhatsApp-Template an Kunden senden (Google-Maps-Link) |
| `_sendWhatsAppChatDocumentRaw` | Dokument im Chat senden (regulaere Document-Message, erfordert 24h-Fenster) |
| `_sendWhatsAppDocumentRaw` | Dokument (PDF) per genehmigtem Template an einen Kunden senden (Faktura-Versand) |
| `_sendWhatsAppLocationRaw` | Standort per WhatsApp senden (native Location-Message) |
| `_sendWhatsAppMessageRaw` | WhatsApp-Nachricht senden (via Meta Cloud API) |
| `_sendWhatsAppTemplateMessageRaw` | WhatsApp-Template-Nachricht senden (ausserhalb 24h-Fenster) |
| `_submitTemplateToMeta` | Template bei Meta Cloud API einreichen (interne Hilfsfunktion) |
| `_uploadSampleMediaForTemplate` | Laedt eine Beispieldatei ueber die Meta Resumable Upload API hoch |
| `_waContactsAsText` | Kontaktkarten einer Nachricht (JSON aus dem Webhook) als lesbarer Text |
| `_waFallbackFile` | Datei aus dem Aufruf für die Ausweich-SMS ablegen (Link statt Anhang) |
| `_waRenderTemplateText` | WhatsApp-Vorlage mit Parametern als Text (für die Ausweich-SMS) |
| `_waWithSmsFallback` | Sendefunktion ausführen und bei Scheitern auf SMS ausweichen |
| `_whatsAppPhonesJson` | Telefonnummern aus der Anfrage als JSON-Liste (für jsonb_array_elements_text) |
| `_whatsappReminderPick` | Wählt die Vorlage für einen Kunden und hängt den Portal-Link an die Werte |
| `_whatsappReminderTemplates` | Vorlagen einer automatischen Erinnerung: eine mit Portal-Link und eine ohne |
| `_whatsappTemplateButtons` | Bereinigt die Schaltflächen einer Vorlage |
