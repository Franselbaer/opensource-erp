<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul camera

Endpunkt: `POST /api/camera/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

50 Funktionen: 27 Aktionen (27 beschrieben) und 23 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`acknowledgeAllEvents`](#acknowledgeallevents) | Alle Events einer Kamera als gelesen markieren |
| [`acknowledgeEvent`](#acknowledgeevent) | Event bestätigen (acknowledged) |
| [`autoDiscoverCameras`](#autodiscovercameras) | Automatisch alle Kameras im Netzwerk finden und in die DB eintragen. |
| [`deleteCamera`](#deletecamera) | Kamera deaktivieren (Soft-Delete) |
| [`deleteRule`](#deleterule) | Regel löschen |
| [`deleteZone`](#deletezone) | Zone löschen |
| [`detectGo2rtc`](#detectgo2rtc) | go2rtc-Verbindung prüfen und URL in DB speichern. |
| [`getAnprCpuLoad`](#getanprcpuload) | CPU-Kernauslastung in Echtzeit ermitteln |
| [`getCameraConfig`](#getcameraconfig) | Kamera-Konfiguration laden (go2rtc-URL etc.) |
| [`getCameraMonitorStatus`](#getcameramonitorstatus) | Status des camera-monitor Daemon prüfen (läuft/gestoppt/nicht eingerichtet). |
| [`getCameras`](#getcameras) | Alle Kameras mit Zonen laden |
| [`getCameraStats`](#getcamerastats) | Dashboard-Statistiken |
| [`getEvents`](#getevents) | Events laden (mit Filter) |
| [`getGo2rtcStatus`](#getgo2rtcstatus) | go2rtc-Status abfragen (läuft/nicht erreichbar, Version, aktive Streams). |
| [`getHardwareInfo`](#gethardwareinfo) | Erkennt die verfügbare KI-Hardware und installierte Python-Pakete. |
| [`getRecordings`](#getrecordings) | Aufzeichnungen (Clips) eines Zeitraums für die Wiedergabe laden |
| [`getRules`](#getrules) | Alle Regeln laden |
| [`getSetupCmds`](#getsetupcmds) | go2rtc-Installationsbefehle generieren (Copy-Paste-ready). |
| [`installCameraMonitor`](#installcameramonitor) | camera-monitor als systemd-Dienst einrichten und starten. |
| [`installGo2rtc`](#installgo2rtc) | go2rtc-Binary herunterladen, Config anlegen und systemd-Dienst einrichten. |
| [`installPythonPackage`](#installpythonpackage) | Python-Paket installieren (openvino, pycoral, tflite-runtime, ultralytics) |
| [`restartCameraMonitor`](#restartcameramonitor) | camera-monitor Dienst neu starten. |
| [`saveCamera`](#savecamera) | Einzelne Kamera speichern (Upsert) |
| [`saveCameraRetention`](#savecameraretention) | Aufbewahrungsfrist für Snapshots und Clips speichern. |
| [`saveRule`](#saverule) | Regel speichern (Upsert) |
| [`saveZone`](#savezone) | Zone speichern (Upsert) |
| [`setFeatureService`](#setfeatureservice) | Feature-Dienst stoppen oder starten. |

## Einzelbeschreibungen

### acknowledgeAllEvents

Alle Events einer Kamera als gelesen markieren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `camera_id` | array | Kamera-ID |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "acknowledgeAllEvents",
  "camera_id": 1
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 585</sub>

### acknowledgeEvent

Event bestätigen (acknowledged)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Event-ID |
| `notes` | array | Optionale Notiz |

**Nicht beschriebene Parameter:** `camera_id`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "acknowledgeEvent",
  "id": 1
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 555</sub>

### autoDiscoverCameras

Automatisch alle Kameras im Netzwerk finden und in die DB eintragen.
Nutzt ONVIF WS-Discovery.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "autoDiscoverCameras"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1303</sub>

### deleteCamera

Kamera deaktivieren (Soft-Delete)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Kamera-ID |

**Nicht beschriebene Parameter:** `camera_id`, `color`, `name`, `zone_key`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "deleteCamera",
  "id": 1
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 314</sub>

### deleteRule

Regel löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Regel-ID |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "deleteRule",
  "id": 1
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 707</sub>

### deleteZone

Zone löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Zone-ID |

**Nicht beschriebene Parameter:** `acknowledged`, `camera_id`, `date_from`, `date_to`, `label`, `limit`, `offset`, `zone`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "deleteZone",
  "id": 1
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 378</sub>

### detectGo2rtc

go2rtc-Verbindung prüfen und URL in DB speichern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `url` | array | go2rtc-URL (z.B. http://localhost:1984) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "detectGo2rtc",
  "url": "http://localhost:1984"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1055</sub>

### getAnprCpuLoad

CPU-Kernauslastung in Echtzeit ermitteln

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getAnprCpuLoad"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1431</sub>

### getCameraConfig

Kamera-Konfiguration laden (go2rtc-URL etc.)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getCameraConfig"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 723</sub>

### getCameraMonitorStatus

Status des camera-monitor Daemon prüfen (läuft/gestoppt/nicht eingerichtet).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getCameraMonitorStatus"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1622</sub>

### getCameras

Alle Kameras mit Zonen laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

**Nicht beschriebene Parameter:** `cam_key`, `id`, `location`, `name`, `sort_order`, `stream_url`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getCameras"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 192</sub>

### getCameraStats

Dashboard-Statistiken

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

**Nicht beschriebene Parameter:** `retention_days`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getCameraStats"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 734</sub>

### getEvents

Events laden (mit Filter)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `camera_id` | array | Filter nach Kamera (optional) |
| `label` | array | Filter nach Objekttyp (optional) |
| `zone` | array | Filter nach Zone (optional) |
| `acknowledged` | array | Filter: true/false/all (optional, Standard: all) |
| `date_from` | array | Datum von (optional) |
| `date_to` | array | Datum bis (optional) |
| `limit` | array | Anzahl (optional, Standard: 50) |
| `offset` | array | Offset (optional, Standard: 0) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getEvents",
  "limit": 50
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 401</sub>

### getGo2rtcStatus

go2rtc-Status abfragen (läuft/nicht erreichbar, Version, aktive Streams).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

**Nicht beschriebene Parameter:** `url`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getGo2rtcStatus"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1001</sub>

### getHardwareInfo

Erkennt die verfügbare KI-Hardware und installierte Python-Pakete.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

**Nicht beschriebene Parameter:** `package`, `service`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getHardwareInfo"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1127</sub>

### getRecordings

Aufzeichnungen (Clips) eines Zeitraums für die Wiedergabe laden

Liefert je Kamera die Clips chronologisch. Ereignisse, deren Zeitspanne
vollständig in einem anderen Ereignis derselben Kamera liegt (mehrere
Objekte in derselben Szene), werden zu einem Eintrag zusammengefasst —
sonst liefe dieselbe Szene mehrfach hintereinander.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `date_from` | string | Beginn, Serverzeit (YYYY-MM-DD HH:MM) |
| `date_to` | string | Ende, Serverzeit (YYYY-MM-DD HH:MM) |
| `camera_id` | int | Nur diese Kamera (optional) |
| `label` | string | Nur dieser Objekttyp (optional) |

**Nicht beschriebene Parameter:** `id`, `notes`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getRecordings",
  "date_from": "2026-11-16 08:00",
  "date_to": "2026-11-16 14:00"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 471</sub>

### getRules

Alle Regeln laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

**Nicht beschriebene Parameter:** `action_config`, `active`, `camera_id`, `cooldown_seconds`, `days_of_week`, `id`, `labels`, `min_score`, `name`, `rule_action`, `time_from`, `time_to`, `zone_id`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getRules"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 617</sub>

### getSetupCmds

go2rtc-Installationsbefehle generieren (Copy-Paste-ready).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "getSetupCmds"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 798</sub>

### installCameraMonitor

camera-monitor als systemd-Dienst einrichten und starten.

Erstellt die Service-Datei anhand des Vorlagen-Templates, installiert sie
per sudo und startet den Dienst. Gibt manuelle Befehle zurück wenn sudo
nicht verfügbar ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "installCameraMonitor"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1668</sub>

### installGo2rtc

go2rtc-Binary herunterladen, Config anlegen und systemd-Dienst einrichten.

Ablauf:
  1. Architektur erkennen (amd64 / arm64 / arm)
  2. Binary von GitHub herunterladen → backend/services/go2rtc/go2rtc
  3. Config anlegen falls noch nicht vorhanden
  4. systemd-Service installieren und starten (braucht sudo)
  5. go2rtc-URL in DB speichern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter nötig) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "installGo2rtc"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 861</sub>

### installPythonPackage

Python-Paket installieren (openvino, pycoral, tflite-runtime, ultralytics)

Nur vordefinierte Pakete erlaubt (kein beliebiges exec).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `package` | array | Paketname |
| `service` | array | Für welchen Service: 'camera' oder 'anpr' |

**Nicht beschriebene Parameter:** `sudo_password`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "installPythonPackage",
  "package": "openvino",
  "service": "camera"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1148</sub>

### restartCameraMonitor

camera-monitor Dienst neu starten.

Benötigt sudo-Berechtigung — siehe backend/services/oserp-camera-sudoers

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter) |

**Nicht beschriebene Parameter:** `enabled`, `feature`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "restartCameraMonitor"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1771</sub>

### saveCamera

Einzelne Kamera speichern (Upsert)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Kamera-ID (leer = neu anlegen) |
| `name` | array | Anzeigename |
| `cam_key` | array | Eindeutiger Kamera-Schlüssel (Slug, z.B. lager_eingang) |
| `stream_url` | array | RTSP Stream-URL |
| `location` | array | Standort |
| `sort_order` | array | Sortierreihenfolge |

**Nicht beschriebene Parameter:** `analysis_fps`, `min_score`, `motion_threshold`, `post_record_secs`, `pre_record_secs`, `record_clips`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "saveCamera",
  "name": "Lager Eingang",
  "cam_key": "lager_eingang",
  "stream_url": "rtsp://admin:admin@192.168.1.100/av0_0",
  "location": "Halle 1",
  "sort_order": 0
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 243</sub>

### saveCameraRetention

Aufbewahrungsfrist für Snapshots und Clips speichern.

Der camera-monitor-Dienst löscht stündlich alle Medien, die älter sind,
und leert dabei snapshot_url/clip_url der Ereignisse. 0 = nie löschen.
Ohne gespeicherten Wert gelten 30 Tage (DEFAULT_RETENTION_DAYS im Dienst).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `retention_days` | int | Frist in Tagen (0 = unbegrenzt) |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "saveCameraRetention",
  "retention_days": 30
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 782</sub>

### saveRule

Regel speichern (Upsert)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Regel-ID (leer = neu) |
| `name` | array | Regelname |
| `camera_id` | array | Kamera-ID (optional) |
| `zone_id` | array | Zone-ID (optional) |
| `labels` | array | Objekttypen als Array (person, car, dog, cat, etc.) |
| `time_from` | array | Zeitfenster von (optional) |
| `time_to` | array | Zeitfenster bis (optional) |
| `days_of_week` | array | Wochentage als Array (0=So, 1=Mo, ..., 6=Sa) |
| `min_score` | array | Mindest-Score |
| `rule_action` | array | Aktionstyp (notify, whatsapp, email, log) — nicht 'action', das ist der Name der API-Funktion |
| `action_config` | array | JSON-Konfiguration |
| `active` | array | Aktiv |
| `cooldown_seconds` | array | Cooldown in Sekunden |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "saveRule",
  "name": "Lager nachts",
  "labels": [
    "person"
  ],
  "time_from": "22:00",
  "time_to": "06:00",
  "rule_action": "notify",
  "active": true,
  "cooldown_seconds": 300
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 654</sub>

### saveZone

Zone speichern (Upsert)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Zone-ID (leer = neu) |
| `camera_id` | array | Kamera-ID |
| `name` | array | Anzeigename |
| `zone_key` | array | Eindeutiger Zonenname (Slug) |
| `color` | array | Farbe (Hex) |

**Nicht beschriebene Parameter:** `coordinates`

Beispiel (`POST /api/camera/`):

```json
{
  "action": "saveZone",
  "camera_id": 1,
  "name": "Wareneingang",
  "zone_key": "wareneingang",
  "color": "#FF5722"
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 336</sub>

### setFeatureService

Feature-Dienst stoppen oder starten.

Wird aufgerufen wenn feature_anpr oder feature_nvr in der Config umgeschaltet wird.
Beim Deaktivieren werden die zugehörigen systemd-Dienste gestoppt.
Beim Aktivieren wird versucht, die Dienste zu starten.

Benötigt sudo-Berechtigung — siehe backend/services/oserp-camera-sudoers

| Parameter | Typ | Beschreibung |
|---|---|---|
| `feature` | string | 'anpr' oder 'nvr' |
| `enabled` | bool | true = starten, false = stoppen |

Beispiel (`POST /api/camera/`):

```json
{
  "action": "setFeatureService",
  "feature": "anpr",
  "enabled": false
}
```

<sub>Quelle: `backend/api/camera/camera.php`, Zeile 1793</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_featureUsedByOtherClients` | Prüft ob ein anderer Mandant das Feature noch eingeschaltet hat. |
| `_go2rtcPutStream` | Stream mit seinen Quellen bei go2rtc anmelden |
| `_go2rtcVideoCodecs` | Videoformate ermitteln, die eine Kamera liefert (go2rtc verbindet sich dafür kurz) |
| `_go2rtcYamlDropStream` | Eintrag eines Streams samt seiner Folgezeilen aus der go2rtc.yaml entfernen |
| `_go2rtcYamlSetStream` | Stream in die go2rtc.yaml schreiben (ersetzt einen vorhandenen Eintrag vollständig) |
| `_removeGo2rtc` | Kamera-Stream aus go2rtc entfernen. |
| `_slugify` | Kamera-Stream in go2rtc registrieren (oder aktualisieren). |
| `_streamFile` | Datei ausliefern – mit HTTP-Range-Unterstuetzung (fuer Video-Seeking). |

Ohne Beschreibung: `_checkRules`, `_detectCoral`, `_detectCpu`, `_detectGpu`, `_detectOpenVino`, `_detectPythonPackages`, `_detectRam`, `_executeRuleAction`, `_getCameraConfig`, `_go2rtcYamlRemoveStream`, `_pgArrayToPhp`, `_phpArrayToPg`, `_readProcStat`, `_sendWhatsAppAlert`, `_syncGo2rtc`
