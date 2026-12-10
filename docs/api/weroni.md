<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul weroni

Endpunkt: `POST /api/weroni/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

26 Funktionen: 11 Aktionen (11 beschrieben) und 15 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`answerWeroniQuestion`](#answerweroniquestion) | Beantwortet eine Rückfrage von Weroni. |
| [`clearWeroniConversation`](#clearweroniconversation) | Löscht den Konversationsverlauf einer Session. |
| [`confirmWeroniTask`](#confirmweronitask) | Bestätigt eine Aufgabe im Assistenten-Modus (pending_confirm → open). |
| [`getWeroniActions`](#getweroniactions) | Lädt Weronis Aktionsprotokoll. |
| [`getWeroniConversation`](#getweroniconversation) | Lädt den Konversationsverlauf einer Session. |
| [`getWeroniPendingCount`](#getweronipendingcount) | Gibt die Anzahl der offenen Rückfragen zurück (für Navbar-Badge). |
| [`getWeroniQuestions`](#getweroniquestions) | Lädt Weronis offene Rückfragen. |
| [`getWeroniTasks`](#getweronitasks) | Lädt Weronis offene Aufgaben. |
| [`rejectWeroniTask`](#rejectweronitask) | Lehnt eine Aufgabe im Assistenten-Modus ab (pending_confirm → cancelled). |
| [`weroniAnalyzeDocument`](#weronianalyzedocument) | Empfängt ein Dokument (Bild/PDF), analysiert es mit Claude Vision und leitet |
| [`weroniChat`](#weronichat) | Sendet eine Nachricht an Weroni und bekommt eine Antwort. |

## Einzelbeschreibungen

### answerWeroniQuestion

Beantwortet eine Rückfrage von Weroni.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `question_id` | int | Frage-ID |
| `answer` | string | Antwort |

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "answerWeroniQuestion",
  "question_id": 1,
  "answer": "Ja, mach das so"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 380</sub>

### clearWeroniConversation

Löscht den Konversationsverlauf einer Session.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | string | Session-ID |

**Nicht beschriebene Parameter:** `task_id`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "clearWeroniConversation",
  "session_id": "test-123"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 443</sub>

### confirmWeroniTask

Bestätigt eine Aufgabe im Assistenten-Modus (pending_confirm → open).
Falls auto_action gesetzt, wird die Aktion ausgeführt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `task_id` | int | Aufgaben-ID |

**Nicht beschriebene Parameter:** `reason`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "confirmWeroniTask",
  "task_id": 1
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 462</sub>

### getWeroniActions

Lädt Weronis Aktionsprotokoll.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Anzahl (Standard: 20) |

**Nicht beschriebene Parameter:** `session_id`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "getWeroniActions",
  "limit": 20
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 421</sub>

### getWeroniConversation

Lädt den Konversationsverlauf einer Session.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | string | Session-ID |

**Nicht beschriebene Parameter:** `include_done`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "getWeroniConversation",
  "session_id": "test-123"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 309</sub>

### getWeroniPendingCount

Gibt die Anzahl der offenen Rückfragen zurück (für Navbar-Badge).

**Nicht beschriebene Parameter:** `limit`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "getWeroniPendingCount"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 404</sub>

### getWeroniQuestions

Lädt Weronis offene Rückfragen.

**Nicht beschriebene Parameter:** `answer`, `question_id`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "getWeroniQuestions"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 358</sub>

### getWeroniTasks

Lädt Weronis offene Aufgaben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `include_done` | bool | Auch erledigte anzeigen |

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "getWeroniTasks",
  "include_done": false
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 330</sub>

### rejectWeroniTask

Lehnt eine Aufgabe im Assistenten-Modus ab (pending_confirm → cancelled).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `task_id` | int | Aufgaben-ID |
| `reason` | string | Grund (optional) |

**Nicht beschriebene Parameter:** `ai_model`, `file_base64`, `filename`, `message`, `mime_type`, `session_id`

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "rejectWeroniTask",
  "task_id": 1,
  "reason": "Nicht relevant"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 496</sub>

### weroniAnalyzeDocument

Empfängt ein Dokument (Bild/PDF), analysiert es mit Claude Vision und leitet
das Ergebnis an den normalen weroniChat weiter, damit Weroni entscheiden kann
wo es abgelegt wird.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `file_base64` | string | Base64-kodierter Dateiinhalt |
| `filename` | string | Original-Dateiname |
| `mime_type` | string | MIME-Typ (image/jpeg, image/png, application/pdf) |
| `session_id` | string | Chat-Session |
| `message` | string | Optionale Zusatznachricht vom Benutzer |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "weroniAnalyzeDocument",
  "filename": "rechnung.pdf",
  "mime_type": "application/pdf",
  "file_base64": "",
  "session_id": "test",
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 535</sub>

### weroniChat

Sendet eine Nachricht an Weroni und bekommt eine Antwort.
Weroni kann dabei Tools aufrufen (DB-Suche, Email senden, etc.)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `message` | string | Benutzernachricht |
| `session_id` | string | Session-ID für Konversationskontext |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/weroni/`):

```json
{
  "action": "weroniChat",
  "message": "Hast du neue Emails?",
  "session_id": "test-123",
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/weroni/weroni.php`, Zeile 20</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_callClaudeWithTools` | Ruft die Claude API mit Tool Use auf. |
| `_toolQueryDatabase` | Führt eine sichere SQL SELECT-Abfrage aus. |
| `_toolStoreDocument` | Speichert ein analysiertes Dokument im Kunden-/Lieferantenordner. |
| `_weroniClaudeErrorMessage` | Übersetzt einen HTTP-Fehler der Anthropic-API in eine verständliche |
| `executeWeroniTool` | Führt ein Tool aus und gibt das Ergebnis zurück. |
| `getWeroniToolDefinitions` | Gibt die Tool-Definitionen für Claude zurück. |

Ohne Beschreibung: `_logWeroniAction`, `_toolAskUser`, `_toolCreateCalendarEvent`, `_toolCreateOrder`, `_toolManageTask`, `_toolRecall`, `_toolRemember`, `_toolSendEmail`, `_toolSendWhatsapp`
