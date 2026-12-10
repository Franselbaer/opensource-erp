<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul chat

Endpunkt: `POST /api/chat/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

5 Funktionen: 5 Aktionen (5 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`deleteChatMessage`](#deletechatmessage) | Eigene Nachricht loeschen (Soft-Delete, bleibt fuer die Historie erhalten). |
| [`getChatMessages`](#getchatmessages) | Nachrichten einer Unterhaltung laden und dabei als gelesen markieren. |
| [`getChatOverview`](#getchatoverview) | Uebersicht: alle Unterhaltungen des Mitarbeiters (mit letzter Nachricht und |
| [`markChatRead`](#markchatread) | Unterhaltung als gelesen markieren (z. B. beim Schliessen des Chatfensters). |
| [`sendChatMessage`](#sendchatmessage) | Nachricht senden. Ohne conversation_id wird der 1:1-Chat mit to_employee_id |

## Einzelbeschreibungen

### deleteChatMessage

Eigene Nachricht loeschen (Soft-Delete, bleibt fuer die Historie erhalten).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Nachricht |
| `employee_id` | int | Angemeldeter Mitarbeiter (aus dem Store) |

Beispiel (`POST /api/chat/`):

```json
{
  "action": "deleteChatMessage",
  "id": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/chat/chat.php`, Zeile 332</sub>

### getChatMessages

Nachrichten einer Unterhaltung laden und dabei als gelesen markieren.

Das UPDATE steckt als CTE in derselben Abfrage: es dient gleichzeitig als
Berechtigungspruefung (wer nicht Teilnehmer ist, bekommt keine Zeile zurueck).
Der Trigger auf chat_participants meldet den neuen Lesestand per SSE an den
Absender (Gelesen-Haken) — ohne zusaetzlichen Call.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `conversation_id` | int | Unterhaltung |
| `employee_id` | int | Angemeldeter Mitarbeiter (aus dem Store) |
| `limit` | int | Maximale Anzahl Nachrichten (Standard 200, max 500) |

**Nicht beschriebene Parameter:** `message`, `to_employee_id`

Beispiel (`POST /api/chat/`):

```json
{
  "action": "getChatMessages",
  "conversation_id": 1,
  "employee_id": 1,
  "limit": 200
}
```

<sub>Quelle: `backend/api/chat/chat.php`, Zeile 106</sub>

### getChatOverview

Uebersicht: alle Unterhaltungen des Mitarbeiters (mit letzter Nachricht und
Ungelesen-Zaehler) plus die Kollegenliste fuer neue Chats — in einer Abfrage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Angemeldeter Mitarbeiter (aus dem Store) |

**Nicht beschriebene Parameter:** `conversation_id`, `limit`

Beispiel (`POST /api/chat/`):

```json
{
  "action": "getChatOverview",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/chat/chat.php`, Zeile 16</sub>

### markChatRead

Unterhaltung als gelesen markieren (z. B. beim Schliessen des Chatfensters).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `conversation_id` | int | Unterhaltung |
| `employee_id` | int | Angemeldeter Mitarbeiter (aus dem Store) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/chat/`):

```json
{
  "action": "markChatRead",
  "conversation_id": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/chat/chat.php`, Zeile 298</sub>

### sendChatMessage

Nachricht senden. Ohne conversation_id wird der 1:1-Chat mit to_employee_id
gesucht und bei Bedarf neu angelegt — alles in einer Abfrage.

Der INSERT-Trigger auf chat_messages feuert pg_notify('chat_message'); beim
Empfaenger oeffnet sich dadurch sofort das Chatfenster.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Absender (aus dem Store) |
| `to_employee_id` | int | Empfaenger — nur beim Start eines neuen Chats |
| `conversation_id` | int | Bestehende Unterhaltung (Antwort) |
| `message` | string | Nachrichtentext |

Beispiel (`POST /api/chat/`):

```json
{
  "action": "sendChatMessage",
  "employee_id": 1,
  "to_employee_id": 2,
  "message": "Hallo!"
}
```

<sub>Quelle: `backend/api/chat/chat.php`, Zeile 192</sub>
