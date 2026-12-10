<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul faktura

Endpunkt: `POST /api/faktura/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

84 Funktionen: 63 Aktionen (62 beschrieben) und 21 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`analyzeGutachtenPdf`](#analyzegutachtenpdf) | Liest ein Gutachten per KI aus und liefert die Vorschau (Fahrzeug, |
| [`applyGutachtenToOrder`](#applygutachtentoorder) | Übernimmt ein ausgelesenes Gutachten in den Auftrag: Fahrzeug anlegen bzw. |
| [`convertFaktura`](#convertfaktura) | Konvertiert ein Dokument in einen anderen Dokumenttyp |
| [`createFaktura`](#createfaktura) | Erstellt ein neues leeres Faktura-Dokument (Auftrag, Angebot oder Rechnung) |
| [`createFakturaCore`](#createfakturacore) | Kern der Faktura-Erstellung – session-unabhängig (Mitarbeiter als Parameter). |
| [`createFakturaItem`](#createfakturaitem) | Fügt eine neue Faktura-Position ein |
| [`createFakturaItemCore`](#createfakturaitemcore) | Kern: fügt eine Faktura-Position ein und liefert die neue Positions-ID zurück. |
| [`createRecurringInvoices`](#createrecurringinvoices) | Erzeugt Rechnungen: alle fälligen (all = true) oder einzelne Perioden — |
| [`deleteFaktura`](#deletefaktura) | Löscht eine komplette Faktura (Rechnung, Auftrag, Angebot, Lieferschein). |
| [`deleteFakturaItem`](#deletefakturaitem) | Löscht eine Faktura-Position |
| [`deleteRecurringConfig`](#deleterecurringconfig) | Löscht eine wiederkehrende Abrechnung. Bereits erzeugte Rechnungen bleiben |
| [`deliveryOrderTypeColumn`](#deliveryordertypecolumn) | Spalte der Lieferschein-Belegart: neues kivitendo-Schema record_type (Enum), |
| [`dismissOrderConfirmation`](#dismissorderconfirmation) | Verwirft einen Vorschlag der KI (keine Zusage) bzw. nimmt eine erkannte |
| [`documentListConfig`](#documentlistconfig) | Konfiguration je Belegtyp — Tabelle, Spalten und Abgrenzung untereinander. |
| [`exportDocumentList`](#exportdocumentlist) | Belegliste exportieren — dieselben Treffer wie die Ansicht, ohne Limit. |
| [`generateEInvoice`](#generateeinvoice) | Erzeugt eine E-Rechnung (ZUGFeRD/Factur-X oder XRechnung) zu einer AR-Rechnung. |
| [`getFakturaData`](#getfakturadata) | Lädt Faktura-Daten (Rechnung, Auftrag, Angebot, Lieferschein) |
| [`getFakturaHistory`](#getfakturahistory) | Chronik eines Belegs in einer Abfrage |
| [`getFakturaTableConfig`](#getfakturatableconfig) | Gibt die Tabellenkonfiguration für den jeweiligen Dokumenttyp zurück |
| [`getGutachtenReview`](#getgutachtenreview) | Neueste Weroni-Prüfung eines Auftrags |
| [`getNumberConfig`](#getnumberconfig) | Gibt das Mapping von Dokumenttyp auf Nummernfeld und defaults-Spalte zurück |
| [`getPartsSalesChannels`](#getpartssaleschannels) | Eingeschaltete Verkaufskanaele fuer den Kanalfilter der Artikelliste |
| [`getPermissionForFakturaType`](#getpermissionforfakturatype) | Gibt die benötigte Berechtigung für einen Dokumenttyp zurück |
| [`getRecurringConfig`](#getrecurringconfig) | Konfiguration einer wiederkehrenden Abrechnung zu einem Auftrag — mit |
| [`getRecurringOverview`](#getrecurringoverview) | Übersicht aller wiederkehrenden Abrechnungen: Kennzahlen (aktive Abos, |
| [`hasNegativeQty`](#hasnegativeqty) | Belegarten, deren Positionsmengen negativ geführt werden (wie kivitendo): |
| [`importSilverDATItems`](#importsilverdatitems) | Importiert SilverDAT VXS-Positionen als Auftrags-/Rechnungspositionen (Bulk) |
| [`loadEInvoiceData`](#loadeinvoicedata) | Ein AJAX-Call, eine Query: liefert alle für die ZUGFeRD-Erzeugung |
| [`markGutachtenReviewCommunicated`](#markgutachtenreviewcommunicated) | Protokolliert, dass die Entscheidung über einen Kanal kommuniziert wurde |
| [`postApInvoiceToLedger`](#postapinvoicetoledger) | Bucht eine Eingangsrechnung (ap) serverseitig ins Hauptbuch (acc_trans). |
| [`postArInvoiceToLedger`](#postarinvoicetoledger) | Bucht eine Ausgangsrechnung (ar) serverseitig ins Hauptbuch (acc_trans). |
| [`previewEInvoiceXml`](#previeweinvoicexml) | Liefert die horstoeko-XML-Vorschau ohne PDF — nützlich für Debug und Frontend-Preview. |
| [`previewRecurringPeriods`](#previewrecurringperiods) | Vorschau der Perioden für eine (noch nicht gespeicherte) Konfiguration: |
| [`recalcFakturaTotals`](#recalcfakturatotals) | Berechnet die Kopfbeträge (netamount/amount) eines Belegs in SQL aus den Positionen neu. |
| [`recurringCreateInvoice`](#recurringcreateinvoice) | Erzeugt die Rechnung einer Periode: Kopf aus dem Auftrag (Platzhalter |
| [`recurringEmailText`](#recurringemailtext) | Ersetzt in E-Mail-Betreff und -Text die Perioden-Platzhalter (SQL-Funktion, |
| [`recurringInvoiceInfo`](#recurringinvoiceinfo) | Lädt alles, was Versand und Druck einer erzeugten Rechnung brauchen. |
| [`recurringMaintenance`](#recurringmaintenance) | Pflege vor jedem Lauf: pausierte Abrechnungen mit erreichtem Datum wieder |
| [`recurringPeriodicityCode`](#recurringperiodicitycode) | kivitendo-Periodizität aus Einheit und Anzahl: m / q / b / y / o. Für |
| [`recurringPrintInvoice`](#recurringprintinvoice) | Druckt die Rechnung einer Periode auf dem konfigurierten Drucker |
| [`recurringRunDue`](#recurringrundue) | Erzeugt alle fälligen Rechnungen (Zeitsteuerung und „Alle erzeugen"). |
| [`recurringSendInvoiceEmail`](#recurringsendinvoiceemail) | Schickt die Rechnung einer Periode per E-Mail: PDF aus der Rechnungsvorlage, |
| [`recurringSendInvoiceWhatsApp`](#recurringsendinvoicewhatsapp) | Schickt die Rechnung einer Periode per WhatsApp: PDF aus der Rechnungsvorlage |
| [`replaceFakturaItemArticle`](#replacefakturaitemarticle) | Ersetzt den Artikel EINER bestehenden Position (parts_id + zugehörige Felder). |
| [`resolveEffectiveFakturaType`](#resolveeffectivefakturatype) | Verkaufs- → Einkaufs-Dokumenttyp (Kivitendo-Logik). Für Lieferanten ($isVendor) |
| [`resolveFakturaType`](#resolvefakturatype) | Belegart eines Faktura-Datensatzes aus dem Datensatz selbst ermitteln |
| [`resolveFakturaTypeForWrite`](#resolvefakturatypeforwrite) | Belegart für Schreibzugriffe: aus dem Datensatz, nicht aus dem Request |
| [`reviewGutachten`](#reviewgutachten) | Weroni prüft ein ausgelesenes Gutachten und trifft eine Entscheidung |
| [`saveFakturaData`](#savefakturadata) | Speichert Faktura-Daten |
| [`saveFakturaItemAsNewPart`](#savefakturaitemasnewpart) | Speichert eine bearbeitete Position als neuen Artikel in den Stammdaten und |
| [`saveRecurringConfig`](#saverecurringconfig) | Speichert die wiederkehrende Abrechnung eines Auftrags (anlegen oder |
| [`searchCvEmails`](#searchcvemails) | Sucht Kunden und Lieferanten mit E-Mail für den E-Mail-Dialog. |
| [`searchDocuments`](#searchdocuments) | Belegliste laden (neueste zuerst), optional gefiltert. |
| [`searchOrders`](#searchorders) | Sucht nach Auftraegen mit optionalen Filtern |
| [`searchParts`](#searchparts) | Artikelliste fuer /artikel (Klick fuehrt in die Artikelbearbeitung). |
| [`sendRecurringInvoiceEmail`](#sendrecurringinvoiceemail) | Rechnung einer Periode erneut per E-Mail senden. |
| [`sendRecurringInvoiceWhatsApp`](#sendrecurringinvoicewhatsapp) | Schickt eine bereits erzeugte wiederkehrende Rechnung (erneut) per E-Mail. |
| [`setOrderConfirmed`](#setorderconfirmed) | Bestätigt einen Verkaufsauftrag oder nimmt die Bestätigung zurück. |
| [`setRecurringStatus`](#setrecurringstatus) | Zustand einer Abrechnung ändern: aktivieren, pausieren (optional bis zu |
| [`skipRecurringPeriod`](#skiprecurringperiod) | Eine Periode bewusst überspringen (gilt als erledigt, wird nicht nachgeholt) |
| [`updateFakturaField`](#updatefakturafield) | Aktualisiert ein einzelnes Feld einer Faktura (Belegdatum, Lieferdatum, Fälligkeitsdatum) |
| [`updateFakturaItems`](#updatefakturaitems) | Aktualisiert mehrere Faktura-Positionen in einem Query (Bulk-Update) |

## Einzelbeschreibungen

### analyzeGutachtenPdf

Liest ein Gutachten per KI aus und liefert die Vorschau (Fahrzeug,
Gutachtendaten, Positionen). Es wird noch nichts gespeichert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID (für Fahrzeug-Kontext) |
| `file_base64` | string | Dateiinhalt Base64 (PDF oder Bild) |
| `filename` | string | Originalname |
| `mime_type` | string | application/pdf, image/jpeg, image/png, image/webp |
| `ai_model` | string | Optional: Modellwahl des Benutzers, nur für diesen Aufruf |

**Nicht beschriebene Parameter:** `appraisal`, `buchungsgruppeArbeit`, `buchungsgruppeTeile`, `extracted`, `items`, `options`, `repair_days`, `vehicle`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "analyzeGutachtenPdf",
  "oe_id": 1,
  "filename": "gutachten.pdf",
  "mime_type": "application/pdf",
  "file_base64": ""
}
```

<sub>Quelle: `backend/api/faktura/gutachten_import.php`, Zeile 31</sub>

### applyGutachtenToOrder

Übernimmt ein ausgelesenes Gutachten in den Auftrag: Fahrzeug anlegen bzw.
ergänzen und verknüpfen, km-Stand, Gutachtendaten in die internen Notizen,
Positionen anlegen, PDF im Fahrzeugordner ablegen. Alles in einer Transaktion.

Gehört das Kennzeichen bereits einem anderen Kunden, wird ohne take_over
nichts gespeichert und EXISTS_OTHER_OWNER gemeldet — das Frontend fragt nach.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `items` | array | Positionen {description, partnumber, qty, sellprice, unit, part_type, longdescription} |
| `buchungsgruppeTeile` | int | Buchungsgruppe Ersatzteile |
| `buchungsgruppeArbeit` | int | Buchungsgruppe Arbeit/Lack |
| `vehicle` | array | {license_plate, vin, manufacturer, model, first_registration, color, mileage} |
| `appraisal` | array | {number, date, appraiser, insurer, claim_number, damage_date, damage_description, repair_costs_net} |
| `options` | array | {apply_vehicle, apply_km, apply_notes, store_pdf, take_over, apply_repair_time} |
| `repair_days` | int | Reparaturdauer laut Gutachten in Tagen (Reparaturzeit des Auftrags, wird gedruckt) |
| `file_base64` | string | Datei für die Ablage (nur bei store_pdf) |
| `filename` | string | Dateiname für die Ablage |
| `extracted` | array | Optional: komplettes Analyse-Ergebnis, wird für die Weroni-Prüfung gespeichert |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "applyGutachtenToOrder",
  "oe_id": 1,
  "buchungsgruppeTeile": 1,
  "buchungsgruppeArbeit": 1,
  "items": [
    {
      "description": "Stoßfänger vorn",
      "partnumber": "",
      "qty": 1,
      "sellprice": 250,
      "unit": "Stck",
      "part_type": "part",
      "longdescription": ""
    }
  ],
  "vehicle": {
    "license_plate": "B-GU 1234",
    "vin": "",
    "manufacturer": "VW",
    "model": "Golf VIII",
    "first_registration": "2021-03-05",
    "color": "",
    "mileage": 45120
  },
  "appraisal": {
    "number": "G-2026-001",
    "date": "2026-10-01",
    "appraiser": "SV Muster",
    "insurer": "Muster Versicherung",
    "claim_number": "SN-4711",
    "damage_date": "2026-09-28",
    "damage_description": "Frontschaden",
    "repair_costs_net": 250
  },
  "options": {
    "apply_vehicle": true,
    "apply_km": true,
    "apply_notes": true,
    "store_pdf": false
  }
}
```

<sub>Quelle: `backend/api/faktura/gutachten_import.php`, Zeile 126</sub>

### convertFaktura

Konvertiert ein Dokument in einen anderen Dokumenttyp
(z.B. Angebot → Auftrag, Auftrag → Rechnung, etc.)

Ablauf:
1. Quelldokument-Header laden
2. Neues Zieldokument anlegen (neue Nummer, transdate = heute)
3. Header-Felder vom Quell- auf das Zieldokument kopieren
4. Positionen kopieren (INSERT...SELECT)
5. record_links-Eintrag erstellen
6. LxCars: Fahrzeug-Zuordnung kopieren (falls vorhanden)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit sourceId, sourceType, targetType |

**Nicht beschriebene Parameter:** `buchungsgruppeArbeit`, `buchungsgruppeTeile`, `fakturaID`, `fakturaType`, `items`, `sourceId`, `sourceType`, `targetType`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "convertFaktura",
  "sourceId": 1,
  "sourceType": "order",
  "targetType": "invoice"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2477</sub>

### createFaktura

Erstellt ein neues leeres Faktura-Dokument (Auftrag, Angebot oder Rechnung)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit fakturaType ('order', 'quotation', 'invoice') |

**Nicht beschriebene Parameter:** `cvId`, `cvSrc`, `fakturaType`

**Rückgabe:** void Gibt JSON mit der neuen Dokument-ID zurück

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 710</sub>

### createFakturaCore

Kern der Faktura-Erstellung – session-unabhängig (Mitarbeiter als Parameter).
Wird von createFaktura (HTTP) und vom eBay-Import (CLI) gemeinsam genutzt, damit
Nummernkreis- und Buchungslogik nur an einer Stelle existieren.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$company` | object | DbhCompany-Handle |
| `$fakturaType` | string | 'invoice'\|'order'\|'quotation' (Verkaufssicht) |
| `$cvId` | int\|null | Kunden-/Lieferanten-ID |
| `$cvSrc` | string\|null | 'C' = Kunde, 'V' = Lieferant |
| `$employeeId` | int\|null | Mitarbeiter-ID |
| `$opts` | array | Optionale Overrides: ['taxincluded' =&gt; bool] |

**Rückgabe:** array ['id'=&gt;int, 'fakturaType'=&gt;string, 'docNumber'=&gt;mixed]

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 763</sub>

### createFakturaItem

Fügt eine neue Faktura-Position ein

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit item-Daten und fakturaType |

**Nicht beschriebene Parameter:** `fakturaID`, `fakturaType`, `item`

**Rückgabe:** void Gibt JSON mit der neuen Position zurück

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 929</sub>

### createFakturaItemCore

Kern: fügt eine Faktura-Position ein und liefert die neue Positions-ID zurück.
Session-unabhängig; von createFakturaItem (HTTP) und vom eBay-Import (CLI) genutzt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$company` | object | DbhCompany-Handle |
| `$fakturaType` | string | Dokumenttyp (z. B. 'invoice') |
| `$fakturaID` | int | trans_id des Belegs |
| `$item` | array | ['parts_id','description','longdescription','qty','sellprice','discount','unit'] |

**Rückgabe:** int   Neue Positions-ID

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 1001</sub>

### createRecurringInvoices

Erzeugt Rechnungen: alle fälligen (all = true) oder einzelne Perioden —
einzelne auch vorzeitig oder trotz Mahnsperre (force = true). Jede Rechnung
wird wie im Beleg-Editor sofort gebucht und je nach Konfiguration per
E-Mail verschickt oder gedruckt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `all` | bool | alle fälligen Perioden |
| `items` | array | [{config_id, period_start, force}] |

**Nicht beschriebene Parameter:** `periodic_invoice_id`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "createRecurringInvoices",
  "all": true
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1332</sub>

### deleteFaktura

Löscht eine komplette Faktura (Rechnung, Auftrag, Angebot, Lieferschein).
Bei Rechnungen ist Löschen nur erlaubt wenn es die letzte Nummer des Nummernkreises ist.
Aufträge und Angebote sind immer löschbar. Bei Löschung der letzten Nummer wird
der Nummernkreis um 1 zurückgesetzt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit fakturaID und fakturaType |

**Nicht beschriebene Parameter:** `fakturaID`, `fakturaType`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "deleteFaktura",
  "fakturaID": 1,
  "fakturaType": "invoice"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2159</sub>

### deleteFakturaItem

Löscht eine Faktura-Position

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit itemID und fakturaType |

**Nicht beschriebene Parameter:** `description`, `fakturaType`, `itemID`, `item_id`, `parts_id`, `qty`, `sellprice`, `unit`

**Rückgabe:** void Gibt JSON zurück

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 1078</sub>

### deleteRecurringConfig

Löscht eine wiederkehrende Abrechnung. Bereits erzeugte Rechnungen bleiben
erhalten (nur die Verknüpfung in periodic_invoices verschwindet per Cascade).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Konfiguration |

**Nicht beschriebene Parameter:** `config_id`, `period_start`, `reason`, `undo`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "deleteRecurringConfig",
  "id": 1
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 679</sub>

### deliveryOrderTypeColumn

Spalte der Lieferschein-Belegart: neues kivitendo-Schema record_type (Enum),
altes order_type (Text) — kivitendo benennt sie per Pg-upgrade2 um

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Firmen-DB |

**Rückgabe:** string 'record_type' oder 'order_type'

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 488</sub>

### dismissOrderConfirmation

Verwirft einen Vorschlag der KI (keine Zusage) bzw. nimmt eine erkannte
Absage zur Kenntnis (SQL-Funktion oe_confirmation_dismiss).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Vorschlag (oe_confirmation_oserp.id) |
| `employee_id` | int | Mitarbeiter (aus dem Store) |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "dismissOrderConfirmation",
  "id": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2439</sub>

### documentListConfig

Konfiguration je Belegtyp — Tabelle, Spalten und Abgrenzung untereinander.

Besonderheiten des kivitendo-Schemas:
- Gutschriften stehen in `ar` und tragen type = 'credit_note'
- Angebote und Auftraege teilen sich `oe`; das Angebot hat eine quonumber,
  der Auftrag eine ordnumber

<sub>Quelle: `backend/api/faktura/document_search.php`, Zeile 23</sub>

### exportDocumentList

Belegliste exportieren — dieselben Treffer wie die Ansicht, ohne Limit.

Formate:
  csv   Semikolon, UTF-8 mit BOM, deutsches Zahlenformat (Excel, LibreOffice)
  pdf   Querformat mit Spaltenkopf je Seite und Summenzeile (ReportPdf)
  rows  die Zeilen als JSON — die Oberflaeche baut daraus die Excel-Datei

Beschriftungen kommen uebersetzt aus der Oberflaeche (labels); fehlen sie,
gelten deutsche Vorgaben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `documentType` | string | wie searchDocuments |
| `q` | string | wie searchDocuments |
| `from` | string | wie searchDocuments |
| `to` | string | wie searchDocuments |
| `status` | string | wie searchDocuments |
| `invoiced` | string | wie searchDocuments |
| `format` | string | csv \| pdf \| rows |
| `labels` | array | Beschriftungen: title, period, number, date, duedate, customer,<br>                                    customernumber, description, net, tax, gross, paid, open, status,<br>                                    statusOpen, statusClosed, statusOverdue, statusStorno,<br>                                    statusCancelled, total, documents,<br>                                    invoice, noInvoice, invoiceStorno, confirmation, confirmed,<br>                                    unconfirmed |

**Nicht beschriebene Parameter:** `channel_id`, `limit`, `scope`, `shipping_unfit`, `shop`, `weight_missing`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "exportDocumentList",
  "documentType": "invoice",
  "format": "csv",
  "from": "2026-01-01",
  "to": "2026-12-31"
}
```

<sub>Quelle: `backend/api/faktura/document_search.php`, Zeile 368</sub>

### generateEInvoice

Erzeugt eine E-Rechnung (ZUGFeRD/Factur-X oder XRechnung) zu einer AR-Rechnung.
Profil und Testmodus richten sich nach customer.create_zugferd_invoices bzw. dem
Mandanten-Default defaults.create_zugferd_invoices (bei -1 auf Kundenebene).

Bei Profil Factur-X Extended (Werte 1/2) wird das bestehende LaTeX-PDF
geladen und ein PDF/A-3 mit eingebettetem factur-x.xml erzeugt.
Bei Profil XRechnung 3.0 (Werte 3/4) wird nur das XML zurückgegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int | AR-ID |
| `fakturaType` | string | 'invoice' (AR) – nur hier relevant |
| `skipValidation` | bool | optional, überspringt EN16931-Validierung |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "generateEInvoice",
  "fakturaID": 1,
  "fakturaType": "invoice"
}
```

<sub>Quelle: `backend/api/faktura/einvoice.php`, Zeile 24</sub>

### getFakturaData

Lädt Faktura-Daten (Rechnung, Auftrag, Angebot, Lieferschein)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit fakturaID und fakturaType |

**Nicht beschriebene Parameter:** `fakturaID`, `fakturaType`, `search`, `type`

**Rückgabe:** void Gibt JSON zurück

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "getFakturaData",
  "fakturaID": 1,
  "fakturaType": "invoice"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 13</sub>

### getFakturaHistory

Chronik eines Belegs in einer Abfrage

Liefert neueste zuerst:
 - results:  Diff-Zeilen mit Mitarbeiter und Quelle (api, cron:…, leer = außerhalb OSERP)
 - legacy:   kivitendo-history_erp (gespeichert, gedruckt, gebucht, gemailt …)
 - links:    Belege, die aus diesem entstanden sind bzw. aus denen er entstand
 - followups: Wiedervorlagen am Beleg (angelegt, erledigt)
 - lookups:  Klartext zu allen IDs, die in den Diffs vorkommen — auch gelöschte
             Mitarbeiter, Kunden, Artikel, die im Store nicht stehen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int | Beleg-ID |
| `fakturaType` | string | Belegart (Hinweis auf die ID-Familie, siehe resolveFakturaType) |
| `limit` | int | Höchstens so viele Diff-Zeilen (Standard 2000) |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "getFakturaHistory",
  "fakturaID": 1,
  "fakturaType": "order"
}
```

<sub>Quelle: `backend/api/faktura/history.php`, Zeile 28</sub>

### getFakturaTableConfig

Gibt die Tabellenkonfiguration für den jeweiligen Dokumenttyp zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$fakturaType` | string | Dokumenttyp (invoice, order, quotation, delivery_order …) |

**Rückgabe:** array Konfiguration mit main_table, items_table, items_fk (Fremdschlüssel der               Positionen auf den Beleg: trans_id, bei Lieferscheinen delivery_order_id)

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 583</sub>

### getGutachtenReview

Neueste Weroni-Prüfung eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

**Nicht beschriebene Parameter:** `channel`, `id`, `to`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "getGutachtenReview",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/faktura/gutachten_review.php`, Zeile 147</sub>

### getNumberConfig

Gibt das Mapping von Dokumenttyp auf Nummernfeld und defaults-Spalte zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$fakturaType` | string | Dokumenttyp |

**Rückgabe:** array ['doc_number_column' =&gt; ..., 'defaults_column' =&gt; ...]

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2134</sub>

### getPartsSalesChannels

Eingeschaltete Verkaufskanaele fuer den Kanalfilter der Artikelliste

Nur mit Shop-Erweiterung; ohne sie eine leere Liste (die Kanaltabellen
fehlen dann). Die Oberflaeche uebersetzt den Namen aus type.

**Rückgabe:** void

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "getPartsSalesChannels"
}
```

<sub>Quelle: `backend/api/faktura/document_search.php`, Zeile 751</sub>

### getPermissionForFakturaType

Gibt die benötigte Berechtigung für einen Dokumenttyp zurück

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$fakturaType` | string | Dokumenttyp |

**Rückgabe:** string Permission-Name

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 677</sub>

### getRecurringConfig

Konfiguration einer wiederkehrenden Abrechnung zu einem Auftrag — mit
Auftrag, Kunde, Positionen (inkl. Abrechnungsart je Position), Kontakten,
Debitorenkonten, Druckern, Vorbelegungen und allen Perioden (Verlauf,
fällig, geplant). Gibt es noch keine Konfiguration, kommen Vorbelegungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |
| `id` | int | Alternativ: Konfiguration |

**Nicht beschriebene Parameter:** `align_to_calendar`, `billing_offset_days`, `billing_timing`, `end_date`, `extend_automatically_by`, `interval_count`, `interval_unit`, `items`, `limit`, `order_value_periodicity`, `price_increase_month`, `price_increase_percent`, `prorate_partial`, `sample_text`, `start_date`, `terminated`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "getRecurringConfig",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 200</sub>

### getRecurringOverview

Übersicht aller wiederkehrenden Abrechnungen: Kennzahlen (aktive Abos,
Monats- und Jahresvolumen, fällige Rechnungen), die Liste mit Zustand,
nächster und letzter Rechnung, Kündigungsterminen, die fälligen Perioden
zum Erzeugen und die erwarteten Einnahmen der nächsten sechs Monate.

**Nicht beschriebene Parameter:** `id`, `oe_id`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "getRecurringOverview"
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 71</sub>

### hasNegativeQty

Belegarten, deren Positionsmengen negativ geführt werden (wie kivitendo):
Gutschrift und Storno kehren die Ursprungsrechnung um.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$fakturaType` | string | Dokumenttyp |

**Rückgabe:** bool

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 667</sub>

### importSilverDATItems

Importiert SilverDAT VXS-Positionen als Auftrags-/Rechnungspositionen (Bulk)

Für jedes Item wird ein Artikel in der parts-Tabelle angelegt (oder ein
bestehender anhand der Teilenummer wiederverwendet) und eine Position
in der Faktura-Tabelle eingefügt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten |
| `fakturaID` | int | Faktura-ID |
| `fakturaType` | string | z.B. 'order' |
| `buchungsgruppeTeile` | int | Buchungsgruppen-ID für Ersatzteile |
| `buchungsgruppeArbeit` | int | Buchungsgruppen-ID für Dienstleistungen |
| `items` | array | Array mit Items {description, partnumber, qty, sellprice, unit, part_type, longdescription} |

**Rückgabe:** void Gibt JSON mit der Anzahl der angelegten Positionen zurück

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "importSilverDATItems",
  "fakturaID": 1,
  "fakturaType": "order",
  "buchungsgruppeTeile": 1,
  "buchungsgruppeArbeit": 1,
  "items": [
    {
      "description": "Stoßfänger vorn",
      "partnumber": "SD-TEST-1",
      "qty": 1,
      "sellprice": 120,
      "unit": "Stck",
      "part_type": "part",
      "longdescription": ""
    },
    {
      "description": "Stoßfänger aus- und einbauen",
      "partnumber": "",
      "qty": 4,
      "sellprice": 12.5,
      "unit": "AW",
      "part_type": "service",
      "longdescription": ""
    }
  ]
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 3095</sub>

### loadEInvoiceData

Ein AJAX-Call, eine Query: liefert alle für die ZUGFeRD-Erzeugung
benötigten Daten als einzelnes JSON-Objekt.
Gibt null zurück, wenn die Rechnung nicht existiert.

<sub>Quelle: `backend/api/faktura/einvoice.php`, Zeile 216</sub>

### markGutachtenReviewCommunicated

Protokolliert, dass die Entscheidung über einen Kanal kommuniziert wurde

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Prüfung |
| `channel` | string | email_customer \| whatsapp_customer \| email_insurer \| copied |
| `to` | string | Empfänger (Adresse/Nummer), optional |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "markGutachtenReviewCommunicated",
  "id": 1,
  "channel": "email_customer",
  "to": "kunde@example.de"
}
```

<sub>Quelle: `backend/api/faktura/gutachten_review.php`, Zeile 192</sub>

### postApInvoiceToLedger

Bucht eine Eingangsrechnung (ap) serverseitig ins Hauptbuch (acc_trans).

Spiegelbild zu postArInvoiceToLedger: pro Aufwandskonto+Steuer eine Sammelbuchung
Aufwand (−netto) + Vorsteuer (−steuer) gegen Kreditor (+brutto). Aufwandskonto und
Vorsteuer kommen aus der Buchungsgruppe (taxzone_charts.expense_accno → dessen
taxkeys → tax_id/rate/Steuerkonto). Vorzeichen wie kivitendo (siehe AP-Referenz).

Sicherheitsnetz wie bei AR: idempotent (ALREADY_POSTED) und Brutto==ap.amount-Schutz
(AMOUNT_MISMATCH). $dryRun liefert nur die geplanten Buchungssätze.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Handle |
| `$apId` | int | ap.id |
| `$dryRun` | bool | Nur planen, nicht schreiben |

**Rückgabe:** array ['posted'=&gt;bool,'reason'=&gt;string,'gross'=&gt;float,'ap_amount'=&gt;float,'entries'=&gt;array,'count'=&gt;int]

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2000</sub>

### postArInvoiceToLedger

Bucht eine Ausgangsrechnung (ar) serverseitig ins Hauptbuch (acc_trans).

Spiegelt exakt die Frontend-Logik (useAccounting.calculateAccTransEntries) und die
buchungsziel-Ableitung (Buchungsgruppe → taxzone_charts → Erlöskonto/Steuer) aus
createFakturaItem. Pro Erlöskonto+Steuer eine Sammelbuchung: Erlös (+netto),
Steuer (+steuer), Forderungskonto (−brutto). Vorzeichen wie kivitendo.

Sicherheitsnetz:
 - Idempotent: existieren bereits Sach-Buchungen (chart_link NICHT '%_paid%'),
   wird nichts gebucht (reason ALREADY_POSTED).
 - Wird das ermittelte Brutto != ar.amount (&gt; 1 Cent), wird NICHT gebucht
   (reason AMOUNT_MISMATCH) — schützt vor falschen Steuer-/Kontenzuordnungen.
 - $dryRun = true liefert nur die geplanten Buchungssätze zurück, ohne zu schreiben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Handle |
| `$arId` | int | ar.id |
| `$dryRun` | bool | Nur planen, nicht schreiben |

**Rückgabe:** array ['posted'=&gt;bool, 'reason'=&gt;string, 'gross'=&gt;float, 'ar_amount'=&gt;float, 'entries'=&gt;array, 'count'=&gt;int]

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 1852</sub>

### previewEInvoiceXml

Liefert die horstoeko-XML-Vorschau ohne PDF — nützlich für Debug und Frontend-Preview.
Gibt das XML auch zurück, wenn die Validierung Violations meldet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int |  |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "previewEInvoiceXml",
  "fakturaID": 1
}
```

<sub>Quelle: `backend/api/faktura/einvoice.php`, Zeile 168</sub>

### previewRecurringPeriods

Vorschau der Perioden für eine (noch nicht gespeicherte) Konfiguration:
Rechnungsdaten, Zeiträume, Faktoren und voraussichtliche Beträge aus den
Auftragspositionen, dazu ein Beispieltext mit ersetzten Platzhaltern.
Rechnet mit denselben SQL-Funktionen wie die spätere Erzeugung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag (für Beträge und Belegsprache) |
| `start_date` | string | Beginn (YYYY-MM-DD) |
| `end_date` | string | Ende oder null |
| `interval_unit` | string | day\|week\|month\|year\|once |
| `interval_count` | int | Anzahl Einheiten |
| `align_to_calendar` | bool | an Kalendergrenzen ausrichten |
| `prorate_partial` | bool | angebrochene Perioden anteilig |
| `billing_timing` | string | advance\|arrears |
| `billing_offset_days` | int | Versatz des Rechnungsdatums |
| `order_value_periodicity` | string | p\|m\|q\|b\|y\|2\|3\|4\|5 |
| `price_increase_percent` | float | jährliche Anpassung in % |
| `price_increase_month` | int | Monat der Anpassung |
| `extend_automatically_by` | int | Verlängerung in Monaten |
| `terminated` | bool | gekündigt |
| `sample_text` | string | Text mit Platzhaltern |
| `items` | array | [{id, recurring_billing_mode}] ungespeicherte Abrechnungsart je Position |
| `limit` | int | max. Perioden (Standard 24) |

**Nicht beschriebene Parameter:** `config`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "previewRecurringPeriods",
  "oe_id": 1,
  "start_date": "2026-01-15",
  "interval_unit": "month",
  "interval_count": 1,
  "align_to_calendar": true,
  "prorate_partial": true,
  "billing_timing": "advance",
  "billing_offset_days": 0,
  "order_value_periodicity": "p",
  "sample_text": "Miete <%period_month%>",
  "limit": 12
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 331</sub>

### recalcFakturaTotals

Berechnet die Kopfbeträge (netamount/amount) eines Belegs in SQL aus den Positionen neu.

Gleiche Regeln wie useAccounting.calculateTotals: Zeilensumme auf 2 Stellen
runden, je Steuersatz Netto summieren, Steuer auf der Gruppensumme runden.
Steuersatz wie in postArInvoiceToLedger aus Buchungsgruppe → taxzone_charts
(Steuerzone des Belegs) → taxkeys (gültig am Belegdatum).

Zuständig für Aufträge/Angebote (oe/orderitems) sowie Gutschriften und
Stornos (ar/invoice). Letztere werden vom Editor NICHT ins Hauptbuch gebucht,
deshalb muss der Kopfbetrag hier aus den Positionen kommen — sonst bleibt
nach dem Löschen von Positionen der (negierte) Betrag der Ursprungsrechnung
stehen und Belegliste wie Druckvorlage zeigen einen falschen Wert.
Rechnungen/Einkaufsrechnungen und Lieferscheine werden nicht angefasst.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$company` | object | DbhCompany-Handle |
| `$fakturaType` | string | order\|purchase_order\|quotation\|request_quotation\|credit_note\|invoice_storno |
| `$fakturaID` | int | ID in oe bzw. ar |
| `$force` | bool | auch eine Rechnung (ar) berechnen — nur für eine frisch aus einem<br>                           Lieferschein erstellte, noch ungebuchte Rechnung (der Lieferschein<br>                           hat keine Beträge, ohne Summe scheitert die Buchung) |

**Rückgabe:** bool true wenn neu berechnet wurde

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 3162</sub>

### recurringCreateInvoice

Erzeugt die Rechnung einer Periode: Kopf aus dem Auftrag (Platzhalter
ersetzt, Fälligkeit aus den Zahlungsbedingungen, Leistungszeitraum =
Periode), Positionen nach Abrechnungsart mit Preisfaktor (anteilige Tage ×
Auftragswert-Umrechnung × Preisanpassung; einmalige Positionen voll),
Kopfbeträge aus den Positionen, Verknüpfungen, Merkposten. Danach, außerhalb
der Transaktion: Hauptbuch, E-Mail, Druck — jeweils best effort und im
Ergebnis vermerkt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Handle |
| `$configId` | int | Konfiguration |
| `$periodStart` | string | Periodenbeginn (YYYY-MM-DD) |
| `$employeeId` | int\|null | Mitarbeiter (NULL = Zeitsteuerung) |
| `$source` | string | manual \| cron |
| `$force` | bool | auch geplante oder gesperrte Perioden erzeugen |

**Rückgabe:** array ['status' =&gt; created|exists|blocked|not_due|error, ...]

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 771</sub>

### recurringEmailText

Ersetzt in E-Mail-Betreff und -Text die Perioden-Platzhalter (SQL-Funktion,
Belegsprache) und zusätzlich alle Spalten der Rechnung (&lt;%invnumber%&gt;,
&lt;%amount%&gt;, &lt;%duedate%&gt; …). Beträge mit zwei Nachkommastellen, Daten im
Format der Belegsprache.

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1027</sub>

### recurringInvoiceInfo

Lädt alles, was Versand und Druck einer erzeugten Rechnung brauchen.

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1055</sub>

### recurringMaintenance

Pflege vor jedem Lauf: pausierte Abrechnungen mit erreichtem Datum wieder
aktivieren, abgelaufene Laufzeiten mit automatischer Verlängerung um ganze
Verlängerungsschritte bis über heute hinaus verlängern (wie kivitendos
handle_automatic_extension).

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 732</sub>

### recurringPeriodicityCode

kivitendo-Periodizität aus Einheit und Anzahl: m / q / b / y / o. Für
Intervalle, die kivitendo nicht kennt (Wochen, 2 Monate, 2 Jahre), steht
das nächstliegende Kürzel — die Wahrheit liegt in der _ext-Zeile.

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 50</sub>

### recurringPrintInvoice

Druckt die Rechnung einer Periode auf dem konfigurierten Drucker
(printers.printer_command, Anzahl Exemplare aus der Konfiguration).

**Rückgabe:** string|null Fehlertext oder null bei Erfolg

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1249</sub>

### recurringRunDue

Erzeugt alle fälligen Rechnungen (Zeitsteuerung und „Alle erzeugen").
Gesperrte Abrechnungen (Mahnsperre) werden ausgelassen und gemeldet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Handle |
| `$employeeId` | int\|null | Mitarbeiter (NULL = Zeitsteuerung) |
| `$source` | string | manual \| cron |

**Nicht beschriebene Parameter:** `all`, `items`

**Rückgabe:** array ['created' =&gt; [...], 'blocked' =&gt; [...], 'errors' =&gt; [...], 'skipped' =&gt; int]

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1297</sub>

### recurringSendInvoiceEmail

Schickt die Rechnung einer Periode per E-Mail: PDF aus der Rechnungsvorlage,
Empfänger aus Konfiguration (Adressen, Kontakt) und Kundenstamm
(Rechnungs-E-Mail), Betreff und Text mit Platzhaltern, Kopie im
Gesendet-Ordner, Eintrag im E-Mail-Journal, Versandexemplar archiviert.

**Rückgabe:** string|null Fehlertext oder null bei Erfolg

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1100</sub>

### recurringSendInvoiceWhatsApp

Schickt die Rechnung einer Periode per WhatsApp: PDF aus der Rechnungsvorlage
als Dokument-Template (whatsapp_tpl_faktura oder Template der Abrechnung) an
die Nummer der Abrechnung, sonst an die Mobilnummer des Kunden bzw. des
Ansprechpartners. Platzhalter wie im Rechnungsdialog: Anrede, "Ihre Rechnung
Nr. …", Betrag. Nutzt denselben Versandweg wie der manuelle Versand
(sendWhatsAppDocument), Ergebnis in periodic_invoices_ext.

**Rückgabe:** string|null Fehlertext oder null bei Erfolg

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1184</sub>

### replaceFakturaItemArticle

Ersetzt den Artikel EINER bestehenden Position (parts_id + zugehörige Felder).
Bewusst isoliertes Einzel-Update per id – kann konstruktionsbedingt KEINE
andere Position beeinflussen (anders als das Bulk-Update, das parts_id
absichtlich nicht anfasst).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `item_id` | int | ID der Position |
| `parts_id` | int | Neue Artikel-ID |
| `description` | string | Beschreibung |
| `qty` | float | Menge |
| `sellprice` | float | Verkaufspreis |
| `unit` | string | Einheit |
| `fakturaType` | string | order\|invoice\|quotation... |

**Nicht beschriebene Parameter:** `discount`, `longdescription`, `part_type`, `partnumber`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "replaceFakturaItemArticle",
  "item_id": 1,
  "parts_id": 1,
  "description": "Test",
  "qty": 1,
  "sellprice": 0,
  "unit": "Stk",
  "fakturaType": "order"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 1141</sub>

### resolveEffectiveFakturaType

Verkaufs- → Einkaufs-Dokumenttyp (Kivitendo-Logik). Für Lieferanten ($isVendor)
wird der Einkaufstyp gemappt, sonst bleibt der Typ unverändert.

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 737</sub>

### resolveFakturaType

Belegart eines Faktura-Datensatzes aus dem Datensatz selbst ermitteln

Der Typ des Aufrufers ist nur ein Hinweis auf die ID-Familie: ar/ap ziehen ihre
IDs aus der Sequenz glid, oe/delivery_orders aus id. Innerhalb einer Familie ist
eine ID eindeutig, zwischen den Familien nicht. Das alte kivitendo-Schema
(oe.quotation statt record_type, delivery_orders ohne record_type) lesen die
unqualifizierten Spalten über die Rückfall-Zeile schema_fallback.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$company` | object | Firmen-DB |
| `$fakturaID` | int | Beleg-ID |
| `$hintType` | string | Belegart laut Route/Aufrufer |

**Rückgabe:** array|null ['type' =&gt; Belegart, 'table' =&gt; Haupttabelle, 'ledger_only' =&gt; bool]

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 515</sub>

### resolveFakturaTypeForWrite

Belegart für Schreibzugriffe: aus dem Datensatz, nicht aus dem Request

Rechte und Tabellen hängen an der Belegart. Kommt sie ungeprüft aus dem
Request, ließe sich z. B. mit 'quotation' eine Bestellung löschen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$company` | object | Firmen-DB |
| `$fakturaID` | int | Beleg-ID |
| `$hintType` | string | Belegart laut Request |

**Rückgabe:** string Belegart

**Fehler:** ApiError FAKTURA_NOT_FOUND

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 568</sub>

### reviewGutachten

Weroni prüft ein ausgelesenes Gutachten und trifft eine Entscheidung

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `extracted` | array | Ergebnis von analyzeGutachtenPdf (vehicle, appraisal, items, items_net …) |
| `c_id` | int | Fahrzeug (nach Übernahme), optional |
| `stored_path` | string | Ablagepfad der Datei, optional |
| `ai_model` | string | Optional: Modellwahl des Benutzers, nur für diesen Aufruf |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "reviewGutachten",
  "oe_id": 1,
  "extracted": {
    "vehicle": {
      "license_plate": "B-GU 1234",
      "manufacturer": "VW",
      "model": "Golf VIII",
      "first_registration": "2021-03-05",
      "mileage": 45120
    },
    "appraisal": {
      "number": "G-1",
      "date": "2026-10-01",
      "appraiser": "SV Muster",
      "insurer": "Muster Versicherung",
      "claim_number": "SN-4711",
      "repair_costs_net": 3475.08,
      "repair_costs_gross": 4135.35,
      "legal": {
        "wiederbeschaffungswert_brutto": 24500,
        "restwert": 17900,
        "wertminderung": 250,
        "nutzungsausfall_tage": 5,
        "nutzungsausfall_gruppe": "F",
        "sachverstaendigenkosten": 612,
        "schadenart": "haftpflicht"
      }
    },
    "items": [],
    "items_net": 3475.08
  }
}
```

<sub>Quelle: `backend/api/faktura/gutachten_review.php`, Zeile 37</sub>

### saveFakturaData

Speichert Faktura-Daten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit fakturaData und fakturaType |

**Rückgabe:** void Gibt JSON zurück

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 699</sub>

### saveFakturaItemAsNewPart

Speichert eine bearbeitete Position als neuen Artikel in den Stammdaten und
ordnet die Position dem neuen Artikel zu.

Der Artikeltyp kommt aus dem Store (part_type der Position). Buchungsgruppe und
Einheit erbt der neue Artikel vom bisherigen Artikel der Position, die
Artikelnummer kommt aus dem Nummernkreis (articlenumber/servicenumber).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaType` | string | Belegart |
| `item_id` | int | Positions-ID |
| `description` | string | Beschreibung (Pflicht) |
| `longdescription` | string | Langtext -&gt; parts.notes |
| `sellprice` | float | Verkaufspreis |
| `unit` | string | Einheit (leer -&gt; Einheit des bisherigen Artikels) |
| `qty` | float | Menge der Position |
| `discount` | float | Rabatt der Position (Faktor 0-1) |
| `part_type` | string | 'part' oder 'service' |
| `partnumber` | string | Gewünschte Artikelnummer (leer -&gt; Nummernkreis) |

**Rückgabe:** void JSON {parts_id, partnumber, unit, buchungsziel} — buchungsziel (Erlöskonto,              Steuerkonto, tax_id, Satz) für Steuerzone und Datum des Belegs, damit die              Faktura die Umsatzsteuer der Position sofort richtig rechnet

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "saveFakturaItemAsNewPart",
  "fakturaType": "quotation",
  "item_id": 1,
  "description": "Test Artikel",
  "part_type": "part"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 1206</sub>

### saveRecurringConfig

Speichert die wiederkehrende Abrechnung eines Auftrags (anlegen oder
ändern) samt Erweiterung und der Abrechnungsart je Position — in einer
Transaktion. Die kivitendo-Spalten werden so gefüllt, dass kivitendo die
Konfiguration weiterhin versteht (periodicity aus Einheit und Anzahl).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `config` | array | Felder aus getRecurringConfig().config (oe_id Pflicht) |
| `items` | array | [{id, recurring_billing_mode}] Abrechnungsart je Position |

**Nicht beschriebene Parameter:** `end_date`, `id`, `paused_until`, `status`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "saveRecurringConfig",
  "config": {
    "oe_id": 1,
    "start_date": "2026-01-01",
    "interval_unit": "month",
    "interval_count": 1,
    "align_to_calendar": true,
    "prorate_partial": true,
    "billing_timing": "advance",
    "billing_offset_days": 0,
    "order_value_periodicity": "p",
    "extend_automatically_by": 12,
    "send_email": false,
    "active": true
  },
  "items": []
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 444</sub>

### searchCvEmails

Sucht Kunden und Lieferanten mit E-Mail für den E-Mail-Dialog.
Gibt primäre E-Mail (customer.email) + weitere Adressen aus customer_ext.emails zurück.
Mehrere Adressen können im Frontend automatisch als CC gesetzt werden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | type | Suchbegriff (mind. 3 Zeichen) |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "searchCvEmails",
  "search": "Muster"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 384</sub>

### searchDocuments

Belegliste laden (neueste zuerst), optional gefiltert.

Neben den Zeilen kommen die Summen ueber alle Treffer des Filters zurueck
(totals) — auch wenn das Limit greift.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `documentType` | string | invoice \| credit_note \| order \| quotation \| delivery_order |
| `q` | string | Volltext ueber Belegnummer, Kunde und Beschreibung |
| `from` | string | Belegdatum ab (YYYY-MM-DD) |
| `to` | string | Belegdatum bis (YYYY-MM-DD) |
| `status` | string | leer = alle, open = nur offene, closed = nur erledigte,<br>                                    storno = nur Stornobelege und stornierte Rechnungen (ar) |
| `invoiced` | string | nur Auftraege: leer = alle, none = ohne Rechnung, invoiced = mit Rechnung |
| `confirmed` | string | nur Auftraege: leer = alle, open = Auftragseingang, suggested = mit<br>                                    KI-Vorschlag, confirmed = bestaetigt |
| `limit` | int | Maximale Trefferzahl (Standard 200, max 1000) |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "searchDocuments",
  "documentType": "invoice",
  "status": "open",
  "limit": 50
}
```

<sub>Quelle: `backend/api/faktura/document_search.php`, Zeile 274</sub>

### searchOrders

Sucht nach Auftraegen mit optionalen Filtern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `where` | array | Filter-Objekt mit optionalen Feldern:<br>  - q: intelligente Volltextsuche (Tokens per Leerzeichen getrennt, je Token<br>       AND-verknüpft, je Token OR über Auftragsnr., Kundenauftragsnr., Kunde,<br>       Beschreibung, Anweisungen, Kennzeichen, FIN, HSN/TSN, Hersteller/Marke)<br>  - status: '__not_hidden__' (Default) blendet Hide-Status aus, '__all__' zeigt alle,<br>            sonst exakter Match auf oe_ext.status<br>  - kfz_ort: exakter Match auf oe_ext.kfz_ort<br>  - transdate_from / transdate_to: Datumsbereich<br>  - bringetermin_from / bringetermin_to: Bringetermin-Bereich (oe_ext)<br>  - amount_from / amount_to: Betragsbereich<br>  - employee_id: Mitarbeiter-Filter<br>Liefert in derselben Abfrage zusätzlich `recent_invoices`: die zuletzt<br>erstellten, noch offenen Rechnungen (Schnellzugriff über der Suche). Offen<br>heißt: weder bar/Bank bezahlt (ar.paid) noch am Kartenterminal kassiert<br>(sumup_checkouts.successful, wird erst mit der Auszahlung gebucht). Bezahlte,<br>stornierte und Gutschriften fallen automatisch heraus. Rechnungen, die der<br>Mitarbeiter für sich ausgeblendet hat (employee_config_oserp, Schlüssel<br>order_search_hidden_invoices, kommt aus dem Store), bleiben ebenfalls weg. |
| `hidden_invoice_ids` | int[] | ar.id der vom Mitarbeiter ausgeblendeten Rechnungen |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "searchOrders",
  "where": {
    "q": "0603 469"
  },
  "hidden_invoice_ids": [
    8065
  ]
}
```

<sub>Quelle: `backend/api/faktura/order_search.php`, Zeile 30</sub>

### searchParts

Artikelliste fuer /artikel (Klick fuehrt in die Artikelbearbeitung).

Welche Artikel, bestimmt scope: nur aktive (Vorgabe), nur ausgemusterte
(parts.obsolete) oder alle. Die Volltextsuche laeuft ueber genau diese.

shop schraenkt zusaetzlich nach den Verkaufskanaelen ein (Shop-Erweiterung):
offered = in einem eingeschalteten Kanal aktiv angeboten, not_offered = in
keinem. Mit scope all zusammen nicht moeglich — die Oberflaeche schaltet das
eine beim anderen ab. channel_id verfeinert offered auf einen Kanal.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `q` | string | Volltext ueber Artikelnummer und Bezeichnung |
| `scope` | string | active (Vorgabe), obsolete oder all |
| `shop` | string | leer, offered oder not_offered |
| `channel_id` | int | mit shop offered: nur in diesem Kanal (0 = alle Kanaele) |
| `weight_missing` | bool | true = nur Waren ohne Gewicht (zum Nachpflegen fuer den Versand) |
| `shipping_unfit` | bool | true = nur Artikel, die in einem HugoShop angeboten werden und<br>                                  fuer die dort keine Versandart passt (shop_part_shipping_check) —<br>                                  sie werden nicht veroeffentlicht; mit channel_id nur in diesem Kanal |
| `limit` | int | Maximale Trefferzahl (Standard 200, max 1000) |

**Rückgabe:** void parts (hoechstens limit Zeilen) und total (Zahl aller Treffer)

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "searchParts",
  "q": "Bremse",
  "scope": "active",
  "shop": "",
  "channel_id": 0,
  "weight_missing": false,
  "shipping_unfit": false,
  "limit": 50
}
```

<sub>Quelle: `backend/api/faktura/document_search.php`, Zeile 643</sub>

### sendRecurringInvoiceEmail

Rechnung einer Periode erneut per E-Mail senden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `periodic_invoice_id` | int |  |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "sendRecurringInvoiceEmail",
  "periodic_invoice_id": 1
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1390</sub>

### sendRecurringInvoiceWhatsApp

Schickt eine bereits erzeugte wiederkehrende Rechnung (erneut) per E-Mail.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `periodic_invoice_id` | int | periodic_invoices.id |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "sendRecurringInvoiceWhatsApp",
  "periodic_invoice_id": 1
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 1374</sub>

### setOrderConfirmed

Bestätigt einen Verkaufsauftrag oder nimmt die Bestätigung zurück.

Schaltet record_type zwischen 'sales_order' (bestätigt) und
'sales_order_intake' (Auftragseingang) und hält fest, wie der Kunde zugesagt
hat — mit dem Betrag zum Zeitpunkt der Bestätigung (SQL-Funktion oe_confirm,
Upstall crm). Mit suggestion_id wird ein Vorschlag der KI übernommen.
Nur für Verkaufsaufträge.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int | Auftrags-ID (oe.id) |
| `confirmed` | bool | true = bestätigen, false = zurücknehmen |
| `channel` | string | phone \| email \| whatsapp \| visit \| signature \| portal \| other |
| `agreed_at` | int | Zeitpunkt der Zusage (ms seit 1970), leer = jetzt |
| `note` | string | Notiz, z. B. was der Kunde gesagt hat |
| `suggestion_id` | int | Vorschlag der KI, der übernommen wird |
| `employee_id` | int | bestätigender Mitarbeiter (aus dem Store) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "setOrderConfirmed",
  "fakturaID": 1,
  "confirmed": true,
  "channel": "phone",
  "note": "Kunde hat telefonisch zugesagt",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2393</sub>

### setRecurringStatus

Zustand einer Abrechnung ändern: aktivieren, pausieren (optional bis zu
einem Datum, danach automatisch weiter), kündigen (Ende setzen) oder die
Kündigung zurücknehmen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Konfiguration |
| `status` | string | active \| paused \| terminated \| reactivate |
| `paused_until` | string | bei paused: Datum, bis zu dem pausiert wird (optional) |
| `end_date` | string | bei terminated: letzter Tag der Laufzeit |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "setRecurringStatus",
  "id": 1,
  "status": "paused",
  "paused_until": "2026-12-31"
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 634</sub>

### skipRecurringPeriod

Eine Periode bewusst überspringen (gilt als erledigt, wird nicht nachgeholt)
oder das Überspringen zurücknehmen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `config_id` | int | Konfiguration |
| `period_start` | string | Periodenbeginn (YYYY-MM-DD) |
| `reason` | string | Grund (optional) |
| `undo` | bool | true = Überspringen zurücknehmen |

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "skipRecurringPeriod",
  "config_id": 1,
  "period_start": "2026-03-01",
  "reason": "Kulanz"
}
```

<sub>Quelle: `backend/api/faktura/recurring.php`, Zeile 700</sub>

### updateFakturaField

Aktualisiert ein einzelnes Feld einer Faktura (Belegdatum, Lieferdatum, Fälligkeitsdatum)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit fakturaID, fakturaType, field und value |

**Nicht beschriebene Parameter:** `agreed_at`, `channel`, `confirmed`, `employee_id`, `fakturaID`, `fakturaType`, `field`, `note`, `suggestion_id`, `value`

**Rückgabe:** void Gibt JSON zurück

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "updateFakturaField",
  "fakturaID": 1,
  "fakturaType": "invoice",
  "field": "transdate",
  "value": "2025-01-30"
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 2278</sub>

### updateFakturaItems

Aktualisiert mehrere Faktura-Positionen in einem Query (Bulk-Update)
und verarbeitet die Buchungen für acc_trans

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Request-Daten mit items Array, fakturaType, accTransEntries, paymentEntries |

**Nicht beschriebene Parameter:** `accTransEntries`, `fakturaID`, `fakturaType`, `grossAmount`, `items`, `netAmount`, `paymentEntries`

**Rückgabe:** void Gibt JSON zurück

Beispiel (`POST /api/faktura/`):

```json
{
  "action": "updateFakturaItems",
  "fakturaID": 4,
  "fakturaType": "invoice",
  "items": [],
  "accTransEntries": [],
  "paymentEntries": [],
  "netAmount": 100,
  "grossAmount": 119
}
```

<sub>Quelle: `backend/api/faktura/faktura.php`, Zeile 1400</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`searchFakturaCustomers`

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_documentList_betrag` | Betrag fuer CSV: deutsches Format ohne Tausenderpunkt, leer bei NULL |
| `_documentList_csvQuote` | CSV-Feld: nur in Anfuehrungszeichen, wenn noetig |
| `_documentList_dateiZeitraum` | Zeitraumteil fuer Dateinamen: 20260101-20260131, 2026 oder gesamt |
| `_documentList_datum` | Datum fuer Export: 31.12.2026 |
| `_documentListQuery` | Gemeinsamer SQL-Bau fuer Liste und Export: Filter, Spalten, Sortierung. |
| `_faktura_kassenBelegnummern` | Belegnummern für Barzahlungen eines Belegs vergeben (Faktura-Editor). |
| `_fakturaImportItems` | Legt Positionen (mit Artikeln) in einem Beleg an — gemeinsamer Kern von |
| `_gi_askClaude` | Schickt das Dokument an Claude und liefert das rohe JSON der Extraktion. |
| `_gi_buildNote` | Textblock für die internen Notizen des Auftrags |
| `_gi_normalize` | Bringt die KI-Antwort in die Form, die der Dialog und der Positions-Import |
| `_gi_normalizeDate` | Datum YYYY-MM-DD (auch DD.MM.YYYY wird erkannt) — sonst null |
| `_gi_normalizeLegal` | Weitere Werte des Gutachtens für die Rechtsprüfung (Weroni) — nur saubere |
| `_gi_normalizePlate` | Kennzeichen wie im Fahrzeugstamm: Grossbuchstaben, erstes Leerzeichen wird |
| `_gi_normalizeVin` | FIN: 17 Zeichen, ohne I/O/Q — sonst null |
| `_gi_storeFile` | Legt die Gutachten-Datei ab: fahrzeuge/{c_id}/gutachten/, ohne Fahrzeug |
| `_gr_askWeroni` | Fragt Weroni (Claude) nach der Rechtsprüfung. Der System-Prompt mit den |
| `_gr_normalize` | Bringt die Antwort in eine feste Form: gültige Werte, saubere Zahlen, |
| `extractEInvoiceData` | Versucht, aus einem PDF oder XML-Dokument die strukturierten ZUGFeRD/XRechnung-Daten |
| `extractUblInvoiceData` | Liest eine E-Rechnung in der UBL-Syntax (XRechnung-UBL, Peppol BIS Billing 3.0; |
| `recurringConfigCte` | CTE `cfgs`: alle Abrechnungen mit Auftrag, Kunde, Erweiterung, Umrechnung |
| `recurringDueCte` | CTE `due`: alle fälligen, noch nicht erzeugten Perioden aktiver Abrechnungen. |
