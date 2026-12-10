<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul /api/ (root)

Anmeldung, Sitzung, Mandanten und Benutzerkonfiguration (Endpunkt `/api/`)

Endpunkt: `POST /api/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

54 Funktionen: 37 Aktionen (37 beschrieben) und 17 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`backgroundServicesDisabled`](#backgroundservicesdisabled) | Prüft, ob für diese Mandanten-DB alle Hintergrunddienste gesperrt sind |
| [`canUserCreateCompany`](#canusercreatecompany) | Prüft ob der aktuelle Benutzer neue Firmen anlegen darf (= Systemadministrator) |
| [`clientIp`](#clientip) | Ermittelt die IP-Adresse des Aufrufers (fuer Rate-Limiting) |
| [`companyDbMissing`](#companydbmissing) | Prüft, ob ein Verbindungsfehler daher kommt, dass die Datenbank der Firma fehlt |
| [`connectPDO`](#connectpdo) | Stellt eine Verbindung zur Datenbank her und gibt das PDO-Objekt zurück |
| [`create_pbkdf2_hash`](#create_pbkdf2_hash) | Hash password using PBKDF2 - exact port from Perl PBKDF2::Tiny |
| [`dbFriendlyError`](#dbfriendlyerror) | Übersetzt technische PostgreSQL-Fehler in verständliche Meldungen. |
| [`debugLog`](#debuglog) | Schreibt eine Debug-Nachricht in die Logdatei, abhängig vom gesetzten DLOG_LEVEL |
| [`debugPdoParams`](#debugpdoparams) | Schreibt die Parameterliste eines PDOStatement in die Logdatei |
| [`debugQuery`](#debugquery) | Gibt eine Debug-Query in die Log-Datei aus |
| [`debugVar`](#debugvar) | Schreibt ein var_dump in die Logdatei |
| [`existingTables`](#existingtables) | Filtert eine Tabellenliste auf die in dieser Firmen-DB vorhandenen Tabellen |
| [`generate_password_hash`](#generate_password_hash) | Generiert einen neuen Password-Hash für einen Benutzer |
| [`getAuthUserData`](#getauthuserdata) | Lädt die Benutzerkonfiguration aus der auth-Datenbank |
| [`getClients`](#getclients) | Lädt die Liste aller verfügbaren Mandanten |
| [`getGitHashes`](#getgithashes) | Gibt die Git-Commit-Hashes des lokalen und Remote-Repos zurück |
| [`hash_password`](#hash_password) | Hasht ein Passwort mit dem angegebenen Algorithmus |
| [`iniBytes`](#inibytes) | php.ini-Größenangabe ("8M", "64M", "1G", "524288") in Bytes umrechnen |
| [`interpolateQuery`](#interpolatequery) | Beispiel 1: Mit named parameters |
| [`isApiAction`](#isapiaction) | Prueft, ob $name eine im Projektcode definierte API-Funktion ist. |
| [`isLoginInAuthGroups`](#islogininauthgroups) | Ist der angemeldete Benutzer (Login aus der Sitzung) Mitglied mindestens einer |
| [`isSystemAdmin`](#issystemadmin) | Prüft ob der Benutzer Systemadministrator ist (Benutzer, Gruppen, Firmen verwalten) |
| [`login`](#login) | Authentifiziert einen Benutzer und erstellt eine Session |
| [`loginAttemptsEnabled`](#loginattemptsenabled) | Prueft, ob die Tabelle auth.login_attempts existiert |
| [`loginRateLimited`](#loginratelimited) | Prueft, ob fuer diesen Login-Namen oder diese IP zu viele Fehlversuche |
| [`logout`](#logout) | Beendet die aktuelle Session |
| [`nextFreeNumber`](#nextfreenumber) | Ermittelt die nächste freie Nummer aus dem Nummernkreis. |
| [`parse_password_hash`](#parse_password_hash) | Extrahiert Algorithmus und Hash-Teil aus einem gespeicherten Hash |
| [`phpLimitFix`](#phplimitfix) | Befehl, der post_max_size und upload_max_filesize dieser PHP-Instanz anhebt |
| [`recordLoginAttempt`](#recordloginattempt) | Protokolliert einen Anmeldeversuch. Bei Erfolg werden die offenen |
| [`requireSystemAdmin`](#requiresystemadmin) | Bricht mit NO_PERMISSION ab, wenn der angemeldete Benutzer kein Systemadministrator ist |
| [`restoreSession`](#restoresession) | Stellt eine bestehende Session wieder her |
| [`resultInfo`](#resultinfo) | Gibt eine JSON-kodierte Antwort zurück |
| [`rightsGroupChangeDenied`](#rightsgroupchangedenied) | Schützt die Gruppen der Firmenkonfiguration, an denen Rechte hängen |
| [`switchClient`](#switchclient) | Wechselt den Mandanten in der bestehenden Session |
| [`verify_password`](#verify_password) | Verifiziert ein Klartext-Passwort gegen einen gespeicherten Hash |
| [`writeLog`](#writelog) | Schreibt einen String mit Datum und Uhrzeit in die Logdatei |

## Einzelbeschreibungen

### backgroundServicesDisabled

Prüft, ob für diese Mandanten-DB alle Hintergrunddienste gesperrt sind

Gesetzt wird der Schalter von backend/cli/sanitize-testdb.php nach dem Klon der
Produktiv-DB: die Test-DB trägt sonst dieselben Postfächer, Scan-Eingänge, Abos
und Mailings wie die Produktion, und jeder Dienst würde alles doppelt erledigen.
Dienste und Cronjobs, die alle Mandanten durchlaufen, überspringen eine so
markierte Datenbank.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdo` | PDO | Verbindung zur Mandanten-DB |

**Rückgabe:** bool true, wenn die Dienste für diesen Mandanten aus sind

<sub>Quelle: `backend/api/database.php`, Zeile 36</sub>

### canUserCreateCompany

Prüft ob der aktuelle Benutzer neue Firmen anlegen darf (= Systemadministrator)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$login` | string | Login-Name des Benutzers |

**Rückgabe:** bool

<sub>Quelle: `backend/api/auth.php`, Zeile 90</sub>

### clientIp

Ermittelt die IP-Adresse des Aufrufers (fuer Rate-Limiting)

**Rückgabe:** string

<sub>Quelle: `backend/api/auth.php`, Zeile 186</sub>

### companyDbMissing

Prüft, ob ein Verbindungsfehler daher kommt, dass die Datenbank der Firma fehlt

In auth.clients können Firmen stehen, deren Datenbank auf diesem Server nicht
(mehr) liegt, etwa abgeschlossene Altfirmen. Cronjobs, die alle Firmen
durchlaufen, überspringen solche Einträge still, statt bei jedem Lauf einen
Fehler ins Protokoll zu schreiben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$e` | Throwable | Die beim Verbinden abgefangene Ausnahme |

**Rückgabe:** bool true, wenn die Datenbank nicht existiert

<sub>Quelle: `backend/api/database.php`, Zeile 52</sub>

### connectPDO

Stellt eine Verbindung zur Datenbank her und gibt das PDO-Objekt zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$dbHost` | string | Datenbank-Host |
| `$dbPort` | string | Datenbank-Port |
| `$dbName` | string | Datenbank-Name |
| `$dbUser` | string | Datenbank-Benutzer |
| `$dbPass` | string | Datenbank-Passwort |

**Rückgabe:** PDO

<sub>Quelle: `backend/api/database.php`, Zeile 14</sub>

### create_pbkdf2_hash

Hash password using PBKDF2 - exact port from Perl PBKDF2::Tiny

WICHTIG: Der Original Perl-Code hat einen Bug - die Parameter für PBKDF2::Tiny::derive()
sind vertauscht! Der Salt wird als Password übergeben und das Password als Salt.
Diese Funktion repliziert exakt dieses Verhalten für Kompatibilität.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$password` | string | Das zu hashende Passwort |
| `$login` | string | Der Benutzer-Login |
| `$stored_password` | string\|null | Vorhandener Hash (für Verifikation) |

**Rückgabe:** string Gehashtes Passwort im Format {PBKDF2}salt-in-hex:hash-in-hex

<sub>Quelle: `backend/api/password.php`, Zeile 24</sub>

### dbFriendlyError

Übersetzt technische PostgreSQL-Fehler in verständliche Meldungen.

Bekannte SQLSTATEs bekommen einen klaren Text; alles andere wird unverändert
durchgereicht, damit bei Entwicklung/Support die Originalmeldung sichtbar bleibt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$e` | PDOException | Die abgefangene Datenbank-Ausnahme |

**Nicht beschriebene Parameter:** `record`, `sequence_name`

**Rückgabe:** string Verständliche Fehlermeldung

<sub>Quelle: `backend/api/database.php`, Zeile 68</sub>

### debugLog

Schreibt eine Debug-Nachricht in die Logdatei, abhängig vom gesetzten DLOG_LEVEL

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$log` | string | Nachricht |
| `$level` | int | Log-Level |
| `$append` | bool | true =&gt; anhängen, false =&gt; überschreiben |

<sub>Quelle: `backend/api/logging.php`, Zeile 79</sub>

### debugPdoParams

Schreibt die Parameterliste eines PDOStatement in die Logdatei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$stmt` | PDOStatement | PDO Statement |
| `$append` | bool | true =&gt; anhängen, false =&gt; überschreiben |

<sub>Quelle: `backend/api/logging.php`, Zeile 93</sub>

### debugQuery

Gibt eine Debug-Query in die Log-Datei aus

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$query` | string | SQL-Query mit Platzhaltern |
| `$params` | array | Parameter-Array |
| `$label` | string | Optionale Beschreibung |

<sub>Quelle: `backend/api/logging.php`, Zeile 195</sub>

### debugVar

Schreibt ein var_dump in die Logdatei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$var` | mixed | Variable die ausgegeben werden soll |
| `$info` | string\|null | Zusätzliche Information (optional) |
| `$append` | bool | true =&gt; anhängen, false =&gt; überschreiben |

<sub>Quelle: `backend/api/logging.php`, Zeile 107</sub>

### existingTables

Filtert eine Tabellenliste auf die in dieser Firmen-DB vorhandenen Tabellen

Nicht jede Firmen-DB kennt jede Erweiterungstabelle: Basisdumps sind rohe
k9o-Bestände, und Zusatzmodule (eBay, WhatsApp, Weroni …) werden erst mit
ihrem Upstall angelegt. Eine Abfrage, die eine fehlende Tabelle nennt,
scheitert schon beim Parsen — der Laufzeit-Zustand hilft nicht, die Abfrage
darf den Namen gar nicht erst enthalten. Deshalb wird die Tabellenliste vor
dem Zusammenbauen der Abfrage hier gefiltert.

Eine Abfrage fuer die ganze Liste, Ergebnis pro Request gemerkt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Offene Verbindung |
| `$tables` | array | Tabellennamen ohne Schema |

**Rückgabe:** array Die Namen in Eingabereihenfolge, die es wirklich gibt

<sub>Quelle: `backend/api/database.php`, Zeile 874</sub>

### generate_password_hash

Generiert einen neuen Password-Hash für einen Benutzer

Diese Funktion erstellt einen sicheren PBKDF2-Hash aus einem Klartext-Passwort.
Der Hash kann direkt in der Datenbank gespeichert werden (in auth.user.password).

WICHTIG: Der generierte Hash ist kompatibel mit dem Original kivitendo Perl-Code,
inklusive des Bugs mit den vertauschten Parametern!

Format des generierten Hashes:
  {PBKDF2}[salt-in-hex]:[hash-in-hex]

Beispiel:
  {PBKDF2}6469726b313647ede14a2e18a255003319c56804c3:a1972bc0632a0d5e38a24954e4b5b3bd1883b526ad582138b3d2d4fd850d1d22

Der Salt wird wie folgt generiert:
  1. Login wird in UTF-8 Bytes konvertiert
  2. 17 zufällige Bytes werden generiert
  3. Beide werden konkateniert und als Hex-String gespeichert

PBKDF2-Parameter:
  - Algorithmus: SHA-256 (HMAC-SHA-256)
  - Iterationen: 1000
  - Output-Länge: 32 Bytes (256 Bits)
  - ACHTUNG: Parameter sind vertauscht! (Salt als Password, Password als Salt)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$login` | string | Benutzer-Login (wird Teil des Salts) |
| `$password` | string | Klartext-Passwort (wird NICHT gespeichert) |
| `$algorithm` | string | Hash-Algorithmus (Standard: 'PBKDF2') |

**Rückgabe:** string Der fertige Hash im Format {PBKDF2}salt:hash

**Fehler:** Exception wenn ein nicht unterstützter Algorithmus angegeben wird

<sub>Quelle: `backend/api/password.php`, Zeile 163</sub>

### getAuthUserData

Lädt die Benutzerkonfiguration aus der auth-Datenbank

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$json` | bool | Wenn true, wird das Ergebnis als JSON zurückgegeben |

**Rückgabe:** array|string Benutzerdaten als Array oder JSON-String

<sub>Quelle: `backend/api/auth.php`, Zeile 153</sub>

### getClients

Lädt die Liste aller verfügbaren Mandanten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Eingabedaten (wird nicht verwendet) |

**Rückgabe:** void Gibt JSON mit Mandantenliste aus

<sub>Quelle: `backend/api/auth.php`, Zeile 116</sub>

### getGitHashes

Gibt die Git-Commit-Hashes des lokalen und Remote-Repos zurück

**Rückgabe:** array ['local' =&gt; string|false, 'remote' =&gt; string|false]

<sub>Quelle: `backend/api/auth.php`, Zeile 412</sub>

### hash_password

Hasht ein Passwort mit dem angegebenen Algorithmus
Unterstützte Algorithmen:
- PBKDF2: Sicherer PBKDF2-SHA256 Hash (Standard)
- SHA256: Einfacher SHA256 Hash
- SHA256S: SHA256 mit Login als Salt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$password` | string | Das zu hashende Passwort |
| `$login` | string | Der Benutzer-Login |
| `$algorithm` | string | Hash-Algorithmus |
| `$stored_password` | string\|null | Vorhandener Hash (für Verifikation) |

**Rückgabe:** string Gehashtes Passwort

**Fehler:** Exception bei nicht unterstütztem Algorithmus

<sub>Quelle: `backend/api/password.php`, Zeile 99</sub>

### iniBytes

php.ini-Größenangabe ("8M", "64M", "1G", "524288") in Bytes umrechnen

<sub>Quelle: `backend/api/config.php`, Zeile 414</sub>

### interpolateQuery

Beispiel 1: Mit named parameters
$sql = "SELECT * FROM customer WHERE id = :id AND name = :name";
$params = [':id' =&gt; 123, ':name' =&gt; 'Test GmbH'];

debugQuery($sql, $params, 'Kunden-Suche');
//Ausgabe: SELECT * FROM customer WHERE id = 123 AND name = 'Test GmbH'

// Beispiel 2: Mit positional parameters ($1, $2)
$sql = "UPDATE customer SET name = $1, city = $2 WHERE id = $3";
$params = ['Neue Firma', 'Berlin', 1121];

debugQuery($sql, $params, 'Kunden-Update');
// Ausgabe: UPDATE customer SET name = 'Neue Firma', city = 'Berlin' WHERE id = 1121

// Beispiel 3: Mit verschiedenen Datentypen
$sql = "INSERT INTO parts (partnumber, description, sellprice, obsolete)
        VALUES (:partnumber, :description, :sellprice, :obsolete)";
$params = [
    ':partnumber' =&gt; 'ART-001',
    ':description' =&gt; 'Test Artikel',
    ':sellprice' =&gt; 99.50,
    ':obsolete' =&gt; false
];

debugQuery($sql, $params, 'Artikel einfügen');
// Ausgabe: INSERT INTO parts (partnumber, description, sellprice, obsolete)
//          VALUES ('ART-001', 'Test Artikel', 99.5, FALSE)
Interpoliert Parameter in eine SQL-Query für Debugging-Zwecke
ACHTUNG: Nur für Debugging verwenden, NICHT für echte Queries!

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$query` | string | SQL-Query mit Platzhaltern |
| `$params` | array | Array mit gebundenen Parametern |

**Rückgabe:** string SQL-Query mit interpolierten Werten

<sub>Quelle: `backend/api/logging.php`, Zeile 152</sub>

### isApiAction

Prueft, ob $name eine im Projektcode definierte API-Funktion ist.

Bewusst NICHT function_exists(): das traefe auch eingebaute PHP-Funktionen
(system, phpinfo, exec, ...), die ueber `action` niemals aufrufbar sein
duerfen. Zugelassen sind ausschliesslich benutzerdefinierte Funktionen, und
die sind erst geladen, wenn der jeweilige Modul-Einstiegspunkt (index.php)
seine Dateien vor inc.php eingebunden hat.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | mixed | Aktionsname aus dem Request |

**Nicht beschriebene Parameter:** `action`

**Rückgabe:** bool

<sub>Quelle: `backend/api/api.call.php`, Zeile 53</sub>

### isLoginInAuthGroups

Ist der angemeldete Benutzer (Login aus der Sitzung) Mitglied mindestens einer
der Auth-Gruppen? Gruppen-IDs kleiner/gleich 0 werden ignoriert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$groupIds` | int[] | Gruppen-IDs (aus der Firmenkonfiguration) |

**Rückgabe:** bool

<sub>Quelle: `backend/api/auth.php`, Zeile 68</sub>

### isSystemAdmin

Prüft ob der Benutzer Systemadministrator ist (Benutzer, Gruppen, Firmen verwalten)

Die Regeln stehen in tenantAdminStatus(): explizites Kennzeichen in
auth.user_config, settings.ini [company] admin_users oder — solange noch
niemand explizit Administrator ist — das kivitendo-Recht "admin".

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$userId` | int | Benutzer-ID |
| `$login` | string | Login-Name des Benutzers |

**Rückgabe:** bool

<sub>Quelle: `backend/api/auth.php`, Zeile 15</sub>

### login

Authentifiziert einen Benutzer und erstellt eine Session

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Array mit 'username', 'password', 'client' und optional 'remember_me' |

**Nicht beschriebene Parameter:** `client`, `password`, `remember_me`, `username`

**Rückgabe:** void Gibt JSON mit Login-Daten und CV-Daten aus

**Fehler:** ApiError Bei fehlenden Argumenten, ungültigen Zugangsdaten oder zu vielen Fehlversuchen

Beispiel (`POST /api/`):

```json
{
  "action": "login",
  "username": "demo",
  "password": "demo",
  "client": 1,
  "remember_me": false
}
```

<sub>Quelle: `backend/api/auth.php`, Zeile 277</sub>

### loginAttemptsEnabled

Prueft, ob die Tabelle auth.login_attempts existiert

Das Rate-Limiting haengt an dieser Tabelle. Solange ein Mandant das
Schema-Update noch nicht hatte, gibt es sie nicht — dann wird das Limit
uebersprungen (fail open), damit die Anmeldung nicht komplett blockiert.
Der Rest der Login-Haertung (einheitliche Fehler, Zeitangleich,
zeitkonstanter Vergleich) wirkt unabhaengig davon.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$auth` | ApiSession |  |

**Rückgabe:** bool

<sub>Quelle: `backend/api/auth.php`, Zeile 202</sub>

### loginRateLimited

Prueft, ob fuer diesen Login-Namen oder diese IP zu viele Fehlversuche
innerhalb des Zeitfensters vorliegen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$auth` | ApiSession |  |
| `$login` | string | Eingegebener Benutzername |

**Rückgabe:** bool true =&gt; blockieren

<sub>Quelle: `backend/api/auth.php`, Zeile 219</sub>

### logout

Beendet die aktuelle Session

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Eingabedaten (wird nicht verwendet) |

**Rückgabe:** void Gibt JSON mit Erfolgs-Status aus

Beispiel (`POST /api/`):

```json
{
  "action": "logout"
}
```

<sub>Quelle: `backend/api/auth.php`, Zeile 615</sub>

### nextFreeNumber

Ermittelt die nächste freie Nummer aus dem Nummernkreis.

Zählt die defaults-Spalte hoch und prüft ob die Nummer in der Zieltabelle
bereits vergeben ist. Falls ja, wird solange hochgezählt bis eine freie
Nummer gefunden wird. Aktualisiert defaults auf die tatsächlich verwendete Nummer.

NICHT für Rechnungsnummern (invnumber) verwenden — die bleiben unangetastet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | DbhCompany-Instanz |
| `$defaultsCol` | string | Spaltenname in defaults (z.B. 'sonumber') |
| `$targetTable` | string | Zieltabelle (z.B. 'oe') |
| `$targetCol` | string | Spalte in der Zieltabelle (z.B. 'ordnumber') |

**Rückgabe:** string Die nächste freie Nummer

<sub>Quelle: `backend/api/database.php`, Zeile 910</sub>

### parse_password_hash

Extrahiert Algorithmus und Hash-Teil aus einem gespeicherten Hash
Format: {ALGORITHMUS}hash-daten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$password` | string | Der gespeicherte Password-Hash |
| `$default_algorithm` | string | Standard-Algorithmus wenn keiner angegeben |

**Rückgabe:** array [algorithm, hash_part]

<sub>Quelle: `backend/api/password.php`, Zeile 78</sub>

### phpLimitFix

Befehl, der post_max_size und upload_max_filesize dieser PHP-Instanz anhebt

Sucht die Datei, in der post_max_size für den laufenden Prozess gesetzt
ist: bei PHP-FPM die Pool-Datei des eigenen Pools (php_admin_value oder
php_value — sie geht der php.ini vor), sonst die zuletzt eingelesene
ini-Datei, die den Wert nennt, sonst die php.ini. Daraus entsteht eine
Befehlszeile für den Administrator; ausgeführt wird hier nichts.

Kein Befehl (null), wenn sich die Datei nicht bestimmen lässt oder PHP in
einem Container läuft — dort gehört die Änderung in das Image oder die
Compose-Datei, und ein systemctl gibt es nicht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$zielBytes` | int | Größe, die PHP je Anfrage annehmen soll |

**Rückgabe:** array{file: string, value: string, command: string}|null

<sub>Quelle: `backend/api/config.php`, Zeile 347</sub>

### recordLoginAttempt

Protokolliert einen Anmeldeversuch. Bei Erfolg werden die offenen
Fehlversuche dieses Benutzers und dieser IP geloescht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$auth` | ApiSession |  |
| `$login` | string | Eingegebener Benutzername |
| `$success` | bool | Ob die Anmeldung erfolgreich war |

**Rückgabe:** void

<sub>Quelle: `backend/api/auth.php`, Zeile 250</sub>

### requireSystemAdmin

Bricht mit NO_PERMISSION ab, wenn der angemeldete Benutzer kein Systemadministrator ist

**Rückgabe:** ApiSession Die geladene Auth-Sitzung

**Fehler:** ApiError

<sub>Quelle: `backend/api/auth.php`, Zeile 101</sub>

### restoreSession

Stellt eine bestehende Session wieder her

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Eingabedaten (kann Filter für CV-Daten enthalten) |

**Nicht beschriebene Parameter:** `client`

**Rückgabe:** void Gibt JSON mit Session-Daten und CV-Daten aus

**Fehler:** ApiError Bei ungültiger Session

<sub>Quelle: `backend/api/auth.php`, Zeile 428</sub>

### resultInfo

Gibt eine JSON-kodierte Antwort zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$success` | bool | Erfolg der Operation |
| `$text` | string | Textnachricht (optional) |
| `$data` | mixed | Daten (optional) - wird als "payload" zurückgegeben |
| `$debug` | string | Debug-Informationen (optional) |
| `$error_to_warning` | bool | Fehler als Warnung behandeln (optional) |

<sub>Quelle: `backend/api/error.php`, Zeile 20</sub>

### rightsGroupChangeDenied

Schützt die Gruppen der Firmenkonfiguration, an denen Rechte hängen
(Werkstattplaner, Leistungsdaten der Mechaniker): ändern darf sie nur ein
Systemadministrator — sonst könnte sich jeder das Recht selbst geben.
Ein unveränderter Wert geht durch, damit das Speichern der übrigen
Konfiguration für alle wie bisher funktioniert.
Sendet bei einem Verstoß selbst die Fehlerantwort.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Firmen-Datenbank |
| `$values` | array | zu speichernde Werte (Schlüssel =&gt; Wert) |

**Rückgabe:** bool true = abgelehnt, Antwort wurde gesendet

<sub>Quelle: `backend/api/auth.php`, Zeile 36</sub>

### switchClient

Wechselt den Mandanten in der bestehenden Session

| Parameter | Typ | Beschreibung |
|---|---|---|
| `client` | int | Neue Mandanten-ID |

Beispiel (`POST /api/`):

```json
{
  "action": "switchClient",
  "client": 1
}
```

<sub>Quelle: `backend/api/auth.php`, Zeile 527</sub>

### verify_password

Verifiziert ein Klartext-Passwort gegen einen gespeicherten Hash
Unterstützt alle Algorithmen (PBKDF2, SHA256, SHA256S)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$login` | string | Benutzer-Login |
| `$password` | string | Zu verifizierendes Passwort (Klartext) |
| `$stored_hash` | string | Gespeicherter Password-Hash (aus Datenbank) |

**Rückgabe:** bool True wenn Passwort korrekt ist

<sub>Quelle: `backend/api/password.php`, Zeile 123</sub>

### writeLog

Schreibt einen String mit Datum und Uhrzeit in die Logdatei
Benennt die Logdatei um, wenn sie größer als OSERP_DEBUG_LOG_MAX_SIZE ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$log` | string | Nachricht die geloggt werden soll |
| `$append` | bool | true =&gt; anhängen, false =&gt; überschreiben |
| `$level` | int | Log-Level (DLOG_ERR, DLOG_WRN, DLOG_INF, DLOG_DBG) |

<sub>Quelle: `backend/api/logging.php`, Zeile 38</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `aagEngineCodeByVin` | Ermittelt den verbauten Motorkennbuchstaben per VIN-Decodierung aus AAG-Online. |
| `aagGetToken` | Holt ein Bearer-Token von AAG-Online. |
| `aagImportVoucher` | Überträgt einen Beleg/ein Fahrzeug an AAG-Online (ImportVoucher) und liefert |
| `aagPersistKtype` | Speichert den Ktype aus einem ExportVoucher-vehicleType in cars_lxcars, |
| `aagPostJson` | Sendet einen JSON-POST an einen AAG-Online-Endpunkt (mit Token + 401-Retry). |
| `currentInstalledEngines` | Liest die gespeicherten Motorkennbuchstaben eines Fahrzeugs (installed_engines). |
| `getAagEngine` | Leichtgewichtiger Motor-Sync: liest NUR den aktuell im AAG-Beleg (FZG_&lt;c_id&gt;) |
| `getAagVehicleUrl` | Öffnet ein Fahrzeug in AAG-Online anhand der FIN (ohne Auftragskontext). |
| `getHgsVehicleUrl` | Öffnet ein Fahrzeug in HGS-Data: löst per HSN/TSN-Suche die interne vehicleId |
| `hgsCfg` | Liest Zugangsdaten + gecachte Session aus den Firmen-Defaults. |
| `hgsCookieFromJar` | Liest den Wert des HGSData-Cookies aus einer Netscape-Cookie-Datei. |
| `hgsGetCookie` | Liefert ein gültiges HGS-Session-Cookie ("HGSData=...") — aus dem Cache oder |
| `hgsPostLogin` | Sendet einen Login-POST (AJAX → JSON-Antwort). Cookies landen in $jar. |
| `hgsSearch` | Ruft die HGS-Such-API auf und gibt den decodierten JSON-Body zurück (oder null). |
| `mergeInstalledEngines` | Fügt neue Motorkennbuchstaben (ohne Dubletten) zu installed_engines hinzu und |
| `resolveKtype` | Ermittelt die TecDoc-Ktype-Nummer eines Fahrzeugs über AAG-Online und |
| `warmAagToken` | Stellt im Hintergrund sicher, dass ein gültiges AAG-Online-Token vorliegt. |
