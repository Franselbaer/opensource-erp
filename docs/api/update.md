<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul update

Endpunkt: `POST /api/update/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

27 Funktionen: 24 Aktionen (24 beschrieben) und 3 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`addMissingColumns`](#addmissingcolumns) | Fügt fehlende Spalten zur Tabelle hinzu |
| [`createTable`](#createtable) | Erstellt eine neue Tabelle |
| [`extractName`](#extractname) | Extrahiert den Objektnamen ohne Schema-Präfix |
| [`getCsvRowCount`](#getcsvrowcount) | Zählt die Anzahl der Datenzeilen in einer CSV-Datei (ohne Header) |
| [`getDatabaseNames`](#getdatabasenames) | API-Funktion: Gibt die Namen der Auth- und Company-Datenbank zurück |
| [`getExistingColumns`](#getexistingcolumns) | Holt alle vorhandenen Spalten einer Tabelle aus der Datenbank |
| [`getTableColumnNames`](#gettablecolumnnames) | Holt die Spaltennamen einer Tabelle in der richtigen Reihenfolge |
| [`getTableRowCount`](#gettablerowcount) | Zählt die Anzahl der Zeilen in einer Datenbanktabelle |
| [`identifyStatement`](#identifystatement) | Identifiziert den Typ und das Zielobjekt eines SQL-Statements |
| [`importCsvToTable`](#importcsvtotable) | Importiert CSV-Daten in eine Tabelle mittels INSERT-Statements |
| [`indexExists`](#indexexists) | Prüft ob ein Index existiert |
| [`parseColumns`](#parsecolumns) | Parst Spaltendefinitionen aus CREATE TABLE Statement |
| [`parseCreateTableStatements`](#parsecreatetablestatements) | Parst CREATE TABLE Statements aus SQL-Datei |
| [`parseOtherSqlStatements`](#parseothersqlstatements) | Parst alle anderen SQL-Statements (außer CREATE TABLE mit Spaltendefinitionen) |
| [`resyncTableSequences`](#resynctablesequences) | Setzt alle serial-/identity-Sequenzen einer Tabelle auf den höchsten vorhandenen Wert |
| [`schemaUpdateLock`](#schemaupdatelock) | Sperrt das Schema-Update datenbankweit |
| [`schemaUpdateNeeded`](#schemaupdateneeded) | Prüft, ob die Firmen-Datenbank der Sitzung ein Update braucht |
| [`schemaUpdateUnlock`](#schemaupdateunlock) | Gibt die Sperre des Schema-Updates frei |
| [`splitSqlStatements`](#splitsqlstatements) | Teilt SQL-Inhalt in einzelne Statements |
| [`tableExists`](#tableexists) | Prüft ob eine Tabelle existiert |
| [`updateAllDatabases`](#updatealldatabases) | API-Funktion: Aktualisiert die Auth-DB und ALLE Company-Datenbanken |
| [`updateDatabaseSchema`](#updatedatabaseschema) | Hauptfunktion zum Aktualisieren des Datenbankschemas |
| [`updateSchema`](#updateschema) | API-Funktion zum Aktualisieren des Schemas |
| [`viewExists`](#viewexists) | Prüft ob eine View existiert |

## Einzelbeschreibungen

### addMissingColumns

Fügt fehlende Spalten zur Tabelle hinzu

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$tableName` | string | Tabellenname |
| `$columns` | array | Array mit Spaltendefinitionen aus SQL-Datei |
| `$dryRun` | bool | Wenn true, werden keine Änderungen vorgenommen |
| `` |  | array &$results Referenz auf Results-Array für SQL-Statements |

**Rückgabe:** array Array mit Namen der hinzugefügten Spalten

<sub>Quelle: `backend/api/update/update.php`, Zeile 793</sub>

### createTable

Erstellt eine neue Tabelle

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$createSql` | string | CREATE TABLE Statement |
| `$dryRun` | bool | Wenn true, werden keine Änderungen vorgenommen |
| `` |  | array &$results Referenz auf Results-Array für SQL-Statements |

**Rückgabe:** bool True bei Erfolg

<sub>Quelle: `backend/api/update/update.php`, Zeile 845</sub>

### extractName

Extrahiert den Objektnamen ohne Schema-Präfix

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | string | Vollständiger Name (evtl. mit Schema) |

**Rückgabe:** string Name ohne Schema

<sub>Quelle: `backend/api/update/update.php`, Zeile 1162</sub>

### getCsvRowCount

Zählt die Anzahl der Datenzeilen in einer CSV-Datei (ohne Header)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$filePath` | string | Pfad zur CSV-Datei |

**Rückgabe:** int Anzahl der Datenzeilen

<sub>Quelle: `backend/api/update/update.php`, Zeile 1223</sub>

### getDatabaseNames

API-Funktion: Gibt die Namen der Auth- und Company-Datenbank zurück

POST /api/update/
{ "action": "getDatabaseNames" }

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten |

**Rückgabe:** void

Beispiel (`POST /api/update/`):

```json
{
  "action": "getDatabaseNames"
}
```

<sub>Quelle: `backend/api/update/update.php`, Zeile 1445</sub>

### getExistingColumns

Holt alle vorhandenen Spalten einer Tabelle aus der Datenbank

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$tableName` | string | Tabellenname |

**Rückgabe:** array Array mit Spaltennamen als Keys und Datentypen als Values

<sub>Quelle: `backend/api/update/update.php`, Zeile 752</sub>

### getTableColumnNames

Holt die Spaltennamen einer Tabelle in der richtigen Reihenfolge

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$tableName` | string | Tabellenname |

**Rückgabe:** array Array mit Spaltennamen

<sub>Quelle: `backend/api/update/update.php`, Zeile 1259</sub>

### getTableRowCount

Zählt die Anzahl der Zeilen in einer Datenbanktabelle

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$tableName` | string | Tabellenname |

**Rückgabe:** int Anzahl der Zeilen

<sub>Quelle: `backend/api/update/update.php`, Zeile 1245</sub>

### identifyStatement

Identifiziert den Typ und das Zielobjekt eines SQL-Statements

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$sql` | string | SQL-Statement |

**Rückgabe:** array|null Statement-Info oder null wenn nicht erkannt

<sub>Quelle: `backend/api/update/update.php`, Zeile 1091</sub>

### importCsvToTable

Importiert CSV-Daten in eine Tabelle mittels INSERT-Statements

Löscht zuerst alle bestehenden Daten und importiert dann die CSV
zeilenweise per prepared INSERT. Benötigt keine Superuser-Rechte.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$tableName` | string | Tabellenname |
| `$csvFile` | string | Pfad zur CSV-Datei |
| `$columns` | array | Array mit Spaltennamen der Tabelle |

**Rückgabe:** array Ergebnis mit Anzahl importierter Zeilen

<sub>Quelle: `backend/api/update/update.php`, Zeile 1292</sub>

### indexExists

Prüft ob ein Index existiert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$indexName` | string | Index-Name |

**Rückgabe:** bool True wenn Index existiert

<sub>Quelle: `backend/api/update/update.php`, Zeile 1179</sub>

### parseColumns

Parst Spaltendefinitionen aus CREATE TABLE Statement

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$tableContent` | string | Inhalt zwischen CREATE TABLE ... ( ... ) |

**Rückgabe:** array Array mit Spaltendefinitionen

<sub>Quelle: `backend/api/update/update.php`, Zeile 918</sub>

### parseCreateTableStatements

Parst CREATE TABLE Statements aus SQL-Datei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$sqlContent` | string | Inhalt der SQL-Datei |

**Rückgabe:** array Array mit Tabelleninformationen

<sub>Quelle: `backend/api/update/update.php`, Zeile 880</sub>

### parseOtherSqlStatements

Parst alle anderen SQL-Statements (außer CREATE TABLE mit Spaltendefinitionen)

Unterstützt:
- CREATE TABLE ... AS SELECT ...
- CREATE INDEX ...
- CREATE VIEW ...
- INSERT INTO ...
- UPDATE ...
- DELETE FROM ...
- COMMENT ON ...

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$sqlContent` | string | Inhalt der SQL-Datei |

**Rückgabe:** array Array mit Statement-Informationen

<sub>Quelle: `backend/api/update/update.php`, Zeile 967</sub>

### resyncTableSequences

Setzt alle serial-/identity-Sequenzen einer Tabelle auf den höchsten vorhandenen Wert

Nötig nach jedem Import mit expliziten IDs (CSV-Seed, Klon, Restore). Sonst vergibt
der nächste INSERT ohne ID einen bereits belegten Wert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$tableName` | string | Tabellenname |

**Rückgabe:** int Anzahl der angepassten Sequenzen

<sub>Quelle: `backend/api/update/update.php`, Zeile 1409</sub>

### schemaUpdateLock

Sperrt das Schema-Update datenbankweit

Zwei gleichzeitige Läufe legen dieselben Tabellen an und treiben sich
gegenseitig in Deadlocks; die gemeinsame Auth-Datenbank fasst ohnehin jeder
von ihnen an. Die Sperre hängt deshalb an der Auth-Verbindung und gilt
über alle Mandanten hinweg.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$wartesekunden` | int | Wie lange auf einen laufenden Lauf gewartet wird |

**Rückgabe:** bool true wenn die Sperre jetzt gehalten wird

<sub>Quelle: `backend/api/update/update.php`, Zeile 28</sub>

### schemaUpdateNeeded

Prüft, ob die Firmen-Datenbank der Sitzung ein Update braucht

Vergleicht die Prüfsummen der Upstall-Dateien mit dem Stand in
defaults_oserp. Das Frontend fragt nach, wenn eine Anfrage mit fehlender
Spalte oder Tabelle scheitert, und bietet dem Benutzer dann das Update an —
ausgeführt wird hier nichts.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten (keine Parameter) |

**Nicht beschriebene Parameter:** `lock_wait`

**Rückgabe:** void

Beispiel (`POST /api/update/`):

```json
{
  "action": "schemaUpdateNeeded"
}
```

<sub>Quelle: `backend/api/update/update.php`, Zeile 140</sub>

### schemaUpdateUnlock

Gibt die Sperre des Schema-Updates frei

Gehört in einen finally-Block: bleibt die Sperre liegen, wartet jeder
weitere Lauf auf dieser Datenbank vergeblich.

**Nicht beschriebene Parameter:** `client`, `dry_run`

**Rückgabe:** void

<sub>Quelle: `backend/api/update/update.php`, Zeile 63</sub>

### splitSqlStatements

Teilt SQL-Inhalt in einzelne Statements

Berücksichtigt $$ Dollar-Quoting für Funktionen/Trigger

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$sqlContent` | string | SQL-Inhalt |

**Rückgabe:** array Array mit einzelnen Statements

<sub>Quelle: `backend/api/update/update.php`, Zeile 1009</sub>

### tableExists

Prüft ob eine Tabelle existiert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name (auth oder public) |
| `$tableName` | string | Tabellenname |

**Rückgabe:** bool True wenn Tabelle existiert

<sub>Quelle: `backend/api/update/update.php`, Zeile 729</sub>

### updateAllDatabases

API-Funktion: Aktualisiert die Auth-DB und ALLE Company-Datenbanken

Liest alle Mandanten aus auth.clients und fuehrt fuer jede Datenbank
ein Backup und Schema-Update durch.

POST /api/update/
{
  "action": "updateAllDatabases",
  "dry_run": true  // optional
}

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten |

**Nicht beschriebene Parameter:** `lock_wait`

**Rückgabe:** void

<sub>Quelle: `backend/api/update/update.php`, Zeile 1479</sub>

### updateDatabaseSchema

Hauptfunktion zum Aktualisieren des Datenbankschemas

Verwendet Transaktionen für jede SQL-Datei. Bei einem Fehler wird
ein Rollback durchgeführt und alle Änderungen der Datei rückgängig gemacht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$sqlFiles` | array | Array mit SQL-Dateipfaden, z.B. ['auth_schema.sql', 'company_schema.sql'] |
| `$csvFiles` | array | Array mit CSV-Dateien nach Schema gruppiert ['auth' =&gt; [...], 'company' =&gt; [...]] |
| `$dryRun` | bool | Wenn true, werden keine Änderungen vorgenommen (nur Anzeige) |
| `$companyDb` | ApiDatabase\|null | Abweichende Firmen-Verbindung (Standard: DbhCompany der Sitzung) |
| `$authDb` | ApiDatabase\|null | Abweichende Auth-Verbindung (Standard: DbhAuth). Wird beim<br>                                Setup gebraucht, wenn die Auth-Datenbank gerade erst angelegt<br>                                wurde und noch keine settings.ini existiert. |

**Rückgabe:** array Ergebnis mit Statusmeldungen

<sub>Quelle: `backend/api/update/update.php`, Zeile 404</sub>

### updateSchema

API-Funktion zum Aktualisieren des Schemas

Verwendung über API:
POST /api/update/
{
  "action": "updateSchema",
  "client": 1,     // optional, Mandanten-ID
  "dry_run": true  // optional
}

Aktualisiert die Auth-Datenbank und genau eine Firmen-Datenbank: ohne
'client' die der laufenden Sitzung, mit 'client' die des genannten
Mandanten. Die Anmeldung und der Firmenwechsel nennen ihn ausdrücklich,
damit nicht das Sitzungs-Cookie entscheidet, welche Datenbank angefasst
wird — in einem zweiten Browsertab steht es womöglich auf einer anderen
Firma. Zugelassen sind nur Mandanten, denen der Benutzer zugeordnet ist.

Alle übrigen Mandanten bleiben unberührt — sie holen ihr Update bei der
nächsten Anmeldung. Für einen Lauf über alle Firmen gibt es
updateAllDatabases() in der Update-Ansicht.

SQL-Dateien werden aus folgenden Verzeichnissen geladen:
- Basis: ../../upstall/crm/ (auth_schema.sql, company_schema.sql)
- Erweiterung: ../../upstall/{extension}/ (auth_schema.sql, company_schema.sql falls vorhanden)

Die aktiven Erweiterungen werden aus der Company-Datenbank gelesen
(Tabelle extensions_oserp). Mehrere Erweiterungen können gleichzeitig aktiv
sein; crm läuft immer zuerst, danach die Erweiterungen alphabetisch.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten |
| `client` | int | Mandanten-ID, deren Firmen-Datenbank aktualisiert wird (optional) |
| `dry_run` | bool | Nur anzeigen, nichts ändern (optional) |

**Rückgabe:** void

Beispiel (`POST /api/update/`):

```json
{
  "action": "updateSchema",
  "dry_run": true
}
```

<sub>Quelle: `backend/api/update/update.php`, Zeile 123</sub>

### viewExists

Prüft ob eine View existiert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase\|ApiSession | Datenbankverbindung |
| `$schema` | string | Schema-Name |
| `$viewName` | string | View-Name |

**Rückgabe:** bool True wenn View existiert

<sub>Quelle: `backend/api/update/update.php`, Zeile 1202</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_updateAllDatabases` | Kern des Laufs über alle Datenbanken — gibt zurück, statt zu antworten |
| `_updateAllDatabasesLocked` | Der eigentliche Lauf über alle Datenbanken — nur aus _updateAllDatabases() |
| `_updateOneDatabase` | Kern des Einzel-Updates — gibt zurück, statt zu antworten |
