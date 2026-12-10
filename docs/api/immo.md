<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul immo

Endpunkt: `POST /api/immo/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

12 Funktionen: 12 Aktionen (12 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`immoAiRun`](#immoairun) | Stösst die Abarbeitung eines KI-Auftrags im Hintergrund an und kehrt sofort zurück |
| [`immoBatch`](#immobatch) | Mehrere Aufrufe in einer Datenbankabfrage (Start-Aufrufe der Oberfläche) |
| [`immoCall`](#immocall) | Die eine generische Aktion der Immoabrechnung: ruft eine freigegebene SQL-Funktion über immo_api() auf |
| [`immoDispatchProcessQueue`](#immodispatchprocessqueue) | Versandwarteschlange abarbeiten (für CLI und Cron: tools/oserp-immo-dispatch.php) |
| [`immoDispatchRun`](#immodispatchrun) | Versand jetzt anstossen: wartende E-Mails, E-Briefe und Selbstdruck-Aufträge abarbeiten |
| [`immoDocumentDownload`](#immodocumentdownload) | Liefert ein Dokument aus (Download oder Anzeige); Recht und Zugriffsprotokoll prüft die Datenbank |
| [`immoDocumentUpload`](#immodocumentupload) | Lädt ein Dokument hoch (multipart/form-data) und registriert es über die Dokumentenschicht der Datenbank |
| [`immoEinvoiceRead`](#immoeinvoiceread) | Liest die E-Rechnung (ZUGFeRD, XRechnung CII oder UBL) eines abgelegten Dokuments und legt einen Vorschlag an |
| [`immoPrint`](#immoprint) | Erzeugt ein PDF zu einem Vorgang der Immoabrechnung (generisch): Schreiben, Mieterblatt der Abrechnung, Protokolle |
| [`immoPrintCheck`](#immoprintcheck) | Prüft, ob der Server PDFs für die Immoabrechnung erzeugen kann (LaTeX und alle nötigen Pakete) |
| [`immoPrintLetter`](#immoprintletter) | Erzeugt das PDF eines Schreibens und legt es als Dokument ab (verknüpft mit Schreiben, Empfänger und Vertrag über die Dokumentenschicht) |
| [`immoPrintPreview`](#immoprintpreview) | Vorschau: PDF ohne Ablage, für die Oberfläche (Schreiben, Mieterblatt oder Beispiel einer Vorlage) |

## Einzelbeschreibungen

### immoAiRun

Stösst die Abarbeitung eines KI-Auftrags im Hintergrund an und kehrt sofort zurück

Der Aufrufer braucht das Recht ai.use für den Eigentümer des Auftrags (prüft immoAiJobGet in der Datenbank);
ein Auftrag eines fremden Eigentümers lässt sich nicht anstossen. Gestartet wird der Worker
tools/oserp-immo-worker.php für diesen Mandanten; er holt den Auftrag selbst aus der Warteschlange (Einwilligung,
Schalter und Typsperre prüft die Datenbank dort erneut). Den Stand liefert immoAiJobGet (job.status_code:
queued, running, done, error, awaiting_consent; bei done extraction_id).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `job_id` | int | Auftrag (ai_jobs_immo.id) |

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoAiRun",
  "job_id": 1
}
```

<sub>Quelle: `backend/api/immo/ai.php`, Zeile 705</sub>

### immoBatch

Mehrere Aufrufe in einer Datenbankabfrage (Start-Aufrufe der Oberfläche)

Alles oder nichts: scheitert ein Aufruf, scheitert der ganze Batch (eine Abfrage = eine Transaktion) und
der Fehler dieses Aufrufs wird gemeldet. Die Antwort enthält je Aufruf das Ergebnis in der Reihenfolge der
Anfrage. Gedacht für lesende Aufrufe; höchstens 50 Aufrufe.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `calls` | array | Liste von {"fn": "...", "payload": {...}} |

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoBatch",
  "calls": [
    {
      "fn": "getMyPermissions",
      "payload": {}
    },
    {
      "fn": "getImmoSettings",
      "payload": {}
    }
  ]
}
```

<sub>Quelle: `backend/api/immo/immo.php`, Zeile 299</sub>

### immoCall

Die eine generische Aktion der Immoabrechnung: ruft eine freigegebene SQL-Funktion über immo_api() auf

Genau eine Datenbankabfrage: SELECT immo_api(fn, payload, employee). Rechte und Geltungsbereich prüft die
SQL-Funktion; der Mitarbeiter stammt aus der Sitzung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fn` | string | Name der Funktion (Funktionsname oder Aktionsname der Erlaubnisliste api_functions_immo) |
| `payload` | object | Nutzlast der Funktion (JSON-Objekt, leer erlaubt) |

**Nicht beschriebene Parameter:** `calls`

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoCall",
  "fn": "getMyPermissions",
  "payload": {}
}
```

<sub>Quelle: `backend/api/immo/immo.php`, Zeile 278</sub>

### immoDispatchProcessQueue

Versandwarteschlange abarbeiten (für CLI und Cron: tools/oserp-immo-dispatch.php)

Wird sie mit einem Array aufgerufen (als API-Aktion), gilt immoDispatchRun mit Rechteprüfung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$limit` | int | Höchstzahl der Versandzeilen je Lauf |

**Nicht beschriebene Parameter:** `limit`

**Rückgabe:** array Zusammenfassung (mode, processed, test, sent, print, not_configured, failed)

<sub>Quelle: `backend/api/immo/dispatch.php`, Zeile 366</sub>

### immoDispatchRun

Versand jetzt anstossen: wartende E-Mails, E-Briefe und Selbstdruck-Aufträge abarbeiten

Im Testmodus (Standard, immer in Entwicklungs- und Test-Datenbanken) geht nichts hinaus: E-Mails werden als .eml-Datei,
Briefe als PDF im Testverzeichnis des Mandanten abgelegt. Recht: letter.send.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl der Versandzeilen (Standard 20, höchstens 200) |

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoDispatchRun",
  "limit": 20
}
```

<sub>Quelle: `backend/api/immo/dispatch.php`, Zeile 383</sub>

### immoDocumentDownload

Liefert ein Dokument aus (Download oder Anzeige); Recht und Zugriffsprotokoll prüft die Datenbank

Der Ablagepfad kommt ausschliesslich aus der Datenbank. Vor der Auslieferung wird der SHA-256 mit dem
gespeicherten Wert verglichen. Anzeige im Browser (inline) gibt es nur für PDF, gängige Bilder und
reinen Text; alles andere wird als Download geliefert. Fehler kommen als JSON wie bei allen Aktionen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `document_id` | int | Dokument-ID |
| `disposition` | string | attachment (Standard) oder inline |

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoDocumentDownload",
  "document_id": 1,
  "disposition": "attachment"
}
```

<sub>Quelle: `backend/api/immo/documents.php`, Zeile 313</sub>

### immoDocumentUpload

Lädt ein Dokument hoch (multipart/form-data) und registriert es über die Dokumentenschicht der Datenbank

Formularfelder: file (die Datei) sowie entweder payload (JSON-Text mit document_type_code, title, owner_id,
doc_date, note, links) oder diese Felder einzeln (links als JSON-Text). Dateiname, MIME-Typ (aus dem Inhalt),
Grösse, SHA-256 und Ablagepfad setzt der Server; der Aufrufer kann sie nicht vorgeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$_FILES['file']` | file | Hochzuladende Datei (Obergrenze: Einstellung document_max_upload_mb) |
| `payload` | string | JSON-Text mit den Dokumentangaben (optional); erlaubt: document_type_code, title, owner_id, doc_date, content_from, content_to, language, main_entity_type, main_entity_id, supersedes_id, links |
| `document_type_code` | string | Dokumenttyp (optional, sonst Vorgabe der Datenbank) |
| `links` | string | JSON-Liste [{"entity_type": "building", "entity_id": 1}] (optional) |

**Nicht beschriebene Parameter:** `disposition`, `document_id`

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoDocumentUpload",
  "payload": "{\"document_type_code\": \"other\", \"links\": []}"
}
```

<sub>Quelle: `backend/api/immo/documents.php`, Zeile 172</sub>

### immoEinvoiceRead

Liest die E-Rechnung (ZUGFeRD, XRechnung CII oder UBL) eines abgelegten Dokuments und legt einen Vorschlag an

Ohne KI und ohne Übermittlung: Die strukturierten Daten stehen in der Datei. Daraus entstehen über die Datenbank
Kostenbeleg, Preisstand (Arbeits- und Grundpreis) und Ablesungen als Vorschlag zur Bestätigung; Unklares wird ein
Klärungspunkt. Der Pfad kommt aus der Datenbank (immoDocumentFile prüft Recht und Eigentümer und protokolliert den
Zugriff); der Aufrufer sendet nie einen Pfad. Ist das Dokument keine E-Rechnung, ist die Antwort
{einvoice: false, reason: NOT_EINVOICE}. Nur Zuordnungshilfen werden aus dem Aufruf übernommen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `document_id` | int | Dokument |
| `supply_contract_id` | int | Zuordnung zum Liefervertrag (optional) |
| `meter_point_id` | int | Zuordnung zur Messstelle (optional) |
| `building_id` | int | Zuordnung zum Haus (optional) |

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoEinvoiceRead",
  "document_id": 1
}
```

<sub>Quelle: `backend/api/immo/einvoice.php`, Zeile 215</sub>

### immoPrint

Erzeugt ein PDF zu einem Vorgang der Immoabrechnung (generisch): Schreiben, Mieterblatt der Abrechnung, Protokolle

kind letter: id = Schreiben (wie immoPrintLetter). kind settlement: id = Abrechnung je Mieter (settlement_tenant_id); die Daten
kommen aus der Datenfunktion der Abrechnung, die Vorlage heisst immo_abrechnung.tex. Weitere Arten (handover, registration,
deposit) nehmen die Daten aus extra.data, bis ihre Datenfunktionen vorhanden sind. Mit store=true wird das PDF zum Dokument der
Sache (main_entity settlement_tenant bzw. entity_type/entity_id aus extra.entity).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `kind` | string | letter \| settlement \| handover \| registration \| deposit |
| `id` | int | Schlüssel der Sache |
| `store` | bool | true: ablegen (Standard), false: Vorschau mit pdf_base64 |
| `extra` | array | Zusätze wie bei immoPrintLetter; für handover/registration/deposit: data (Druckdaten), entity {entity_type, entity_id, owner_id} |

**Nicht beschriebene Parameter:** `append_settlement_tenant_id`, `as`, `communication_id`, `sample`, `settlement_tenant_id`

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoPrint",
  "kind": "settlement",
  "id": 1,
  "store": false
}
```

<sub>Quelle: `backend/api/immo/print.php`, Zeile 836</sub>

### immoPrintCheck

Prüft, ob der Server PDFs für die Immoabrechnung erzeugen kann (LaTeX und alle nötigen Pakete)

Meldet fehlende Pakete mit dem Befehl zum Nachinstallieren, damit der Hausverwalter oder sein Administrator nicht raten muss.

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoPrintCheck"
}
```

<sub>Quelle: `backend/api/immo/print.php`, Zeile 939</sub>

### immoPrintLetter

Erzeugt das PDF eines Schreibens und legt es als Dokument ab (verknüpft mit Schreiben, Empfänger und Vertrag über die Dokumentenschicht)

Eine Abfrage lädt Schreiben, Absender (Eigentümer samt Bankverbindung), Empfänger und Platzhalterwerte; die Rechte
prüft die Datenbank (Lesen des Schreibens, Dokumente schreiben). Nicht aufgelöste Platzhalter verhindern die Ablage
(IMMO_PRINT_PLACEHOLDER_UNRESOLVED); mit store=false entsteht nur die Vorschau. Das Schreiben bekommt das PDF als Dokument,
solange es Entwurf ist; der Versand verwendet genau dieses Dokument.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `communication_id` | int | Schreiben |
| `store` | bool | true (Standard): ablegen; false: nur Vorschau mit pdf_base64 |
| `append_settlement_tenant_id` | int | Mieterabrechnung, die hinter das Anschreiben gefügt wird (ein PDF für den Versand) |
| `extra` | array | Zusätze: sections [{title, rows:[{label, value}]}], enclosures [Text], options {schluessel: wert} |

**Nicht beschriebene Parameter:** `id`, `kind`

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoPrintLetter",
  "communication_id": 1,
  "store": false
}
```

<sub>Quelle: `backend/api/immo/print.php`, Zeile 800</sub>

### immoPrintPreview

Vorschau: PDF ohne Ablage, für die Oberfläche (Schreiben, Mieterblatt oder Beispiel einer Vorlage)

Mit communication_id oder settlement_tenant_id aus der Datenbank; mit sample=&lt;name&gt; ein neutrales Beispiel des Vorlagensatzes
(beispiele/&lt;name&gt;.json), um Vorlagen zu prüfen. Ergebnis als JSON mit pdf_base64 oder, mit as=pdf, als PDF-Datei (inline).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `communication_id` | int | Schreiben (optional) |
| `settlement_tenant_id` | int | Abrechnung je Mieter (optional) |
| `sample` | string | Name eines Beispiels (optional), zum Beispiel "abrechnung" |
| `as` | string | json (Standard) oder pdf |

**Nicht beschriebene Parameter:** `extra`

Beispiel (`POST /api/immo/`):

```json
{
  "action": "immoPrintPreview",
  "sample": "brief",
  "as": "json"
}
```

<sub>Quelle: `backend/api/immo/print.php`, Zeile 894</sub>
