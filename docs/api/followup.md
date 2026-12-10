<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul followup

Endpunkt: `POST /api/followup/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

12 Funktionen: 12 Aktionen (12 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`createFollowUp`](#createfollowup) | Erstellt eine neue Wiedervorlage |
| [`debugAR`](#debugar) | Debug: Testet die AR-Tabelle |
| [`deleteFollowUp`](#deletefollowup) | Löscht eine Wiedervorlage |
| [`getEmployeeIdForFollowUp`](#getemployeeidforfollowup) | Hilfsfunktion: Employee-ID aus Login holen |
| [`getEmployeesForFollowUp`](#getemployeesforfollowup) | Lädt alle Mitarbeiter für Dropdown |
| [`getFollowUp`](#getfollowup) | Lädt eine einzelne Wiedervorlage |
| [`getFollowUpDashboard`](#getfollowupdashboard) | Lädt Dashboard-Daten (gruppiert nach Priorität) |
| [`getFollowUps`](#getfollowups) | Lädt alle Wiedervorlagen für den aktuellen Mitarbeiter |
| [`markFollowUpDone`](#markfollowupdone) | Markiert Wiedervorlage als erledigt |
| [`markFollowUpUndone`](#markfollowupundone) | Öffnet Wiedervorlage wieder |
| [`searchForLink`](#searchforlink) | Sucht nach Verknüpfungen (Kunden, Lieferanten, Belege) für den Wiedervorlage-Dialog |
| [`updateFollowUp`](#updatefollowup) | Aktualisiert eine Wiedervorlage |

## Einzelbeschreibungen

### createFollowUp

Erstellt eine neue Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit followUpDate, subject, body, transId, transType, transInfo, assignedEmployees |

**Nicht beschriebene Parameter:** `assignedEmployees`, `body`, `followUpDate`, `id`, `subject`, `transId`, `transInfo`, `transType`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "createFollowUp",
  "followUpDate": "2025-02-01",
  "subject": "Test Wiedervorlage"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 226</sub>

### debugAR

Debug: Testet die AR-Tabelle

Beispiel (`POST /api/followup/`):

```json
{
  "action": "debugAR"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 591</sub>

### deleteFollowUp

Löscht eine Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "deleteFollowUp",
  "id": 1
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 431</sub>

### getEmployeeIdForFollowUp

Hilfsfunktion: Employee-ID aus Login holen

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 616</sub>

### getEmployeesForFollowUp

Lädt alle Mitarbeiter für Dropdown

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Keine Parameter |

Beispiel (`POST /api/followup/`):

```json
{
  "action": "getEmployeesForFollowUp"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 472</sub>

### getFollowUp

Lädt eine einzelne Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "getFollowUp",
  "id": 1
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 99</sub>

### getFollowUpDashboard

Lädt Dashboard-Daten (gruppiert nach Priorität)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Keine Parameter erforderlich |

Beispiel (`POST /api/followup/`):

```json
{
  "action": "getFollowUpDashboard"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 159</sub>

### getFollowUps

Lädt alle Wiedervorlagen für den aktuellen Mitarbeiter

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Filter-Optionen (showDone, fromDate, toDate) |

**Nicht beschriebene Parameter:** `fromDate`, `showDone`, `toDate`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "getFollowUps"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 13</sub>

### markFollowUpDone

Markiert Wiedervorlage als erledigt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "markFollowUpDone",
  "id": 1
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 382</sub>

### markFollowUpUndone

Öffnet Wiedervorlage wieder

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "markFollowUpUndone",
  "id": 1
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 412</sub>

### searchForLink

Sucht nach Verknüpfungen (Kunden, Lieferanten, Belege) für den Wiedervorlage-Dialog

Der Suchbegriff geht nur als Parameter in die Abfrage. Die Belegart in oe kennt das
neue kivitendo-Schema als record_type, das alte (z. B. Mandant vermietung) als
quotation. Beide Spalten stehen deshalb unqualifiziert in der Abfrage: Fehlt eine in
oe, löst PostgreSQL den Namen über die Rückfall-Zeile schema_fallback (NULL) auf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit type (customer, vendor, sales_order, credit_note …), query (Suchbegriff), limit |

**Nicht beschriebene Parameter:** `limit`, `query`, `type`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "searchForLink",
  "type": "customer",
  "query": "Ronny"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 504</sub>

### updateFollowUp

Aktualisiert eine Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id, followUpDate, subject, body, assignedEmployees |

**Nicht beschriebene Parameter:** `assignedEmployees`, `body`, `followUpDate`, `id`, `subject`, `transId`, `transInfo`, `transType`

Beispiel (`POST /api/followup/`):

```json
{
  "action": "updateFollowUp",
  "id": 1,
  "followUpDate": "2025-02-15",
  "subject": "Geändert"
}
```

<sub>Quelle: `backend/api/followup/followup.php`, Zeile 305</sub>
