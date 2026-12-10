<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul admin

Endpunkt: `POST /api/admin/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

21 Funktionen: 21 Aktionen (21 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`adminBool`](#adminbool) | Wandelt Booleans aus JSON/Formularen robust um |
| [`adminIntList`](#adminintlist) | Liefert eine Liste von Ganzzahlen aus einem Request-Feld |
| [`adminRenameEmployeeLogin`](#adminrenameemployeelogin) | Benennt den Mitarbeiter-Login in allen Firmen des Benutzers um |
| [`adminUpgradeClientSchema`](#adminupgradeclientschema) | Spielt das OSERP-Schema (crm + aktive Erweiterungen) in die Firmen-DB eines Mandanten ein |
| [`createShopSigningKey`](#createshopsigningkey) | Erzeugt das Schlüsselpaar der Shop-Erweiterung oder ersetzt es |
| [`deleteClient`](#deleteclient) | Löscht eine Firma (Registrierung) — optional samt Datenbank |
| [`deleteGroup`](#deletegroup) | Löscht eine Gruppe (Mitgliedschaften und Rechte per ON DELETE CASCADE) |
| [`deleteUser`](#deleteuser) | Löscht einen Benutzer |
| [`getAdminOverview`](#getadminoverview) | Lädt die komplette Verwaltungsübersicht in einer Abfrage |
| [`getShopSigningKeyStatus`](#getshopsigningkeystatus) | Stand des Signaturschlüssels |
| [`getSystemSettings`](#getsystemsettings) | Systemeinstellungen zum Bearbeiten |
| [`listServerDatabases`](#listserverdatabases) | Listet die Datenbanken des Auth-Servers mit Einordnung (Firma? registriert?) |
| [`saveClient`](#saveclient) | Registriert eine vorhandene Datenbank als Firma oder speichert eine Firma |
| [`saveGroup`](#savegroup) | Legt eine Gruppe an oder speichert sie (Name, Beschreibung, Rechte, Mitglieder, Firmen) |
| [`saveSystemSettings`](#savesystemsettings) | Speichert die Systemeinstellungen |
| [`saveUser`](#saveuser) | Legt einen Benutzer an oder speichert ihn |
| [`systemSettingsEffective`](#systemsettingseffective) | Der Wert, der für einen Eintrag gerade gilt |
| [`systemSettingsSchema`](#systemsettingsschema) | Die bearbeitbaren Einträge |
| [`systemSettingsValue`](#systemsettingsvalue) | Prüft einen eingegebenen Wert und wandelt ihn in den Typ der Datei |
| [`testClientConnection`](#testclientconnection) | Testet die Verbindung zu einer Firmen-Datenbank und meldet, was drin ist |
| [`upgradeClientSchema`](#upgradeclientschema) | Bringt die Firmen-Datenbank eines Mandanten auf den aktuellen OSERP-Schema-Stand |

## Einzelbeschreibungen

### adminBool

Wandelt Booleans aus JSON/Formularen robust um

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$v` | mixed | Wert |

**Rückgabe:** bool

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 20</sub>

### adminIntList

Liefert eine Liste von Ganzzahlen aus einem Request-Feld

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$v` | mixed | Wert (Array oder nichts) |

**Rückgabe:** array

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 30</sub>

### adminRenameEmployeeLogin

Benennt den Mitarbeiter-Login in allen Firmen des Benutzers um

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$auth` | ApiSession | Auth-Verbindung |
| `$userId` | int | Benutzer-ID |
| `$oldLogin` | string | Alter Login |
| `$newLogin` | string | Neuer Login |

**Nicht beschriebene Parameter:** `id`

**Rückgabe:** array Warnungen

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 273</sub>

### adminUpgradeClientSchema

Spielt das OSERP-Schema (crm + aktive Erweiterungen) in die Firmen-DB eines Mandanten ein

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$auth` | ApiSession | Auth-Verbindung |
| `$clientId` | int | Mandanten-ID |

**Nicht beschriebene Parameter:** `backup`, `confirm_dbname`, `drop_database`, `id`

**Rückgabe:** array Warnungen

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 516</sub>

### createShopSigningKey

Erzeugt das Schlüsselpaar der Shop-Erweiterung oder ersetzt es

Ein ersetzter Schlüssel gilt sofort: HugoCMS weist die Signaturen ab, bis
dort der neue öffentliche Schlüssel eingetragen ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `replace` | bool | vorhandenen Schlüssel ersetzen |

**Rückgabe:** void Stand wie getShopSigningKeyStatus

Beispiel (`POST /api/admin/`):

```json
{
  "action": "createShopSigningKey",
  "replace": false
}
```

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 348</sub>

### deleteClient

Löscht eine Firma (Registrierung) — optional samt Datenbank

Die Datenbank wird nur gelöscht, wenn drop_database gesetzt ist UND der
übergebene Bestätigungsname exakt dem Datenbanknamen entspricht. Vorher wird
ein Backup gezogen (pg_dump nach BACKUP_BASE_DIR), außer backup = false.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Firmen-ID |
| `drop_database` | bool | Datenbank ebenfalls löschen |
| `confirm_dbname` | string | Zur Sicherheit: Datenbankname wiederholen |
| `backup` | bool | Vorher Backup erstellen (Standard: true) |

**Nicht beschriebene Parameter:** `dbhost`, `dbname`, `dbpasswd`, `dbport`, `dbuser`

Beispiel (`POST /api/admin/`):

```json
{
  "action": "deleteClient",
  "id": 999,
  "drop_database": false
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 560</sub>

### deleteGroup

Löscht eine Gruppe (Mitgliedschaften und Rechte per ON DELETE CASCADE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Gruppen-ID |

**Nicht beschriebene Parameter:** `dbhost`, `dbname`, `dbpasswd`, `dbport`, `dbuser`, `group_ids`, `is_default`, `name`, `user_ids`

Beispiel (`POST /api/admin/`):

```json
{
  "action": "deleteGroup",
  "id": 999
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 404</sub>

### deleteUser

Löscht einen Benutzer

Wie kivitendo: Mitarbeiter-Datensätze in den Firmen bleiben als "gelöscht"
erhalten (Belege zeigen weiter den Namen). Der eigene Benutzer kann nicht
gelöscht werden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Benutzer-ID |

**Nicht beschriebene Parameter:** `client_ids`, `description`, `name`, `rights`, `user_ids`

Beispiel (`POST /api/admin/`):

```json
{
  "action": "deleteUser",
  "id": 999
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 301</sub>

### getAdminOverview

Lädt die komplette Verwaltungsübersicht in einer Abfrage

Benutzer (mit Stammdaten, Gruppen, Firmen), Gruppen (mit Rechten, Mitgliedern,
Firmen), Firmen (mit Zugangsdaten ohne Passwort, Benutzern, Gruppen), Rechtekatalog,
Kontenrahmen und der Administrator-Status des Aufrufers.

**Nicht beschriebene Parameter:** `client_ids`, `countrycode`, `dateformat`, `email`, `fax`, `group_ids`, `id`, `is_admin`, `login`, `name`, `numberformat`, `password`, `signature`, `tel`

Beispiel (`POST /api/admin/`):

```json
{
  "action": "getAdminOverview"
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 46</sub>

### getShopSigningKeyStatus

Stand des Signaturschlüssels

**Nicht beschriebene Parameter:** `replace`

**Rückgabe:** void available, exists, valid, public_key, writable, file

Beispiel (`POST /api/admin/`):

```json
{
  "action": "getShopSigningKeyStatus"
}
```

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 332</sub>

### getSystemSettings

Systemeinstellungen zum Bearbeiten

Je Eintrag der Wert aus der Datei (null, wenn er dort fehlt) und der Wert,
der gerade gilt. Vom Passwort kommt nur, ob eines hinterlegt ist. Einträge,
die das Formular nicht kennt, kommen nur mit Namen — sie könnten Geheimnisse
anderer Teile enthalten.

**Nicht beschriebene Parameter:** `values`

**Rückgabe:** void

Beispiel (`POST /api/admin/`):

```json
{
  "action": "getSystemSettings"
}
```

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 159</sub>

### listServerDatabases

Listet die Datenbanken des Auth-Servers mit Einordnung (Firma? registriert?)

Grundlage für "Vorhandene Datenbank verbinden": zeigt, welche Datenbanken
kivitendo-/OSERP-Firmen sind und welche davon noch keinem Mandanten zugeordnet
sind. Die Untersuchung nutzt die Auth-Zugangsdaten aus settings.ini.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `inspect` | bool | Jede Datenbank öffnen und einordnen (Standard: true) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/admin/`):

```json
{
  "action": "listServerDatabases",
  "inspect": true
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 663</sub>

### saveClient

Registriert eine vorhandene Datenbank als Firma oder speichert eine Firma

Für neue Datenbanken siehe createCompany (backend/api/company). Ein leeres
DB-Passwort lässt beim Speichern das gespeicherte Passwort unverändert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Firmen-ID (leer = neu registrieren) |
| `name` | string | Firmenname |
| `dbhost` | string | DB-Host |
| `dbport` | int | DB-Port |
| `dbname` | string | Datenbankname |
| `dbuser` | string | DB-Benutzer |
| `dbpasswd` | string | DB-Passwort (leer = unverändert) |
| `is_default` | bool | Standard-Mandant in der Anmeldemaske |
| `user_ids` | array | Benutzer mit Zugang |
| `group_ids` | array | Gruppen, die hier gelten |

Beispiel (`POST /api/admin/`):

```json
{
  "action": "saveClient",
  "name": "Testfirma",
  "dbhost": "localhost",
  "dbport": 5432,
  "dbname": "testfirma",
  "dbuser": "postgres",
  "dbpasswd": "",
  "is_default": false,
  "user_ids": [
    1
  ],
  "group_ids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 433</sub>

### saveGroup

Legt eine Gruppe an oder speichert sie (Name, Beschreibung, Rechte, Mitglieder, Firmen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Gruppen-ID (leer = neu) |
| `name` | string | Name |
| `description` | string | Beschreibung |
| `rights` | array | Erteilte Rechte (Namen aus auth.master_rights) |
| `user_ids` | array | Mitglieder |
| `client_ids` | array | Firmen, in denen die Gruppe gilt |

Beispiel (`POST /api/admin/`):

```json
{
  "action": "saveGroup",
  "name": "Werkstatt",
  "description": "Werkstattmitarbeiter",
  "rights": [
    "sales_order_edit"
  ],
  "user_ids": [],
  "client_ids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 343</sub>

### saveSystemSettings

Speichert die Systemeinstellungen

Nur mitgeschickte, bekannte Einträge zählen; ein leerer Wert entfernt den
Eintrag, dann gilt die Vorgabe aus config.php. Beim Passwort heißt leer:
behalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `values` | array | Abschnitt -&gt; Schlüssel -&gt; Wert |

**Rückgabe:** void

Beispiel (`POST /api/admin/`):

```json
{
  "action": "saveSystemSettings",
  "values": {
    "system": {
      "debug": false
    }
  }
}
```

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 217</sub>

### saveUser

Legt einen Benutzer an oder speichert ihn

Stammdaten landen kivitendo-kompatibel in auth.user_config (name, email, tel, fax,
signature, countrycode, dateformat, numberformat, ...). Der Administrator-Status
steht als oserp_admin ebenfalls dort (kivitendo ignoriert den Schlüssel).
Nach dem Speichern werden die Mitarbeiter-Datensätze aller zugeordneten Firmen
abgeglichen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Benutzer-ID (leer = neu) |
| `login` | string | Anmeldename |
| `password` | string | Neues Passwort (leer = unverändert; bei Neuanlage Pflicht) |
| `name` | string | Anzeigename |
| `email` | string | E-Mail |
| `tel` | string | Telefon |
| `fax` | string | Fax |
| `signature` | string | E-Mail-Signatur |
| `countrycode` | string | Sprache (de, en, ...) |
| `dateformat` | string | Datumsformat (dd.mm.yy, ...) |
| `numberformat` | string | Zahlenformat (1.000,00, ...) |
| `is_admin` | bool | Systemadministrator |
| `group_ids` | array | Gruppen-IDs |
| `client_ids` | array | Firmen-IDs |

Beispiel (`POST /api/admin/`):

```json
{
  "action": "saveUser",
  "login": "max",
  "password": "geheim123",
  "name": "Max Mustermann",
  "email": "max@example.org",
  "is_admin": false,
  "group_ids": [
    1
  ],
  "client_ids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 171</sub>

### systemSettingsEffective

Der Wert, der für einen Eintrag gerade gilt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$abschnitt` | string | Abschnitt |
| `$schluessel` | string | Schlüssel |
| `$art` | array | Eintrag aus systemSettingsSchema() |

**Rückgabe:** mixed

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 92</sub>

### systemSettingsSchema

Die bearbeitbaren Einträge

Abschnitt -&gt; Schlüssel -&gt; Art, dazu die Konstante aus config.php, deren Wert
gerade gilt. Die Oberfläche baut ihr Formular daraus; eine eigene Liste
führt sie nicht.

Der Datenbankzugang ist vollständig Pflicht: ohne Eintrag fiele er auf
Vorgaben zurück, die auf keinem echten Server stimmen.

**Rückgabe:** array

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 40</sub>

### systemSettingsValue

Prüft einen eingegebenen Wert und wandelt ihn in den Typ der Datei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | string | "abschnitt.schluessel" für die Meldung |
| `$art` | array | Eintrag aus systemSettingsSchema() |
| `$wert` | mixed | Eingabe |

**Rückgabe:** array [Wert oder null für "Eintrag entfernen", Fehlertext oder '']

<sub>Quelle: `backend/api/admin/system_settings.php`, Zeile 107</sub>

### testClientConnection

Testet die Verbindung zu einer Firmen-Datenbank und meldet, was drin ist

Entweder per Firmen-ID (nutzt das gespeicherte Passwort) oder mit frei
eingegebenen Zugangsdaten (leeres Passwort bei bekannter ID = gespeichertes).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Firmen-ID (optional) |
| `dbhost` | string | Host |
| `dbport` | int | Port |
| `dbname` | string | Datenbank |
| `dbuser` | string | Benutzer |
| `dbpasswd` | string | Passwort |

**Nicht beschriebene Parameter:** `inspect`

Beispiel (`POST /api/admin/`):

```json
{
  "action": "testClientConnection",
  "dbhost": "localhost",
  "dbport": 5432,
  "dbname": "testfirma",
  "dbuser": "postgres",
  "dbpasswd": ""
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 631</sub>

### upgradeClientSchema

Bringt die Firmen-Datenbank eines Mandanten auf den aktuellen OSERP-Schema-Stand

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Firmen-ID |

Beispiel (`POST /api/admin/`):

```json
{
  "action": "upgradeClientSchema",
  "id": 1
}
```

<sub>Quelle: `backend/api/admin/admin.php`, Zeile 705</sub>
