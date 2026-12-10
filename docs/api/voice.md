<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul voice

Endpunkt: `POST /api/voice/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

4 Funktionen: 3 Aktionen (3 beschrieben) und 1 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`getVoiceGlossary`](#getvoiceglossary) | Das aktuell gespeicherte Fachbegriffe-Glossar lesen. |
| [`learnWhisperTerms`](#learnwhisperterms) | Fachbegriffe lernen: baut aus den Stammdaten (Artikelbeschreibungen und — |
| [`transcribeAudio`](#transcribeaudio) | Audio (aus dem Browser aufgenommen) per lokalem Whisper-Dienst transkribieren. |

## Einzelbeschreibungen

### getVoiceGlossary

Das aktuell gespeicherte Fachbegriffe-Glossar lesen.

Beispiel (`POST /api/voice/`):

```json
{
  "action": "getVoiceGlossary"
}
```

<sub>Quelle: `backend/api/voice/voice.php`, Zeile 67</sub>

### learnWhisperTerms

Fachbegriffe lernen: baut aus den Stammdaten (Artikelbeschreibungen und —
falls vorhanden — den LxCars-Arbeitsanweisungen) ein kompaktes Domänen-Glossar
und speichert es unter defaults_oserp.whisper_glossary.

Whisper nutzt vom initial_prompt nur die letzten ~224 Tokens — deshalb wird das
Glossar bewusst kurz gehalten (die häufigsten/wichtigsten Begriffe zuerst).

Beispiel (`POST /api/voice/`):

```json
{
  "action": "learnWhisperTerms"
}
```

<sub>Quelle: `backend/api/voice/voice.php`, Zeile 81</sub>

### transcribeAudio

Audio (aus dem Browser aufgenommen) per lokalem Whisper-Dienst transkribieren.

Das Audio kommt Base64-kodiert im JSON-Body (api.call.php parst JSON), damit der
bestehende Action-Dispatcher unverändert genutzt werden kann. Der Whisper-Dienst
bekommt das gepflegte Fachbegriffe-Glossar als initial_prompt mit — das hebt die
Trefferquote bei Domänen-Vokabular (Kfz-Teile, Arbeitsschritte, Namen).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `audio` | string | Base64-kodierte Audio-Bytes (webm/opus vom MediaRecorder) |
| `lang` | string | Sprache: "de" (Standard) oder "auto" |

Beispiel (`POST /api/voice/`):

```json
{
  "action": "transcribeAudio",
  "audio": "",
  "lang": "de"
}
```

<sub>Quelle: `backend/api/voice/voice.php`, Zeile 30</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_voiceCfg` | Einen einzelnen defaults_oserp-Wert lesen (mit Fallback). |
