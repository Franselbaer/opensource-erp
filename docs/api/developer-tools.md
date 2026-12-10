<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul developer-tools

Endpunkt: `POST /api/developer-tools/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

56 Funktionen: 48 Aktionen (48 beschrieben) und 8 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`analyzeQueryForEditing`](#analyzequeryforediting) | Analysiert einen SELECT-Query, ob er editierbar ist |
| [`clearQueryHistory`](#clearqueryhistory) | Löscht die gesamte Query-History des aktuellen Users |
| [`collectLogFiles`](#collectlogfiles) | Sammelt alle lesbaren Logdateien mit ihrem vollen Pfad |
| [`createAutoBackup`](#createautobackup) | Erstellt ein automatisches Backup einer Datenbank (ohne API-Ausgabe) |
| [`createAutoBackupForClient`](#createautobackupforclient) | Erstellt ein automatisches Backup einer Datenbank mit expliziten Credentials |
| [`createDatabaseBackup`](#createdatabasebackup) | Erstellt ein neues Datenbank-Backup mit pg_dump |
| [`deleteAllBackups`](#deleteallbackups) | Löscht alle Backups der aktuellen Datenbank |
| [`deleteDatabaseBackup`](#deletedatabasebackup) | Löscht ein Datenbank-Backup |
| [`deleteQueryFromHistory`](#deletequeryfromhistory) | Löscht einen Query aus der History |
| [`deleteTableRow`](#deletetablerow) | Löscht eine Zeile aus einer Tabelle |
| [`discoverRoutes`](#discoverroutes) | Ermittelt alle API-Routen (Ordner + Funktionen) ohne sie auszufuehren |
| [`downloadDatabaseBackup`](#downloaddatabasebackup) | Lädt ein Backup zum Download herunter |
| [`ensureBackupDir`](#ensurebackupdir) | Stellt sicher, dass das Backup-Verzeichnis für eine DB existiert |
| [`executeSql`](#executesql) | Führt eine SQL-Abfrage aus (unterstützt mehrere Queries getrennt durch Semikolon) |
| [`generateExampleValue`](#generateexamplevalue) | Generiert Beispielwert basierend auf Typ und Name |
| [`getApiFolders`](#getapifolders) | Gibt alle API-Ordner zurück (Ordner unter backend/api) |
| [`getApiFunctions`](#getapifunctions) | Gibt alle Funktionen aus einem API-Ordner zurück |
| [`getBackupList`](#getbackuplist) | Gibt die Liste aller verfügbaren Backups zurück |
| [`getColumnNames`](#getcolumnnames) | Gibt alle Spaltennamen für eine bestimmte Tabelle zurück |
| [`getDatabaseContext`](#getdatabasecontext) | Holt die Datenbankverbindungsdetails basierend auf database-Parameter |
| [`getDatabaseNames`](#getdatabasenames) | Gibt die Datenbanknamen zurück |
| [`getFunctionParameters`](#getfunctionparameters) | Gibt Parameter-Informationen für eine Funktion zurück |
| [`getKivitendoTables`](#getkivitendotables) | Holt alle Tabellennamen aus der Datenbank mit Beschreibungen (falls vorhanden) |
| [`getLogEntries`](#getlogentries) | Liest Einträge einer Logdatei, neueste zuerst |
| [`getLogFiles`](#getlogfiles) | Liefert die Liste der verfügbaren Logdateien |
| [`getQueryHistory`](#getqueryhistory) | Gibt die Query-History des aktuellen Users zurück |
| [`getSqlKeywords`](#getsqlkeywords) | Gibt SQL-Keywords zurück |
| [`getSqlToolLog`](#getsqltoollog) | Liefert das Audit-Protokoll des SQL-Werkzeugs (neueste zuerst) |
| [`getTableNames`](#gettablenames) | Gibt alle Tabellennamen zurück |
| [`getTablePrimaryKey`](#gettableprimarykey) | Gibt den Primärschlüssel einer Tabelle zurück |
| [`getTablePrimaryKeyInternal`](#gettableprimarykeyinternal) | Interne Funktion: Ermittelt den Primärschlüssel einer Tabelle |
| [`getTableStructure`](#gettablestructure) | Holt die Tabellenstruktur mit Spalten-Kommentaren aus pg_description |
| [`logEntryMatches`](#logentrymatches) | Prüft, ob ein Eintrag den gesetzten Filtern entspricht |
| [`parseLogHeader`](#parselogheader) | Zerlegt eine Kopfzeile eines Logeintrags |
| [`parseSchemaContent`](#parseschemacontent) | Hilfsfunktion: Parst Schema-Content und gibt Analyse zurück |
| [`readLogEntriesReverse`](#readlogentriesreverse) | Liest die letzten Einträge einer Logdatei, neueste zuerst |
| [`resolveLogFile`](#resolvelogfile) | Löst einen vom Client gelieferten Dateinamen in einen Pfad auf |
| [`restoreDatabaseBackup`](#restoredatabasebackup) | Stellt ein Datenbank-Backup wieder her |
| [`runAllTests`](#runalltests) | Fuehrt automatische Tests fuer alle API-Funktionen aus |
| [`runWorkflowTests`](#runworkflowtests) | Fuehrt Workflow-Tests durch (mehrstufige Geschaeftsprozesse) |
| [`saveQueryToHistory`](#savequerytohistory) | Speichert einen erfolgreichen Query in der History |
| [`splitSqlStatements`](#splitsqlstatements) | Splittet SQL-Statements korrekt auf Semikolons, |
| [`sqlToolContext`](#sqltoolcontext) | Zugang zum SQL-Werkzeug — Freigabe, Administratorrolle, Protokoll |
| [`sqlToolGuard`](#sqltoolguard) | Riegel vor jeder Funktion des SQL-Werkzeugs |
| [`sqlToolLog`](#sqltoollog) | Schreibt einen Eintrag ins Audit-Protokoll sql_tool_log |
| [`testParser`](#testparser) | Test-Funktion für den Schema-Parser mit Test-SQL |
| [`testParserReal`](#testparserreal) | Test-Funktion für den Schema-Parser mit echter Schema-Datei |
| [`updateTableRow`](#updatetablerow) | Aktualisiert eine Zeile in einer Tabelle |

## Einzelbeschreibungen

### analyzeQueryForEditing

Analysiert einen SELECT-Query, ob er editierbar ist

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 299</sub>

### clearQueryHistory

Löscht die gesamte Query-History des aktuellen Users

| Parameter | Typ | Beschreibung |
|---|---|---|
| `database` | string | Datenbank: company oder auth (optional, default: company) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "clearQueryHistory",
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 746</sub>

### collectLogFiles

Sammelt alle lesbaren Logdateien mit ihrem vollen Pfad

Der Client kennt nur den Dateinamen, nie den Pfad. Damit lässt
sich über den Parameter keine beliebige Datei des Servers öffnen:
was hier nicht im Array steht, ist nicht lesbar.

**Rückgabe:** array [dateiname =&gt; vollstaendiger pfad]

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 27</sub>

### createAutoBackup

Erstellt ein automatisches Backup einer Datenbank (ohne API-Ausgabe)

Wiederverwendbare Hilfsfunktion für automatische Backups,
z.B. vor Schema-Updates. Gibt Ergebnis als Array zurück
statt JSON via resultInfo().

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$database` | string | 'company' oder 'auth' |
| `$backupName` | string\|null | Optionaler Name (ohne Endung), sonst automatisch generiert |

**Rückgabe:** array ['success' =&gt; bool, 'filename' =&gt; string|null, 'error' =&gt; string|null]

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 15</sub>

### createAutoBackupForClient

Erstellt ein automatisches Backup einer Datenbank mit expliziten Credentials

Wiederverwendbare Hilfsfunktion für automatische Backups beliebiger Datenbanken,
unabhängig von der aktuellen Session. Wird z.B. beim Update aller Mandanten verwendet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$dbCredentials` | array | Array mit Keys: dbhost, dbport, dbname, dbuser, dbpasswd |
| `$backupName` | string\|null | Optionaler Name (ohne Endung), sonst automatisch generiert |

**Rückgabe:** array ['success' =&gt; bool, 'filename' =&gt; string|null, 'error' =&gt; string|null]

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 81</sub>

### createDatabaseBackup

Erstellt ein neues Datenbank-Backup mit pg_dump

**Nicht beschriebene Parameter:** `database`, `name`

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 257</sub>

### deleteAllBackups

Löscht alle Backups der aktuellen Datenbank

**Nicht beschriebene Parameter:** `database`

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 519</sub>

### deleteDatabaseBackup

Löscht ein Datenbank-Backup

**Nicht beschriebene Parameter:** `database`, `filename`

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 473</sub>

### deleteQueryFromHistory

Löscht einen Query aus der History

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID des zu löschenden Queries |

**Nicht beschriebene Parameter:** `database`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "deleteQueryFromHistory",
  "id": 1
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 704</sub>

### deleteTableRow

Löscht eine Zeile aus einer Tabelle

| Parameter | Typ | Beschreibung |
|---|---|---|
| `table` | string | Name der Tabelle |
| `primary_key` | string | Name der Primärschlüssel-Spalte |
| `primary_value` | mixed | Wert des Primärschlüssels |
| `database` | string | Datenbank: company oder auth (optional, default: company) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "deleteTableRow",
  "table": "customer",
  "primary_key": "id",
  "primary_value": 1,
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 546</sub>

### discoverRoutes

Ermittelt alle API-Routen (Ordner + Funktionen) ohne sie auszufuehren

Gibt fuer jeden Ordner die verfuegbaren Aktionen zurueck,
inkl. Route-Pfad, Testdaten und ob die Funktion gefaehrlich ist.
Der Client kann damit Routen per HTTP testen.

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "discoverRoutes"
}
```

<sub>Quelle: `backend/api/developer-tools/auto-test.php`, Zeile 325</sub>

### downloadDatabaseBackup

Lädt ein Backup zum Download herunter

**Nicht beschriebene Parameter:** `database`, `filename`

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 566</sub>

### ensureBackupDir

Stellt sicher, dass das Backup-Verzeichnis für eine DB existiert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$dbName` | string | Name der Datenbank (z.B. "startup" oder "kivitendo_auth") |

**Rückgabe:** string Vollständiger Pfad zum Backup-Verzeichnis

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 137</sub>

### executeSql

Führt eine SQL-Abfrage aus (unterstützt mehrere Queries getrennt durch Semikolon)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | SQL-Query(s) - mehrere Queries mit Semikolon getrennt möglich |
| `database` | string | Datenbank: company oder auth (optional, default: company) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "executeSql",
  "query": "SELECT * FROM customer LIMIT 10",
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 130</sub>

### generateExampleValue

Generiert Beispielwert basierend auf Typ und Name

<sub>Quelle: `backend/api/developer-tools/api-tester.php`, Zeile 261</sub>

### getApiFolders

Gibt alle API-Ordner zurück (Ordner unter backend/api)

<sub>Quelle: `backend/api/developer-tools/api-tester.php`, Zeile 7</sub>

### getApiFunctions

Gibt alle Funktionen aus einem API-Ordner zurück
Liest die index.php und extrahiert alle inkludierten Dateien und deren Funktionen

**Nicht beschriebene Parameter:** `folder`, `key`

<sub>Quelle: `backend/api/developer-tools/api-tester.php`, Zeile 41</sub>

### getBackupList

Gibt die Liste aller verfügbaren Backups zurück

**Nicht beschriebene Parameter:** `database`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getBackupList"
}
```

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 194</sub>

### getColumnNames

Gibt alle Spaltennamen für eine bestimmte Tabelle zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `table` | string | Name der Tabelle |
| `database` | string | Datenbank: company oder auth (optional, default: company) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getColumnNames",
  "table": "customer",
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 817</sub>

### getDatabaseContext

Holt die Datenbankverbindungsdetails basierend auf database-Parameter

Auth-DB: Nutzt Config-Konstanten direkt (keine Session nötig)
Company-DB: Benötigt gültige Session für Client-Zuordnung

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 160</sub>

### getDatabaseNames

Gibt die Datenbanknamen zurück

**Nicht beschriebene Parameter:** `database`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getDatabaseNames"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 895</sub>

### getFunctionParameters

Gibt Parameter-Informationen für eine Funktion zurück
Parst Docblocks und extrahiert @testdata Tag für Beispieldaten

Unterstützt zwei Docblock-Formate:
1. Detailliert: @param string $data['key'] Beschreibung
2. Einfach: @param array $data mit separater Zeile "In $data['key'] steht..."

**Nicht beschriebene Parameter:** `folder`, `function`, `term`

<sub>Quelle: `backend/api/developer-tools/api-tester.php`, Zeile 118</sub>

### getKivitendoTables

Holt alle Tabellennamen aus der Datenbank mit Beschreibungen (falls vorhanden)

Die Beschreibungen kommen aus pg_description (COMMENT ON TABLE)
Falls keine DB-Beschreibung vorhanden ist, wird im Frontend ein Fallback verwendet

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Optionale Parameter (database: 'company' oder 'auth') |

**Nicht beschriebene Parameter:** `database`

**Rückgabe:** string JSON mit Tabellenliste

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 1015</sub>

### getLogEntries

Liest Einträge einer Logdatei, neueste zuerst

| Parameter | Typ | Beschreibung |
|---|---|---|
| `file` | string | Dateiname der Logdatei (ohne Pfad, optional) |
| `limit` | int | Anzahl Einträge je Seite (Vorgabe 20) |
| `offset` | int | Anzahl zu überspringender Einträge (Vorgabe 0) |
| `level` | string | Filter auf Log-Level: ERROR, WARNING, INFO, DEBUG (optional) |
| `search` | string | Filter auf Text im Eintrag (optional) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getLogEntries",
  "file": "opensource_erp.api.debug.log",
  "limit": 20,
  "offset": 0,
  "level": "",
  "search": ""
}
```

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 295</sub>

### getLogFiles

Liefert die Liste der verfügbaren Logdateien

**Nicht beschriebene Parameter:** `file`, `level`, `limit`, `offset`, `search`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getLogFiles"
}
```

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 263</sub>

### getQueryHistory

Gibt die Query-History des aktuellen Users zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Maximale Anzahl an Queries (optional, default: 50, max: 500) |
| `database` | string | Datenbank: company oder auth (optional, default: company) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getQueryHistory",
  "limit": 50,
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 658</sub>

### getSqlKeywords

Gibt SQL-Keywords zurück

**Nicht beschriebene Parameter:** `database`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getSqlKeywords"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 862</sub>

### getSqlToolLog

Liefert das Audit-Protokoll des SQL-Werkzeugs (neueste zuerst)

Nur für Systemadministratoren — auch wenn das Werkzeug abgeschaltet ist,
damit frühere Nutzung nachvollziehbar bleibt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Maximale Anzahl Einträge (optional, Standard 200, max 2000) |

**Nicht beschriebene Parameter:** `database`, `query`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getSqlToolLog",
  "limit": 200
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 106</sub>

### getTableNames

Gibt alle Tabellennamen zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `database` | string | Datenbank: company oder auth (optional, default: company) |

**Nicht beschriebene Parameter:** `table`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getTableNames",
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 783</sub>

### getTablePrimaryKey

Gibt den Primärschlüssel einer Tabelle zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `table` | string | Name der Tabelle |
| `database` | string | Datenbank: company oder auth (optional, default: company) |

**Nicht beschriebene Parameter:** `primary_key`, `primary_value`, `updates`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getTablePrimaryKey",
  "table": "customer",
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 401</sub>

### getTablePrimaryKeyInternal

Interne Funktion: Ermittelt den Primärschlüssel einer Tabelle

**Nicht beschriebene Parameter:** `database`, `table`

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 376</sub>

### getTableStructure

Holt die Tabellenstruktur mit Spalten-Kommentaren aus pg_description

Gibt Spalteninformationen inkl. COMMENT ON COLUMN zurück.
Die Spalten-Kommentare werden über pg_description mit objsubid = ordinal_position geholt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Array mit 'table' (Tabellenname) und optional 'database' (company\|auth) |

**Nicht beschriebene Parameter:** `database`, `table`

**Rückgabe:** string JSON mit Spaltenstruktur inkl. Kommentare

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "getTableStructure",
  "table": "employee_config_oserp",
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 932</sub>

### logEntryMatches

Prüft, ob ein Eintrag den gesetzten Filtern entspricht

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$entry` | array | Logeintrag |
| `$level` | string | Gesuchter Log-Level ('' = alle) |
| `$search` | string | Suchbegriff ('' = alle) |

**Rückgabe:** bool

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 146</sub>

### parseLogHeader

Zerlegt eine Kopfzeile eines Logeintrags

Erkannt werden zwei Formate:
  1. writeLog():  [2026-09-18 07:59:49] [pid 5544] [INFO] -&gt; Nachricht
  2. PHP-Fehlerlog: [18-Sep-2026 10:44:00 UTC] PHP Warning: ...

Zeilen, die zu keinem Muster passen, gehören zum vorherigen Eintrag
(mehrzeilige print_r- oder var_dump-Ausgaben).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$line` | string | Zeile aus der Logdatei |

**Rückgabe:** array|null ['timestamp', 'pid', 'level', 'message'] oder null

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 104</sub>

### parseSchemaContent

Hilfsfunktion: Parst Schema-Content und gibt Analyse zurück

<sub>Quelle: `backend/api/developer-tools/test-parser.php`, Zeile 80</sub>

### readLogEntriesReverse

Liest die letzten Einträge einer Logdatei, neueste zuerst

Die Datei wird blockweise von hinten gelesen, damit auch bei einer
10-MB-Datei nur die tatsächlich benötigten Einträge im Speicher landen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$path` | string | Vollständiger Pfad zur Logdatei |
| `$limit` | int | Anzahl Einträge |
| `$offset` | int | Wie viele passende Einträge übersprungen werden |
| `$level` | string | Filter auf Log-Level ('' = alle) |
| `$search` | string | Filter auf Text ('' = alle) |

**Rückgabe:** array ['entries', 'has_more', 'truncated']

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 170</sub>

### resolveLogFile

Löst einen vom Client gelieferten Dateinamen in einen Pfad auf

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | string\|null | Dateiname aus dem Request |

**Rückgabe:** string|null Vollständiger Pfad oder null

<sub>Quelle: `backend/api/developer-tools/log-viewer.php`, Zeile 69</sub>

### restoreDatabaseBackup

Stellt ein Datenbank-Backup wieder her

**Nicht beschriebene Parameter:** `database`, `filename`

<sub>Quelle: `backend/api/developer-tools/database-backup.php`, Zeile 327</sub>

### runAllTests

Fuehrt automatische Tests fuer alle API-Funktionen aus
Verwendet die @testdata Annotationen aus den Docblocks
Ruft Funktionen direkt auf (kein cURL, funktioniert auch mit Single-Thread-Server)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `folder` | string | Optionaler Filter: nur diesen Ordner testen |
| `function` | string | Optionaler Filter: nur diese Funktion testen (erfordert folder) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "runAllTests"
}
```

<sub>Quelle: `backend/api/developer-tools/auto-test.php`, Zeile 192</sub>

### runWorkflowTests

Fuehrt Workflow-Tests durch (mehrstufige Geschaeftsprozesse)

Testet z.B. Auftrag -&gt; Rechnung Konvertierung:
- Auftrag mit Positionen anlegen
- In Rechnung umwandeln
- Pruefen: Auftragsnummer, Positionen, Betraege
- Test-Daten aufraeumen

**Nicht beschriebene Parameter:** `workflow`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "runWorkflowTests"
}
```

<sub>Quelle: `backend/api/developer-tools/auto-test.php`, Zeile 360</sub>

### saveQueryToHistory

Speichert einen erfolgreichen Query in der History

**Nicht beschriebene Parameter:** `database`, `limit`

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 633</sub>

### splitSqlStatements

Splittet SQL-Statements korrekt auf Semikolons,
ohne innerhalb von Single-Quoted Strings oder Dollar-Quoting zu trennen.
Entfernt SQL-Kommentare (-- und Block-Kommentare) nur ausserhalb von Strings.

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 1050</sub>

### sqlToolContext

Zugang zum SQL-Werkzeug — Freigabe, Administratorrolle, Protokoll

Das Werkzeug ist standardmäßig AUS (defaults_oserp.developer_sql_tool_enabled,
Firmenkonfiguration → Features → Werkzeuge) und auch eingeschaltet nur für
Systemadministratoren (isSystemAdmin). Jede Ausführung, Änderung, Löschung,
Ablehnung und jeder Fehler steht in sql_tool_log — mit Benutzer, IP und
Statement. Das Protokoll kennt keinen Löschpfad über die API.

**Rückgabe:** array ['user_id', 'login', 'enabled', 'admin', 'ip']

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 15</sub>

### sqlToolGuard

Riegel vor jeder Funktion des SQL-Werkzeugs

Abgewiesene Zugriffe landen ebenfalls im Protokoll (action 'denied').

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$action` | string | Name der API-Funktion |
| `$database` | string | company \| auth |
| `$statement` | string\|null | Statement, das ausgeführt werden sollte (wenn bekannt) |

**Rückgabe:** array Kontext aus sqlToolContext()

**Fehler:** ApiError SQL_TOOL_DISABLED | SQL_TOOL_FORBIDDEN

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 46</sub>

### sqlToolLog

Schreibt einen Eintrag ins Audit-Protokoll sql_tool_log

Ein Fehler beim Protokollieren darf die eigentliche Antwort nicht
verhindern — er wird ins API-Log geschrieben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$action` | string | executeSql \| updateTableRow \| deleteTableRow \| denied |
| `$database` | string | company \| auth |
| `$statement` | string\|null | Ausgeführtes SQL |
| `$success` | bool |  |
| `$error` | string\|null | Fehlermeldung oder Ablehnungsgrund |
| `$rowCount` | int\|null |  |
| `$ms` | float\|null | Laufzeit in Millisekunden |

**Nicht beschriebene Parameter:** `limit`

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 72</sub>

### testParser

Test-Funktion für den Schema-Parser mit Test-SQL

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Eingabedaten (nicht verwendet) |

**Nicht beschriebene Parameter:** `dbName`

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "testParser"
}
```

<sub>Quelle: `backend/api/developer-tools/test-parser.php`, Zeile 11</sub>

### testParserReal

Test-Funktion für den Schema-Parser mit echter Schema-Datei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `dbName` | string | Name der Datenbank (z.B. "startup") |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "testParserReal",
  "dbName": "startup"
}
```

<sub>Quelle: `backend/api/developer-tools/test-parser.php`, Zeile 41</sub>

### updateTableRow

Aktualisiert eine Zeile in einer Tabelle

| Parameter | Typ | Beschreibung |
|---|---|---|
| `table` | string | Name der Tabelle |
| `primary_key` | string | Name der Primärschlüssel-Spalte |
| `primary_value` | mixed | Wert des Primärschlüssels |
| `updates` | array | Assoziatives Array mit Spalte =&gt; Wert |
| `database` | string | Datenbank: company oder auth (optional, default: company) |

Beispiel (`POST /api/developer-tools/`):

```json
{
  "action": "updateTableRow",
  "table": "customer",
  "primary_key": "id",
  "primary_value": 1,
  "updates": {
    "name": "Test"
  },
  "database": "company"
}
```

<sub>Quelle: `backend/api/developer-tools/sql-tool.php`, Zeile 438</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_isDangerousAction` | Prueft, ob eine Aktion Daten veraendert oder nach aussen wirkt und deshalb |
| `_scanApiFolders` | Scannt API-Ordner und extrahiert Funktionen mit Docblocks |
| `_testWorkflowCustomerCreateRead` | Workflow: Kunde anlegen & lesen |
| `_testWorkflowOrderToInvoice` | Workflow: Auftrag -&gt; Rechnung |

Ohne Beschreibung: `_cleanupTestOrder`, `_getCoreFiles`, `_getDangerousFunctions`, `_getHelperFunctions`
