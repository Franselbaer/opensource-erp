<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul oserp_config

Endpunkt: `POST /api/oserp_config/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

39 Funktionen: 39 Aktionen (26 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`applyHourlyRateToServices`](#applyhourlyratetoservices) | Setzt den Standard-Stundensatz samt Bezugseinheit und überträgt ihn als |
| [`deleteEmployeeConfig`](#deleteemployeeconfig) | Löscht einen Employee-Config-Wert |
| [`deleteEmployeeSignature`](#deleteemployeesignature) | Unterschrift entfernen. |
| [`deleteMasterListItem`](#deletemasterlistitem) | Löscht einen Eintrag, sofern er nirgends verwendet wird. |
| [`deletePrinter`](#deleteprinter) | Löscht einen Drucker |
| [`getCompanyConfig`](#getcompanyconfig) | Lädt die komplette Company-Config ohne Session-Reload und CV-Daten. |
| [`getDefaults`](#getdefaults) | Lädt die Firmenkonfiguration (defaults + defaults_oserp) frisch aus der DB |
| [`getEmployeesConfig`](#getemployeesconfig) | Lädt alle Mitarbeiter für die Mandantenkonfiguration |
| [`getEmployeeSignature`](#getemployeesignature) | Unterschrift des angemeldeten Mitarbeiters als Data-URL (oder null). |
| [`getExtensions`](#getextensions) | Liefert alle verfügbaren Erweiterungen samt Aktivierungszustand |
| [`getMasterLists`](#getmasterlists) | Alle Stammdaten-Listen in einer Abfrage. Jeder Eintrag trägt ein Feld |
| [`getPrinters`](#getprinters) | Lädt alle Drucker aus der printers-Tabelle |
| [`getServiceLicense`](#getservicelicense) | Stand des Servicevertrags der Firma: Inhaber, Laufzeit und je Funktion |
| [`masterListDefinition`](#masterlistdefinition) | Liefert die Definition einer Liste oder beendet die Anfrage mit Fehler. |
| [`masterListDefinitions`](#masterlistdefinitions) | Whitelist aller pflegbaren Listen. |
| [`masterListUsedSql`](#masterlistusedsql) | SQL-Ausdruck "wird verwendet" für einen Alias der Haupttabelle. |
| [`reorderMasterList`](#reordermasterlist) | Speichert die Reihenfolge einer Liste (Position = Array-Index). |
| [`saveClientDefault`](#saveclientdefault) | Speichert einen einzelnen defaults_oserp-Wert (Upsert) |
| [`saveDefaults`](#savedefaults) | Speichert die Firmenkonfiguration (defaults) |
| [`saveEmployeeConfig`](#saveemployeeconfig) | Speichert einen Employee-Config-Wert (Key/Value) |
| [`saveEmployeeSignature`](#saveemployeesignature) | Unterschrift speichern (ersetzt eine vorhandene). |
| [`saveExtensions`](#saveextensions) | Setzt die aktiven Erweiterungen |
| [`saveMasterListItem`](#savemasterlistitem) | Legt einen Eintrag an oder ändert ihn — eine Abfrage je Vorgang. |
| [`savePrinter`](#saveprinter) | Speichert einen Drucker (INSERT oder UPDATE) |
| [`saveServiceLicense`](#saveservicelicense) | Trägt den Lizenzschlüssel des Servicevertrags ein. Ein Schlüssel mit |
| [`setEmployeeObsolete`](#setemployeeobsolete) | Setzt einen Mitarbeiter auf obsolet oder wieder aktiv |

## Einzelbeschreibungen

### applyHourlyRateToServices

Setzt den Standard-Stundensatz samt Bezugseinheit und überträgt ihn als
Verkaufspreis auf alle gültigen Dienstleistungen mit dieser Einheit.

Satz:    defaults.customer_hourly_rate (kivitendo-Spalte; kivitendo nutzt sie
         nur als Vorbelegung neuer Kunden)
Einheit: defaults_oserp.hourly_rate_unit — muss eine Dienstleistungs-Einheit
         aus der units-Tabelle sein, sonst wird nichts geändert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `rate` | float | Stundensatz netto |
| `unit` | string | Dienstleistungs-Einheit (units.name, type = service) |

**Nicht beschriebene Parameter:** `key`, `value`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "applyHourlyRateToServices",
  "rate": 75,
  "unit": "Std"
}
```

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 447</sub>

### deleteEmployeeConfig

Löscht einen Employee-Config-Wert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `key` | string | Config-Schlüssel |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "deleteEmployeeConfig",
  "key": "view-history"
}
```

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 601</sub>

### deleteEmployeeSignature

Unterschrift entfernen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter (kommt aus dem Store) |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "deleteEmployeeSignature",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/oserp_config/signature.php`, Zeile 61</sub>

### deleteMasterListItem

Löscht einen Eintrag, sofern er nirgends verwendet wird.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `list` | string | Listenname |
| `id` | int | Eintrag |

**Nicht beschriebene Parameter:** `ids`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "deleteMasterListItem",
  "list": "department",
  "id": 0
}
```

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 324</sub>

### deletePrinter

Löscht einen Drucker

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Drucker-ID |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "deletePrinter",
  "id": 1
}
```

<sub>Quelle: `backend/api/oserp_config/printers.php`, Zeile 96</sub>

### getCompanyConfig

Lädt die komplette Company-Config ohne Session-Reload und CV-Daten.
Wird nach Config-Mutationen aufgerufen statt restoreSession().

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getCompanyConfig"
}
```

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 10</sub>

### getDefaults

Lädt die Firmenkonfiguration (defaults + defaults_oserp) frisch aus der DB

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter benötigt) |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getDefaults"
}
```

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 231</sub>

### getEmployeesConfig

Lädt alle Mitarbeiter für die Mandantenkonfiguration

Aktive Mitarbeiter zuerst (alphabetisch), obsolete danach.
`deleted` ist das kivitendo-Kennzeichen für "obsolet": der Mitarbeiter
verschwindet aus Auswahllisten, historische Belege bleiben aber erhalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter benötigt) |

**Nicht beschriebene Parameter:** `id`, `obsolete`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getEmployeesConfig"
}
```

<sub>Quelle: `backend/api/oserp_config/employees.php`, Zeile 14</sub>

### getEmployeeSignature

Unterschrift des angemeldeten Mitarbeiters als Data-URL (oder null).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter (kommt aus dem Store) |

**Nicht beschriebene Parameter:** `image`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getEmployeeSignature",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/oserp_config/signature.php`, Zeile 19</sub>

### getExtensions

Liefert alle verfügbaren Erweiterungen samt Aktivierungszustand

Der Katalog wird aus dem Dateisystem gelesen: jedes Verzeichnis unter
backend/upstall/ mit einer extension.json ist eine Erweiterung. Verzeichnisse
ohne diese Datei (crm, skr03, skr04) sind keine und erscheinen nicht.

**Nicht beschriebene Parameter:** `extensions`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getExtensions"
}
```

<sub>Quelle: `backend/api/oserp_config/extensions.php`, Zeile 13</sub>

### getMasterLists

Alle Stammdaten-Listen in einer Abfrage. Jeder Eintrag trägt ein Feld
`used` (true = irgendwo referenziert, dann nicht löschbar).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter benötigt) |

**Nicht beschriebene Parameter:** `item`, `list`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getMasterLists"
}
```

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 213</sub>

### getPrinters

Lädt alle Drucker aus der printers-Tabelle

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | (keine Parameter benötigt) |

**Nicht beschriebene Parameter:** `hide_factura`, `id`, `printer_command`, `printer_description`, `template_code`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getPrinters"
}
```

<sub>Quelle: `backend/api/oserp_config/printers.php`, Zeile 10</sub>

### getServiceLicense

Stand des Servicevertrags der Firma: Inhaber, Laufzeit und je Funktion
(Werkstattplaner, Kundenportal), ob der Hinweis „Servicevertrag nötig"
fällig ist. Beginnt dabei den Testzeitraum neu eingeschalteter Funktionen.

**Nicht beschriebene Parameter:** `key`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "getServiceLicense"
}
```

<sub>Quelle: `backend/api/oserp_config/license.php`, Zeile 14</sub>

### masterListDefinition

Liefert die Definition einer Liste oder beendet die Anfrage mit Fehler.

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 169</sub>

### masterListDefinitions

Whitelist aller pflegbaren Listen.

Je Liste:
  table    Tabellenname
  label    Spalte, die den Eintrag benennt (Pflichtfeld, eindeutig)
  columns  pflegbare Spalten mit Typ: text | int | numeric | bool
  sort     Sortierspalte (null = keine Reihenfolge, Liste alphabetisch)
  order    ORDER BY für die Ausgabe
  used     Verwendungsprüfung: [Tabelle, Fremdspalte, eigene Spalte, optional];
           optional = true: Tabelle gibt es nicht in jeder Datenbank
  locked   Spalten, die bei verwendeten Einträgen nicht mehr änderbar sind
  mtime    Tabelle hat eine mtime-Spalte (wird bei Änderung gesetzt)

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 26</sub>

### masterListUsedSql

SQL-Ausdruck "wird verwendet" für einen Alias der Haupttabelle.

Als optional gekennzeichnete Tabellen zählen nur, wenn es sie in dieser
Datenbank gibt — sonst scheiterte die ganze Abfrage an der fehlenden
Tabelle. Das Ergebnis der Prüfung gilt für den ganzen Aufruf.

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 185</sub>

### reorderMasterList

Speichert die Reihenfolge einer Liste (Position = Array-Index).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `list` | string | Listenname (nur Listen mit Sortierspalte) |
| `ids` | int[] | IDs in gewünschter Reihenfolge |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "reorderMasterList",
  "list": "partsgroup",
  "ids": []
}
```

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 354</sub>

### saveClientDefault

Speichert einen einzelnen defaults_oserp-Wert (Upsert)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `key` | string | Config-Schlüssel |
| `value` | string | Config-Wert (leer = löschen) |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "saveClientDefault",
  "key": "company_logo",
  "value": "data:image/png;base64,..."
}
```

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 504</sub>

### saveDefaults

Speichert die Firmenkonfiguration (defaults)

Diese Funktion wird automatisch von api.call.php aufgerufen
wenn action: 'saveDefaults' im Request ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit 'data' Key |

**Nicht beschriebene Parameter:** `crmData`, `data`, `rate`, `unit`

**Rückgabe:** void

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 297</sub>

### saveEmployeeConfig

Speichert einen Employee-Config-Wert (Key/Value)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `key` | string | Config-Schlüssel |
| `value` | string | Config-Wert |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "saveEmployeeConfig",
  "key": "default_printer_id",
  "value": "1172"
}
```

<sub>Quelle: `backend/api/oserp_config/defaults.php`, Zeile 545</sub>

### saveEmployeeSignature

Unterschrift speichern (ersetzt eine vorhandene).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter (kommt aus dem Store) |
| `image` | string | PNG als Data-URL, höchstens 1 MB (die Vorlage bindet es als .png ein) |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "saveEmployeeSignature",
  "employee_id": 1,
  "image": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
}
```

<sub>Quelle: `backend/api/oserp_config/signature.php`, Zeile 35</sub>

### saveExtensions

Setzt die aktiven Erweiterungen

Nicht gelistete Erweiterungen werden deaktiviert. Die Daten einer
deaktivierten Erweiterung bleiben erhalten — beim erneuten Aktivieren ist
der alte Stand wieder da.

Rechteprüfung bewusst wie im übrigen Konfigurations-Backend: keine. Wer die
Firmenkonfiguration öffnen darf, darf sie auch speichern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `extensions` | array | Namen der zu aktivierenden Erweiterungen |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "saveExtensions",
  "extensions": [
    "lxcars"
  ]
}
```

<sub>Quelle: `backend/api/oserp_config/extensions.php`, Zeile 64</sub>

### saveMasterListItem

Legt einen Eintrag an oder ändert ihn — eine Abfrage je Vorgang.
Nur Spalten der Whitelist werden übernommen. Die Eindeutigkeit der
Bezeichnung prüft das SQL selbst (kein Treffer = Duplikat); gesperrte
Spalten bleiben bei verwendeten Einträgen per CASE unverändert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `list` | string | Listenname (Schlüssel aus masterListDefinitions) |
| `item` | array | Felder, bei Änderung mit id |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "saveMasterListItem",
  "list": "department",
  "item": {
    "description": "Werkstatt"
  }
}
```

<sub>Quelle: `backend/api/oserp_config/master_lists.php`, Zeile 246</sub>

### savePrinter

Speichert einen Drucker (INSERT oder UPDATE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | string | Drucker-ID (leer = neuer Drucker) |
| `printer_description` | string | Beschreibung |
| `printer_command` | string | Druckbefehl |
| `template_code` | string | Template-Code |
| `hide_factura` | bool | In Faktura ausblenden |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "savePrinter",
  "printer_description": "Testdrucker",
  "printer_command": "lp -d test",
  "template_code": "",
  "hide_factura": false
}
```

<sub>Quelle: `backend/api/oserp_config/printers.php`, Zeile 31</sub>

### saveServiceLicense

Trägt den Lizenzschlüssel des Servicevertrags ein. Ein Schlüssel mit
falscher Signatur wird abgelehnt und der bisherige bleibt stehen; ein
leerer Wert entfernt den Schlüssel.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `key` | string | Lizenzschlüssel (OSERP1.….…), leer = entfernen |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "saveServiceLicense",
  "key": ""
}
```

<sub>Quelle: `backend/api/oserp_config/license.php`, Zeile 26</sub>

### setEmployeeObsolete

Setzt einen Mitarbeiter auf obsolet oder wieder aktiv

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Mitarbeiter-ID |
| `obsolete` | bool | true = obsolet, false = aktiv |

Beispiel (`POST /api/oserp_config/`):

```json
{
  "action": "setEmployeeObsolete",
  "id": 1,
  "obsolete": true
}
```

<sub>Quelle: `backend/api/oserp_config/employees.php`, Zeile 37</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`deleteBankAccount`, `deleteBuchungsgruppe`, `deleteTax`, `deleteTaxzone`, `getBankDataFromIban`, `reorderBankAccounts`, `reorderBuchungsgruppen`, `reorderTaxzones`, `saveBankAccount`, `saveBuchungsgruppe`, `saveCrmDefaults`, `saveTax`, `saveTaxzone`
