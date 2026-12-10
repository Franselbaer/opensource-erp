<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul customer_vendor

Endpunkt: `POST /api/customer_vendor/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

83 Funktionen: 80 Aktionen (80 beschrieben) und 3 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`assignCallToCv`](#assigncalltocv) | Ordnet einen Anruf einem Kunden oder Lieferanten zu (oder entfernt die Zuordnung) |
| [`buildContactsQuery`](#buildcontactsquery) | Erstellt Contacts-Query mit Customer/Vendor-Joins |
| [`buildCustomerVendorQuery`](#buildcustomervendorquery) | Erstellt Query für customer/vendor Tabellen mit optionalen Document-JOINs |
| [`buildWhereCondition`](#buildwherecondition) | Erstellt WHERE-Bedingung basierend auf Feldtyp und Tabelle |
| [`checkDuplicateCV`](#checkduplicatecv) | Duplikat-Pruefung fuer Kunden/Lieferanten via pg_trgm-Aehnlichkeit |
| [`checkUrlReachable`](#checkurlreachable) | Prüft ob eine URL erreichbar ist (HEAD-Request, kurzer Timeout) |
| [`checkVatId`](#checkvatid) | Prüft eine EU-USt-IdNr. und speichert das Ergebnis als Nachweis |
| [`clickToCall`](#clicktocall) | Initiiert einen Click-to-Call Anruf ueber das Asterisk Manager Interface (AMI). |
| [`createFolder`](#createfolder) | Erstellt einen neuen Unterordner |
| [`cvHistoryContext`](#cvhistorycontext) | Kontext für den Änderungsverlauf (Trigger cv_history_log) setzen |
| [`deleteContact`](#deletecontact) | Löscht einen Ansprechpartner aus der Datenbank |
| [`deleteCV`](#deletecv) | Löscht einen Kunden oder Lieferanten samt seiner Stammdaten-Anhänge |
| [`deleteFile`](#deletefile) | Loescht eine Datei |
| [`deleteFolder`](#deletefolder) | Loescht einen Ordner (nur leere Ordner, keine Symlinks) |
| [`deleteSqlQuery`](#deletesqlquery) | Löscht eine gespeicherte SQL-Query |
| [`deleteVisitNote`](#deletevisitnote) | Löscht einen Besuch „Kunde vor Ort" aus der Kontakthistorie |
| [`determineGreeting`](#determinegreeting) | Bestimmt die Anrede basierend auf Kundendaten |
| [`docChatMessage`](#docchatmessage) | Stellt eine KI-Frage zu einem Dokument aus dem CRM-Dateimanager. |
| [`downloadFile`](#downloadfile) | Laedt eine Datei herunter (als base64) |
| [`ensureCustomerFolder`](#ensurecustomerfolder) | Stellt sicher, dass der Kunden-/Lieferanten-Ordner existiert und Symlinks aktuell sind |
| [`ensureVehicleFolders`](#ensurevehiclefolders) | Erstellt automatisch konfigurierte Unterordner im Fahrzeug-Verzeichnis. |
| [`ensureVehiclePaths`](#ensurevehiclepaths) | Stellt alle Fahrzeug-Pfade sicher (idempotent). |
| [`fmDataDir`](#fmdatadir) | Mandantenspezifisches Daten-Verzeichnis fuer die aktuelle Session. |
| [`fmDataDirForDb`](#fmdatadirfordb) | Mandantenspezifisches Daten-Verzeichnis fuer einen expliziten dbname. |
| [`fmFormatSize`](#fmformatsize) | Dateigroesse lesbar formatieren |
| [`fmGetBasePath`](#fmgetbasepath) | Basis-Pfad fuer Kunden oder Lieferanten |
| [`fmGetDirConfig`](#fmgetdirconfig) | Verzeichnis-Konfiguration aus defaults_oserp (dir_group, dir_mode). |
| [`fmGetMimeType`](#fmgetmimetype) | MIME-Type anhand der Dateiendung ermitteln |
| [`fmMkdir`](#fmmkdir) | Erstellt Verzeichnis mit konfigurierten Rechten und Gruppenbesitzer |
| [`fmSanitizeName`](#fmsanitizename) | Sonderzeichen entfernen fuer Dateisystem |
| [`fmValidatePath`](#fmvalidatepath) | Path-Traversal-Schutz |
| [`generateDomainVariants`](#generatedomainvariants) | Erzeugt Domain-Varianten für häufige OCR-/KI-Lesefehler |
| [`generateOrderFromCall`](#generateorderfromcall) | Generiert einen Werkstattauftrag aus einer Telefonaufnahme. |
| [`getAllCallHistory`](#getallcallhistory) | Gibt die gesamte Anrufliste aller Kunden/Lieferanten zurück |
| [`getCV`](#getcv) | Holt Kunden- oder Lieferanten-Daten mit allen zugehörigen Informationen |
| [`getCvHistory`](#getcvhistory) | Änderungsverlauf eines Kunden/Lieferanten ("Zeitreise") |
| [`getFiles`](#getfiles) | Listet Dateien und Ordner eines Kunden-/Lieferanten-Verzeichnisses |
| [`getPhoneConfig`](#getphoneconfig) | Gibt die verfuegbaren Telefone und Kontexte fuer Click-to-Call zurueck. |
| [`getSavedSqlQueries`](#getsavedsqlqueries) | Lädt alle gespeicherten SQL-Queries des eingeloggten Benutzers |
| [`getTableColumns`](#gettablecolumns) | Gibt alle Spaltennamen einer Tabelle zurück |
| [`lookupGreeting`](#lookupgreeting) | Ermittelt die Anrede anhand des Vornamens über die Tabelle firstnametogender |
| [`lookupZipcode`](#lookupzipcode) | Ermittelt die Orte anhand der Postleitzahl aus zipcode_location_oserp |
| [`playPhoneCall`](#playphonecall) | Gibt den Dateinamen einer Telefonaufnahme zurück, die mit dem CRM-Telefonie-Interface (crmti) verknüpft ist |
| [`saveCV`](#savecv) | Speichert Kunden- oder Lieferanten-Daten |
| [`savePhoneConfig`](#savephoneconfig) | Speichert die benutzerspezifischen Click-to-Call Einstellungen |
| [`saveVisitNote`](#savevisitnote) | Speichert einen Besuch „Kunde vor Ort" (was der Kunde vor Ort gesagt hat) in der Kontakthistorie. |
| [`scanBusinessCard`](#scanbusinesscard) | Visitenkarte per KI analysieren und Stammdaten extrahieren. |
| [`searchByPhone`](#searchbyphone) | Sucht anhand einer Telefonnummer per Claude Web-Search nach dem Inhaber |
| [`searchCV`](#searchcv) | Sucht nach Kunden, Lieferanten oder Kontakten mit optionalen WHERE-Bedingungen |
| [`searchDocuments`](#searchdocuments) | Sucht nach Faktura-Dokumenten (Rechnungen, Gutschriften, Angebote, Aufträge, Bestellungen, Lieferscheine) |
| [`searchVehicles`](#searchvehicles) | Sucht Fahrzeuge (nur wenn lxcars Feature aktiv) |
| [`updateSavedSqlQueries`](#updatesavedsqlqueries) | Speichert ALLE SQL-Queries für den eingeloggten Benutzer (kompletter Replace) |
| [`uploadFile`](#uploadfile) | Laedt eine Datei hoch (base64) |
| [`ustidCheckBlank`](#ustidcheckblank) | Leeres Ergebnis — beide Dienste füllen dieselben Felder |
| [`ustidCheckEvatr`](#ustidcheckevatr) | eVatR-Abfrage beim BZSt (REST, ohne Registrierung) |
| [`ustidCheckSummary`](#ustidchecksummary) | Kurzfassung für customer_ext/vendor_ext.ustid_check (das zeigt die Maske) |
| [`ustidCheckVies`](#ustidcheckvies) | VIES-Abfrage (EU-Kommission, SOAP per cURL) |
| [`validateAddressWithNominatim`](#validateaddresswithnominatim) | Validiert und korrigiert eine deutsche Adresse über Nominatim (OpenStreetMap) |
| [`validateEmail`](#validateemail) | Validiert eine E-Mail-Adresse: Format + DNS-Check (MX/A-Record) |
| [`validateSqlString`](#validatesqlstring) | Validiert SQL-String auf gefährliche Verben |
| [`vfBuildEntry`](#vfbuildentry) | Vuefinder-Eintrag fuer eine Datei/Ordner erstellen |
| [`vfCopy`](#vfcopy) | Vuefinder: Dateien kopieren |
| [`vfCreateFile`](#vfcreatefile) | Vuefinder: Datei erstellen |
| [`vfCreateFolder`](#vfcreatefolder) | Vuefinder: Ordner erstellen |
| [`vfDelete`](#vfdelete) | Vuefinder: Dateien loeschen |
| [`vfDownload`](#vfdownload) | Vuefinder: Datei herunterladen (binaerer Stream) |
| [`vfDuplicate`](#vfduplicate) | Vuefinder: Datei duplizieren |
| [`vfGetAbsPath`](#vfgetabspath) | Absoluten Pfad ermitteln (mit Symlink-Unterstuetzung) |
| [`vfGetRootDir`](#vfgetrootdir) | Root-Verzeichnis fuer einen Kunden/Lieferanten ermitteln und erstellen |
| [`vfIndex`](#vfindex) | Vuefinder: Verzeichnis auflisten |
| [`vfListDirectory`](#vflistdirectory) | Verzeichnis scannen und Vuefinder-Eintraege erstellen |
| [`vfMove`](#vfmove) | Vuefinder: Dateien verschieben |
| [`vfPreview`](#vfpreview) | Vuefinder: Datei-Vorschau (binaerer Stream) |
| [`vfRename`](#vfrename) | Vuefinder: Datei/Ordner umbenennen |
| [`vfResolveRootDir`](#vfresolverootdir) | Resolver fuer das Root-Verzeichnis aus den Request-Daten. |
| [`vfSanitizePath`](#vfsanitizepath) | Vuefinder-Pfad bereinigen (Storage-Prefix entfernen, Traversal verhindern) |
| [`vfSave`](#vfsave) | Vuefinder: Dateiinhalt speichern (Editor) |
| [`vfSearch`](#vfsearch) | Vuefinder: Dateien suchen |
| [`vfUpload`](#vfupload) | Vuefinder: Datei hochladen (multipart/form-data) |
| [`vfValidateAccess`](#vfvalidateaccess) | Zugriff pruefen (innerhalb Root-Dir oder data-Dir fuer Symlinks) |

## Einzelbeschreibungen

### assignCallToCv

Ordnet einen Anruf einem Kunden oder Lieferanten zu (oder entfernt die Zuordnung)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `crmti_id` | int | ID des Anrufdatensatzes |
| `caller_id` | int | ID des Kunden/Lieferanten (0 zum Entfernen) |
| `caller_typ` | string | 'C' für Kunde, 'V' für Lieferant, 'X' zum Entfernen |
| `phone_number` | string | Telefonnummer zum Speichern beim Kunden (optional) |
| `phone_label` | string | Label für die Nummer z.B. "Büro", "Mobil" (optional) |

**Nicht beschriebene Parameter:** `zipcode`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "assignCallToCv",
  "crmti_id": 1,
  "caller_id": 42,
  "caller_typ": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1993</sub>

### buildContactsQuery

Erstellt Contacts-Query mit Customer/Vendor-Joins
Erstellt zuerst die UNION mit cv_number, wendet dann WHERE-Bedingungen außerhalb an

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$selectFields` | string | Komma-getrennte Liste der zu selektierenden Felder |
| `$search` | string | WHERE-Bedingungen |

**Nicht beschriebene Parameter:** `type`

**Rückgabe:** string Vollständige SQL-Query

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 477</sub>

### buildCustomerVendorQuery

Erstellt Query für customer/vendor Tabellen mit optionalen Document-JOINs

Verwendet kivitendo Tabellen:
- ar: Debitorenrechnungen (customer invoices)
- ap: Kreditorenrechnungen (vendor invoices)
- oe: Order Entry (Aufträge und Angebote, unterschieden durch record_type)
  - sales_quotation: Kundenangebote
  - sales_order: Kundenaufträge
  - request_quotation: Lieferantenanfragen
  - purchase_order: Lieferantenbestellungen
- delivery_orders: Lieferscheine

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$selectFields` | string | Komma-getrennte Liste der zu selektierenden Felder |
| `$table` | string | Tabellenname (customer oder vendor) |
| `$search` | string | WHERE-Bedingungen |
| `$requiredJoins` | array | Assoziatives Array mit benötigten JOINs |
| `$config` | array | Tabellenkonfiguration |

**Rückgabe:** string Vollständige SQL-Query

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 406</sub>

### buildWhereCondition

Erstellt WHERE-Bedingung basierend auf Feldtyp und Tabelle

⚠️ KRITISCHER HINWEIS ZU TABELLENPRÄFIXEN ⚠️

CONTACTS vs CUSTOMER/VENDOR haben unterschiedliche SQL-Strukturen:

CONTACTS-Query:
  SELECT * FROM (
      SELECT ... FROM contacts JOIN customer ...
      UNION ALL
      SELECT ... FROM contacts JOIN vendor ...
  ) AS combined
  WHERE &lt;hier kommen die Bedingungen hin&gt;

→ WHERE-Bedingung steht NACH dem UNION
  → Es gibt KEINE Tabelle mehr namens "contacts" oder "customer" oder "vendor"
  → Es gibt nur noch die Spalten aus dem UNION-Result
  → DAHER: KEINE Tabellenpräfixe für contacts! Nur "itime", "mtime", "cp_name" etc.

CUSTOMER/VENDOR-Query:
  SELECT ...
  FROM customer
  LEFT JOIN ar ON ...
  LEFT JOIN oe AS oe_quotation ON ...
  WHERE &lt;hier kommen die Bedingungen hin&gt;

→ WHERE-Bedingung steht INNERHALB der Query
  → Mehrere Tabellen können die gleichen Spaltennamen haben (z.B. customer.itime, ar.itime)
  → DAHER: Tabellenpräfixe sind NOTWENDIG! "customer.itime", "customer.mtime" etc.

REGEL:
  if ($table === 'contacts') → KEIN Präfix
  if ($table === 'customer' || $table === 'vendor') → MIT Präfix

FEHLER DEN WIR IMMER WIEDER MACHEN:
  - Wir vergessen den Tabellenpräfix bei customer/vendor
  - PostgreSQL gibt dann "ERROR: column reference 'itime' is ambiguous"
  - Das passiert wenn mehrere Tabellen die gleiche Spalte haben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$key` | string | Feldname |
| `$value` | mixed | Feldwert |
| `$table` | string | Tabellenname (customer, vendor, contacts) |
| `$config` | array | Tabellenkonfiguration |

**Rückgabe:** string SQL WHERE-Bedingung

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 207</sub>

### checkDuplicateCV

Duplikat-Pruefung fuer Kunden/Lieferanten via pg_trgm-Aehnlichkeit

Treffer-Bedingungen (alle muessen erfuellt sein):
  - similarity(name)   &gt; 0.7
  - zipcode            exakt gleich
  - similarity(street) &gt; 0.9

Geprueft wird in der Tabelle, die zu src passt (customer/vendor).
Treffer landen in `exact`; `partial` bleibt aus Kompatibilitaet leer.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `name` | string | Name |
| `street` | string | Strasse |
| `zipcode` | string | PLZ |
| `exclude_id` | int | Eigene ID (zum Ausschliessen) |
| `src` | string | 'C' oder 'V' |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "checkDuplicateCV",
  "name": "Mustermann GmbH",
  "street": "Hauptstr. 1",
  "zipcode": "10115",
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2333</sub>

### checkUrlReachable

Prüft ob eine URL erreichbar ist (HEAD-Request, kurzer Timeout)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$url` | string | Die zu prüfende URL |

**Rückgabe:** bool true wenn HTTP 200-399

<sub>Quelle: `backend/api/customer_vendor/scan_business_card.php`, Zeile 10</sub>

### checkVatId

Prüft eine EU-USt-IdNr. und speichert das Ergebnis als Nachweis

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vatId` | string | Umsatzsteuer-ID des Geschäftspartners (z. B. ATU12345678) |
| `cv_id` | int | Kunden-/Lieferanten-ID (optional; ohne ID wird nur geprüft, nicht am Stamm gespeichert) |
| `src` | string | C = Kunde, V = Lieferant (optional, Standard C) |
| `name` | string | Firmenname für die qualifizierte Abfrage (optional) |
| `city` | string | Ort für die qualifizierte Abfrage (optional) |
| `zipcode` | string | PLZ (optional) |
| `street` | string | Straße (optional) |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "checkVatId",
  "vatId": "ATU12345678",
  "cv_id": 0,
  "src": "C",
  "name": "Musterhaus GmbH & Co KG",
  "city": "Musterort",
  "zipcode": "12345",
  "street": "Musterstrasse 22"
}
```

<sub>Quelle: `backend/api/customer_vendor/vies_validation.php`, Zeile 35</sub>

### clickToCall

Initiiert einen Click-to-Call Anruf ueber das Asterisk Manager Interface (AMI).
Laedt die Asterisk-Konfiguration und benutzerspezifische Telefoneinstellungen
in einer einzigen DB-Abfrage. Oeffnet eine TCP-Socket-Verbindung zum AMI,
authentifiziert sich und sendet einen Originate-Request.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `phone_number` | string | Telefonnummer des Angerufenen |
| `contact_name` | string | Name des Kontakts (fuer Caller-ID Anzeige) |
| `employee_id` | int | ID des Mitarbeiters (aus dem Store) |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "clickToCall",
  "phone_number": "030123456",
  "contact_name": "Max Mustermann",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2145</sub>

### createFolder

Erstellt einen neuen Unterordner

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktueller Pfad |
| `foldername` | string | Name des neuen Ordners |

**Nicht beschriebene Parameter:** `filename`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "createFolder",
  "cv_id": 1121,
  "src": "C",
  "foldername": "Rechnungen"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1187</sub>

### cvHistoryContext

Kontext für den Änderungsverlauf (Trigger cv_history_log) setzen

Bei Ansprechpartnern und Lieferadressen kennt der Trigger die Seite
(Kunde/Lieferant) nicht; sie geht vor dem Schreiben als Sitzungsvariable in
die Verbindung. Den Mitarbeiter setzt DbhCompany::begin() für jeden Request
aus dem Login — nicht aus dem Request, der wäre fälschbar.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | DbhCompany | Firmen-Verbindung |
| `$src` | string | 'C' Kunde, 'V' Lieferant |

**Nicht beschriebene Parameter:** `cv_id`, `limit`, `src`

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2424</sub>

### deleteContact

Löscht einen Ansprechpartner aus der Datenbank

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Array mit 'cp_id' =&gt; ID des zu löschenden Ansprechpartners |

**Nicht beschriebene Parameter:** `cp_id`, `src`

**Rückgabe:** void Gibt JSON mit Erfolgs-Status aus

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "deleteContact",
  "cp_id": 123
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1637</sub>

### deleteCV

Löscht einen Kunden oder Lieferanten samt seiner Stammdaten-Anhänge
(Ansprechpartner, Liefer- und Rechnungsadressen, benutzerdefinierte Variablen,
Notizen, Historie, Kundenpreise, Erweiterungsdaten).

Belege (Rechnungen/Eingangsrechnungen, Angebote/Aufträge, Lieferscheine,
Buchungen) blockieren das Löschen – der Datensatz ist dann auf "ungültig"
zu setzen. Weitere Verknüpfungen (Projekte, Briefe, Zeiterfassung, ...)
werden über die Fremdschlüssel der Datenbank abgefangen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Array mit 'id' =&gt; ID des Kunden/Lieferanten, 'src' =&gt; 'C' oder 'V' |

**Nicht beschriebene Parameter:** `id`, `src`

**Rückgabe:** void Gibt JSON mit Erfolgs-Status aus

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "deleteCV",
  "id": 1121,
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1699</sub>

### deleteFile

Loescht eine Datei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Optionaler Unterpfad |
| `filename` | string | Dateiname |

**Nicht beschriebene Parameter:** `foldername`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "deleteFile",
  "cv_id": 1121,
  "src": "C",
  "filename": "test.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1134</sub>

### deleteFolder

Loescht einen Ordner (nur leere Ordner, keine Symlinks)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Pfad zum Ordner |
| `foldername` | string | Name des zu loeschenden Ordners |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "deleteFolder",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "foldername": "test"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1305</sub>

### deleteSqlQuery

Löscht eine gespeicherte SQL-Query

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | string | ID der zu löschenden Query |
| `employee_id` | int | ID des Mitarbeiters |

**Nicht beschriebene Parameter:** `type`, `where`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "deleteSqlQuery",
  "id": "query-123",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 677</sub>

### deleteVisitNote

Löscht einen Besuch „Kunde vor Ort" aus der Kontakthistorie

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | 'id' =&gt; notes.id, 'cv_id' =&gt; Kunde/Lieferant |

**Nicht beschriebene Parameter:** `cv_id`, `id`

**Rückgabe:** void Gibt JSON mit Erfolgs-Status aus

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "deleteVisitNote",
  "id": 1,
  "cv_id": 1121
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1887</sub>

### determineGreeting

Bestimmt die Anrede basierend auf Kundendaten
- Vertraue auf KI: natural_person=false → "Firma"
- Sonst: Vornamen in firstnametogender suchen → "Herr"/"Frau"

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$extracted` | array | Aus der KI extrahierte Daten |
| `$db` | PDOConnection | Datenbankverbindung |

**Nicht beschriebene Parameter:** `file_base64`, `mime_type`, `src`

**Rückgabe:** string "Firma", "Herr", "Frau" oder ""

<sub>Quelle: `backend/api/customer_vendor/scan_business_card.php`, Zeile 172</sub>

### docChatMessage

Stellt eine KI-Frage zu einem Dokument aus dem CRM-Dateimanager.
Das Dokument wird vom Server gelesen und per Anthropic-API an Claude übergeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Relativer Dateipfad (fmValidatePath wird angewendet) |
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' = Kunde, 'V' = Lieferant |
| `message` | string | Benutzerfrage |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "docChatMessage",
  "cv_id": 1,
  "src": "C",
  "path": "example.pdf",
  "message": "Worum geht es in diesem Dokument?",
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1535</sub>

### downloadFile

Laedt eine Datei herunter (als base64)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Optionaler Unterpfad |
| `filename` | string | Dateiname |

**Nicht beschriebene Parameter:** `foldername`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "downloadFile",
  "cv_id": 1121,
  "src": "C",
  "filename": "test.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1243</sub>

### ensureCustomerFolder

Stellt sicher, dass der Kunden-/Lieferanten-Ordner existiert und Symlinks aktuell sind

Wird nach dem Speichern eines Kunden/Lieferanten aufgerufen.
Erstellt den ID-Ordner, den Namens-Symlink und ggf. Fahrzeug-Symlinks.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$cvId` | int | Kunden-/Lieferanten-ID |
| `$src` | string | 'C' oder 'V' |
| `$name` | string | Kunden-/Lieferantenname |

**Nicht beschriebene Parameter:** `ai_model`, `cv_id`, `message`, `path`, `src`

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1454</sub>

### ensureVehicleFolders

Erstellt automatisch konfigurierte Unterordner im Fahrzeug-Verzeichnis.

Liest die Konfiguration 'lxcars_auto_folders' aus defaults_oserp (kommagetrennte Ordnernamen).
Erstellt die Ordner unter fmDataDir()/fahrzeuge/{c_id}/.
Legt zusaetzlich den fahrzeugschein/-Unterordner an, damit der By-plate-Symlink
(zeigt auf {c_id}/fahrzeugschein) immer auf ein existierendes Ziel laeuft.
Bereits vorhandene Ordner werden nicht ueberschrieben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$carId` | int | Fahrzeug-ID (c_id) |

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1360</sub>

### ensureVehiclePaths

Stellt alle Fahrzeug-Pfade sicher (idempotent).

Wird beim Oeffnen eines Fahrzeugs zum Bearbeiten (getCar) aufgerufen,
damit fehlende Pfade nachtraeglich angelegt werden.

Erzeugt, falls fehlend:
  1. fmDataDir/fahrzeuge/{c_id}/ inkl. Auto-Folder + fahrzeugschein/
  2. fmDataDir/fahrzeuge/0_by-plate/{plate} → ../{c_id}/fahrzeugschein
  3. fmDataDir/customers/{c_ow}/fahrzeuge/{plate} → ../../../fahrzeuge/{c_id}

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$car` | array | Datensatz mit mind. c_id, optional c_ln, c_ow |

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1406</sub>

### fmDataDir

Mandantenspezifisches Daten-Verzeichnis fuer die aktuelle Session.

Liefert FM_DATA_BASE_DIR/&lt;dbname&gt;/ und legt es bei Bedarf an.
dbname wird per current_database() aus der Company-DB-Verbindung ermittelt
und pro Request gecacht. So liegen Dateien verschiedener Mandanten getrennt.

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 44</sub>

### fmDataDirForDb

Mandantenspezifisches Daten-Verzeichnis fuer einen expliziten dbname.

Wird fuer Kontexte ohne Session gebraucht (z.B. WhatsApp-Webhook,
der den Mandanten anhand der phone_number_id ermittelt).

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 26</sub>

### fmFormatSize

Dateigroesse lesbar formatieren

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 167</sub>

### fmGetBasePath

Basis-Pfad fuer Kunden oder Lieferanten

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 104</sub>

### fmGetDirConfig

Verzeichnis-Konfiguration aus defaults_oserp (dir_group, dir_mode).
Wird einmal pro Request geladen und gecached.

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 58</sub>

### fmGetMimeType

MIME-Type anhand der Dateiendung ermitteln

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 143</sub>

### fmMkdir

Erstellt Verzeichnis mit konfigurierten Rechten und Gruppenbesitzer

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 90</sub>

### fmSanitizeName

Sonderzeichen entfernen fuer Dateisystem

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 111</sub>

### fmValidatePath

Path-Traversal-Schutz

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 118</sub>

### generateDomainVariants

Erzeugt Domain-Varianten für häufige OCR-/KI-Lesefehler
z.B. "efs-schmidt" → ["ef-schmidt", "es-schmidt", "efs-schmid", ...]

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$domain` | string | Domain-Teil ohne TLD (z.B. "efs-schmidt") |

**Rückgabe:** array Varianten

<sub>Quelle: `backend/api/customer_vendor/scan_business_card.php`, Zeile 35</sub>

### generateOrderFromCall

Generiert einen Werkstattauftrag aus einer Telefonaufnahme.
Ablauf: WAV → Whisper API (Transkription) → Claude API (Datenextraktion) → Auftrag erstellen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `unique_call_id` | int | Eindeutige Call-ID (Asterisk) |
| `customer_id` | int | Kunden-ID |

<sub>Quelle: `backend/api/customer_vendor/call_transcription.php`, Zeile 13</sub>

### getAllCallHistory

Gibt die gesamte Anrufliste aller Kunden/Lieferanten zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Optional: 'limit' (Standard 100), 'offset' (Standard 0),<br>                    'search' (Freitextsuche), 'direction' (E/A), 'date_from', 'date_to' (YYYY-MM-DD) |

**Nicht beschriebene Parameter:** `caller_id`, `caller_typ`, `crmti_id`, `date_from`, `date_to`, `direction`, `limit`, `offset`, `phone_label`, `phone_number`, `search`

**Rückgabe:** void Gibt JSON mit der Anrufliste zurück

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getAllCallHistory"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1907</sub>

### getCV

Holt Kunden- oder Lieferanten-Daten mit allen zugehörigen Informationen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customerId` | int | ID des Kunden (optional, sonst wird der neueste genommen) |

**Nicht beschriebene Parameter:** `profile`, `src`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getCV",
  "customerId": 1121
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 10</sub>

### getCvHistory

Änderungsverlauf eines Kunden/Lieferanten ("Zeitreise")

Eigene Einträge (cv_history_oserp: Diff je Speichern mit Mitarbeiter) und die
alten kivitendo-Ereignisse aus history_erp (gespeichert, gedruckt, gemailt) in
einer Liste, neueste zuerst. Beschriftungen und Namen zu IDs löst das
Frontend aus dem Store auf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' Kunde, 'V' Lieferant |
| `limit` | int | Höchstens so viele Einträge (Standard 500) |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getCvHistory",
  "cv_id": 1,
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2441</sub>

### getFiles

Listet Dateien und Ordner eines Kunden-/Lieferanten-Verzeichnisses

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Optionaler Unterpfad (z.B. 'fahrzeuge') |

**Nicht beschriebene Parameter:** `content`, `filename`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getFiles",
  "cv_id": 1121,
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 956</sub>

### getPhoneConfig

Gibt die verfuegbaren Telefone und Kontexte fuer Click-to-Call zurueck.
Laedt die globalen Asterisk-Einstellungen und benutzerspezifische Standardwerte
in einer einzigen DB-Abfrage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | ID des Mitarbeiters (aus dem Store) |

**Nicht beschriebene Parameter:** `user_external_context`, `user_internal_phone`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getPhoneConfig",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2259</sub>

### getSavedSqlQueries

Lädt alle gespeicherten SQL-Queries des eingeloggten Benutzers

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | ID des Mitarbeiters |
| `type` | string | Optionaler Filter nach Typ (optional) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getSavedSqlQueries",
  "employee_id": 1,
  "type": "customer"
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 618</sub>

### getTableColumns

Gibt alle Spaltennamen einer Tabelle zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | Tabellentyp: customer, vendor oder contacts |

**Nicht beschriebene Parameter:** `employee_id`, `queries`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "getTableColumns",
  "type": "customer"
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 532</sub>

### lookupGreeting

Ermittelt die Anrede anhand des Vornamens über die Tabelle firstnametogender

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Array mit 'firstname' =&gt; Vorname |

**Nicht beschriebene Parameter:** `firstname`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "lookupGreeting",
  "firstname": "Hans"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1610</sub>

### lookupZipcode

Ermittelt die Orte anhand der Postleitzahl aus zipcode_location_oserp

| Parameter | Typ | Beschreibung |
|---|---|---|
| `zipcode` | array | Postleitzahl (4-5-stellig) |

**Nicht beschriebene Parameter:** `email`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "lookupZipcode",
  "zipcode": "10115"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2091</sub>

### playPhoneCall

Gibt den Dateinamen einer Telefonaufnahme zurück, die mit dem CRM-Telefonie-Interface (crmti) verknüpft ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Array mit 'unique_call_id' =&gt; Unique Call ID des Anrufs |

**Nicht beschriebene Parameter:** `unique_call_id`

**Rückgabe:** void Gibt JSON mit dem Dateinamen der Aufnahme oder einem Fehler aus

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "playPhoneCall",
  "unique_call_id": "1771403745.750"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1803</sub>

### saveCV

Speichert Kunden- oder Lieferanten-Daten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `profile` | array | Profil-Daten des Kunden/Lieferanten mit 'id' und 'src' (C/V) |
| `$data` | array | Weitere Tabellen-Daten (contacts, shipto, etc.) |

**Nicht beschriebene Parameter:** `custom_vars`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "saveCV",
  "profile": {
    "id": 1,
    "src": "C",
    "name": "Test Kunde",
    "customernumber": "K-001"
  }
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1159</sub>

### savePhoneConfig

Speichert die benutzerspezifischen Click-to-Call Einstellungen
(externer Kontext und internes Telefon) in defaults_oserp.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | ID des Mitarbeiters (aus dem Store) |
| `user_external_context` | string | Gewaehlter externer Kontext |
| `user_internal_phone` | string | Gewaehltes internes Telefon |

**Nicht beschriebene Parameter:** `exclude_id`, `name`, `src`, `street`, `zipcode`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "savePhoneConfig",
  "employee_id": 1,
  "user_external_context": "Autoprofis",
  "user_internal_phone": "2000"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2289</sub>

### saveVisitNote

Speichert einen Besuch „Kunde vor Ort" (was der Kunde vor Ort gesagt hat) in der Kontakthistorie.
Ablage kivitendo-kompatibel als Kunden-/Lieferanten-Notiz (notes, trans_module 'CT');
mit 'id' wird ein vorhandener Eintrag geändert. Rückgabe im Format von getCV.contact_history,
damit das Frontend den Eintrag ohne erneutes getCV einsortieren kann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | 'cv_id', 'text', 'subject', 'ts' (ms, Zeitpunkt des Besuchs), 'employee_id', optional 'id' |

**Nicht beschriebene Parameter:** `cv_id`, `employee_id`, `id`, `subject`, `text`, `ts`

**Rückgabe:** void Gibt JSON mit dem Historien-Eintrag aus

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "saveVisitNote",
  "cv_id": 1121,
  "text": "Kunde fragt nach Termin für Reifenwechsel",
  "subject": "Kunde vor Ort",
  "ts": 1792828800000,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 1834</sub>

### scanBusinessCard

Visitenkarte per KI analysieren und Stammdaten extrahieren.
Nutzt Claude Vision (Anthropic) um aus einem Foto/Scan einer Visitenkarte
strukturierte Daten fuer Kunden-/Lieferantenanlage zu gewinnen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `file_base64` | string | Base64-kodierter Bildinhalt (ohne data: Prefix) |
| `mime_type` | string | MIME-Typ (image/jpeg, image/png, image/webp, image/gif, application/pdf) |
| `src` | string | 'C' fuer Kunde, 'V' fuer Lieferant (nur fuer Kontext im Prompt) |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "scanBusinessCard",
  "mime_type": "image/jpeg",
  "src": "C",
  "file_base64": ""
}
```

<sub>Quelle: `backend/api/customer_vendor/scan_business_card.php`, Zeile 208</sub>

### searchByPhone

Sucht anhand einer Telefonnummer per Claude Web-Search nach dem Inhaber
und extrahiert Stammdaten fuer Kunden-/Lieferantenanlage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `phone` | string | Telefonnummer (frei formatiert) |
| `src` | string | 'C' fuer Kunde, 'V' fuer Lieferant (nur fuer Kontext) |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "searchByPhone",
  "phone": "030 12345678",
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/search_by_phone.php`, Zeile 12</sub>

### searchCV

Sucht nach Kunden, Lieferanten oder Kontakten mit optionalen WHERE-Bedingungen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | Typ der Suche: customer, vendor oder contacts |
| `where` | array | Optionale WHERE-Bedingungen als Array (optional) |

**Nicht beschriebene Parameter:** `limit`, `offset`, `sortBy`, `sortOrder`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "searchCV",
  "type": "customer",
  "where": {
    "name": "Test"
  }
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 11</sub>

### searchDocuments

Sucht nach Faktura-Dokumenten (Rechnungen, Gutschriften, Angebote, Aufträge, Bestellungen, Lieferscheine)

Filterlogik liegt in lib/belegsuche.php, damit der Sammeldruck (print/) dieselbe
Treffermenge bekommt. Liefert je Beleg auch die Kontaktdaten des Kunden/Lieferanten
(E-Mail, Telefon, CC/BCC, weitere Nummern) für Versand direkt aus der Trefferliste
sowie Summe und Anzahl aller Treffer.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | Dokumenttyp: invoice, credit_note, purchase_invoice, quotation, order, purchase_order, delivery_order |
| `where` | array | Optionale Filter als Array:<br>  - document_number: ILIKE auf Dokumentnummer<br>  - cv_name: ILIKE auf Kunden-/Lieferantenname<br>  - transdate_from / transdate_to: Datumsbereich<br>  - amount_from / amount_to: Betragsbereich<br>  - status: 'open', 'closed' oder 'storno' (nur Rechnungen/Gutschriften/Eingangsrechnungen) |

**Nicht beschriebene Parameter:** `limit`, `offset`, `sortBy`, `sortOrder`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "searchDocuments",
  "type": "invoice",
  "where": {
    "document_number": "1"
  }
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 756</sub>

### searchVehicles

Sucht Fahrzeuge (nur wenn lxcars Feature aktiv)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `where` | array | Suchkriterien (optional) |
| `limit` | int | Einträge pro Seite (optional, default 10, -1 = alle) |
| `offset` | int | Offset (optional, default 0) |
| `sortBy` | string | Sortierspalte (optional, default 'c_id') |
| `sortOrder` | string | Sortierrichtung (optional, default 'desc') |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "searchVehicles",
  "where": {
    "c_ln": "B"
  }
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 877</sub>

### updateSavedSqlQueries

Speichert ALLE SQL-Queries für den eingeloggten Benutzer (kompletter Replace)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `queries` | array | Komplettes Array mit allen SQL-Queries |
| `employee_id` | int | ID des Mitarbeiters |

**Nicht beschriebene Parameter:** `type`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "updateSavedSqlQueries",
  "queries": [
    {
      "id": "1",
      "name": "Test Query",
      "query": "SELECT * FROM customer",
      "type": "customer"
    }
  ],
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 571</sub>

### uploadFile

Laedt eine Datei hoch (base64)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Optionaler Unterpfad |
| `filename` | string | Dateiname |
| `content` | string | Base64-kodierter Inhalt |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "uploadFile",
  "cv_id": 1121,
  "src": "C",
  "filename": "test.txt",
  "content": "SGVsbG8gV29ybGQ="
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 1062</sub>

### ustidCheckBlank

Leeres Ergebnis — beide Dienste füllen dieselben Felder

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$service` | string | evatr \| vies |
| `$request` | array | gesendete Felder |

**Rückgabe:** array

<sub>Quelle: `backend/api/customer_vendor/vies_validation.php`, Zeile 186</sub>

### ustidCheckEvatr

eVatR-Abfrage beim BZSt (REST, ohne Registrierung)

Qualifiziert, sobald Firmenname und Ort besetzt sind; PLZ und Straße
verfeinern den Abgleich. Antwortfelder ergFirmenname/ergOrt/ergPlz/ergStrasse:
A stimmt überein, B stimmt nicht überein, C nicht angefragt, D vom
Mitgliedstaat nicht mitgeteilt. Statuscodes: https://api.evatr.vies.bzst.de/app/v1/info/statusmeldungen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$ownVatId` | string | anfragende DE-USt-IdNr. |
| `$vatId` | string | angefragte USt-IdNr. |
| `$name` | string | Firmenname (qualifiziert) |
| `$city` | string | Ort (qualifiziert) |
| `$zipcode` | string | PLZ (optional) |
| `$street` | string | Straße (optional) |

**Rückgabe:** array

<sub>Quelle: `backend/api/customer_vendor/vies_validation.php`, Zeile 223</sub>

### ustidCheckSummary

Kurzfassung für customer_ext/vendor_ext.ustid_check (das zeigt die Maske)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$result` | array | Ergebnis aus ustidCheckEvatr()/ustidCheckVies() |

**Rückgabe:** array

<sub>Quelle: `backend/api/customer_vendor/vies_validation.php`, Zeile 161</sub>

### ustidCheckVies

VIES-Abfrage (EU-Kommission, SOAP per cURL)

Mit eigener EU-USt-IdNr. wird checkVatApprox benutzt — die Antwort enthält
dann die Konsultationsnummer (requestIdentifier) als Nachweis. Name und
Anschrift kommen nur, wenn der Mitgliedstaat sie herausgibt (DE: nein).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$countryCode` | string | Länderkennzeichen der angefragten Nummer |
| `$vatNumber` | string | Nummer ohne Länderkennzeichen |
| `$ownVatId` | string | eigene USt-IdNr. (leer: ohne Konsultationsnummer) |

**Rückgabe:** array

<sub>Quelle: `backend/api/customer_vendor/vies_validation.php`, Zeile 312</sub>

### validateAddressWithNominatim

Validiert und korrigiert eine deutsche Adresse über Nominatim (OpenStreetMap)
Mit kurzer Timeout — bei Fehler wird null zurückgegeben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$street` | string | Straße und Hausnummer |
| `$zip` | string | PLZ |
| `$city` | string | Ort |
| `$name` | string | Firmenname (optional, für bessere Suche) |

**Rückgabe:** array|null ['street', 'zipcode', 'city', 'corrected' =&gt; bool, 'notes' =&gt; string] oder null bei Fehler

<sub>Quelle: `backend/api/customer_vendor/scan_business_card.php`, Zeile 80</sub>

### validateEmail

Validiert eine E-Mail-Adresse: Format + DNS-Check (MX/A-Record)
Leichtgewichtiger Endpoint fuer Frontend-Live-Validierung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `email` | array | Die zu pruefende E-Mail-Adresse |

**Nicht beschriebene Parameter:** `contact_name`, `employee_id`, `phone_number`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "validateEmail",
  "email": "test@example.com"
}
```

<sub>Quelle: `backend/api/customer_vendor/customer_vendor.php`, Zeile 2113</sub>

### validateSqlString

Validiert SQL-String auf gefährliche Verben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$sql` | string | Zu validierender SQL-String |

**Fehler:** ApiError wenn gefährliche SQL-Verben gefunden werden

<sub>Quelle: `backend/api/customer_vendor/search.php`, Zeile 372</sub>

### vfBuildEntry

Vuefinder-Eintrag fuer eine Datei/Ordner erstellen

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 251</sub>

### vfCopy

Vuefinder: Dateien kopieren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktuelles Verzeichnis |
| `sources` | array | Quellpfade |
| `destination` | string | Zielpfad |

**Nicht beschriebene Parameter:** `content`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfCopy",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "sources": [],
  "destination": ""
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 817</sub>

### vfCreateFile

Vuefinder: Datei erstellen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktuelles Verzeichnis |
| `name` | string | Dateiname |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfCreateFile",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "name": "notiz.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 596</sub>

### vfCreateFolder

Vuefinder: Ordner erstellen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktuelles Verzeichnis |
| `name` | string | Ordnername |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfCreateFolder",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "name": "Neuer Ordner"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 552</sub>

### vfDelete

Vuefinder: Dateien loeschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktuelles Verzeichnis |
| `items` | array | Zu loeschende Eintraege |

**Nicht beschriebene Parameter:** `item`, `name`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfDelete",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "items": []
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 460</sub>

### vfDownload

Vuefinder: Datei herunterladen (binaerer Stream)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Dateipfad |

**Nicht beschriebene Parameter:** `filter`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfDownload",
  "cv_id": 1121,
  "src": "C",
  "path": "test.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 677</sub>

### vfDuplicate

Vuefinder: Datei duplizieren

Erstellt eine Kopie mit "(Kopie)"-Suffix im gleichen Verzeichnis.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Dateipfad |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfDuplicate",
  "cv_id": 1121,
  "src": "C",
  "path": "test.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 889</sub>

### vfGetAbsPath

Absoluten Pfad ermitteln (mit Symlink-Unterstuetzung)

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 226</sub>

### vfGetRootDir

Root-Verzeichnis fuer einen Kunden/Lieferanten ermitteln und erstellen

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 176</sub>

### vfIndex

Vuefinder: Verzeichnis auflisten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Optionaler Unterpfad |

**Nicht beschriebene Parameter:** `c_id`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfIndex",
  "cv_id": 1121,
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 331</sub>

### vfListDirectory

Verzeichnis scannen und Vuefinder-Eintraege erstellen

**Nicht beschriebene Parameter:** `cv_id`, `path`, `src`

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 299</sub>

### vfMove

Vuefinder: Dateien verschieben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktuelles Verzeichnis |
| `sources` | array | Quellpfade |
| `destination` | string | Zielpfad |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfMove",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "sources": [],
  "destination": ""
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 772</sub>

### vfPreview

Vuefinder: Datei-Vorschau (binaerer Stream)

Ueberschreibt den Content-Type-Header und streamt die Datei direkt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Dateipfad |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfPreview",
  "cv_id": 1121,
  "src": "C",
  "path": "test.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 639</sub>

### vfRename

Vuefinder: Datei/Ordner umbenennen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Aktuelles Verzeichnis |
| `item` | string | Alter Pfad |
| `name` | string | Neuer Name |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfRename",
  "cv_id": 1121,
  "src": "C",
  "path": "",
  "item": "test.txt",
  "name": "test2.txt"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 504</sub>

### vfResolveRootDir

Resolver fuer das Root-Verzeichnis aus den Request-Daten.

Unterstuetzt zwei Modi:
  - c_id  → Fahrzeug-Modus: fmDataDir/fahrzeuge/{c_id}
  - cv_id + src → Kunden-/Lieferanten-Modus (Bestand)

Liefert den absoluten Root-Pfad oder null, wenn kein gueltiger Identifier
uebergeben wurde. Erzeugt das Verzeichnis bei Bedarf.

**Nicht beschriebene Parameter:** `c_id`, `cv_id`, `src`

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 195</sub>

### vfSanitizePath

Vuefinder-Pfad bereinigen (Storage-Prefix entfernen, Traversal verhindern)

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 214</sub>

### vfSave

Vuefinder: Dateiinhalt speichern (Editor)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Dateipfad |
| `content` | string | Neuer Inhalt |

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfSave",
  "cv_id": 1121,
  "src": "C",
  "path": "test.txt",
  "content": "Hello"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 860</sub>

### vfSearch

Vuefinder: Dateien suchen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Suchpfad |
| `filter` | string | Suchbegriff |

**Nicht beschriebene Parameter:** `destination`, `sources`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfSearch",
  "cv_id": 1121,
  "src": "C",
  "filter": "test"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 717</sub>

### vfUpload

Vuefinder: Datei hochladen (multipart/form-data)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cv_id` | int | Kunden-/Lieferanten-ID |
| `src` | string | 'C' oder 'V' |
| `path` | string | Zielverzeichnis |

**Nicht beschriebene Parameter:** `items`

Beispiel (`POST /api/customer_vendor/`):

```json
{
  "action": "vfUpload",
  "cv_id": 1121,
  "src": "C"
}
```

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 375</sub>

### vfValidateAccess

Zugriff pruefen (innerhalb Root-Dir oder data-Dir fuer Symlinks)

<sub>Quelle: `backend/api/customer_vendor/filemanager.php`, Zeile 239</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_callClaudeApi` | Anthropic Claude API – Strukturierte Daten aus Transkript extrahieren |
| `_callWhisperApi` | OpenAI Whisper API – Audiodatei transkribieren |
| `_getCvIdFromViewHistory` | Ermittelt eine Kunden-/Lieferanten-ID aus der Such-History des Mitarbeiters |
