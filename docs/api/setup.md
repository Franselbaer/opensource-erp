<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul setup

Endpunkt: `POST /api/setup/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

20 Funktionen: 17 Aktionen (17 beschrieben) und 3 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`createSettingsIni`](#createsettingsini) | Erstellt die settings.ini |
| [`findK7oConf`](#findk7oconf) | Findet die kivitendo.conf Datei im /var/www/ Verzeichnis |
| [`getDefaults`](#getdefaults) | Action: getDefaults |
| [`getK7oConfig`](#getk7oconfig) | Holt die Config aus kivitendo.conf [authentication/database] Sektion |
| [`getSetupDefaults`](#getsetupdefaults) | Holt Setup-Defaults aus kivitendo.conf mit Fallback zu App-Defaults |
| [`install`](#install) | Action: install |
| [`mapK7oConfigToSetup`](#mapk7oconfigtosetup) | Mappt kivitendo.conf Felder zu Setup-Feldnamen |
| [`parseK7oConf`](#parsek7oconf) | Parst die kivitendo.conf und extrahiert relevante Sektionen |
| [`probe`](#probe) | Action: probe |
| [`save`](#save) | Action: save |
| [`setupEnc`](#setupenc) | Verschlüsselt ein Passwort |
| [`setupInstall`](#setupinstall) | Führt die Installation durch (gemeinsam für Assistent und Kommandozeile) |
| [`setupVerifyAdmin`](#setupverifyadmin) | Prueft die im Assistenten eingegebenen Administrator-Zugangsdaten gegen die Auth-Datenbank |
| [`status`](#status) | Action: status |
| [`test`](#test) | Action: test |
| [`testDatabaseConnection`](#testdatabaseconnection) | Testet die Datenbankverbindung |
| [`validateSetupData`](#validatesetupdata) | Validiert die Setup-Daten |

## Einzelbeschreibungen

### createSettingsIni

Erstellt die settings.ini

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Setup-Daten |

**Nicht beschriebene Parameter:** `auth_db`, `auth_pass`, `auth_user`, `host`, `port`, `templates_dir`

**Rückgabe:** bool Erfolg

**Fehler:** Exception bei Schreibfehlern

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 296</sub>

### findK7oConf

Findet die kivitendo.conf Datei im /var/www/ Verzeichnis
Sucht zuerst in /var/www/kivitendo-erp/config/, dann in allen anderen

**Rückgabe:** string|null Pfad zur kivitendo.conf oder null wenn nicht gefunden

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 50</sub>

### getDefaults

Action: getDefaults

Holt Setup-Defaults aus kivitendo.conf (falls vorhanden) mit Fallback zu App-Defaults

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten (nicht verwendet) |

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 354</sub>

### getK7oConfig

Holt die Config aus kivitendo.conf [authentication/database] Sektion
Falls nicht gefunden, wird ein leeres Array zurückgegeben

**Rückgabe:** array Assoziatives Array mit den Konfigurationswerten

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 132</sub>

### getSetupDefaults

Holt Setup-Defaults aus kivitendo.conf mit Fallback zu App-Defaults

**Rückgabe:** array Setup-Defaults

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 178</sub>

### install

Action: install

Komplett-Installation aus dem Assistenten: Auth-DB anlegen oder übernehmen,
Administrator, erste Firma, settings.ini. Nur solange noch keine settings.ini
existiert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `data` | array | Parameter wie bei setupInstall() |

Beispiel (`POST /api/setup/`):

```json
{
  "action": "install",
  "data": {
    "host": "localhost",
    "port": 5432,
    "user": "postgres",
    "pass": "",
    "auth_db": "oserp_auth",
    "auth_mode": "new",
    "admin_login": "admin",
    "admin_password": "admin",
    "admin_name": "Administrator",
    "company_create": true,
    "company_name": "Meine Firma",
    "company_db": "meine_firma",
    "company_skr": "skr03"
  }
}
```

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 756</sub>

### mapK7oConfigToSetup

Mappt kivitendo.conf Felder zu Setup-Feldnamen

kivitendo.conf hat: host, port, db, user, password (aus [authentication/database])
                    templates (aus [paths])
Setup erwartet: host, port, auth_db, auth_user, auth_pass, templates_dir

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$config` | array | Config aus kivitendo.conf |

**Rückgabe:** array Gemappte Config für Setup

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 158</sub>

### parseK7oConf

Parst die kivitendo.conf und extrahiert relevante Sektionen

Liest [authentication/database] und [paths] Sektion.
Keys aus [paths] werden mit 'paths_' prefixed um Konflikte zu vermeiden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$confFile` | string | Pfad zur kivitendo.conf Datei |

**Rückgabe:** array Assoziatives Array mit den Konfigurationswerten

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 90</sub>

### probe

Action: probe

Verbindet sich mit den angegebenen Zugangsdaten zum Server und meldet, was
es dort gibt: Rechte der Rolle, alle Datenbanken mit Einordnung (Auth-DB,
Firmen-DB, sonstiges). Damit kann der Assistent vorschlagen statt fragen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `host` | string | Host |
| `port` | int | Port |
| `user` | string | Rolle |
| `pass` | string | Passwort |

**Nicht beschriebene Parameter:** `use_stored_credentials`

Beispiel (`POST /api/setup/`):

```json
{
  "action": "probe",
  "host": "localhost",
  "port": 5432,
  "user": "postgres",
  "pass": ""
}
```

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 504</sub>

### save

Action: save

Speichert die Konfiguration und erstellt settings.ini

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit 'data' Array |

**Nicht beschriebene Parameter:** `data`

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 410</sub>

### setupEnc

Verschlüsselt ein Passwort

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$s` | string | String zum Verschlüsseln |

**Rückgabe:** string Verschlüsselter String (Base64)

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 209</sub>

### setupInstall

Führt die Installation durch (gemeinsam für Assistent und Kommandozeile)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$p` | array | Parameter:<br>  host, port, user, pass          Serverzugang (Rolle braucht CREATEDB für neue DBs)<br>  auth_db                         Name der Auth-Datenbank<br>  auth_mode                       'new' (anlegen) oder 'existing' (vorhandene nutzen)<br>  admin_login, admin_password, admin_name, admin_email   Erster Administrator (optional bei existing)<br>  company_create (bool), company_name, company_db, company_skr, company_default<br>  write_settings (bool)           settings.ini schreiben (Standard: true) |

**Nicht beschriebene Parameter:** `data`

**Rückgabe:** array Zusammenfassung {auth_db, auth_created, admin_user_id, client_id, warnings[], steps[]}

**Fehler:** Exception mit sprechender Meldung

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 568</sub>

### setupVerifyAdmin

Prueft die im Assistenten eingegebenen Administrator-Zugangsdaten gegen die Auth-Datenbank

Wird nur gebraucht, wenn schon Benutzer existieren — dann darf der Assistent nicht
mehr fuer jeden offenstehen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$p` | array | Parameter des Assistenten (admin_login, admin_password) |

**Rückgabe:** bool true, wenn der Zugang stimmt und der Benutzer administrieren darf

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 798</sub>

### status

Action: status

Sagt der Oberflaeche, was noch fehlt. Ohne Anmeldung erreichbar, solange die
Installation unvollstaendig ist (siehe setup/index.php) — es gibt dann noch
nichts zu schuetzen.

**Nicht beschriebene Parameter:** `host`, `pass`, `port`, `user`

Beispiel (`POST /api/setup/`):

```json
{
  "action": "status"
}
```

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 473</sub>

### test

Action: test

Testet die Datenbankverbindung

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit 'data' Array |

**Nicht beschriebene Parameter:** `data`

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 375</sub>

### testDatabaseConnection

Testet die Datenbankverbindung

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$host` | string | Host |
| `$port` | string | Port |
| `$dbname` | string | Datenbankname |
| `$user` | string | Benutzername |
| `$pass` | string | Passwort |

**Rückgabe:** array Ergebnis mit success, message und optional version

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 263</sub>

### validateSetupData

Validiert die Setup-Daten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Setup-Daten |

**Nicht beschriebene Parameter:** `auth_db`, `auth_pass`, `auth_user`, `host`, `port`

**Rückgabe:** array Array mit Fehlermeldungen (leer wenn valide)

<sub>Quelle: `backend/api/setup/setup.php`, Zeile 220</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `findKivitenDoConf` | Findet die kivitendo.conf Datei im /var/www/ Verzeichnis |
| `main` | Hauptfunktion |
| `parseKivitenDoConf` | Parst die kivitendo.conf und extrahiert die [authentication/database] Sektion |
