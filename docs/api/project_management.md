<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul project_management

Endpunkt: `POST /api/project_management/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

24 Funktionen: 24 Aktionen (24 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`addTicketComment`](#addticketcomment) | Fügt einen Kommentar zu einem Ticket hinzu |
| [`deleteRequirementSpec`](#deleterequirementspec) | Löscht ein Pflichtenheft und alle zugehörigen Daten |
| [`deleteRequirementSpecItem`](#deleterequirementspecitem) | Löscht eine Pflichtenheft-Position |
| [`deleteTicketAttachment`](#deleteticketattachment) | Löscht einen Anhang |
| [`deleteTicketComment`](#deleteticketcomment) | Löscht einen Kommentar samt seiner Anhänge |
| [`deleteTicketLabel`](#deleteticketlabel) | Löscht ein Label |
| [`deleteTickets`](#deletetickets) | Löscht ein oder mehrere Tickets mit allen Kommentaren, Labels und Anhängen |
| [`getRequirementSpec`](#getrequirementspec) | Lädt ein einzelnes Pflichtenheft mit allen Positionen als Baum |
| [`getRequirementSpecMasterData`](#getrequirementspecmasterdata) | Lädt Pflichtenheft-Stammdaten (Typen, Status, Komplexitäten, Risiken) |
| [`getRequirementSpecs`](#getrequirementspecs) | Lädt alle Pflichtenhefte mit Kunden- und Projektinfo |
| [`getTicket`](#getticket) | Lädt ein einzelnes Ticket mit Kommentaren, Labels und Anhängen |
| [`getTicketAttachment`](#getticketattachment) | Liefert einen Anhang zum Anzeigen (Bilder, PDF) oder Herunterladen |
| [`getTicketLabels`](#getticketlabels) | Lädt alle Labels |
| [`getTicketMasterData`](#getticketmasterdata) | Lädt Stammdaten für Ticket-Formulare (Mitarbeiter, Projekte, Pflichtenhefte) |
| [`getTickets`](#gettickets) | Lädt alle Tickets mit Filtern |
| [`saveRequirementSpec`](#saverequirementspec) | Speichert ein Pflichtenheft (neu oder bestehend) |
| [`saveRequirementSpecItem`](#saverequirementspecitem) | Speichert eine Pflichtenheft-Position (Abschnitt oder Funktionsblock) |
| [`saveTicket`](#saveticket) | Speichert ein Ticket (neu oder bestehend) |
| [`saveTicketLabel`](#saveticketlabel) | Speichert ein Label (neu oder bestehend) |
| [`ticketAttachmentDir`](#ticketattachmentdir) | Verzeichnis der Anhänge eines Tickets, relativ zum Datenverzeichnis |
| [`ticketAttachmentDirRemove`](#ticketattachmentdirremove) | Entfernt das Anhang-Verzeichnis eines gelöschten Tickets |
| [`ticketAttachmentFileRemove`](#ticketattachmentfileremove) | Entfernt eine abgelegte Datei; Pfade außerhalb des Datenverzeichnisses bleiben unberührt |
| [`updateTicketStatus`](#updateticketstatus) | Aktualisiert nur den Status eines Tickets (für Kanban-Drag) |
| [`uploadTicketAttachment`](#uploadticketattachment) | Hängt eine Datei (Screenshot, PDF, …) an ein Ticket oder einen Kommentar |

## Einzelbeschreibungen

### addTicketComment

Fügt einen Kommentar zu einem Ticket hinzu

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ticket_id` | array | Ticket-ID |
| `comment` | array | Kommentar-Text |

**Nicht beschriebene Parameter:** `employee_id`, `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "addTicketComment",
  "ticket_id": 1,
  "comment": "Test-Kommentar"
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 297</sub>

### deleteRequirementSpec

Löscht ein Pflichtenheft und alle zugehörigen Daten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Pflichtenheft-ID |

**Nicht beschriebene Parameter:** `item`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "deleteRequirementSpec",
  "id": 999
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 185</sub>

### deleteRequirementSpecItem

Löscht eine Pflichtenheft-Position

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Position-ID |

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "deleteRequirementSpecItem",
  "id": 999
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 277</sub>

### deleteTicketAttachment

Löscht einen Anhang

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Anhang-ID |

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "deleteTicketAttachment",
  "id": 999
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 475</sub>

### deleteTicketComment

Löscht einen Kommentar samt seiner Anhänge

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Kommentar-ID |

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "deleteTicketComment",
  "id": 999
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 324</sub>

### deleteTicketLabel

Löscht ein Label

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Label-ID |

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "deleteTicketLabel",
  "id": 999
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 542</sub>

### deleteTickets

Löscht ein oder mehrere Tickets mit allen Kommentaren, Labels und Anhängen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | array | Ticket-IDs |

**Nicht beschriebene Parameter:** `comment`, `ticket_id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "deleteTickets",
  "ids": [
    999
  ]
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 264</sub>

### getRequirementSpec

Lädt ein einzelnes Pflichtenheft mit allen Positionen als Baum

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Pflichtenheft-ID |

**Nicht beschriebene Parameter:** `spec`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getRequirementSpec",
  "id": 1
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 49</sub>

### getRequirementSpecMasterData

Lädt Pflichtenheft-Stammdaten (Typen, Status, Komplexitäten, Risiken)

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getRequirementSpecMasterData"
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 295</sub>

### getRequirementSpecs

Lädt alle Pflichtenhefte mit Kunden- und Projektinfo

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getRequirementSpecs"
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 9</sub>

### getTicket

Lädt ein einzelnes Ticket mit Kommentaren, Labels und Anhängen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Ticket-ID |

**Nicht beschriebene Parameter:** `ticket`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getTicket",
  "id": 1
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 72</sub>

### getTicketAttachment

Liefert einen Anhang zum Anzeigen (Bilder, PDF) oder Herunterladen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Anhang-ID |
| `download` | int | 1 = als Download statt zur Anzeige |

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getTicketAttachment",
  "id": 1
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 441</sub>

### getTicketLabels

Lädt alle Labels

**Nicht beschriebene Parameter:** `label`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getTicketLabels"
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 492</sub>

### getTicketMasterData

Lädt Stammdaten für Ticket-Formulare (Mitarbeiter, Projekte, Pflichtenhefte)

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getTicketMasterData"
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 554</sub>

### getTickets

Lädt alle Tickets mit Filtern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `status` | array | (optional) Status-Filter |
| `priority` | array | (optional) Prioritäts-Filter |
| `project_id` | array | (optional) Projekt-Filter |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "getTickets"
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 12</sub>

### saveRequirementSpec

Speichert ein Pflichtenheft (neu oder bestehend)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `spec` | array | Pflichtenheft-Daten |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "saveRequirementSpec",
  "spec": {
    "title": "Test-Pflichtenheft",
    "type_id": 1,
    "status_id": 1
  }
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 109</sub>

### saveRequirementSpecItem

Speichert eine Pflichtenheft-Position (Abschnitt oder Funktionsblock)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `item` | array | Position-Daten |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "saveRequirementSpecItem",
  "item": {
    "requirement_spec_id": 1,
    "item_type": "section",
    "title": "Test-Abschnitt",
    "position": 1,
    "fb_number": "A01"
  }
}
```

<sub>Quelle: `backend/api/project_management/requirement_specs.php`, Zeile 206</sub>

### saveTicket

Speichert ein Ticket (neu oder bestehend)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ticket` | array | Ticket-Daten |

**Nicht beschriebene Parameter:** `id`, `status`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "saveTicket",
  "ticket": {
    "title": "Test-Ticket",
    "ticket_type": "task",
    "priority": "medium"
  }
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 128</sub>

### saveTicketLabel

Speichert ein Label (neu oder bestehend)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `label` | array | Label-Daten |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "saveTicketLabel",
  "label": {
    "name": "Frontend",
    "color": "#4CAF50"
  }
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 504</sub>

### ticketAttachmentDir

Verzeichnis der Anhänge eines Tickets, relativ zum Datenverzeichnis

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 343</sub>

### ticketAttachmentDirRemove

Entfernt das Anhang-Verzeichnis eines gelöschten Tickets

**Nicht beschriebene Parameter:** `comment_id`, `file_base64`, `filename`, `ticket_id`

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 357</sub>

### ticketAttachmentFileRemove

Entfernt eine abgelegte Datei; Pfade außerhalb des Datenverzeichnisses bleiben unberührt

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 348</sub>

### updateTicketStatus

Aktualisiert nur den Status eines Tickets (für Kanban-Drag)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Ticket-ID |
| `status` | array | Neuer Status |

**Nicht beschriebene Parameter:** `ids`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "updateTicketStatus",
  "id": 1,
  "status": "in_progress"
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 232</sub>

### uploadTicketAttachment

Hängt eine Datei (Screenshot, PDF, …) an ein Ticket oder einen Kommentar

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ticket_id` | int | Ticket-ID |
| `comment_id` | int | Kommentar-ID (optional, sonst hängt die Datei am Ticket) |
| `filename` | string | Original-Dateiname |
| `file_base64` | string | Dateiinhalt Base64-kodiert |

**Nicht beschriebene Parameter:** `download`, `id`

Beispiel (`POST /api/project_management/`):

```json
{
  "action": "uploadTicketAttachment",
  "ticket_id": 1,
  "filename": "test.txt",
  "file_base64": "SGFsbG8="
}
```

<sub>Quelle: `backend/api/project_management/tickets.php`, Zeile 375</sub>
