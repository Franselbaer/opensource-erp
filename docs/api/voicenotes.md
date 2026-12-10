<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul voicenotes

Endpunkt: `POST /api/voicenotes/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

6 Funktionen: 6 Aktionen (6 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`addVoiceNote`](#addvoicenote) | Neue Notiz direkt vom PC (Tafel-Verwaltung) hinzufuegen — ohne Telegram/Whisper. |
| [`getRecentVoiceNotes`](#getrecentvoicenotes) | Letzte Sprachnotizen fuer die Anschlagtafel laden (neueste zuerst). |
| [`getVoiceNoteEmployees`](#getvoicenoteemployees) | Mitarbeiterliste fuer das "Von"-Dropdown der Tafel-Verwaltung. |
| [`hideVoiceNote`](#hidevoicenote) | Sprachnotiz ausblenden (Soft-Delete) — verschwindet von der Anschlagtafel. |
| [`reorderVoiceNotes`](#reordervoicenotes) | Reihenfolge der Anschlagtafel neu setzen (Drag & Drop von der PC-Tafel). |
| [`updateVoiceNote`](#updatevoicenote) | Notiztext korrigieren (Tafel-Verwaltung) — z.B. falsch verstandene Sprachnotizen. |

## Einzelbeschreibungen

### addVoiceNote

Neue Notiz direkt vom PC (Tafel-Verwaltung) hinzufuegen — ohne Telegram/Whisper.

Der INSERT-Trigger voice_notes_notify feuert pg_notify('voicenote_change') und
die Notiz erscheint dadurch automatisch live auf der Anschlagtafel (TV).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transcript` | string | Notiztext (Pflicht) |
| `sender_name` | string | Anzeigename des Absenders (Pflicht) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/voicenotes/`):

```json
{
  "action": "addVoiceNote",
  "transcript": "Kaffeemaschine ist defekt",
  "sender_name": "Ronny"
}
```

<sub>Quelle: `backend/api/voicenotes/voicenotes.php`, Zeile 112</sub>

### getRecentVoiceNotes

Letzte Sprachnotizen fuer die Anschlagtafel laden (neueste zuerst).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Maximale Anzahl (Standard 50, max 200) |

Beispiel (`POST /api/voicenotes/`):

```json
{
  "action": "getRecentVoiceNotes",
  "limit": 50
}
```

<sub>Quelle: `backend/api/voicenotes/voicenotes.php`, Zeile 11</sub>

### getVoiceNoteEmployees

Mitarbeiterliste fuer das "Von"-Dropdown der Tafel-Verwaltung.

**Nicht beschriebene Parameter:** `ids`

Beispiel (`POST /api/voicenotes/`):

```json
{
  "action": "getVoiceNoteEmployees"
}
```

<sub>Quelle: `backend/api/voicenotes/voicenotes.php`, Zeile 37</sub>

### hideVoiceNote

Sprachnotiz ausblenden (Soft-Delete) — verschwindet von der Anschlagtafel.

Meldet die Loeschung zusaetzlich per pg_notify('voicenote_change') live, damit
ein von hier (PC) geloeschter Eintrag auch auf der Anschlagtafel (TV) verschwindet.
Wiederherstellung nur per DB: UPDATE voice_notes SET hidden=false WHERE id=...

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Notiz-ID |

Beispiel (`POST /api/voicenotes/`):

```json
{
  "action": "hideVoiceNote",
  "id": 1
}
```

<sub>Quelle: `backend/api/voicenotes/voicenotes.php`, Zeile 192</sub>

### reorderVoiceNotes

Reihenfolge der Anschlagtafel neu setzen (Drag & Drop von der PC-Tafel).

Erhaelt die sichtbaren Notiz-IDs von oben nach unten. Die oberste bekommt den
hoechsten sort_order-Wert. Ein pg_notify('voicenote_change', 'reordered') sorgt
dafuer, dass die Anschlagtafel (TV) die Reihenfolge live uebernimmt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | int[] | Notiz-IDs in gewuenschter Reihenfolge (oben zuerst) |

**Nicht beschriebene Parameter:** `sender_name`, `transcript`

Beispiel (`POST /api/voicenotes/`):

```json
{
  "action": "reorderVoiceNotes",
  "ids": [
    3,
    1,
    2
  ]
}
```

<sub>Quelle: `backend/api/voicenotes/voicenotes.php`, Zeile 63</sub>

### updateVoiceNote

Notiztext korrigieren (Tafel-Verwaltung) — z.B. falsch verstandene Sprachnotizen.

Ein Ajax-Call, eine DB-Abfrage: UPDATE und pg_notify('voicenote_change', 'updated')
in einem Statement, die Anschlagtafel (TV) uebernimmt den Text live an Ort und Stelle.
Eine fehlgeschlagene Transkription gilt nach der Korrektur als erledigt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Notiz-ID |
| `transcript` | string | Neuer Notiztext (Pflicht) |

Beispiel (`POST /api/voicenotes/`):

```json
{
  "action": "updateVoiceNote",
  "id": 1,
  "transcript": "Kaffeemaschine ist repariert"
}
```

<sub>Quelle: `backend/api/voicenotes/voicenotes.php`, Zeile 146</sub>
