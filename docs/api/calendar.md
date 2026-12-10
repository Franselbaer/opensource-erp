<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul calendar

Endpunkt: `POST /api/calendar/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

31 Funktionen: 29 Aktionen (25 beschrieben) und 2 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`buildCalendarEventObject`](#buildcalendareventobject) | Baut ein einheitliches Event-Objekt für die API-Antwort. |
| [`calcRepeatEnd`](#calcrepeatend) | Berechnet repeat_end aus dtstart + count * interval. |
| [`createCalendarEvent`](#createcalendarevent) | Erstellt einen neuen Kalendertermin |
| [`deleteCalendarEvent`](#deletecalendarevent) | Löscht einen Kalendertermin |
| [`deleteEventCategory`](#deleteeventcategory) | Löscht eine Kategorie |
| [`expandCalendarRecurring`](#expandcalendarrecurring) | Expandiert ein wiederkehrendes Ereignis für den angegebenen Datumsbereich. |
| [`getCalendarEvent`](#getcalendarevent) | Lädt ein einzelnes Kalender-Event inkl. Wiederholungsfelder |
| [`getCalendarEvents`](#getcalendarevents) | Lädt Kalendertermine für einen Datumsbereich, expandiert Wiederholungen. |
| [`getEmployeeIdForCalendar`](#getemployeeidforcalendar) | Hilfsfunktion: Employee-ID aus Login holen |
| [`getEventCategories`](#geteventcategories) | Lädt alle Kalender-Kategorien |
| [`getMonthWorkload`](#getmonthworkload) | Liefert die LxCars-Auslastung (geplante Minuten je Bringetermin-Tag) für einen Monat. |
| [`getPublicHolidays`](#getpublicholidays) | Öffentliche Feiertage für den Firmenstandort laden. |
| [`importCalendarEvents`](#importcalendarevents) | Importiert Kalendertermine aus einer Datei (iCal, CSV oder TXT). |
| [`moveCalendarEvent`](#movecalendarevent) | Verschiebt/Resized einen Kalendertermin (Drag&Drop / Resize) |
| [`parseCsvEvents`](#parsecsvevents) | Parst CSV-Inhalt. Erkennt automatisch Trennzeichen, Header-Zeile und Spalten. |
| [`parseDateFlexible`](#parsedateflexible) | Erkennt und normalisiert gängige Datumsformate → Y-m-d 00:00:00. |
| [`parseICalEvents`](#parseicalevents) | Parst einen iCalendar-Inhalt und extrahiert alle VEVENT-Blöcke. |
| [`parseTxtEvents`](#parsetxtevents) | Parst TXT-Inhalt: jede Zeile "DATUM[Trennzeichen]Titel" → ein Termin. |
| [`resolveRecurrence`](#resolverecurrence) | Löst Wiederholungsfelder aus $data auf und gibt SQL-Fragmente zurück. |
| [`saveEventCategory`](#saveeventcategory) | Erstellt oder aktualisiert eine Kategorie |
| [`searchCalendarEvents`](#searchcalendarevents) | Sucht Kalender-Events über alle Zeiträume (gibt Basis-Events zurück, keine Expansion) |
| [`setWallDisplayFaktura`](#setwalldisplayfaktura) | Zeigt einen Beleg auf der Wandanzeige oder schaltet sie zurück auf den Kalender. |
| [`setWallDisplayView`](#setwalldisplayview) | Sendet einen Steuerbefehl an die Wandanzeige via pg_notify. |
| [`shiftDateByDays`](#shiftdatebydays) | Verschiebt ein Datum um $days Tage. |
| [`updateCalendarEvent`](#updatecalendarevent) | Aktualisiert einen Kalendertermin |

## Einzelbeschreibungen

### buildCalendarEventObject

Baut ein einheitliches Event-Objekt für die API-Antwort.
$dtstart/$dtend können von der Originaleintragung abweichen (Wiederholungs-Vorkommen).

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 153</sub>

### calcRepeatEnd

Berechnet repeat_end aus dtstart + count * interval.
Format: 'YYYY-MM-DD 23:59:00' (kompatibel mit altem System).

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 285</sub>

### createCalendarEvent

Erstellt einen neuen Kalendertermin

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit title, dtstart, dtend, allDay, description, location, etc. |

**Nicht beschriebene Parameter:** `allDay`, `category_id`, `color`, `cvp_id`, `cvp_name`, `cvp_type`, `description`, `dtend`, `dtstart`, `id`, `location`, `order_id`, `prio`, `title`, `visibility`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "createCalendarEvent",
  "title": "Test",
  "dtstart": "2026-02-20 10:00:00",
  "dtend": "2026-02-20 11:00:00"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 493</sub>

### deleteCalendarEvent

Löscht einen Kalendertermin

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "deleteCalendarEvent",
  "id": 1
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 660</sub>

### deleteEventCategory

Löscht eine Kategorie

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "deleteEventCategory",
  "id": 1
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 118</sub>

### expandCalendarRecurring

Expandiert ein wiederkehrendes Ereignis für den angegebenen Datumsbereich.
Gibt ein Array von ['start' =&gt; ..., 'end' =&gt; ...] zurück.

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 235</sub>

### getCalendarEvent

Lädt ein einzelnes Kalender-Event inkl. Wiederholungsfelder

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "getCalendarEvent",
  "id": 1
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 455</sub>

### getCalendarEvents

Lädt Kalendertermine für einen Datumsbereich, expandiert Wiederholungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit startDate, endDate |

**Nicht beschriebene Parameter:** `endDate`, `query`, `startDate`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "getCalendarEvents",
  "startDate": "2026-01-01",
  "endDate": "2026-02-01"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 302</sub>

### getEmployeeIdForCalendar

Hilfsfunktion: Employee-ID aus Login holen

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 8</sub>

### getEventCategories

Lädt alle Kalender-Kategorien

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "getEventCategories"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 23</sub>

### getMonthWorkload

Liefert die LxCars-Auslastung (geplante Minuten je Bringetermin-Tag) für einen Monat.
Nur sinnvoll wenn LxCars aktiviert ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `startDate` | string | Beginn des Bereichs (YYYY-MM-DD) |
| `endDate` | string | Ende des Bereichs (YYYY-MM-DD) |

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "getMonthWorkload",
  "startDate": "2026-05-01",
  "endDate": "2026-05-31"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 1230</sub>

### getPublicHolidays

Öffentliche Feiertage für den Firmenstandort laden.
Nutzt nager.date API, gecacht in defaults_oserp pro Jahr und Region.
Für Deutschland wird das Bundesland anhand der Firmen-PLZ ermittelt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Kalenderjahr (optional, default: aktuelles Jahr) |

**Nicht beschriebene Parameter:** `startDate`, `view`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "getPublicHolidays",
  "year": 2026
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 796</sub>

### importCalendarEvents

Importiert Kalendertermine aus einer Datei (iCal, CSV oder TXT).
preview=true liefert nur die geparsten Termine zurück (kein Speichern).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `content` | string | Dateiinhalt (UTF-8 Text) |
| `format` | string | ical \| csv \| txt \| auto |
| `offset_days` | int | Tage verschieben (negativ = früher) |
| `category_id` | int | Zielkategorie (optional) |
| `color` | string | Farbe für alle importierten Termine (optional) |
| `visibility` | int | -1=alle, 0=privat |
| `preview` | bool | true = nur Vorschau, kein Speichern |

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "importCalendarEvents",
  "content": "BEGIN:VCALENDAR\r\nBEGIN:VEVENT\r\nSUMMARY:Restmüll\r\nDTSTART;VALUE=DATE:20260615\r\nEND:VEVENT\r\nEND:VCALENDAR",
  "format": "ical",
  "offset_days": -1,
  "preview": true
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 960</sub>

### moveCalendarEvent

Verschiebt/Resized einen Kalendertermin (Drag&Drop / Resize)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id, dtstart, dtend, allDay |

**Nicht beschriebene Parameter:** `allDay`, `dtend`, `dtstart`, `id`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "moveCalendarEvent",
  "id": 1,
  "dtstart": "2026-02-21 10:00:00",
  "dtend": "2026-02-21 11:00:00"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 684</sub>

### parseCsvEvents

Parst CSV-Inhalt. Erkennt automatisch Trennzeichen, Header-Zeile und Spalten.

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 1132</sub>

### parseDateFlexible

Erkennt und normalisiert gängige Datumsformate → Y-m-d 00:00:00.

**Nicht beschriebene Parameter:** `endDate`, `startDate`

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 1208</sub>

### parseICalEvents

Parst einen iCalendar-Inhalt und extrahiert alle VEVENT-Blöcke.

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 1066</sub>

### parseTxtEvents

Parst TXT-Inhalt: jede Zeile "DATUM[Trennzeichen]Titel" → ein Termin.

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 1181</sub>

### resolveRecurrence

Löst Wiederholungsfelder aus $data auf und gibt SQL-Fragmente zurück.
Kompatibel mit dem alten Kalender: repeat_end = dtstart + count * interval (23:59:00).

**Nicht beschriebene Parameter:** `count`, `dtstart`, `freq`, `interval`, `recur_interval`, `repeat_end`

**Rückgabe:** array [$freq, $interval, $count, $repeatEnd] — jeweils SQL-Fragments (NULL oder quoted)

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 622</sub>

### saveEventCategory

Erstellt oder aktualisiert eine Kategorie

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit label, color, cat_order, optional id (für Update) |

**Nicht beschriebene Parameter:** `cat_order`, `color`, `id`, `label`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "saveEventCategory",
  "label": "Test",
  "color": "#FF0000"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 49</sub>

### searchCalendarEvents

Sucht Kalender-Events über alle Zeiträume (gibt Basis-Events zurück, keine Expansion)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (min. 2 Zeichen) |

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "searchCalendarEvents",
  "query": "Geburtstag"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 387</sub>

### setWallDisplayFaktura

Zeigt einen Beleg auf der Wandanzeige oder schaltet sie zurück auf den Kalender.

Bewusst ohne die Beschränkung auf "wall_display_controllers": Das ist eine
ausdrückliche Handlung des Benutzers in der Faktura, keine Nebenwirkung
des Kalender-Blätterns. Ohne fakturaId geht die Anzeige zurück zum Kalender.
Mit page ('next'/'prev') blättert die Anzeige bei langen Belegen weiter.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaType` | string\|null | order \| invoice \| quotation … |
| `fakturaId` | int\|null | ID des Belegs, leer = Kalender anzeigen |
| `page` | string\|null | 'next' \| 'prev' zum Blättern |

**Nicht beschriebene Parameter:** `category_id`, `color`, `content`, `format`, `offset_days`, `preview`, `visibility`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "setWallDisplayFaktura",
  "fakturaType": "order",
  "fakturaId": 1
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 921</sub>

### setWallDisplayView

Sendet einen Steuerbefehl an die Wandanzeige via pg_notify.
Nur für User erlaubt die in der Config "wall_display_controllers" stehen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `view` | string | FullCalendar-View-Name (z.B. dayGridMonth) |
| `startDate` | string | ISO-Datum des Bereichsanfangs |

**Nicht beschriebene Parameter:** `fakturaId`, `fakturaType`, `page`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "setWallDisplayView",
  "view": "dayGridMonth",
  "startDate": "2026-05-01"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 879</sub>

### shiftDateByDays

Verschiebt ein Datum um $days Tage.

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 1053</sub>

### updateCalendarEvent

Aktualisiert einen Kalendertermin

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit id und beliebigen Feldern |

**Nicht beschriebene Parameter:** `allDay`, `category_id`, `color`, `cvp_id`, `cvp_name`, `cvp_type`, `description`, `dtend`, `dtstart`, `id`, `location`, `order_id`, `prio`, `title`, `visibility`

Beispiel (`POST /api/calendar/`):

```json
{
  "action": "updateCalendarEvent",
  "id": 1,
  "title": "Geändert"
}
```

<sub>Quelle: `backend/api/calendar/calendar.php`, Zeile 559</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`mapBundeslandToCode`, `mapCountryToISO`, `parseICalDate`, `unescapeICalText`

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_calendarIsPlannerBlock` | Gehört der Termin zum Werkstattplaner (LxCars)? Solche Planungsblöcke werden |
| `_calendarRejectPlannerBlock` | Sendet die Ablehnung für einen Planungsblock des Werkstattplaners. |
