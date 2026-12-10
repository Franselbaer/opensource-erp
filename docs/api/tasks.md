<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul tasks

Endpunkt: `POST /api/tasks/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

10 Funktionen: 10 Aktionen (10 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`createTask`](#createtask) | Erstellt eine neue Wiedervorlage |
| [`deleteTask`](#deletetask) | Löscht eine Wiedervorlage |
| [`getEmployeeIdForTask`](#getemployeeidfortask) | Hilfsfunktion: Employee-ID aus Login holen |
| [`getEmployeesForTask`](#getemployeesfortask) | Lädt alle Mitarbeiter für Dropdown |
| [`getTask`](#gettask) | Lädt eine einzelne Wiedervorlage |
| [`getTaskDashboard`](#gettaskdashboard) | Lädt Dashboard-Daten (gruppiert nach Priorität) |
| [`getTasks`](#gettasks) | Lädt alle Wiedervorlagen für den aktuellen Mitarbeiter |
| [`markTaskDone`](#marktaskdone) | Markiert Wiedervorlage als erledigt |
| [`markTaskUndone`](#marktaskundone) | Öffnet Wiedervorlage wieder |
| [`updateTask`](#updatetask) | Aktualisiert eine Wiedervorlage |

## Einzelbeschreibungen

### createTask

Erstellt eine neue Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit taskDate, subject, body, transId, transType, transInfo, assignedEmployees |

**Nicht beschriebene Parameter:** `assignedEmployees`, `body`, `id`, `subject`, `taskDate`, `transId`, `transInfo`, `transType`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "createTask",
  "taskDate": "2025-02-01",
  "subject": "Test Wiedervorlage"
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 226</sub>

### deleteTask

Löscht eine Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "deleteTask",
  "id": 1
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 418</sub>

### getEmployeeIdForTask

Hilfsfunktion: Employee-ID aus Login holen

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 482</sub>

### getEmployeesForTask

Lädt alle Mitarbeiter für Dropdown

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Keine Parameter |

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "getEmployeesForTask"
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 459</sub>

### getTask

Lädt eine einzelne Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "getTask",
  "id": 1
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 99</sub>

### getTaskDashboard

Lädt Dashboard-Daten (gruppiert nach Priorität)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Keine Parameter erforderlich |

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "getTaskDashboard"
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 159</sub>

### getTasks

Lädt alle Wiedervorlagen für den aktuellen Mitarbeiter

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Filter-Optionen (showDone, fromDate, toDate) |

**Nicht beschriebene Parameter:** `fromDate`, `showDone`, `toDate`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "getTasks"
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 13</sub>

### markTaskDone

Markiert Wiedervorlage als erledigt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "markTaskDone",
  "id": 1
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 369</sub>

### markTaskUndone

Öffnet Wiedervorlage wieder

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "markTaskUndone",
  "id": 1
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 399</sub>

### updateTask

Aktualisiert eine Wiedervorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id, taskDate, subject, body, assignedEmployees |

**Nicht beschriebene Parameter:** `assignedEmployees`, `body`, `id`, `subject`, `taskDate`

Beispiel (`POST /api/tasks/`):

```json
{
  "action": "updateTask",
  "id": 1,
  "taskDate": "2025-02-15",
  "subject": "Geändert"
}
```

<sub>Quelle: `backend/api/tasks/tasks.php`, Zeile 305</sub>
