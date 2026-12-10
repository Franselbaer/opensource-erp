<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul accounting

Endpunkt: `POST /api/accounting/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

151 Funktionen: 98 Aktionen (98 beschrieben) und 53 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`approveBooking`](#approvebooking) | Buchung freigeben (approve) — der Mensch klickt OK |
| [`approveBookingsBatch`](#approvebookingsbatch) | Mehrere Buchungen auf einmal freigeben |
| [`checkAccountingDocuments`](#checkaccountingdocuments) | Alle abgelegten Belege gegen ihren gespeicherten Hash prüfen. |
| [`confirmOutgoingMatch`](#confirmoutgoingmatch) | Ausgangsrechnung-Match bestaetigen und als Buchung erfassen |
| [`createAccountingVendor`](#createaccountingvendor) | Lieferant anlegen (mit Dublettenprüfung) |
| [`createDunningRun`](#createdunningrun) | Startet den Mahnlauf: je Brief (Kunde + Stufe) die dunning-Zeilen anlegen, |
| [`customerDeletableCondition`](#customerdeletablecondition) | SQL-Bedingung: auf diesen Kunden zeigt kein Beleg und keine Regel mehr |
| [`customerReferences`](#customerreferences) | Alle Stellen, an denen ein Kunde haengen kann |
| [`deleteBelegQuelle`](#deletebelegquelle) | Quelle loeschen (Protokoll faellt per Cascade, bereits importierte Belege bleiben). |
| [`deleteDunning`](#deletedunning) | Nimmt einen Mahnbrief zurück: die Rechnungen fallen auf die Stufe davor, |
| [`deleteDuplicateCustomer`](#deleteduplicatecustomer) | Nie benutzten Doppeleintrag löschen statt stilllegen |
| [`deleteDuplicateVendor`](#deleteduplicatevendor) | Nie benutzten Doppeleintrag löschen statt stilllegen |
| [`deleteUstvaMapping`](#deleteustvamapping) | Eine Zuordnung entfernen. |
| [`dunningArchivieren`](#dunningarchivieren) | Archiviert das Versandexemplar eines Briefs (einmalig, unveränderlich). |
| [`dunningArchivLesen`](#dunningarchivlesen) | Liest ein archiviertes Versandexemplar. |
| [`dunningCandidateCtes`](#dunningcandidatectes) | Die gemeinsamen CTEs aller Mahn-Abfragen: Stufen, Mindestbetrag und die |
| [`dunningEmailSenden`](#dunningemailsenden) | Schickt einen Brief per E-Mail und vermerkt den Versand. |
| [`dunningGebuehrenBuchen`](#dunninggebuehrenbuchen) | Bucht Gebühr und Zinsen eines Briefs als Debitorenbuchung (ar ohne |
| [`dunningIntArray`](#dunningintarray) | Wandelt einen PHP-Array in ein PostgreSQL-Array-Literal (nur Ganzzahlen). |
| [`dunningLetterData`](#dunningletterdata) | Alle Daten eines Mahnbriefs als ein JSON — für PDF, E-Mail und Vorschau. |
| [`dunningPdfAusgeben`](#dunningpdfausgeben) | Gibt ein Render-Ergebnis als PDF-Strom oder Base64-JSON aus. |
| [`dunningPdfsVereinen`](#dunningpdfsvereinen) | Fügt mehrere PDFs zu einem zusammen (pdfunite, wie der Sammeldruck). |
| [`dunningPlatzhalter`](#dunningplatzhalter) | Ersetzt die Platzhalter in E-Mail-Betreff und -Text. |
| [`dunningRenderPdf`](#dunningrenderpdf) | Rendert den Mahnbrief als PDF. |
| [`dunningTemplateFile`](#dunningtemplatefile) | Vorlage für den Brief ermitteln. |
| [`dunningTemplateList`](#dunningtemplatelist) | Vorlagen für Mahnbriefe im Vorlagen-Set der Firma. |
| [`exportDatev`](#exportdatev) | DATEV-Export generieren (CSV im DATEV-Format) |
| [`exportUstvaCsv`](#exportustvacsv) | Voranmeldung als CSV ausgeben (Base64), z. B. fuer den Steuerberater. |
| [`fileUstva`](#fileustva) | Voranmeldung als abgegeben markieren. |
| [`findCustomerDuplicates`](#findcustomerduplicates) | Potenzielle Kunden-Dubletten finden — als Gruppen, nicht als Paare |
| [`findVendorDuplicates`](#findvendorduplicates) | Potenzielle Dubletten finden |
| [`getAccountingBooking`](#getaccountingbooking) | Einzelne Buchung mit Details laden |
| [`getAccountingBookings`](#getaccountingbookings) | Alle Buchungen laden (mit Filtern) |
| [`getAccountingChart`](#getaccountingchart) | Monatsverlauf Einnahmen/Ausgaben für das Dashboard-Diagramm (letzte 12 Monate). |
| [`getAccountingCockpit`](#getaccountingcockpit) | Cockpit-Kennzahlen: Puls, Arbeitskacheln, Monatsabschluss |
| [`getAccountingCustomers`](#getaccountingcustomers) | Kunden mit Dublettenprüfer laden |
| [`getAccountingDashboard`](#getaccountingdashboard) | Buchungsuebersicht / Dashboard-Daten |
| [`getAccountingDocumentLog`](#getaccountingdocumentlog) | Protokoll eines einzelnen Belegs — wer hat ihn abgelegt, angesehen, geprüft. |
| [`getAccountingStack`](#getaccountingstack) | Ein Arbeitsstapel fuer den Durchlauf |
| [`getAccountingVendors`](#getaccountingvendors) | Lieferanten mit Dublettenpruefer laden |
| [`getAccountLedger`](#getaccountledger) | Kontoblatt / Sachkontoauszug: alle acc_trans-Zeilen EINES Kontos chronologisch |
| [`getAccountLedgerPdf`](#getaccountledgerpdf) | Kontoblatt (Sachkontoauszug) eines einzelnen Kontos als PDF. |
| [`getArTransactions`](#getartransactions) | Zuletzt gebuchte Debitorenbuchungen (ar ohne Positionen) mit Zahlungsstatus |
| [`getBelegQuellen`](#getbelegquellen) | Quellen + Einstellungen der Belegsuche laden. Beim ersten Aufruf werden die |
| [`getChartAccount`](#getchartaccount) | Einzelnes Konto mit Steuerschlüsseln und Folgekonto-Kandidaten laden |
| [`getChartAccountOptions`](#getchartaccountoptions) | Auswahllisten für den Konten-Dialog |
| [`getChartAccounts`](#getchartaccounts) | Kontenrahmen laden (Liste aller Konten mit Steuerschlüssel-Status) |
| [`getDatevConfig`](#getdatevconfig) | DATEV-Konfiguration laden |
| [`getDocumentPdf`](#getdocumentpdf) | Liefert ein hochgeladenes Dokument als PDF zurueck |
| [`getDunningConfig`](#getdunningconfig) | Mahnstufen, Konten und Mindestbetrag in einer Abfrage. |
| [`getDunningHistory`](#getdunninghistory) | Verlauf der Mahnbriefe mit Kennzahlen — eine Abfrage. |
| [`getDunningPdf`](#getdunningpdf) | PDF eines gespeicherten Briefs — das archivierte Versandexemplar, sonst |
| [`getDunningProposal`](#getdunningproposal) | Mahnvorschlag: alle überfälligen offenen Rechnungen, je Kunde und nächster |
| [`getIncomingInvoices`](#getincominginvoices) | Bereits gebuchte Eingangsrechnungen (Kreditoren) laden |
| [`getLedgerConsistency`](#getledgerconsistency) | Unstimmigkeiten zwischen Rechnung und Kontrollkonto |
| [`getLedgerEntry`](#getledgerentry) | Einzelne Hauptbuch-Transaktion mit allen Soll-/Haben-Zeilen (acc_trans). |
| [`getLedgerJournal`](#getledgerjournal) | Echtes Buchungsjournal aus dem kivitendo-Hauptbuch (ar/ap/gl). |
| [`getMagicProposals`](#getmagicproposals) | Vorschlaege fuer "Magisch Buchen": alle offenen Eingangsbelege (pending) mit |
| [`getOpenPayables`](#getopenpayables) | Offene Verbindlichkeiten (Kreditoren) — nicht vollständig bezahlte Eingangsrechnungen. |
| [`getOpenReceivables`](#getopenreceivables) | Offene Forderungen (Debitoren) — nicht vollständig bezahlte Ausgangsrechnungen. |
| [`getOutgoingMatchSuggestions`](#getoutgoingmatchsuggestions) | Alle ungematchten Eingaenge mit moeglichen AR-Matches anzeigen (Vorschau) |
| [`getTrialBalance`](#gettrialbalance) | Summen- und Saldenliste: alle bebuchten Konten eines Zeitraums. |
| [`getTrialBalancePdf`](#gettrialbalancepdf) | Summen- und Saldenliste als PDF. |
| [`getUstva`](#getustva) | Umsatzsteuer-Voranmeldung eines Zeitraums berechnen. |
| [`getUstvaDetails`](#getustvadetails) | Einzelbuchungen hinter einer Kennzahl — der Nachweis, wie die Zahl zustande kommt. |
| [`getUstvaMapping`](#getustvamapping) | Zuordnungstabelle laden: Kennzahlen, bestehende Zuordnungen und alle in den |
| [`getUstvaYear`](#getustvayear) | Jahresuebersicht: alle Monate und Quartale mit Zahllast und Abgabestatus. |
| [`groupDuplicatePairs`](#groupduplicatepairs) | Dubletten-Paare zu Gruppen verbinden |
| [`magicBook`](#magicbook) | "Magisch Buchen": die gewaehlten Vorschlaege ins Hauptbuch buchen (echte ap). |
| [`matchOutgoingInvoices`](#matchoutgoinginvoices) | Ausgangsrechnungen automatisch mit Bankbewegungen abgleichen. |
| [`mergeCustomers`](#mergecustomers) | Kunden zusammenführen (Deduplizierung) |
| [`mergeVendors`](#mergevendors) | Lieferanten zusammenführen (Deduplizierung) |
| [`obsoleteDuplicateCustomer`](#obsoleteduplicatecustomer) | Einen Kunden stilllegen und alles, was an ihm hängt, umhängen |
| [`postArTransaction`](#postartransaction) | Debitorenbuchung buchen – Forderung ohne Positionen als echte ar + acc_trans. |
| [`postIncomingInvoice`](#postincominginvoice) | Eingangsrechnung buchen – führt Lieferanten-Auflösung + Buchung zusammen. |
| [`previewDunningPdf`](#previewdunningpdf) | Vorschau eines Briefs, ohne etwas zu speichern. |
| [`rejectBooking`](#rejectbooking) | Buchung ablehnen |
| [`reopenUstva`](#reopenustva) | Abgabe zuruecknehmen — der Zeitraum ist danach wieder offen. |
| [`runBelegSuche`](#runbelegsuche) | Belegsuche ausfuehren — alle aktiven Quellen oder eine. Wird vom Button |
| [`saveBelegQuelle`](#savebelegquelle) | Quelle anlegen/aendern. Ein leeres Passwort laesst das gespeicherte stehen. |
| [`saveBelegsucheSettings`](#savebelegsuchesettings) | Einstellungen der Belegsuche (Zeitplan) speichern. |
| [`saveChartAccount`](#savechartaccount) | Konto speichern (Grunddaten + zeitabhängige Steuerschlüssel) |
| [`saveDatevConfig`](#savedatevconfig) | DATEV-Konfiguration speichern |
| [`saveDunningConfig`](#savedunningconfig) | Speichert Mahnstufen, Konten und Mindestbetrag in einer Anweisung. |
| [`savePortalRecording`](#saveportalrecording) | Aufnahme (Chrome-Recorder-JSON) zu einer Portal-Quelle speichern. |
| [`saveUstvaMapping`](#saveustvamapping) | Eine Zuordnung anlegen oder aendern. |
| [`searchAccountingTargets`](#searchaccountingtargets) | Suche fuer die Befehlspalette (Strg+K): Konten, Partner, Belegnummern |
| [`searchAccounts`](#searchaccounts) | Konten-Suche (Typeahead fuer Sollkonto/Habenkonto) |
| [`searchArCustomers`](#searcharcustomers) | Kunden suchen (Typeahead für die Debitorenbuchung) – per Suchbegriff oder direkt per ID |
| [`searchVendors`](#searchvendors) | Lieferanten suchen (für den Kandidaten-Picker in der Freigabe) |
| [`sendDunningEmail`](#senddunningemail) | Schickt einen gespeicherten Brief (erneut) per E-Mail. |
| [`setCustomerDunningLock`](#setcustomerdunninglock) | Mahnsperre eines Kunden setzen oder aufheben (customer.dunning_lock). |
| [`testBelegQuelle`](#testbelegquelle) | Verbindung/Zugriff einer Quelle pruefen, ohne etwas zu importieren. |
| [`updateAccountingVendor`](#updateaccountingvendor) | Lieferant bearbeiten |
| [`updateBooking`](#updatebooking) | Buchung bearbeiten (vor der Freigabe) |
| [`uploadInvoiceDocument`](#uploadinvoicedocument) | Eingangsrechnung hochladen und per KI (Weroni) analysieren. |
| [`vendorDeletableCondition`](#vendordeletablecondition) | SQL-Bedingung: auf diesen Lieferanten zeigt kein Beleg und keine Regel mehr |
| [`vendorReferences`](#vendorreferences) | Alle Stellen, an denen ein Lieferant haengen kann |

## Einzelbeschreibungen

### approveBooking

Buchung freigeben (approve) — der Mensch klickt OK

| Parameter | Typ | Beschreibung |
|---|---|---|
| `booking_id` | int | Buchungs-ID |

**Nicht beschriebene Parameter:** `booking_ids`, `debit_account`, `vendor_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "approveBooking",
  "booking_id": 1
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 157</sub>

### approveBookingsBatch

Mehrere Buchungen auf einmal freigeben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `booking_ids` | array | Array von Buchungs-IDs |

**Nicht beschriebene Parameter:** `booking_id`, `reason`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "approveBookingsBatch",
  "booking_ids": [
    1,
    2,
    3
  ]
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 207</sub>

### checkAccountingDocuments

Alle abgelegten Belege gegen ihren gespeicherten Hash prüfen.

Ergebnis je Beleg:
  ok        — Datei vorhanden, Hash stimmt
  geaendert — Datei vorhanden, Hash weicht ab (der ernste Fall)
  fehlt     — Eintrag in der Datenbank, Datei nicht auffindbar
  ohne_datei— Beleg ohne Ablagepfad (Abbruch beim Hochladen)
  ohne_hash — Altbestand ohne gespeicherten Hash, nicht prüfbar

Das Einlesen kostet Zeit, deshalb ein Deckel: geprüft werden die ältesten
noch nicht geprüften Belege zuerst. Wie viele offen bleiben, steht im
Ergebnis — eine Prüfung, die stillschweigend abschneidet, wäre wertlos.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl geprüfter Belege (Standard 500) |
| `nur_fehler` | bool | true = nur Auffälligkeiten zurückgeben |

**Nicht beschriebene Parameter:** `document_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "checkAccountingDocuments",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/document_check.php`, Zeile 29</sub>

### confirmOutgoingMatch

Ausgangsrechnung-Match bestaetigen und als Buchung erfassen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_id` | int | Bank-Transaktions-ID |
| `invoice_id` | int | AR-Rechnungs-ID |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "confirmOutgoingMatch",
  "transaction_id": 1,
  "invoice_id": 1
}
```

<sub>Quelle: `backend/api/accounting/outgoing_matching.php`, Zeile 246</sub>

### createAccountingVendor

Lieferant anlegen (mit Dublettenprüfung)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `name` | string | Firmenname |
| `street` | string | Strasse |
| `zipcode` | string | PLZ |
| `city` | string | Ort |
| `iban` | string | IBAN |
| `taxnumber` | string | Steuernummer |
| `ustid` | string | USt-IdNr |
| `email` | string | E-Mail |
| `phone` | string | Telefon |
| `force` | bool | Anlage trotz Duplikat erzwingen |

**Nicht beschriebene Parameter:** `bic`, `country`, `vendor_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "createAccountingVendor",
  "name": "Test GmbH",
  "city": "Berlin"
}
```

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 155</sub>

### createDunningRun

Startet den Mahnlauf: je Brief (Kunde + Stufe) die dunning-Zeilen anlegen,
die Rechnungen hochstufen, Gebühren buchen, PDF erzeugen und archivieren,
per E-Mail verschicken — und die Briefe für den Drucker gesammelt als ein
PDF zurückgeben.

Reihenfolge je Brief: erst die Datenbank (eine Transaktion), dann das PDF.
Scheitert LaTeX, existiert der Brief trotzdem und lässt sich aus dem
Verlauf erneut drucken — ein Mahnlauf darf nicht daran hängen, dass eine
Vorlage einen Tippfehler hat.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `letters` | array | [{customer_id, config_id, ids: [ar.id], channel: email\|print\|none, email}] |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "createDunningRun",
  "letters": [
    {
      "customer_id": 1,
      "config_id": 1,
      "ids": [
        1
      ],
      "channel": "print",
      "email": ""
    }
  ]
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1118</sub>

### customerDeletableCondition

SQL-Bedingung: auf diesen Kunden zeigt kein Beleg und keine Regel mehr

Gegenstück zu vendorDeletableCondition() in vendor_matching.php — gleiche
Bauart, gleiche Begründung: übergeben wird ein Spaltenausdruck (z. B.
'c1.id'), kein Wert, damit die Bedingung mit der äusseren Abfrage
korreliert und keinen zusätzlichen Platzhalter braucht.

Nur Tabellen, die es in dieser Firmen-DB gibt: Zusatzmodule wie eBay oder
WhatsApp sind nicht überall ausgerollt, und ein fehlender Tabellenname
lässt die ganze Abfrage schon beim Parsen scheitern (existingTables).

Reine Anhänge zählen bewusst nicht mit: erweiterte Kontaktdaten,
Ansprechpartner, Lieferadressen, Merkmale, Wiedervorlagen und die
Anrufhistorie werden beim Zusammenführen mitgenommen bzw. von den
kivitendo-Triggern abgeräumt.

EXISTS statt COUNT: bricht beim ersten Treffer ab.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Offene Company-Verbindung |
| `$customerRef` | string | Spaltenausdruck mit der Kunden-ID |

**Nicht beschriebene Parameter:** `include_obsolete`, `limit`, `query`

**Rückgabe:** string SQL-Bedingung, die TRUE ist wenn der Kunde löschbar ist

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 63</sub>

### customerReferences

Alle Stellen, an denen ein Kunde haengen kann

Eine Liste fuer beides: die Loeschbarkeitspruefung
(customerDeletableCondition) und das Umhaengen beim Zusammenfuehren
(mergeCustomers). Sonst laufen die zwei Listen auseinander und ein Kunde
gilt als loeschbar, obwohl noch etwas auf ihn zeigt.

Tabelle =&gt; Spalten, die auf customer.id zeigen.

**Rückgabe:** array

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 16</sub>

### deleteBelegQuelle

Quelle loeschen (Protokoll faellt per Cascade, bereits importierte Belege bleiben).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `enabled`, `time`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "deleteBelegQuelle",
  "id": 1
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 134</sub>

### deleteDunning

Nimmt einen Mahnbrief zurück: die Rechnungen fallen auf die Stufe davor,
eine noch unbezahlte Gebührenrechnung wird storniert (gelöscht), eine
bezahlte bleibt. Nur möglich, solange keine der Rechnungen bereits eine
spätere Mahnung hat. Das archivierte Versandexemplar bleibt erhalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `dunning_id` | int | Briefnummer |

**Nicht beschriebene Parameter:** `customer_id`, `locked`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "deleteDunning",
  "dunning_id": 1
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1552</sub>

### deleteDuplicateCustomer

Nie benutzten Doppeleintrag löschen statt stilllegen

Interner Helfer von mergeCustomers(), läuft in dessen Transaktion.
Ansprechpartner, Lieferadressen, Anrufhistorie hängen ohne Fremdschlüssel
am Kunden: sie ziehen vor dem Löschen zum verbleibenden Kunden um, sonst
räumt der kivitendo-Trigger sie mit ab. Die erweiterten Kontaktdaten des
Doppels fallen weg. Das abschliessende DELETE prüft die Löschbarkeit
erneut, falls zwischenzeitlich doch ein Beleg entstanden ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Offene Company-Verbindung (in Transaktion) |
| `$keepId` | int | Kunde der bleibt |
| `$mergeId` | int | Doppeleintrag der verschwindet |

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 553</sub>

### deleteDuplicateVendor

Nie benutzten Doppeleintrag löschen statt stilllegen

Interner Helfer von mergeVendors(). Bewusst in mehreren Schritten statt
in einer Anweisung: vendor_aliases hängt per ON DELETE CASCADE am
Lieferanten, die Aliase müssen also nachweislich VOR dem Löschen am
verbleibenden Lieferanten hängen — innerhalb einer Anweisung ist die
Reihenfolge datenverändernder CTEs nicht garantiert. Alles in einer
Transaktion, das abschliessende DELETE prüft die Löschbarkeit erneut,
falls zwischenzeitlich doch gebucht wurde.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Offene Company-Verbindung |
| `$keepId` | int | Lieferant der bleibt |
| `$mergeId` | int | Doppeleintrag der verschwindet |
| `$info` | array | Namen und IBAN aus mergeVendors() |

**Nicht beschriebene Parameter:** `threshold`

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 473</sub>

### deleteUstvaMapping

Eine Zuordnung entfernen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Zuordnungs-ID |

**Nicht beschriebene Parameter:** `method`, `period`, `year`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "deleteUstvaMapping",
  "id": 1
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 722</sub>

### dunningArchivieren

Archiviert das Versandexemplar eines Briefs (einmalig, unveränderlich).

Gleiche Ablage wie die Ausgangsrechnung (accounting_documents, Schreibschutz,
Protokoll) — ein gemahnter Kunde bestreitet gern, was er bekommen hat.

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 879</sub>

### dunningArchivLesen

Liest ein archiviertes Versandexemplar.

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 920</sub>

### dunningCandidateCtes

Die gemeinsamen CTEs aller Mahn-Abfragen: Stufen, Mindestbetrag und die
Kandidaten (überfällige offene Rechnungen mit Zustand).

Wird in getDunningProposal, createDunningRun, previewDunningPdf und im
Cockpit gleich verwendet — die Kachel auf der Übersicht muss dieselbe Zahl
zeigen wie der Vorschlag.

Zustand (state) je Rechnung:
  ready        mahnreif
  waiting      überfällig, aber die Frist der nächsten Stufe ist noch nicht um
  locked       Kunde hat eine Mahnsperre
  direct_debit Lastschrift — der Kunde zahlt nicht selbst
  min_amount   unter dem Mindestbetrag
  max_level    höchste Stufe erreicht, es gibt keine nächste

**Rückgabe:** string CTE-Liste ohne führendes WITH, endet ohne Komma

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 60</sub>

### dunningEmailSenden

Schickt einen Brief per E-Mail und vermerkt den Versand.

**Rückgabe:** string|null Fehlertext oder null bei Erfolg

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 958</sub>

### dunningGebuehrenBuchen

Bucht Gebühr und Zinsen eines Briefs als Debitorenbuchung (ar ohne
Positionen) auf die konfigurierten Konten — nur wenn die Stufe das will,
die Konten eingetragen sind und ein Betrag anfällt. Steuerfrei, wie in
kivitendo (Mahngebühren und Verzugszinsen sind kein Entgelt).

**Nicht beschriebene Parameter:** `letters`

**Rückgabe:** array|null {id, invnumber, amount} oder null, wenn nichts gebucht wurde

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1016</sub>

### dunningIntArray

Wandelt einen PHP-Array in ein PostgreSQL-Array-Literal (nur Ganzzahlen).

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 147</sub>

### dunningLetterData

Alle Daten eines Mahnbriefs als ein JSON — für PDF, E-Mail und Vorschau.

Zwei Betriebsarten, dieselbe Abfrage bis auf die Quelle der Rechnungszeilen:
  saved    ein gespeicherter Brief (dunning.dunning_id)
  preview  noch nicht gespeichert: Kunde, Stufe und Rechnungen aus dem Vorschlag

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$mode` | string | saved\|preview |
| `$params` | array | dunning_id bzw. customer_id, config_id, ids, employee_id |

**Rückgabe:** array|null

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 590</sub>

### dunningPdfAusgeben

Gibt ein Render-Ergebnis als PDF-Strom oder Base64-JSON aus.

**Nicht beschriebene Parameter:** `dunning_id`, `email`

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1368</sub>

### dunningPdfsVereinen

Fügt mehrere PDFs zu einem zusammen (pdfunite, wie der Sammeldruck).

**Nicht beschriebene Parameter:** `config_id`, `customer_id`, `ids`

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1285</sub>

### dunningPlatzhalter

Ersetzt die Platzhalter in E-Mail-Betreff und -Text.

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 931</sub>

### dunningRenderPdf

Rendert den Mahnbrief als PDF.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$letter` | array | Ergebnis von dunningLetterData() |

**Rückgabe:** array ['pdf' =&gt; Bytes, 'filename' =&gt; Name] oder ['error' =&gt; Text]

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 780</sub>

### dunningTemplateFile

Vorlage für den Brief ermitteln.

Reihenfolge: die in der Stufe eingetragene Vorlage, dann dunning.tex im
Set der Firma, dann dunning.tex aus dem Master-Set (wird ins Set kopiert,
damit die Firma sie anpassen kann), zuletzt kivitendos zahlungserinnerung.tex.

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 756</sub>

### dunningTemplateList

Vorlagen für Mahnbriefe im Vorlagen-Set der Firma.

kivitendo nennt in dunning_config.template den Dateinamen ohne Endung
(z. B. mahnung1). Gelistet wird, was nach Mahnung aussieht; die
Standardvorlage dunning.tex kommt aus dem Master-Set, wenn das Set der
Firma sie nicht hat.

**Nicht beschriebene Parameter:** `search`

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 417</sub>

### exportDatev

DATEV-Export generieren (CSV im DATEV-Format)

Erzeugt eine CSV-Datei nach DATEV-Spezifikation fuer den Buchungsstapel.
Nur freigegebene Buchungen (status = 'approved') werden exportiert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `from_date` | string | Von-Datum (YYYY-MM-DD) |
| `to_date` | string | Bis-Datum (YYYY-MM-DD) |
| `format` | string | Export-Format: 'datev_csv' oder 'preview' (Standard: preview) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "exportDatev",
  "from_date": "2026-01-01",
  "to_date": "2026-12-31",
  "format": "preview"
}
```

<sub>Quelle: `backend/api/accounting/datev_export.php`, Zeile 15</sub>

### exportUstvaCsv

Voranmeldung als CSV ausgeben (Base64), z. B. fuer den Steuerberater.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr |
| `period` | string | Monat, Quartal (q1..q4) oder "year" |
| `method` | string | accrual\|cash (optional) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "exportUstvaCsv",
  "year": 2026,
  "period": "7"
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 740</sub>

### fileUstva

Voranmeldung als abgegeben markieren.

Der Kennzahlen-Stand wird als Momentaufnahme gesichert. Spaetere Buchungen im
selben Zeitraum aendern die abgegebenen Zahlen dadurch nicht mehr, werden
aber in der Oberflaeche als Hinweis auf eine noetige Berichtigung angezeigt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr |
| `period` | string | Monat, Quartal (q1..q4) oder "year" |
| `payload` | array | Kennzahlen-Momentaufnahme aus der Oberflaeche |
| `vat_payable` | float | Zahllast (Kennzahl 83) |
| `note` | string | Bemerkung (optional) |
| `employee_id` | int | Mitarbeiter aus dem Frontend-Store |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "fileUstva",
  "year": 2026,
  "period": "7",
  "vat_payable": 0,
  "note": "Test"
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 568</sub>

### findCustomerDuplicates

Potenzielle Kunden-Dubletten finden — als Gruppen, nicht als Paare

Die Datenbank liefert Paare. Ist ein Kunde dreimal angelegt, sind das drei
Paare (A-B, A-C, B-C), in denen derselbe Kunde immer wieder auftaucht; der
Anwender müsste dreimal nacheinander zusammenführen. Deshalb werden die
Paare hier zu Gruppen verbunden: alles, was direkt oder über Zwischenglieder
zusammenhängt, ist eine Gruppe und wird in einem Schritt zusammengeführt.

Jedes Mitglied bringt Kundennummer, Strasse, Ort, Anlegedatum, Rechnungszahl
und Löschbarkeit mit, damit gleichnamige Einträge im Dialog unterscheidbar
sind und entschieden werden kann, welcher bleibt und ob der Rest gelöscht
statt nur stillgelegt werden darf.

Die Paare entstehen ueber den Trigramm-Operator `%` statt ueber
`similarity(...) &gt; schwellwert`. Inhaltlich ist das dasselbe — `%` ist genau
"Aehnlichkeit ueber dem Schwellwert" —, aber nur der Operator kann den
GIN-Index customer_name_gin_trgm_idx nutzen. Mit der Funktion muss
PostgreSQL jedes Kundenpaar einzeln ausrechnen: bei 4.200 aktiven Kunden
sind das rund 8,8 Mio. Paare und ueber 30 Sekunden — mehr als PHP an
Laufzeit erlaubt, die Suche lief also ins Zeitlimit. Ueber den Index sind
es unter einer Sekunde bei identischem Ergebnis.

LOWER() faellt dabei weg: pg_trgm zerlegt ohnehin in Kleinbuchstaben,
similarity('ABC','abc') ist 1. Der Aufruf haette nur den Index blockiert.

Der IBAN-Zweig steht als eigener UNION-Arm daneben. Als OR im selben WHERE
wuerde er die Indexnutzung des Namenszweigs wieder verhindern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `threshold` | float | Schwellwert (Standard: 0.4) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "findCustomerDuplicates",
  "threshold": 0.4
}
```

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 187</sub>

### findVendorDuplicates

Potenzielle Dubletten finden

Die Paare entstehen ueber den Trigramm-Operator `%` statt ueber
`similarity(...) &gt; schwellwert` — inhaltlich dasselbe, aber nur der Operator
kann den GIN-Index vendor_name_gin_trgm_idx nutzen; sonst rechnet
PostgreSQL jedes Lieferantenpaar einzeln aus. LOWER() faellt weg, weil
pg_trgm ohnehin in Kleinbuchstaben zerlegt. Der IBAN-Zweig steht als
eigener UNION-Arm daneben, als OR wuerde er die Indexnutzung verhindern.
Gleiche Begruendung wie bei findCustomerDuplicates(), dort ausfuehrlich.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `threshold` | float | Schwellwert (Standard: 0.4) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "findVendorDuplicates",
  "threshold": 0.4
}
```

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 547</sub>

### getAccountingBooking

Einzelne Buchung mit Details laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `booking_id` | int | Buchungs-ID |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingBooking",
  "booking_id": 1
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 108</sub>

### getAccountingBookings

Alle Buchungen laden (mit Filtern)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `status` | string | Filter: pending, approved, booked, rejected, all (Standard: all) |
| `type` | string | Filter: incoming, outgoing, manual, bank, all (Standard: all) |
| `from_date` | string | Von-Datum (YYYY-MM-DD) |
| `to_date` | string | Bis-Datum (YYYY-MM-DD) |
| `limit` | int | Anzahl (Standard: 100) |
| `offset` | int | Offset (Standard: 0) |

**Nicht beschriebene Parameter:** `booking_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingBookings",
  "status": "all",
  "type": "all",
  "limit": 100
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 15</sub>

### getAccountingChart

Monatsverlauf Einnahmen/Ausgaben für das Dashboard-Diagramm (letzte 12 Monate).

Netto aus den GuV-Konten (Kategorie I/E) ohne Steuerkonten — gleiche Logik wie
das Dashboard. Leere Monate werden per generate_series aufgefüllt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `months` | int | Anzahl Monate rückwärts (Default 12) |

**Nicht beschriebene Parameter:** `from_date`, `limit`, `offset`, `to_date`, `type`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingChart",
  "months": 12
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 689</sub>

### getAccountingCockpit

Cockpit-Kennzahlen: Puls, Arbeitskacheln, Monatsabschluss

Alles in EINER Abfrage. Die Zahlen kommen aus dem echten Hauptbuch
(acc_trans/ar/ap) und den Arbeitsvorraeten (accounting_bookings,
accounting_documents, bank_transactions).

Geldbestand: Aktivkonten mit Zahlungs-Verknuepfung (Bank und Kasse tragen in
kivitendo beide link = AR_paid:AP_paid). Vorzeichen in acc_trans ist
Soll = negativ, deshalb ist der Bestand eines Aktivkontos -SUM(amount).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `as_of` | string | Stichtag YYYY-MM-DD für die Geldkonten-Kacheln (optional, Standard heute).<br>                             Ohne Stichtag zeigt die Bank-Kachel den Saldo über alle Buchungen bis heute —<br>                             das ist kein Kontoauszugs-Stand, deshalb steht das Datum mit dabei. |

**Nicht beschriebene Parameter:** `kind`, `limit`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingCockpit",
  "as_of": "2026-06-30"
}
```

<sub>Quelle: `backend/api/accounting/cockpit.php`, Zeile 27</sub>

### getAccountingCustomers

Kunden mit Dublettenprüfer laden

Gegenstück zu getAccountingVendors(): Umsatz und Rechnungszahl kommen aus
den Ausgangsrechnungen (ar), das Standardkonto ist das zuletzt bebuchte
Erlöskonto des Kunden. Die Löschbarkeit kommt mit, damit auch von Hand
ausgewählte Kunden ohne weitere Abfrage zusammengeführt werden können.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (optional) |
| `limit` | int | Anzahl (Standard: 50) |
| `include_obsolete` | bool | Auch inaktive anzeigen |

**Nicht beschriebene Parameter:** `threshold`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingCustomers",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 94</sub>

### getAccountingDashboard

Buchungsuebersicht / Dashboard-Daten

**Nicht beschriebene Parameter:** `link`, `query`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingDashboard"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 416</sub>

### getAccountingDocumentLog

Protokoll eines einzelnen Belegs — wer hat ihn abgelegt, angesehen, geprüft.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `document_id` | int |  |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingDocumentLog",
  "document_id": 1
}
```

<sub>Quelle: `backend/api/accounting/document_check.php`, Zeile 113</sub>

### getAccountingStack

Ein Arbeitsstapel fuer den Durchlauf

| Parameter | Typ | Beschreibung |
|---|---|---|
| `kind` | string | documents\|bank |
| `limit` | int | Hoechstzahl Positionen (Standard 200) |

**Nicht beschriebene Parameter:** `query`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingStack",
  "kind": "bank",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/cockpit.php`, Zeile 393</sub>

### getAccountingVendors

Lieferanten mit Dublettenpruefer laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (optional) |
| `limit` | int | Anzahl (Standard: 50) |
| `include_obsolete` | bool | Auch inaktive anzeigen |

**Nicht beschriebene Parameter:** `city`, `email`, `force`, `iban`, `name`, `phone`, `street`, `taxnumber`, `ustid`, `zipcode`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountingVendors",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 86</sub>

### getAccountLedger

Kontoblatt / Sachkontoauszug: alle acc_trans-Zeilen EINES Kontos chronologisch
mit Eröffnungssaldo und laufendem Saldo. Vorzeichen kivitendo: Soll = amount&lt;0,
Haben = amount&gt;0. Saldo als laufende Summe Soll−Haben (= -amount), so wird ein
Aktiv-/Aufwandskonto positiv dargestellt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `accno` | string | Kontonummer (Pflicht, alternativ chart_id) |
| `chart_id` | int | Konto-ID (alternativ zu accno) |
| `from_date` | string | Von-Datum (optional, Default: Jahresanfang) |
| `to_date` | string | Bis-Datum (optional, Default: heute) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountLedger",
  "accno": "5400"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 907</sub>

### getAccountLedgerPdf

Kontoblatt (Sachkontoauszug) eines einzelnen Kontos als PDF.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `accno` | string | Kontonummer (alternativ chart_id) |
| `chart_id` | int | Konto-ID (alternativ zu accno) |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getAccountLedgerPdf",
  "accno": "1000",
  "from_date": "2026-01-01",
  "to_date": "2026-12-31"
}
```

<sub>Quelle: `backend/api/accounting/reports.php`, Zeile 192</sub>

### getArTransactions

Zuletzt gebuchte Debitorenbuchungen (ar ohne Positionen) mit Zahlungsstatus

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Anzahl (Standard: 50) |

**Nicht beschriebene Parameter:** `id`, `query`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getArTransactions",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/ar_transaction_posting.php`, Zeile 200</sub>

### getBelegQuellen

Quellen + Einstellungen der Belegsuche laden. Beim ersten Aufruf werden die
naheliegenden Quellen angelegt: das eingerichtete Firmenpostfach, der
WhatsApp-Eingang und der Ordner &lt;projekt&gt;/belege.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | nur Quellen dieses Lieferanten (optional) |

**Nicht beschriebene Parameter:** `active`, `config`, `id`, `name`, `secret`, `type`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getBelegQuellen"
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 27</sub>

### getChartAccount

Einzelnes Konto mit Steuerschlüsseln und Folgekonto-Kandidaten laden

Alles in einer Abfrage. Zusätzlich zu den Stammdaten:
 - orphaned:         Konto ist noch unbebucht, Kontentyp und Verknüpfung
                     dürfen geändert werden. Ein als Steuerkonto verlinktes
                     Konto, auf das ein Steuerschlüssel zeigt, gilt wie in
                     kivitendo auch ohne Buchung als gebunden.
 - new_chart_valid:  Das Folgekonto ist bereits aktiv (valid_from erreicht),
                     dann ist kein Wechsel mehr möglich.
 - new_accounts:     Mögliche Folgekonten — kivitendo bietet nur Konten mit
                     identischer Verknüpfung an, sonst würde die Umbuchung
                     in einer anderen Buchungsmaske landen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Konto-ID (chart.id) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getChartAccount",
  "id": 170
}
```

<sub>Quelle: `backend/api/accounting/chart_accounts.php`, Zeile 74</sub>

### getChartAccountOptions

Auswahllisten für den Konten-Dialog

Liefert Steuerschlüssel, EÜR-Positionen, BWA-Positionen und UStVA-Kennzahlen
in einer einzigen Abfrage. Wird einmalig beim Öffnen der Konten-Seite geladen
und für alle Konten wiederverwendet. Die Bezeichnungen kommen aus der
Datenbank (eur_categories, bwa_categories, tax.report_variables) — im
Frontend wird nichts fest verdrahtet.

**Nicht beschriebene Parameter:** `accno`, `category`, `charttype`, `datevautomatik`, `description`, `id`, `invalid`, `link`, `new_chart_id`, `pos_bwa`, `pos_eur`, `taxkeys`, `valid_from`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getChartAccountOptions"
}
```

<sub>Quelle: `backend/api/accounting/chart_accounts.php`, Zeile 145</sub>

### getChartAccounts

Kontenrahmen laden (Liste aller Konten mit Steuerschlüssel-Status)

Liefert pro Konto, ob ein zeitabhängiger Steuerschlüssel in der taxkeys-Tabelle
hinterlegt ist (has_taxkeys). Konten mit gesetztem chart.taxkey_id aber ohne
taxkeys-Zeile sind in Buchungsmasken nicht korrekt nutzbar.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff (Kontonummer oder Beschreibung) |
| `category` | string | Filter auf Kontoart (C/A/L/Q/E/I), leer = alle |

**Nicht beschriebene Parameter:** `id`, `to_date`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getChartAccounts",
  "search": "5425"
}
```

<sub>Quelle: `backend/api/accounting/chart_accounts.php`, Zeile 15</sub>

### getDatevConfig

DATEV-Konfiguration laden

**Nicht beschriebene Parameter:** `beratername`, `beraternr`, `datentraegernr`, `mandantennr`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getDatevConfig"
}
```

<sub>Quelle: `backend/api/accounting/datev_export.php`, Zeile 393</sub>

### getDocumentPdf

Liefert ein hochgeladenes Dokument als PDF zurueck

| Parameter | Typ | Beschreibung |
|---|---|---|
| `document_id` | int | Dokument-ID |

**Nicht beschriebene Parameter:** `limit`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getDocumentPdf",
  "document_id": 1
}
```

<sub>Quelle: `backend/api/accounting/invoice_upload.php`, Zeile 701</sub>

### getDunningConfig

Mahnstufen, Konten und Mindestbetrag in einer Abfrage.

Liefert daneben die wählbaren Konten (Erlöskonten für Gebühr und Zinsen,
Forderungskonten) und einen Vorschlag daraus — gesucht über die
Kontenbezeichnung, damit niemand den Kontenrahmen durchblättern muss.

**Nicht beschriebene Parameter:** `ar_chart_id`, `creator`, `fee_chart_id`, `interest_chart_id`, `levels`, `min_amount`, `sender_name`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getDunningConfig"
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 167</sub>

### getDunningHistory

Verlauf der Mahnbriefe mit Kennzahlen — eine Abfrage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Kunde, Kundennummer oder Rechnungsnummer |
| `config_id` | int | nur diese Stufe |
| `from` | string | Mahndatum ab (YYYY-MM-DD) |
| `to` | string | Mahndatum bis |
| `show_settled` | bool | auch Briefe, deren Rechnungen inzwischen bezahlt sind |
| `limit` | int | Höchstzahl (Standard 200) |

**Nicht beschriebene Parameter:** `dunning_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getDunningHistory",
  "search": "",
  "config_id": 0,
  "from": "",
  "to": "",
  "show_settled": true,
  "limit": 200
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1424</sub>

### getDunningPdf

PDF eines gespeicherten Briefs — das archivierte Versandexemplar, sonst
neu gerendert und dann archiviert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `dunning_id` | int | Briefnummer |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getDunningPdf",
  "dunning_id": 1,
  "content-type": "application/pdf"
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1340</sub>

### getDunningProposal

Mahnvorschlag: alle überfälligen offenen Rechnungen, je Kunde und nächster
Stufe zu einem Brief gebündelt — mit Zustand, Gebühr, Zinsen, Kanal und der
Mahnhistorie des Kunden. Eine Abfrage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Kundenname oder -nummer (optional) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getDunningProposal",
  "search": ""
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 444</sub>

### getIncomingInvoices

Bereits gebuchte Eingangsrechnungen (Kreditoren) laden

Zeigt die in kivitendo verbuchten Einkaufsrechnungen mit Lieferant,
Betrag und Zahlungsstatus — als Historie unter dem Upload-Bereich.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Anzahl (Standard: 50) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getIncomingInvoices",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/invoice_upload.php`, Zeile 736</sub>

### getLedgerConsistency

Unstimmigkeiten zwischen Rechnung und Kontrollkonto

Jede Rechnung muss auf ihrem Forderungs- bzw. Verbindlichkeitskonto genau
den offenen Betrag stehen haben: Forderungen im Soll (kivitendo: negativ),
Verbindlichkeiten im Haben. Weicht der Saldo davon ab, ist eine Zahlung auf
einem falschen Konto gelandet — typisch das Erlöskonto statt des
Forderungskontos, weil beide den Link-Präfix 'AR' tragen — oder eine
Buchung fehlt ganz. Beides sieht man weder der Rechnung noch dem Kassenbuch
an: dort stimmt ar.paid, und die Gegenkonto-Spalte zeigt das Konto der
Rechnung, nicht das der Zahlung. Auffallen würde es erst in der
Saldenliste, wenn niemand mehr weiss, wo die Differenz herkam.

Rechnungen ohne jede Kontrollkonto-Zeile bleiben außen vor. Das sind
Altbestände, die nie ins Hauptbuch gebucht wurden — die vollständig zu
melden hieße, die echten Fehlbuchungen darin zu begraben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl gelieferter Positionen (Standard 200) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getLedgerConsistency",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/cockpit.php`, Zeile 623</sub>

### getLedgerEntry

Einzelne Hauptbuch-Transaktion mit allen Soll-/Haben-Zeilen (acc_trans).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | trans_id der Buchung |
| `src` | string | ar \| ap \| gl (bestimmt die Kopfdaten) |

**Nicht beschriebene Parameter:** `accno`, `chart_id`, `from_date`, `to_date`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getLedgerEntry",
  "id": 7019,
  "src": "gl"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 820</sub>

### getLedgerJournal

Echtes Buchungsjournal aus dem kivitendo-Hauptbuch (ar/ap/gl).

Zeigt die tatsächlich verbuchten Geschäftsvorfälle — eine Zeile je Transaktion:
Ausgangsrechnungen (ar → ausgehend), Eingangsrechnungen (ap → eingehend) und
Dialog-/Hauptbuchbuchungen (gl → manuell). Nicht zu verwechseln mit
`accounting_bookings` (KI-Vorerfassung, siehe getAccountingBookings).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | all \| incoming \| outgoing \| manual |
| `from_date` | string | Von-Datum (YYYY-MM-DD), optional |
| `to_date` | string | Bis-Datum (YYYY-MM-DD), optional |
| `limit` | int | max. Zeilen (Default 200) |
| `offset` | int | Offset für Pagination |

**Nicht beschriebene Parameter:** `id`, `src`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getLedgerJournal",
  "type": "all",
  "limit": 50
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 735</sub>

### getMagicProposals

Vorschlaege fuer "Magisch Buchen": alle offenen Eingangsbelege (pending) mit
Herkunft, Kreditor, Konto und Sicherheit. `auto` = kann ohne Nacharbeit
gebucht werden (vorbelegt); sonst `reason`.

**Nicht beschriebene Parameter:** `booking_ids`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getMagicProposals"
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 270</sub>

### getOpenPayables

Offene Verbindlichkeiten (Kreditoren) — nicht vollständig bezahlte Eingangsrechnungen.

**Nicht beschriebene Parameter:** `months`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getOpenPayables"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 652</sub>

### getOpenReceivables

Offene Forderungen (Debitoren) — nicht vollständig bezahlte Ausgangsrechnungen.

Sortiert nach Fälligkeit (überfälligste zuerst) — so sieht man sofort, was
angemahnt werden muss. Liefert zusätzlich eine Summenzeile.

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getOpenReceivables"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 619</sub>

### getOutgoingMatchSuggestions

Alle ungematchten Eingaenge mit moeglichen AR-Matches anzeigen (Vorschau)

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getOutgoingMatchSuggestions"
}
```

<sub>Quelle: `backend/api/accounting/outgoing_matching.php`, Zeile 398</sub>

### getTrialBalance

Summen- und Saldenliste: alle bebuchten Konten eines Zeitraums.

Vorzeichen wie in kivitendo: Soll = amount &lt; 0, Haben = amount &gt; 0. Der Saldo
wird als Soll−Haben geführt, damit Aktiv- und Aufwandskonten positiv
dastehen — so, wie es jeder Steuerberater erwartet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `from_date` | string | Von-Datum (optional, Default: Jahresanfang) |
| `to_date` | string | Bis-Datum (optional, Default: heute) |
| `all` | bool | true = auch Konten ohne jede Bewegung zeigen |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getTrialBalance",
  "from_date": "2026-01-01",
  "to_date": "2026-12-31"
}
```

<sub>Quelle: `backend/api/accounting/reports.php`, Zeile 24</sub>

### getTrialBalancePdf

Summen- und Saldenliste als PDF.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |
| `all` | bool | true = auch Konten ohne Bewegung |

**Nicht beschriebene Parameter:** `accno`, `chart_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getTrialBalancePdf",
  "from_date": "2026-01-01",
  "to_date": "2026-12-31"
}
```

<sub>Quelle: `backend/api/accounting/reports.php`, Zeile 90</sub>

### getUstva

Umsatzsteuer-Voranmeldung eines Zeitraums berechnen.

Liefert alle Kennzahlen mit Betrag, die Summen (Umsatzsteuer, Vorsteuer,
Zahllast), die nicht zugeordneten Betraege und die Plausibilitaetspruefungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr, z. B. 2026 |
| `period` | string | Monat (1..12), Quartal (q1..q4) oder "year" |
| `method` | string | accrual\|cash — ohne Angabe die Vorgabe des Mandanten |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getUstva",
  "year": 2026,
  "period": "7"
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 264</sub>

### getUstvaDetails

Einzelbuchungen hinter einer Kennzahl — der Nachweis, wie die Zahl zustande kommt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr |
| `period` | string | Monat, Quartal (q1..q4) oder "year" |
| `kz` | int | Kennzahl; 0 = alle nicht zugeordneten Zeilen |
| `method` | string | accrual\|cash (optional) |

**Nicht beschriebene Parameter:** `employee_id`, `note`, `payload`, `vat_payable`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getUstvaDetails",
  "year": 2026,
  "period": "7",
  "kz": 81
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 514</sub>

### getUstvaMapping

Zuordnungstabelle laden: Kennzahlen, bestehende Zuordnungen und alle in den
Buchungen tatsaechlich vorkommenden Steuerschluessel.

Die letzte Liste macht sichtbar, wofuer noch eine Zuordnung fehlt.

**Nicht beschriebene Parameter:** `chart_id`, `description`, `direction`, `id`, `kz`, `rate`, `role`, `taxkey`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getUstvaMapping"
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 626</sub>

### getUstvaYear

Jahresuebersicht: alle Monate und Quartale mit Zahllast und Abgabestatus.

Basis fuer den Zeitstrahl in der Oberflaeche — man sieht auf einen Blick,
welche Zeitraeume offen, faellig oder abgegeben sind.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr |
| `method` | string | accrual\|cash (optional) |

**Nicht beschriebene Parameter:** `kz`, `period`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "getUstvaYear",
  "year": 2026
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 395</sub>

### groupDuplicatePairs

Dubletten-Paare zu Gruppen verbinden

Union-Find über die Paare: jedes Paar verbindet zwei Einträge, alles was
zusammenhängt landet in einer Gruppe. Die Gruppe trägt die höchste
Namensähnlichkeit ihrer Paare und ob irgendein Paar über die IBAN gefunden
wurde. Sortiert wird nach IBAN-Treffer, dann Ähnlichkeit — die sichersten
Treffer zuerst.

Die Mitglieder einer Gruppe stehen nach Rechnungszahl absteigend, bei
Gleichstand nach ID aufsteigend: der erste ist damit immer der Vorschlag,
welcher Eintrag bleiben soll (am wenigsten umzuhängen, sonst der älteste).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pairs` | array | Zeilen aus findCustomerDuplicates() |
| `$prefix` | string | Spaltenpräfix ('customer') |

**Nicht beschriebene Parameter:** `delete_merged`, `keep_customer_id`, `merge_customer_id`, `merge_customer_ids`

**Rückgabe:** array Gruppen mit members, same_iban, similarity

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 277</sub>

### magicBook

"Magisch Buchen": die gewaehlten Vorschlaege ins Hauptbuch buchen (echte ap).
Je Beleg ein Ergebnis — was scheitert, bleibt als Vorschlag liegen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `booking_ids` | array |  |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "magicBook",
  "booking_ids": [
    1,
    2
  ]
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 334</sub>

### matchOutgoingInvoices

Ausgangsrechnungen automatisch mit Bankbewegungen abgleichen.
Matcht eingehende Zahlungen auf offene AR-Rechnungen anhand
von Betrag oder Rechnungsnummer im Verwendungszweck.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID (optional, alle wenn leer) |

**Nicht beschriebene Parameter:** `invoice_id`, `transaction_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "matchOutgoingInvoices",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/accounting/outgoing_matching.php`, Zeile 49</sub>

### mergeCustomers

Kunden zusammenführen (Deduplizierung)

Ein Kunde bleibt, beliebig viele andere gehen in ihm auf — alles in einer
Transaktion, damit eine Dreiergruppe nicht halb zusammengeführt stehen
bleibt, wenn ein Mitglied scheitert. Für jeden aufzulösenden Kunden gibt es
zwei Wege, je nachdem ob er je benutzt wurde:

1. Nie benutzt (customerDeletableCondition) und `delete_merged` gesetzt:
   der Doppeleintrag wird gelöscht. Es gibt keinen Beleg, der ihn braucht,
   also bleibt keine Karteileiche in der Kundenauswahl zurück.

2. Sonst: der aufgelöste Kunde wird auf obsolete gesetzt. Sämtliche Belege
   beider Kunden hängen danach am beibehaltenen Kunden — es geht keine
   Rechnung verloren, auch wenn beide bebucht waren. Die Buchungssätze
   selbst (acc_trans) bleiben unberührt, sie hängen am Beleg.

Ansprechpartner, Lieferadressen, Anrufhistorie und erweiterte Kontaktdaten
ziehen in beiden Fällen zum verbleibenden Kunden um.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `keep_customer_id` | int | Kunde der beibehalten wird |
| `merge_customer_ids` | int[] | Kunden die aufgelöst werden |
| `merge_customer_id` | int | Einzelner Kunde (Altform) |
| `delete_merged` | bool | Löschen statt stilllegen, sofern unbenutzt |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "mergeCustomers",
  "keep_customer_id": 1,
  "merge_customer_ids": [
    2,
    3
  ],
  "delete_merged": true
}
```

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 358</sub>

### mergeVendors

Lieferanten zusammenführen (Deduplizierung)

Zwei Wege, je nachdem ob der aufzulösende Lieferant je benutzt wurde:

1. Nie benutzt (vendorDeletableCondition) und `delete_merged` gesetzt: der
   Doppeleintrag wird wirklich gelöscht. Es gibt keinen Beleg, der ihn
   braucht, also muss auch nichts umgehängt werden — es bleibt keine
   Karteileiche in der Auswahl zurück. Ansprechpartner, Lieferadressen,
   Merkmale und Wiedervorlagen räumen die kivitendo-Trigger mit ab.

2. Sonst: der aufgelöste Lieferant wird auf obsolete gesetzt. kivitendo
   verbietet das Löschen bebuchter Stammdaten, und die Historie bleibt
   nachvollziehbar. Sämtliche Belege beider Lieferanten hängen danach am
   beibehaltenen Lieferanten — es geht keine Buchung verloren, auch wenn
   beide bebucht waren. Die Buchungssätze selbst (acc_trans) bleiben
   unberührt, sie hängen am Beleg.

In beiden Fällen werden Name und IBAN des aufgelösten Lieferanten als
Alias am verbleibenden hinterlegt, damit die Belegerkennung die alte
Schreibweise weiterhin zuordnet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `keep_vendor_id` | int | Lieferant der beibehalten wird |
| `merge_vendor_id` | int | Lieferant der aufgelöst wird |
| `delete_merged` | bool | Löschen statt stilllegen, sofern unbenutzt |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "mergeVendors",
  "keep_vendor_id": 1,
  "merge_vendor_id": 2,
  "delete_merged": true
}
```

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 295</sub>

### obsoleteDuplicateCustomer

Einen Kunden stilllegen und alles, was an ihm hängt, umhängen

Interner Helfer von mergeCustomers(), läuft in dessen Transaktion. Alles in
einer Anweisung: jede Referenz auf den aufzulösenden Kunden wird umgehängt
und er selbst auf obsolete gesetzt — ein konsistenter Snapshot.

Die Umhaenge-Zweige entstehen aus customerReferences(), gefiltert auf die
Tabellen dieser Firmen-DB — dieselbe Liste, die auch ueber die
Loeschbarkeit entscheidet. Jeder Zweig bekommt eigene Platzhalter: PDO
spricht mit PostgreSQL echt vorbereitet, da darf kein Name doppelt vorkommen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Offene Company-Verbindung (in Transaktion) |
| `$keepId` | int | Kunde der bleibt |
| `$mergeId` | int | Kunde der stillgelegt wird |

**Rückgabe:** array Zähler der umgehängten Belege

<sub>Quelle: `backend/api/accounting/customer_matching.php`, Zeile 438</sub>

### postArTransaction

Debitorenbuchung buchen – Forderung ohne Positionen als echte ar + acc_trans.

Netto ist Pflicht; Steuer und Brutto folgen aus dem Satz, falls nicht übergeben.
Steuerzone und Währung kommen vom Kunden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde (Pflicht) |
| `income_chart_id` | int | Erlöskonto (Pflicht) |
| `invnumber` | string | Belegnummer (Pflicht) |
| `transdate` | string | Belegdatum (optional, Standard heute) |
| `duedate` | string | Fälligkeit (optional, Standard = Belegdatum) |
| `net` | float | Nettobetrag (Pflicht) |
| `rate` | float | Steuersatz 19/7/0 (optional) |
| `tax` | float | Steuerbetrag (optional) |
| `gross` | float | Bruttobetrag (optional) |
| `notes` | string | Buchungstext (optional) |

**Nicht beschriebene Parameter:** `limit`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "postArTransaction",
  "customer_id": 1,
  "income_chart_id": 1,
  "invnumber": "DB-2026-001",
  "net": 100,
  "rate": 19
}
```

<sub>Quelle: `backend/api/accounting/ar_transaction_posting.php`, Zeile 81</sub>

### postIncomingInvoice

Eingangsrechnung buchen – führt Lieferanten-Auflösung + Buchung zusammen.

Ist die Lieferantenzuordnung unsicher (status 'ambiguous') und wurde kein
vendor_id bestätigt, wird NICHT gebucht, sondern die Kandidaten zur Freigabe
zurückgegeben. Bei Sammelkreditor wird der echte Belegname in die notes/Buchungstext
geschrieben. Optional wird ein Beleg (accounting_documents) verknüpft.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | bestätigter Lieferant (optional; sonst Auflösung) |
| `vendor` | array | Belegdaten des Lieferanten {name,iban,ustid,...} |
| `invnumber` | string | Rechnungsnummer (Pflicht) |
| `transdate` | string | Belegdatum (optional) |
| `duedate` | string | Fälligkeit (optional) |
| `net` | float | Nettobetrag |
| `tax` | float | Steuerbetrag (optional) |
| `gross` | float | Bruttobetrag (optional) |
| `rate` | float | Steuersatz 19/7/0 (optional) |
| `expense_chart_id` | int | Aufwandskonto (Pflicht) |
| `document_id` | int | Beleg-ID (optional) |

**Nicht beschriebene Parameter:** `debit_account`, `notes`, `vendor_name`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "postIncomingInvoice",
  "vendor": {
    "name": "Baumarkt Rehfelde"
  },
  "invnumber": "ER-2026-001",
  "net": 100,
  "rate": 19,
  "expense_chart_id": 1
}
```

<sub>Quelle: `backend/api/accounting/incoming_invoice_posting.php`, Zeile 407</sub>

### previewDunningPdf

Vorschau eines Briefs, ohne etwas zu speichern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde |
| `config_id` | int | Mahnstufe |
| `ids` | array | Rechnungen (ar.id) |

**Nicht beschriebene Parameter:** `dunning_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "previewDunningPdf",
  "customer_id": 1,
  "config_id": 1,
  "ids": [
    1
  ],
  "content-type": "application/pdf"
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1313</sub>

### rejectBooking

Buchung ablehnen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `booking_id` | int | Buchungs-ID |
| `reason` | string | Ablehnungsgrund (optional) |

**Nicht beschriebene Parameter:** `amount`, `booking_date`, `cost_center`, `credit_account`, `debit_account`, `description`, `lines`, `tax_key`, `tax_rate`, `vendor_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "rejectBooking",
  "booking_id": 1,
  "reason": "Falsches Konto"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 246</sub>

### reopenUstva

Abgabe zuruecknehmen — der Zeitraum ist danach wieder offen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr |
| `period` | string | Monat, Quartal (q1..q4) oder "year" |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "reopenUstva",
  "year": 2026,
  "period": "7"
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 607</sub>

### runBelegSuche

Belegsuche ausfuehren — alle aktiven Quellen oder eine. Wird vom Button
"Jetzt suchen", von "Magisch Buchen" und vom Cron (cli/belegsuche.php) gerufen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `source_id` | int | nur diese Quelle (optional) |
| `max_files` | int | Obergrenze je Quelle (optional, Tests) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "runBelegSuche"
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 217</sub>

### saveBelegQuelle

Quelle anlegen/aendern. Ein leeres Passwort laesst das gespeicherte stehen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | vorhandene Quelle (optional) |
| `type` | string | imap \| folder \| whatsapp \| portal |
| `name` | string |  |
| `active` | bool |  |
| `config` | array | typabhaengig (s. Schema-Kommentar) |
| `secret` | string | Passwort (Klartext, wird verschluesselt) |
| `vendor_id` | int | Portal: Lieferant |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "saveBelegQuelle",
  "type": "folder",
  "name": "Belege-Ordner",
  "active": true,
  "config": {
    "path": "~/opensource-erp/belege",
    "move_processed": true
  }
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 76</sub>

### saveBelegsucheSettings

Einstellungen der Belegsuche (Zeitplan) speichern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `enabled` | bool |  |
| `time` | string | HH:MM |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "saveBelegsucheSettings",
  "enabled": true,
  "time": "06:30"
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 149</sub>

### saveChartAccount

Konto speichern (Grunddaten + zeitabhängige Steuerschlüssel)

Legt fehlende taxkeys-Zeilen an, aktualisiert bestehende und löscht markierte.
chart.taxkey_id wird mit dem Steuerschlüssel der jüngsten taxkeys-Zeile
synchronisiert, damit der Standard-Steuerschlüssel des Kontos stimmt.

Übernimmt die Schutzregeln aus kivitendo (SL/AM.pm::_save_account):
 - Kontentyp und Verknüpfung sind bei bebuchten Konten gesperrt
 - ein Sammelkonto (AR/AP/IC) darf in keiner Buchungsmaske auftauchen
 - Überschriften (charttype H) haben weder Verknüpfung noch Auswertungs-
   positionen noch Folgekonto
 - Kontonummer muss eindeutig sein
 - ein aktives Folgekonto (valid_from erreicht) ist nicht mehr änderbar

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Konto-ID |
| `accno` | string | Kontonummer |
| `description` | string | Beschreibung |
| `charttype` | string | A = Konto, H = Überschrift |
| `category` | string | Kontoart (C/A/L/Q/E/I) |
| `invalid` | bool | Konto ungültig |
| `link` | array | Kontenverknüpfung als Marker-Liste (AR_amount, IC_income, …) |
| `datevautomatik` | bool | DATEV-Automatikkonto |
| `pos_eur` | int | Position EÜR (eur_categories.id) |
| `pos_bwa` | int | Position BWA (bwa_categories.id) |
| `new_chart_id` | int | Folgekonto (chart.id), leer = keines |
| `valid_from` | string | Folgekonto gültig ab (YYYY-MM-DD) |
| `taxkeys` | array | Steuerschlüssel-Zeilen [{id, tax_id, startdate, pos_ustva, delete}] |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "saveChartAccount",
  "id": 170,
  "accno": "5425",
  "description": "Innergem.Erwerb 19% VorSt u. Ust",
  "charttype": "A",
  "category": "E",
  "link": [
    "AP_amount",
    "IC_cogs"
  ],
  "datevautomatik": true,
  "new_chart_id": null,
  "valid_from": "",
  "taxkeys": [
    {
      "id": "NEW",
      "tax_id": 1174,
      "startdate": "1970-01-01",
      "pos_ustva": null
    }
  ]
}
```

<sub>Quelle: `backend/api/accounting/chart_accounts.php`, Zeile 223</sub>

### saveDatevConfig

DATEV-Konfiguration speichern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `beraternr` | string | Beraternummer |
| `mandantennr` | string | Mandantennummer |
| `beratername` | string | Beratername |
| `datentraegernr` | string | Datentraegernummer |

**Nicht beschriebene Parameter:** `abrechnungsnr`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "saveDatevConfig",
  "beraternr": "1234567",
  "mandantennr": "12345"
}
```

<sub>Quelle: `backend/api/accounting/datev_export.php`, Zeile 414</sub>

### saveDunningConfig

Speichert Mahnstufen, Konten und Mindestbetrag in einer Anweisung.

Stufen mit id werden aktualisiert, ohne id angelegt, fehlende gelöscht —
sofern sie noch nie verwendet wurden. Der Zinssatz kommt in Prozent an und
wird wie in kivitendo als Bruchteil gespeichert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `levels` | array | Mahnstufen [{id, dunning_level, dunning_description, active, email, terms, payment_terms, fee, interest_rate, email_subject, email_body, email_attachment, create_invoices_for_fees, template, letter_text}] |
| `fee_chart_id` | int | Erlöskonto Mahngebühren |
| `interest_chart_id` | int | Erlöskonto Verzugszinsen |
| `ar_chart_id` | int | Forderungskonto der Gebührenrechnung |
| `sender_name` | string | Absendername der Mahn-E-Mails |
| `creator` | string | current_employee \| invoice_employee |
| `min_amount` | float | Mindestbetrag, ab dem gemahnt wird |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "saveDunningConfig",
  "levels": [
    {
      "id": 0,
      "dunning_level": 1,
      "dunning_description": "Zahlungserinnerung",
      "active": true,
      "email": true,
      "terms": 7,
      "payment_terms": 10,
      "fee": 0,
      "interest_rate": 0
    }
  ],
  "fee_chart_id": null,
  "interest_chart_id": null,
  "ar_chart_id": null,
  "sender_name": "",
  "creator": "current_employee",
  "min_amount": 1
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 272</sub>

### savePortalRecording

Aufnahme (Chrome-Recorder-JSON) zu einer Portal-Quelle speichern.

Die Aufnahme enthaelt die beim Vormachen eingetippten Zugangsdaten im
Klartext. Sie werden durch {{username}} / {{password}} ersetzt: Werte, die
dem gespeicherten Benutzernamen/Passwort gleichen, und ersatzweise jede
Eingabe in ein Passwortfeld. So landet das Passwort nie in der Config.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Portal-Quelle |
| `recording` | string | JSON-Export des Chrome-Recorders |
| `secret` | string | Passwort (optional; wird gespeichert und zur Erkennung genutzt) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "savePortalRecording",
  "id": 1,
  "recording": "{\"title\":\"x\",\"steps\":[]}"
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 438</sub>

### saveUstvaMapping

Eine Zuordnung anlegen oder aendern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Zuordnungs-ID (0 = neu) |
| `taxkey` | int | Steuerschluessel (leer = beliebig) |
| `rate` | float | Steuersatz (leer = beliebig) |
| `chart_id` | int | Konto (leer = alle Konten) |
| `role` | string | base\|tax |
| `direction` | string | revenue\|expense |
| `kz` | int | Ziel-Kennzahl |
| `description` | string | Beschreibung |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "saveUstvaMapping",
  "taxkey": 3,
  "rate": 0.19,
  "role": "base",
  "direction": "revenue",
  "kz": 81,
  "description": "Umsatzsteuer 19 %"
}
```

<sub>Quelle: `backend/api/accounting/ustva.php`, Zeile 670</sub>

### searchAccountingTargets

Suche fuer die Befehlspalette (Strg+K): Konten, Partner, Belegnummern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (mindestens 2 Zeichen) |

**Nicht beschriebene Parameter:** `limit`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "searchAccountingTargets",
  "query": "1800"
}
```

<sub>Quelle: `backend/api/accounting/cockpit.php`, Zeile 546</sub>

### searchAccounts

Konten-Suche (Typeahead fuer Sollkonto/Habenkonto)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (Kontonummer oder Beschreibung) |
| `link` | string | Optional: Filter nach link-Typ (AP, AR, AP_amount, etc.) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "searchAccounts",
  "query": "4980"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 552</sub>

### searchArCustomers

Kunden suchen (Typeahead für die Debitorenbuchung) – per Suchbegriff oder direkt per ID

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (Name oder Kundennummer) |
| `id` | int | Optional: genau diesen Kunden liefern (Vorauswahl aus dem Workflow) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "searchArCustomers",
  "query": "muster"
}
```

<sub>Quelle: `backend/api/accounting/ar_transaction_posting.php`, Zeile 227</sub>

### searchVendors

Lieferanten suchen (für den Kandidaten-Picker in der Freigabe)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (Name oder Lieferantennummer) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "searchVendors",
  "query": "baumarkt"
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 595</sub>

### sendDunningEmail

Schickt einen gespeicherten Brief (erneut) per E-Mail.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `dunning_id` | int | Briefnummer |
| `email` | string | Empfänger (leer: Mahn-Adresse des Kunden) |

**Nicht beschriebene Parameter:** `config_id`, `from`, `limit`, `search`, `show_settled`, `to`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "sendDunningEmail",
  "dunning_id": 1,
  "email": ""
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1390</sub>

### setCustomerDunningLock

Mahnsperre eines Kunden setzen oder aufheben (customer.dunning_lock).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde |
| `locked` | bool | true = sperren |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "setCustomerDunningLock",
  "customer_id": 1,
  "locked": true
}
```

<sub>Quelle: `backend/api/accounting/dunning.php`, Zeile 1636</sub>

### testBelegQuelle

Verbindung/Zugriff einer Quelle pruefen, ohne etwas zu importieren.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | oder inline: type, config, secret |

**Nicht beschriebene Parameter:** `config`, `max_files`, `name`, `secret`, `source_id`, `type`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "testBelegQuelle",
  "id": 1
}
```

<sub>Quelle: `backend/api/accounting/beleg_quellen.php`, Zeile 167</sub>

### updateAccountingVendor

Lieferant bearbeiten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | Lieferanten-ID |
| `name` | string | Firmenname (optional) |
| `iban` | string | IBAN (optional) |

**Nicht beschriebene Parameter:** `delete_merged`, `keep_vendor_id`, `merge_vendor_id`

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "updateAccountingVendor",
  "vendor_id": 1,
  "name": "Geaenderter Name"
}
```

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 240</sub>

### updateBooking

Buchung bearbeiten (vor der Freigabe)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `booking_id` | int | Buchungs-ID |
| `debit_account` | string | Sollkonto (optional) |
| `credit_account` | string | Habenkonto (optional) |
| `amount` | float | Betrag (optional) |
| `tax_rate` | float | Steuersatz (optional) |
| `tax_key` | int | Steuerschluessel (optional) |
| `description` | string | Buchungstext (optional) |
| `booking_date` | string | Buchungsdatum YYYY-MM-DD (optional) |
| `vendor_id` | int | Lieferant (optional) |
| `cost_center` | string | Kostenstelle (optional) |
| `lines` | array | Positionen komplett ersetzen (optional, nur vor dem Verbuchen):<br>                                      [{description, net_amount, tax_rate, tax_amount, gross_amount, account_number}]<br>                                      — account_number je Position macht die Freigabe zur Splitbuchung |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "updateBooking",
  "booking_id": 1,
  "debit_account": "4980",
  "description": "Reparatur",
  "lines": [
    {
      "description": "Bremsscheiben",
      "net_amount": 100,
      "tax_rate": 19,
      "tax_amount": 19,
      "gross_amount": 119,
      "account_number": "3400"
    },
    {
      "description": "Entsorgung",
      "net_amount": 10,
      "tax_rate": 19,
      "tax_amount": 1.9,
      "gross_amount": 11.9,
      "account_number": "4980"
    }
  ]
}
```

<sub>Quelle: `backend/api/accounting/bookings.php`, Zeile 277</sub>

### uploadInvoiceDocument

Eingangsrechnung hochladen und per KI (Weroni) analysieren.
Extrahiert Lieferant, Betraege, Steuern, Positionen und generiert Buchungsvorschlag.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `file_base64` | string | Base64-kodierter PDF-Inhalt |
| `filename` | string | Original-Dateiname |
| `mime_type` | string | MIME-Typ (application/pdf) |

Beispiel (`POST /api/accounting/`):

```json
{
  "action": "uploadInvoiceDocument",
  "filename": "rechnung.pdf",
  "mime_type": "application/pdf",
  "file_base64": ""
}
```

<sub>Quelle: `backend/api/accounting/invoice_upload.php`, Zeile 13</sub>

### vendorDeletableCondition

SQL-Bedingung: auf diesen Lieferanten zeigt kein Beleg und keine Regel mehr

Wird an drei Stellen gebraucht — Dublettenliste, Vorprüfung und das
Löschen selbst — und deshalb einmal gebaut statt dreimal abgetippt.
Übergeben wird ein Spaltenausdruck (z. B. 'v1.id'), kein Wert: die
Bedingung korreliert mit der äusseren Abfrage und braucht damit keinen
einzigen zusätzlichen Platzhalter.

Nur Tabellen, die es in dieser Firmen-DB gibt — Zusatzmodule sind nicht
ueberall ausgerollt, und ein fehlender Tabellenname laesst die ganze
Abfrage schon beim Parsen scheitern (existingTables).

EXISTS statt COUNT: bricht beim ersten Treffer ab.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Offene Company-Verbindung |
| `$vendorRef` | string | Spaltenausdruck mit der Lieferanten-ID |

**Nicht beschriebene Parameter:** `include_obsolete`, `limit`, `query`

**Rückgabe:** string SQL-Bedingung, die TRUE ist wenn der Lieferant loeschbar ist

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 60</sub>

### vendorReferences

Alle Stellen, an denen ein Lieferant haengen kann

Eine Liste fuer beides: die Loeschbarkeitspruefung
(vendorDeletableCondition) und das Umhaengen beim Zusammenfuehren
(mergeVendors). Sonst laufen die zwei Listen auseinander und ein Lieferant
gilt als loeschbar, obwohl noch etwas auf ihn zeigt.

Reine Anhänge zählen bewusst nicht mit: Aliase, erweiterte Kontaktdaten,
Ansprechpartner, Lieferadressen, Merkmale und Wiedervorlagen werden beim
Löschen ohnehin mit abgeräumt (kivitendo-Trigger auf vendor bzw. der
Aufräumschritt davor).

Tabelle =&gt; Spalten, die auf vendor.id zeigen.

**Rückgabe:** array

<sub>Quelle: `backend/api/accounting/vendor_matching.php`, Zeile 21</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_ar_arAccount` | Standard-Forderungskonto (Debitoren-Sammelkonto, chart.link = 'AR', kleinste Nr.) |
| `_ar_resolveTax` | Standard-Inland-Umsatzsteuer zu einem Steuersatz ermitteln (taxkey, tax_id, Konto). |
| `_bq_acceptFile` | Dateiname/MIME → als Beleg verarbeiten? |
| `_bq_defaultFolder` | &lt;projekt&gt;/belege — Standard-Ablageordner |
| `_bq_ensureDefaultSources` | Beim ersten Aufruf: Firmenpostfach, WhatsApp und Standardordner als Quellen anlegen. |
| `_bq_import` | Eine Datei durch die Belegpipeline schicken und protokollieren. |
| `_bq_knownOrigins` | Bereits verarbeitete Kennungen einer Quelle (Idempotenz). |
| `_bq_nodeBinary` | Node-Binary finden (Webserver hat kein nvm im PATH). |
| `_bq_portalReplay` | Aufnahme abspielen: Dateien landen in einem temporaeren Download-Ordner. |
| `_bq_resolvePath` | "~" und relative Pfade aufloesen. "~" meint das Home des Nutzers, dem das |
| `_chartBool` | Hilfsfunktion: Boolean aus der Datenbank auswerten. |
| `_chartBool` | Robustes Bool-Parsing für CSV/DB-Werte ('t'/'f'/'1'/'0'/'true'/'false'). |
| `_chartConfigDiff` | Abweichung der bestehenden chart-Konfig gegenüber der CSV ermitteln (für 'fix'-Report). |
| `_chartLink` | Hilfsfunktion: Kontenverknüpfung normalisieren. |
| `_chartPosOrNull` | Hilfsfunktion: Positionsangabe in Integer oder NULL wandeln |
| `_chartReadMasterCsv` | CSV der Kontenrahmen-Stammdaten einlesen. |
| `_chartTaxTemplate` | Steuer-Vorlage für ein neues Konto aus der Ziel-DB ermitteln (Mirroring, kein Raten). |
| `_datevBelegDateiname` | Sprechender Dateiname des Belegs im Export-Paket. |
| `_datevColumns` | Spaltendefinition des DATEV-Buchungsstapels (Formatversion 700). |
| `_datevQuote` | Wert DATEV-konform in Anfuehrungszeichen setzen (Textfelder). |
| `_exportDatevPackage` | Export-Paket als ZIP: Buchungsstapel + alle gescannten Belege + Belegliste. |
| `_generateDatevCsv` | DATEV-CSV im Standardformat generieren |
| `_iv_apAccount` | Standard-Verbindlichkeitskonto (Kreditoren-Sammelkonto, chart.link = 'AP', kleinste Nr.) |
| `_iv_createVendor` | Echten Kreditor aus Belegdaten anlegen (für status 'new'). |
| `_iv_diverseVendor` | Sammelkreditor „Diverse Lieferanten" finden oder anlegen. |
| `_iv_hasOriginColumns` | Hat accounting_documents schon die Herkunftsspalten (source_id, origin, |
| `_iv_importDocument` | Beleg importieren: ablegen, extrahieren (E-Rechnung oder KI), Kreditor |
| `_iv_normalizeLines` | Positionen einer Eingangsrechnung normalisieren: Konto auflösen, Netto/Steuer/ |
| `_iv_postAp` | Bucht eine Eingangsrechnung als echte kivitendo-ap (intern, ohne resultInfo). |
| `_iv_postBooking` | Aus einer Staging-Buchung (accounting_bookings) die echte Eingangsrechnung (ap) |
| `_iv_resolveTax` | Standard-Inland-Vorsteuer zu einem Steuersatz ermitteln (taxkey, tax_id, Konto). |
| `_iv_resolveVendor` | Lieferanten zu Belegdaten auflösen – nach den festgelegten Regeln: |
| `_matchOrCreateVendor` | Lieferant per Fuzzy-Match suchen oder neu anlegen |
| `_om_partyMatches` | Passt der Zahler der Bankbewegung zum Kunden der Rechnung? |
| `_updateAccountRule` | Kontenzuordnungsregel aktualisieren (lernt aus manuellen Korrekturen) |
| `_ustva_dueDate` | Abgabefrist: der 10. des Folgemonats, mit Dauerfristverlaengerung einen Monat |
| `_ustva_hasExtension` | Ist die Dauerfristverlaengerung aktiv? (defaults_oserp, Schluessel ustva_permanent_extension) |
| `_ustva_linesSql` | Gemeinsames SQL: alle steuerlich relevanten Buchungszeilen eines Zeitraums, |
| `_ustva_method` | Besteuerungsart bestimmen: Vorgabe aus der Firmenkonfiguration, per Parameter |
| `_ustva_period` | Zeitraum aus Jahr + Periodenangabe aufloesen. |
| `_ustva_status` | Status eines Zeitraums fuer den Zeitstrahl. |
| `importChartMaster` | Kontenrahmen-Stammdaten (SKR03/SKR04) idempotent in eine Firmen-DB importieren. |

Ohne Beschreibung: `_bq_imapConnect`, `_bq_listFolder`, `_bq_loadSource`, `_bq_log`, `_bq_mimeFor`, `_bq_portalMessage`, `_bq_rmdir`, `_bq_runFolder`, `_bq_runImap`, `_bq_runPortal`, `_bq_runWhatsapp`
