<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul banking

Endpunkt: `POST /api/banking/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

194 Funktionen: 152 Aktionen (146 beschrieben) und 42 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`bookApAsCash`](#bookapascash) | Eingangsrechnung als Barzahlung buchen (acc_trans + ap.paid, kivitendo-kompatibel) |
| [`bookArAsCash`](#bookarascash) | Ausgangsrechnung als Barzahlung buchen (acc_trans + ar.paid, kivitendo-kompatibel) |
| [`bookCardSettlementLine`](#bookcardsettlementline) | Kartenabrechnungszeile buchen (gl + acc_trans, kivitendo-kompatibel). |
| [`bookMatchedTransactions`](#bookmatchedtransactions) | Zugeordnete Umsaetze buchen (in acc_trans verbuchen) |
| [`bookTransactionMultipleInvoices`](#booktransactionmultipleinvoices) | Sammelbuchung: einen Bankumsatz gegen mehrere Belege buchen. |
| [`bookTransactionToChart`](#booktransactiontochart) | Bankumsatz auf ein oder mehrere Konten buchen (Dialogbuchung, gl + acc_trans). |
| [`buildSepaCoreDirectDebitPainXml`](#buildsepacoredirectdebitpainxml) | PAIN.008.003.02 XML für SEPA Core-Lastschrift aufbauen. |
| [`calcNextExecution`](#calcnextexecution) | Berechnet das nächste Ausführungsdatum ab einem Startdatum. |
| [`createApFromBankTransaction`](#createapfrombanktransaction) | Aus einem (noch offenen) Bankumsatz direkt eine Eingangsrechnung (ap) anlegen |
| [`createCashTransaction`](#createcashtransaction) | Manuelle Kassenbuchung anlegen (gl + acc_trans, kivitendo-kompatibel) |
| [`createDirectDebitOrder`](#createdirectdebitorder) | Lastschrift-Auftrag anlegen |
| [`createSepaMandate`](#createsepamandate) | SEPA-Mandat anlegen |
| [`createStandingOrder`](#createstandingorder) | Dauerauftrag anlegen |
| [`createTransferFromInvoice`](#createtransferfrominvoice) | Ueberweisung aus Eingangsrechnung erstellen |
| [`createTransferOrder`](#createtransferorder) | Ueberweisungsauftrag erstellen (Entwurf) |
| [`createTransferRecipient`](#createtransferrecipient) | Legt einen neuen Kunden oder Lieferanten mit minimalen Pflichtfeldern an. |
| [`createTransfersFromTemplates`](#createtransfersfromtemplates) | Überweisung aus Vorlagen erzeugen (Platzhalter bereits client-seitig aufgelöst). |
| [`createTransferTemplate`](#createtransfertemplate) | Vorlage anlegen |
| [`createTransferTemplateGroup`](#createtransfertemplategroup) | Gruppe anlegen |
| [`deleteCardSettlement`](#deletecardsettlement) | Hochgeladene Kartenabrechnung wieder loeschen (falsche Datei). |
| [`deleteCashTransaction`](#deletecashtransaction) | Manuelle GL-Kassenbuchung löschen |
| [`deleteDirectDebitOrder`](#deletedirectdebitorder) | Lastschrift-Auftrag löschen (nur Entwürfe) |
| [`deleteFintsConfig`](#deletefintsconfig) | FinTS-Konfiguration loeschen |
| [`deleteMatchingRule`](#deletematchingrule) | Zuordnungsregel loeschen |
| [`deleteSepaMandate`](#deletesepamandate) | SEPA-Mandat löschen |
| [`deleteStandingOrder`](#deletestandingorder) | Dauerauftrag löschen |
| [`deleteTransferOrder`](#deletetransferorder) | Ueberweisungsauftrag loeschen (alle ausser ausgefuehrte) |
| [`deleteTransferTemplate`](#deletetransfertemplate) | Vorlage löschen |
| [`deleteTransferTemplateGroup`](#deletetransfertemplategroup) | Gruppe löschen (nur wenn keine aktiven Vorlagen) |
| [`executeStandingOrder`](#executestandingorder) | Dauerauftrag jetzt ausführen — erzeugt einen bank_transfer_order (Entwurf). |
| [`expireOldSubmittedTransfers`](#expireoldsubmittedtransfers) | Setzt 'submitted'-Auftraege auf 'expired', die seit &gt; TRANSFER_EXPIRY_DAYS |
| [`exportTransactionsCsv`](#exporttransactionscsv) | Kontoauszug als CSV zurückgeben (base64-kodiert im JSON). |
| [`exportTransactionsPdf`](#exporttransactionspdf) | Kontoauszug als PDF (base64-kodiert im JSON). |
| [`findInvoicesForSettlementLine`](#findinvoicesforsettlementline) | Offene Ausgangsrechnungen zu einer Abrechnungszeile finden. |
| [`fintsApproveVopTransfer`](#fintsapprovevoptransfer) | FinTS: VoP-Abweichung bestätigen und Überweisung absenden (HKVPA + HKCCS/HKCSE). |
| [`fintsBuildIdInClause`](#fintsbuildidinclause) | Baut eine benannte IN-Klausel für eine Liste von IDs. |
| [`fintsBuildTanResponse`](#fintsbuildtanresponse) | Baut die TAN_REQUIRED-Payload. Setzt das decoupled-Flag, wenn das aktive |
| [`fintsBuildVopTransferData`](#fintsbuildvoptransferdata) | Hilfsfunktion: Baut SEPAAccount + PAIN-XML aus einem geladenen Auftrag. |
| [`fintsCreate`](#fintscreate) | Erstellt eine FinTs-Instanz gemaess phpFinTS 3.x API. |
| [`fintsDeletePin`](#fintsdeletepin) | FinTS: Gespeicherte PIN löschen. |
| [`fintsGetBalance`](#fintsgetbalance) | FinTS: Kontostand abrufen |
| [`fintsHandleVopActionResult`](#fintshandlevopactionresult) | Hilfsfunktion: Mappt VoP-Response nach resultInfo — nutzt vorhandene PHP-Session. |
| [`fintsKeepAliveAll`](#fintskeepaliveall) | FinTS: Trust-Anker für alle Konten mit gespeicherter PIN auffrischen. |
| [`fintsKeepAliveTrustAnchor`](#fintskeepalivetrustanchor) | FinTS: Trust-Anker proaktiv auffrischen ohne Benutzer-Interaktion. |
| [`fintsLoadPin`](#fintsloadpin) | FinTS: Gespeicherte PIN laden (entschlüsselt). |
| [`fintsLog`](#fintslog) | Schreibt einen FinTS-Log-Eintrag mit Kontext in OSERP_DEBUG_LOG_FILE. |
| [`fintsLogException`](#fintslogexception) | Einheitlicher Exception-Logger — immer loggen (auch ohne fints_debug), |
| [`fintsMakeDebugLogger`](#fintsmakedebuglogger) | PSR-3 Logger-Adapter: leitet die FinTS-Kommunikation an writeLog() weiter. |
| [`fintsNormalizeIban`](#fintsnormalizeiban) | Normalisiert eine IBAN fuer Vergleiche: Leerzeichen entfernen, uppercase. |
| [`fintsPersistTrustState`](#fintspersisttruststate) | Speichert den Device-Trust-State (Kundensystem-ID) in bank_account_fints, |
| [`fintsSavePin`](#fintssavepin) | FinTS: Online-Banking-PIN verschlüsselt in defaults_oserp speichern. |
| [`fintsSelectTanModeWithMedium`](#fintsselecttanmodewithmedium) | Selektiert TAN-Verfahren und — falls das Verfahren ein TAN-Medium verlangt |
| [`fintsSubmitDirectDebit`](#fintssubmitdirectdebit) | SEPA-Lastschrift an Bank senden. |
| [`fintsSubmitDirectDebitTan`](#fintssubmitdirectdebittan) | TAN für SEPA-Lastschrift einreichen |
| [`fintsSubmitTan`](#fintssubmittan) | FinTS: TAN einreichen fuer laufende Aktion |
| [`fintsSubmitTransfer`](#fintssubmittransfer) | Dispatcher: leitet je nach engine-Spalte des Auftrags weiter. |
| [`fintsSubmitTransferBatchTan`](#fintssubmittransferbatchtan) | FinTS: TAN für Sammelüberweisung einreichen. Spiegelt fintsSubmitTransferTan |
| [`fintsSubmitTransferPhp`](#fintssubmittransferphp) | FinTS: Ueberweisung an Bank senden (phpFinTS-Variante, ohne VoP-Support). |
| [`fintsSubmitTransferTan`](#fintssubmittransfertan) | Dispatcher für TAN-Submission. |
| [`fintsSubmitTransferTanPhp`](#fintssubmittransfertanphp) | FinTS: TAN fuer Ueberweisung einreichen |
| [`fintsSubmitTransferVopCheck`](#fintssubmittransfervopcheck) | FinTS: Überweisung mit VoP-Prüfung senden (HKVPP + HKCCS/HKCSE). |
| [`fintsSubmitTransferVopTan`](#fintssubmittransfervoptan) | FinTS: TAN für Überweisung mit VoP-Prüfung einreichen. |
| [`fintsSyncTransactions`](#fintssynctransactions) | FinTS: Umsaetze von der Bank abrufen |
| [`fintsToUtf8`](#fintstoutf8) | Konvertiert Bank-Antworten (oft Latin-1) zu UTF-8, damit Postgres beim |
| [`getAILiquidityForecast`](#getailiquidityforecast) | KI-basierte 30-Tage-Liquiditätsprognose via Claude API. |
| [`getBankAccountStats`](#getbankaccountstats) | Kontostatistik (Zusammenfassung) laden |
| [`getBankDocumentContent`](#getbankdocumentcontent) | Beleginhalt für die Vorschau (Base64). Gleiche Ablage wie die Kassenbelege, |
| [`getBankingAlerts`](#getbankingalerts) | Banking-Alerts ermitteln: niedrige Salden, überfällige Daueraufträge, |
| [`getBankingOverview`](#getbankingoverview) | Bankkonten-Uebersicht mit Salden und FinTS-Status |
| [`getBankTransaction`](#getbanktransaction) | Einzelnen Bankumsatz mit Details laden |
| [`getBankTransactionDocuments`](#getbanktransactiondocuments) | Belege zu einem Bankumsatz auflisten |
| [`getBankTransactions`](#getbanktransactions) | Bankumsaetze eines Kontos laden mit Zuordnungsstatus |
| [`getBookingDetail`](#getbookingdetail) | Buchung(en) zu einem Bankumsatz oder einer Kassenbuchung ansehen. |
| [`getCardSettlements`](#getcardsettlements) | Gespeicherte Kartenabrechnungen samt Zeilen laden. |
| [`getCashbookCsv`](#getcashbookcsv) | Kassenbuch als CSV (Semikolon, UTF-8 mit BOM, deutsches Zahlenformat). |
| [`getCashbookDatevPackage`](#getcashbookdatevpackage) | DATEV-Paket des Kassenbuchs als ZIP-Download (Binärantwort, kein JSON): |
| [`getCashbookExportInfo`](#getcashbookexportinfo) | Was der Versanddialog vorab wissen muss: Umfang des Zeitraums, Belege und |
| [`getCashBookingSuggestion`](#getcashbookingsuggestion) | Buchungsvorschlag aus früheren Kassenbuchungen (ohne KI, reiner History-Lookup) |
| [`getCashbookPdf`](#getcashbookpdf) | Kassenbuch als PDF drucken. |
| [`getCashCounterCharts`](#getcashcountercharts) | Gegenkonten für Kassenbuchungen laden |
| [`getCashDocumentContent`](#getcashdocumentcontent) | Beleginhalt als Base64 zurückgeben (für Vorschau) |
| [`getCashRegisters`](#getcashregisters) | Kassakonten aus dem Kontenplan laden (Kontenrahmen-unabhängig) |
| [`getCashTransactions`](#getcashtransactions) | Kassenbuch eines Kassakontos laden – Bewegungen aus gl + acc_trans + AR + AP, |
| [`getChartBookingOptions`](#getchartbookingoptions) | Vorlagen, eigene Konten, Kassenkonto und Erkennung für den Dialog |
| [`getDirectDebitOrders`](#getdirectdebitorders) | SEPA-Lastschrift-Auftraege laden |
| [`getFintsConfig`](#getfintsconfig) | FinTS-Konfiguration eines Bankkontos laden |
| [`getFintsProductId`](#getfintsproductid) | FinTS Produkt-ID aus der Firmenkonfiguration lesen. |
| [`getFintsUrlByBlz`](#getfintsurlbyblz) | FinTS-Server-URL fuer eine deutsche Bankleitzahl ermitteln. |
| [`getLiquidityForecast`](#getliquidityforecast) | 30-Tage-Liquiditätsvorschau für ein Konto. |
| [`getMatchCandidatesForTransaction`](#getmatchcandidatesfortransaction) | Zuordnungs-Kandidaten für einen Bankumsatz ermitteln. |
| [`getMatchingRules`](#getmatchingrules) | Zuordnungsregeln laden |
| [`getNextBelegnummer`](#getnextbelegnummer) | Nächste fortlaufende Belegnummer eines Geldkontos (für den Zahlungsbeleg im |
| [`getNextCashBelegnummer`](#getnextcashbelegnummer) | Nächste fortlaufende Belegnummer eines Kassenbuchs (Vorschlag für den Dialog) |
| [`getOpenApForCash`](#getopenapforcash) | Offene Eingangsrechnungen (Lieferantenrechnungen) für Barzahlung laden |
| [`getOpenArForCash`](#getopenarforcash) | Offene Ausgangsrechnungen für Barzahlung laden |
| [`getOpenInvoicesForMatching`](#getopeninvoicesformatching) | Offene Belege laden fuer Zuordnung (AR + AP). Gutschriften (negativer |
| [`getSepaMandates`](#getsepamandates) | SEPA-Mandate laden |
| [`getStandingOrders`](#getstandingorders) | Daueraufträge laden |
| [`getTransferConfirmationPdf`](#gettransferconfirmationpdf) | Überweisungsbestätigung als PDF (eine Seite). |
| [`getTransferOrders`](#gettransferorders) | Ueberweisungsauftraege laden |
| [`getTransferTemplateGroups`](#gettransfertemplategroups) | Alle Gruppen inkl. Anzahl der Vorlagen laden |
| [`getTransferTemplates`](#gettransfertemplates) | Vorlagen laden (alle oder nach Gruppe) |
| [`importFintsStatements`](#importfintsstatements) | Importiert FinTS-Kontoauszuege in bank_transactions |
| [`isFintsDebugEnabled`](#isfintsdebugenabled) | Ist FinTS-Debug-Logging aktiv? Wird in defaults_oserp.fints_debug (bool-like) |
| [`linkDocumentToCashTransaction`](#linkdocumenttocashtransaction) | Beleg einer GL-Kassenbuchung zuordnen |
| [`linkTransactionToGl`](#linktransactiontogl) | Bankumsatz mit einem vorhandenen Bankbein einer Dialogbuchung verknüpfen — |
| [`lookupBicFromIban`](#lookupbicfromiban) | BIC und Bankname aus einer deutschen IBAN ermitteln. |
| [`matchTransaction`](#matchtransaction) | Bankumsatz einer Rechnung zuordnen (manuell oder aus Auto-Match) |
| [`matchTransfersToTransactions`](#matchtransferstotransactions) | Matcht 'submitted'-Auftraege gegen importierte Kontoauszuge des Kontos. |
| [`nextBelegnummer`](#nextbelegnummer) | Nächste fortlaufende Belegnummer für einen Belegkreis (Geldkonto) und Jahr. |
| [`parseSettlementPdf`](#parsesettlementpdf) | PDF-Kartenabrechnung serverseitig parsen (smalot/pdfparser). |
| [`previewCardSettlementBooking`](#previewcardsettlementbooking) | Buchungsvorschau: zeigt die Hauptbuch-Zeilen, die bookCardSettlementLine mit |
| [`reconcileTransferOrders`](#reconciletransferorders) | Manueller Trigger fuers Match+Expire — fuer den Fall dass der User in der |
| [`revokeSepaMandate`](#revokesepamandate) | SEPA-Mandat widerrufen |
| [`runAutoMatch`](#runautomatch) | Automatisches Matching ausfuehren |
| [`saveFintsConfig`](#savefintsconfig) | FinTS-Zugangsdaten für ein Bankkonto speichern |
| [`saveMatchingRule`](#savematchingrule) | Zuordnungsregel speichern |
| [`searchTransferRecipient`](#searchtransferrecipient) | Suche fuer das Empfaenger-Autocomplete im Ueberweisungs-Dialog. |
| [`sendCashbookEmail`](#sendcashbookemail) | Kassenbuch per E-Mail versenden — PDF, CSV und/oder DATEV-Paket als Anhang. |
| [`sepaSanitizeText`](#sepasanitizetext) | Bereinigt Text für den eingeschränkten SEPA-Zeichensatz (EPC). |
| [`setStandingOrderStatus`](#setstandingorderstatus) | Dauerauftrag pausieren / reaktivieren / beenden |
| [`setTransactionStatus`](#settransactionstatus) | Bankumsatz als ignoriert markieren / zuruecksetzen |
| [`setTransferTemplateActive`](#settransfertemplateactive) | Vorlage (de)aktivieren |
| [`storeAccountingDocument`](#storeaccountingdocument) | Beleg-Datei im Mandanten-Datenverzeichnis ablegen und in accounting_documents |
| [`suggestExpenseAccount`](#suggestexpenseaccount) | Aufwandskonto + Steuersatz für einen Lieferanten vorschlagen. |
| [`suggestSettlementMatch`](#suggestsettlementmatch) | Passende Abrechnungszeile zu einem nicht zuordbaren Bankumsatz vorschlagen. |
| [`suggestTransactionContact`](#suggesttransactioncontact) | Lieferant bzw. Kunde zu einem Bankumsatz vorschlagen (für den Dialog |
| [`syncSumupPayouts`](#syncsumuppayouts) | SumUp-Auszahlungen rund um einen Bankumsatz abrufen und als Abrechnung speichern. |
| [`unbookCardSettlementLine`](#unbookcardsettlementline) | Settlement-Buchung rueckgaengig machen (Storno der acc_trans/gl-Eintraege). |
| [`unbookTransaction`](#unbooktransaction) | Buchung eines Bankumsatzes rueckgaengig machen (Storno der acc_trans-Eintraege) |
| [`unlinkBankTransactionDocument`](#unlinkbanktransactiondocument) | Verknüpfung Beleg ↔ Bankumsatz lösen. Der Beleg selbst bleibt in der Ablage. |
| [`unmatchTransaction`](#unmatchtransaction) | Zuordnung aufheben |
| [`updateApFromBankTransaction`](#updateapfrombanktransaction) | Eingangsrechnung, die aus einem Bankumsatz entstand, ändern: Lieferant, |
| [`updateCashTransaction`](#updatecashtransaction) | Manuelle Kassenbuchung ändern (Datum, Richtung, Betrag, Positionen, Text, |
| [`updateChartBooking`](#updatechartbooking) | Dialogbuchung eines Bankumsatzes ändern („Auf Konto buchen" nachträglich): |
| [`updateRecipientBankDetails`](#updaterecipientbankdetails) | Speichert IBAN/BIC dauerhaft am Kunden bzw. Lieferanten. |
| [`updateSepaMandate`](#updatesepamandate) | SEPA-Mandat aktualisieren |
| [`updateStandingOrder`](#updatestandingorder) | Dauerauftrag ändern |
| [`updateTransferOrder`](#updatetransferorder) | Ueberweisungsauftrag aktualisieren (nur Entwuerfe) |
| [`updateTransferTemplate`](#updatetransfertemplate) | Vorlage ändern |
| [`updateTransferTemplateGroup`](#updatetransfertemplategroup) | Gruppe ändern |
| [`uploadBankTransactionDocuments`](#uploadbanktransactiondocuments) | Einen oder mehrere Belege hochladen und direkt an den Bankumsatz hängen. |
| [`uploadCardSettlement`](#uploadcardsettlement) | Kartenabrechnung hochladen: Datei beim Kreditor ablegen + Auszahlungszeilen speichern. |
| [`uploadCashDocument`](#uploadcashdocument) | Beleg für Kassenbuchung hochladen (in accounting_documents) |
| [`validateExecutionDate`](#validateexecutiondate) | Validiert das execution_date — Sofort-Ueberweisungen duerfen keinen |
| [`validateIbanMod97`](#validateibanmod97) | Validiert eine IBAN nach Format, Laenderlaenge und MOD-97-Pruefsumme. |

## Einzelbeschreibungen

### bookApAsCash

Eingangsrechnung als Barzahlung buchen (acc_trans + ap.paid, kivitendo-kompatibel)

Spiegelbild von bookArAsCash: hier verlässt Geld die Kasse (Auszahlung an den
Lieferanten). Vorzeichen daher umgekehrt; die Kasse darf nicht ins Minus.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `ap_id` | int | Eingangsrechnung-ID |
| `amount` | float | Betrag (optional; default = offener Betrag) |
| `transdate` | string | Buchungsdatum (optional) |

**Nicht beschriebene Parameter:** `file_base64`, `filename`, `mime_type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "bookApAsCash",
  "cash_register_id": 1,
  "ap_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1654</sub>

### bookArAsCash

Ausgangsrechnung als Barzahlung buchen (acc_trans + ar.paid, kivitendo-kompatibel)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `ar_id` | int | Ausgangsrechnung-ID |
| `amount` | float | Betrag (optional; default = offener Betrag) |
| `transdate` | string | Buchungsdatum (optional) |
| `document_id` | int | Beleg-ID (optional) |

**Nicht beschriebene Parameter:** `from_date`, `search`, `to_date`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "bookArAsCash",
  "cash_register_id": 1,
  "ar_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1485</sub>

### bookCardSettlementLine

Kartenabrechnungszeile buchen (gl + acc_trans, kivitendo-kompatibel).

Beine siehe _settlementBookingPlan. Mit Rechnungsauswahl werden die
Forderungen direkt ausgeglichen (ar.paid), ohne Rechnungsauswahl wird der
Bruttobetrag aufs Verrechnungskonto gebucht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |
| `settlement_line_id` | int | Auszahlungszeile |
| `fee_chart_id` | int | Gebuehrenkonto |
| `clearing_chart_id` | int | Verrechnungskonto (nur ohne Rechnungen) |
| `ar_ids` | array | auszugleichende Ausgangsrechnungen |
| `ar_diffs` | array | Abweichung je Rechnung {ar_id: Rechnung − Kartenzahlung}, wird aufs Gebuehrenkonto gebucht |
| `ar_amounts` | array | Teilzahlung je Rechnung {ar_id: Betrag} (Anzahlung; Rest bleibt offen) |
| `ar_replace` | array | Rechnungen, deren Handzahlung ersetzt wird (auch teilweise bezahlte) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "bookCardSettlementLine",
  "bank_transaction_id": 1,
  "settlement_line_id": 1,
  "fee_chart_id": 100,
  "ar_ids": [
    1,
    2
  ],
  "ar_diffs": {
    "2": 0.3
  },
  "ar_amounts": {
    "1": 757.54
  },
  "ar_replace": [
    2
  ]
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 1077</sub>

### bookMatchedTransactions

Zugeordnete Umsaetze buchen (in acc_trans verbuchen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_ids` | array | Array von Bankumsatz-IDs |
| `bank_account_id` | int | Bankkonto-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "bookMatchedTransactions",
  "transaction_ids": [
    1,
    2
  ],
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 261</sub>

### bookTransactionMultipleInvoices

Sammelbuchung: einen Bankumsatz gegen mehrere Belege buchen.

Typischer Fall: ein Lieferant zieht mehrere Rechnungen abzüglich Gutschriften
in EINER Lastschrift ein. Jeder Beleg erhält seinen offenen Betrag als eigene
acc_trans-Buchung (Gutschriften mit negativem Anteil, Beine gedreht), alle
unter einer gemeinsamen Belegnummer. AR und AP dürfen gemischt sein; die
erwartete Bankbewegung (AR: +offen, AP: −offen) muss dem Umsatzbetrag
entsprechen (Toleranz 0,01 EUR). Alles-oder-nichts per DB-Transaktion.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_id` | int | Bankumsatz-ID |
| `targets` | array | [{target_type: ar\|ap, target_id}] |
| `target_ids` | array | (Altform) AR-IDs |
| `bank_account_id` | int | Bankkonto-ID |

**Nicht beschriebene Parameter:** `rule_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "bookTransactionMultipleInvoices",
  "transaction_id": 1,
  "targets": [
    {
      "target_type": "ap",
      "target_id": 100
    },
    {
      "target_type": "ap",
      "target_id": 101
    }
  ],
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1661</sub>

### bookTransactionToChart

Bankumsatz auf ein oder mehrere Konten buchen (Dialogbuchung, gl + acc_trans).

Entweder `lines` (Positionen mit Konto, Brutto, optional tax_id — Summe muss
dem Umsatzbetrag entsprechen) oder `bank_account_id` (Umbuchung: ganzer
Betrag auf das Konto des eigenen Bankkontos). Ein Gegenumsatz auf dem
Zielkonto wird automatisch mit verknüpft und als gebucht markiert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz (Pflicht) |
| `lines` | array | Positionen [{chart_id, gross, tax_id?}] |
| `bank_account_id` | int | Ziel-Bankkonto (Alternative zu lines) |
| `description` | string | Buchungstext (optional, sonst Empfänger · Zweck) |
| `template_key` | string | Benutzte Vorlage (Zähler für die Erkennung, optional) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "bookTransactionToChart",
  "bank_transaction_id": 1,
  "lines": [
    {
      "chart_id": 257,
      "gross": 10
    }
  ],
  "description": "Mahngebühr",
  "template_key": "other"
}
```

<sub>Quelle: `backend/api/banking/chart_booking.php`, Zeile 208</sub>

### buildSepaCoreDirectDebitPainXml

PAIN.008.003.02 XML für SEPA Core-Lastschrift aufbauen.

<sub>Quelle: `backend/api/banking/direct_debit.php`, Zeile 320</sub>

### calcNextExecution

Berechnet das nächste Ausführungsdatum ab einem Startdatum.

**Nicht beschriebene Parameter:** `bank_account_id`

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 255</sub>

### createApFromBankTransaction

Aus einem (noch offenen) Bankumsatz direkt eine Eingangsrechnung (ap) anlegen
UND sie in einem Rutsch mit diesem Umsatz als bezahlt verbuchen. Für die
typische Buchhalter-Arbeitsweise „Kontoauszug durchgehen und jede
Lieferantenzahlung wegbuchen", ohne dass vorher eine Rechnung erfasst wurde.

Der Bruttobetrag kommt aus dem Bankumsatz; Netto/Steuer werden aus dem
gewählten Steuersatz abgeleitet. Aufwandskonto per chart_id oder Kontonummer.

Splitbuchung: Mit `lines` wird der Umsatz auf mehrere Aufwandskonten und/oder
Steuersätze verteilt (Ersatzteil als Wareneingang, ein anderes als Kfz-Kosten).
Die Bruttobeträge der Positionen müssen zusammen den Umsatzbetrag ergeben.
Gebucht wird eine Eingangsrechnung mit mehreren Beinen wie in kivitendo.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz (Pflicht) |
| `bank_account_id` | int | Bankkonto (optional; sonst aus dem Umsatz) |
| `vendor_id` | int | Lieferant (Pflicht) |
| `expense_chart_id` | int | Aufwandskonto-ID (oder debit_account; ohne `lines`) |
| `debit_account` | string | Aufwandskonto-Nummer (Alternative) |
| `rate` | float | Steuersatz 19/7/0 (Default 19; ohne `lines`) |
| `lines` | array | Positionen [{expense_chart_id\|debit_account, gross, rate}] (optional) |
| `invnumber` | string | Rechnungsnummer (optional) |
| `notes` | string | Buchungstext (optional) |
| `documents` | array | Belege [{filename, mime_type, file_base64}, ...] (optional) |
| `document` | array | ein einzelner Beleg, ältere Form von documents (optional) |
| `document_id` | int | bereits hochgeladener Beleg (Alternative) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createApFromBankTransaction",
  "bank_transaction_id": 1,
  "vendor_id": 1000,
  "lines": [
    {
      "debit_account": "5400",
      "gross": 80,
      "rate": 19
    },
    {
      "debit_account": "6530",
      "gross": 40,
      "rate": 19
    }
  ]
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 648</sub>

### createCashTransaction

Manuelle Kassenbuchung anlegen (gl + acc_trans, kivitendo-kompatibel)

Eine Buchung kann auf mehrere Gegenkonten und Steuersätze aufgeteilt werden
(Splitbuchung), genau wie kivitendos Dialogbuchung: ein gl-Kopf, das
Kassenbein mit dem Bruttobetrag, je Position ein Nettobein mit
Steuerschlüssel und direkt dahinter das Steuerbein. Der Rewe-Bon mit 7 %
und 19 % ist damit EINE Buchung mit EINER Belegnummer.

Ohne `lines` verhält sich die Funktion wie bisher (eine Position aus
counter_chart_id und amount, Steuer nach dem Schlüssel des Kontos).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `transdate` | string | Buchungsdatum (YYYY-MM-DD) |
| `amount` | float | Bruttobetrag gesamt (immer positiv – Typ bestimmt das Vorzeichen);<br>                                          mit `lines` optional, muss dann der Positionssumme entsprechen |
| `type` | string | income\|expense |
| `counter_chart_id` | int | Gegenkonto-ID aus getCashCounterCharts (ohne `lines`) |
| `lines` | array | Positionen [{chart_id, gross, tax_id?}] — tax_id: weggelassen =<br>                                          Standardschlüssel des Kontos, 0 = ohne Steuer, &gt;0 = tax.id |
| `description` | string | Buchungstext (optional) |
| `document_id` | int | Beleg-ID aus uploadCashDocument (optional) |

**Nicht beschriebene Parameter:** `gl_id`

Beispiel (`POST /api/banking/`):

```json
{"cash_register_id": 1, "transdate": "2026-06-04", "amount": 50.00, "type": "expense", "lines": [{"chart_id": 1, "gross": 38.00}, {"chart_id": 1, "gross": 12.00, "tax_id": 0}], "description": "Rewe"}

Die Belegnummer vergibt die Kasse selbst, fortlaufend je Jahr, erst beim
Schreiben der Buchung (nextBelegnummer). Ein mitgeschicktes `reference` wird
bewusst ignoriert: Vom Browser vorgemerkte oder von Hand getippte Nummern
haben im Kassenbuch Dubletten (393 zweimal), Lücken (281, 297, 306 durch
Freitext „Bargeldeizahlung") und Rechnungsnummern als Beleg (252580)
hinterlassen.
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1231</sub>

### createDirectDebitOrder

Lastschrift-Auftrag anlegen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Gläubigerkonto |
| `debtor_name` | string | Schuldner-Name |
| `debtor_iban` | string | Schuldner-IBAN |
| `mandate_reference` | string | Mandatsreferenz |
| `amount` | float |  |
| `purpose` | string |  |
| `collection_date` | string | YYYY-MM-DD |

**Nicht beschriebene Parameter:** `creditor_id`, `debtor_bic`, `employee_id`, `id`, `mandate_id`, `sequence_type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createDirectDebitOrder",
  "bank_account_id": 1,
  "debtor_name": "Max Mustermann",
  "debtor_iban": "DE89370400440532013000",
  "mandate_reference": "M001",
  "amount": 150,
  "purpose": "Rechnung 2026-001",
  "collection_date": "2026-05-01"
}
```

<sub>Quelle: `backend/api/banking/direct_debit.php`, Zeile 40</sub>

### createSepaMandate

SEPA-Mandat anlegen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `mandate_reference` | string | Mandatsreferenz |
| `creditor_name` | string |  |
| `issued_date` | string | YYYY-MM-DD |

**Nicht beschriebene Parameter:** `bank_account_id`, `creditor_bic`, `creditor_iban`, `creditor_id`, `first_collection`, `id`, `mandate_type`, `max_amount`, `note`, `purpose`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createSepaMandate",
  "mandate_reference": "REF-001",
  "creditor_name": "Strom AG",
  "issued_date": "2026-01-01"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 319</sub>

### createStandingOrder

Dauerauftrag anlegen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |
| `remote_name` | string |  |
| `remote_iban` | string |  |
| `remote_bic` | string | optional |
| `amount` | float |  |
| `purpose` | string |  |
| `frequency` | string | monthly\|quarterly\|yearly\|weekly |
| `execution_day` | int | 1–31 (Monat) oder 1–7 (Woche) |
| `start_date` | string | YYYY-MM-DD |
| `end_date` | string | optional |

**Nicht beschriebene Parameter:** `employee_id`, `id`, `note`, `recipient_id`, `recipient_type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createStandingOrder",
  "bank_account_id": 1,
  "remote_name": "Max",
  "remote_iban": "DE89370400440532013000",
  "amount": 100,
  "purpose": "Miete",
  "frequency": "monthly",
  "execution_day": 1,
  "start_date": "2026-05-01"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 52</sub>

### createTransferFromInvoice

Ueberweisung aus Eingangsrechnung erstellen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ap_id` | int | Eingangsrechnungs-ID |
| `bank_account_id` | int | Bankkonto-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createTransferFromInvoice",
  "ap_id": 1,
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 358</sub>

### createTransferOrder

Ueberweisungsauftrag erstellen (Entwurf)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Von welchem Konto |
| `remote_iban` | string | Empfaenger-IBAN |
| `remote_bic` | string | Empfaenger-BIC (optional) |
| `remote_name` | string | Empfaengername |
| `amount` | float | Betrag |
| `purpose` | string | Verwendungszweck |
| `execution_date` | string | Ausfuehrungsdatum (optional) |
| `source_type` | string | ap\|ar\|manual (optional) |
| `source_id` | int | Quell-ID (optional) |

**Nicht beschriebene Parameter:** `employee_id`, `engine`, `id`, `instant`, `recipient_id`, `recipient_type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createTransferOrder",
  "bank_account_id": 1,
  "remote_iban": "DE89370400440532013000",
  "remote_name": "Max Mustermann",
  "amount": 100,
  "purpose": "Rechnung 2024-001"
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 111</sub>

### createTransferRecipient

Legt einen neuen Kunden oder Lieferanten mit minimalen Pflichtfeldern an.
Aufgerufen vom Ueberweisungs-Dialog wenn der Empfaenger noch nicht existiert.
Nummer wird automatisch generiert (analog zu vendor_matching.php).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | 'customer' oder 'vendor' |
| `name` | string | Pflicht |
| `street` | string | optional |
| `zipcode` | string | optional |
| `city` | string | optional |
| `country` | string | optional, default 'DE' |
| `email` | string | optional |
| `iban` | string | optional, wird MOD-97-validiert |
| `bic` | string | optional |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createTransferRecipient",
  "type": "vendor",
  "name": "Neuer Lieferant",
  "iban": "DE89370400440532013000"
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 527</sub>

### createTransfersFromTemplates

Überweisung aus Vorlagen erzeugen (Platzhalter bereits client-seitig aufgelöst).
Erzeugt bank_transfer_orders im Status 'draft'.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transfers` | array | Liste: [{template_id, remote_name, remote_iban, remote_bic, amount, purpose, bank_account_id}] |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createTransfersFromTemplates",
  "transfers": [
    {
      "template_id": 1,
      "remote_name": "Max",
      "remote_iban": "DE89370400440532013000",
      "amount": 2500,
      "purpose": "Lohn 04/2026",
      "bank_account_id": 1
    }
  ]
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 231</sub>

### createTransferTemplate

Vorlage anlegen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `remote_name` | string |  |
| `remote_iban` | string |  |
| `amount` | float |  |
| `purpose_template` | string | Mit Platzhaltern, z.B. "Lohn {MM/JJJJ}" |

**Nicht beschriebene Parameter:** `bank_account_id`, `group_id`, `id`, `name`, `recipient_id`, `recipient_type`, `remote_bic`, `sort_order`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createTransferTemplate",
  "remote_name": "Max Mustermann",
  "remote_iban": "DE89370400440532013000",
  "amount": 2500,
  "purpose_template": "Lohn {MM/JJJJ}",
  "group_id": 1
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 123</sub>

### createTransferTemplateGroup

Gruppe anlegen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `name` | string |  |
| `color` | string | optional (Vuetify-Farbname) |

**Nicht beschriebene Parameter:** `description`, `id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "createTransferTemplateGroup",
  "name": "Lohn April",
  "color": "primary"
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 35</sub>

### deleteCardSettlement

Hochgeladene Kartenabrechnung wieder loeschen (falsche Datei).

Nur moeglich, solange keine Zeile gebucht ist — gebuchte Zeilen haengen am
Hauptbuch (gl_id) und muessen zuerst storniert werden. Die abgelegte Datei
(accounting_documents + Datei im Mandantenverzeichnis) wird mitgeloescht,
sofern sie nirgends sonst haengt (andere Abrechnung, Eingangs-/Ausgangs-
rechnung, Buchung). Eine falsch hochgeladene Abrechnung ist kein Beleg,
der aufbewahrt werden muesste.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `settlement_id` | int | Abrechnungs-ID |

**Nicht beschriebene Parameter:** `bank_transaction_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteCardSettlement",
  "settlement_id": 1
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 375</sub>

### deleteCashTransaction

Manuelle GL-Kassenbuchung löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `gl_id` | int | GL-ID der Buchung |

**Nicht beschriebene Parameter:** `from_date`, `search`, `to_date`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteCashTransaction",
  "gl_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1398</sub>

### deleteDirectDebitOrder

Lastschrift-Auftrag löschen (nur Entwürfe)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `creditor_id`, `direct_debit_order_id`, `pin`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteDirectDebitOrder",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/direct_debit.php`, Zeile 93</sub>

### deleteFintsConfig

FinTS-Konfiguration loeschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteFintsConfig",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking.php`, Zeile 236</sub>

### deleteMatchingRule

Zuordnungsregel loeschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `rule_id` | int | Regel-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteMatchingRule",
  "rule_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1774</sub>

### deleteSepaMandate

SEPA-Mandat löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteSepaMandate",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 424</sub>

### deleteStandingOrder

Dauerauftrag löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteStandingOrder",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 182</sub>

### deleteTransferOrder

Ueberweisungsauftrag loeschen (alle ausser ausgefuehrte)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Auftrags-ID |

**Nicht beschriebene Parameter:** `ap_id`, `bank_account_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteTransferOrder",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 319</sub>

### deleteTransferTemplate

Vorlage löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `transfers`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteTransferTemplate",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 216</sub>

### deleteTransferTemplateGroup

Gruppe löschen (nur wenn keine aktiven Vorlagen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `bank_account_id`, `group_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "deleteTransferTemplateGroup",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 68</sub>

### executeStandingOrder

Dauerauftrag jetzt ausführen — erzeugt einen bank_transfer_order (Entwurf).
Der Auftrag wird dann normal via FinTS gesendet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "executeStandingOrder",
  "id": 1
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 197</sub>

### expireOldSubmittedTransfers

Setzt 'submitted'-Auftraege auf 'expired', die seit &gt; TRANSFER_EXPIRY_DAYS
unbestaetigt sind. Diese Auftraege wurden von der Bank zwar entgegengenommen,
sind aber nicht im Kontoauszug aufgetaucht — entweder abgelehnt ohne
Rueckmeldung oder das Match war zu unscharf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | Dbh |  |
| `$bankAccountId` | ?int | Optional auf ein Konto begrenzen |

**Nicht beschriebene Parameter:** `bank_account_id`

**Rückgabe:** int  Anzahl expirierter Auftraege

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 727</sub>

### exportTransactionsCsv

Kontoauszug als CSV zurückgeben (base64-kodiert im JSON).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |
| `from_date` | string | optional |
| `to_date` | string | optional |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "exportTransactionsCsv",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 462</sub>

### exportTransactionsPdf

Kontoauszug als PDF (base64-kodiert im JSON).

Bewusst wie ein Bankauszug aufgebaut und nicht wie ein Tabellenexport:
chronologisch aufsteigend, mit Anfangssaldo, laufendem Saldo je Buchung und
Endsaldo. Ohne diese drei Zahlen ist ein Auszug für die Buchhaltung wertlos —
er lässt sich dann weder gegen den Vormonat noch gegen das Sachkonto prüfen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |
| `from_date` | string | optional |
| `to_date` | string | optional |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "exportTransactionsPdf",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 520</sub>

### findInvoicesForSettlementLine

Offene Ausgangsrechnungen zu einer Abrechnungszeile finden.

Bevorzugt je EINZELNER Kartenzahlung (line.transactions aus SumUp-API oder
Transaktionsbericht): jede Zahlung wird der offenen Rechnung zugeordnet, die
(1) in der SumUp-Beschreibung genannt ist oder (2) exakt den Zahlbetrag offen
hat — Rechnungsdatum bis 60 Tage vor der Auszahlung, naechstliegendes zuerst.
So ist egal, ob der Kunde am Rechnungstag oder Tage spaeter mit Karte zahlt.
Treffer werden vorbelegt; Zahlungen ohne Treffer werden benannt, damit nur
dort manuell gewaehlt werden muss.

Ohne Einzelzahlungen (Flatpay, Alt-Zeilen): Teilsumme der offenen Rechnungen
im abgedeckten Zeitraum (7 Tage Vorlauf), die den Bruttobetrag ergibt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `settlement_line_id` | int | Abrechnungszeile |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "findInvoicesForSettlementLine",
  "settlement_line_id": 1
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 595</sub>

### fintsApproveVopTransfer

FinTS: VoP-Abweichung bestätigen und Überweisung absenden (HKVPA + HKCCS/HKCSE).

Wird aufgerufen nachdem der User eine RVMC/RVNM/RVNA-Abweichung im VoP-Dialog
bestätigt hat. Sendet HKVPA mit der VOP-ID aus dem vorherigen HIVPP.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `pin` | string |  |
| `transfer_order_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsApproveVopTransfer",
  "pin": "12345",
  "transfer_order_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 1101</sub>

### fintsBuildIdInClause

Baut eine benannte IN-Klausel für eine Liste von IDs.

Der DB-Wrapper (bindTypedParams) bindet ausschließlich über Array-Keys —
positionsbasierte '?'-Platzhalter mit 0-indizierten Arrays scheitern an
PDO::bindValue (Argument #1 muss &gt;= 1 sein). Deshalb erzeugen wir benannte
Parameter :bid0, :bid1, … die sich mit weiteren named params mischen lassen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$ids` | array | Liste von IDs |

**Rückgabe:** array [string $placeholders, array $params]

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 1522</sub>

### fintsBuildTanResponse

Baut die TAN_REQUIRED-Payload. Setzt das decoupled-Flag, wenn das aktive
TAN-Verfahren ein Decoupled-Verfahren ist (z.B. pushTAN 2.0) — in dem Fall
tippt der User keine TAN, sondern bestaetigt in der Banking-App und das
Frontend ruft spaeter `fintsConfirmDecoupled` auf.

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2088</sub>

### fintsBuildVopTransferData

Hilfsfunktion: Baut SEPAAccount + PAIN-XML aus einem geladenen Auftrag.
Wird von fintsSubmitTransferVopCheck und fintsApproveVopTransfer verwendet.

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 790</sub>

### fintsCreate

Erstellt eine FinTs-Instanz gemaess phpFinTS 3.x API.

Ersetzt den frueheren Konstruktor-Aufruf (ging in 2.x, in 3.x nicht mehr
moeglich weil FinTs::__construct() protected ist). Intern:
- FinTsOptions mit productName (= unsere Produkt-ID) + productVersion
- Credentials::create()
- FinTs::new()

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$config` | array | Zeile aus bank_account_fints (+ bank_code) |
| `$pin` | string | Online-Banking PIN |
| `$persistedInstance` | string\|null | Optional: zuvor per $fints-&gt;persist() gesicherter Zustand |

**Rückgabe:** \Fhp\FinTs

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 307</sub>

### fintsDeletePin

FinTS: Gespeicherte PIN löschen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsDeletePin",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 91</sub>

### fintsGetBalance

FinTS: Kontostand abrufen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |
| `pin` | string | Online-Banking PIN |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsGetBalance",
  "bank_account_id": 1,
  "pin": "12345"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 1931</sub>

### fintsHandleVopActionResult

Hilfsfunktion: Mappt VoP-Response nach resultInfo — nutzt vorhandene PHP-Session.
Gibt true zurück wenn TAN_REQUIRED, false wenn VOP_APPROVAL_REQUIRED.

**Nicht beschriebene Parameter:** `pin`, `transfer_order_id`

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 818</sub>

### fintsKeepAliveAll

FinTS: Trust-Anker für alle Konten mit gespeicherter PIN auffrischen.

Wird vom Frontend im Hintergrund aufgerufen (alle 45 Min, app-weit).
Gibt pro Konto 'REFRESHED' | 'EXPIRED' | 'NO_STATE' zurück.

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsKeepAliveAll"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 168</sub>

### fintsKeepAliveTrustAnchor

FinTS: Trust-Anker proaktiv auffrischen ohne Benutzer-Interaktion.

Verwendet die gespeicherte PIN und den gespeicherten Trust-Anker um
die FinTS-Sitzung zu verlängern, bevor sie abläuft.
Gibt 'REFRESHED' zurück wenn erfolgreich, 'EXPIRED' wenn der Trust-Anker
abgelaufen ist (dann muss der User einmalig per PushTAN neu authentifizieren),
'NO_PIN_SAVED' / 'NO_STATE' wenn kein gespeicherter Zustand vorhanden ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsKeepAliveTrustAnchor",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 114</sub>

### fintsLoadPin

FinTS: Gespeicherte PIN laden (entschlüsselt).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsLoadPin",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 70</sub>

### fintsLog

Schreibt einen FinTS-Log-Eintrag mit Kontext in OSERP_DEBUG_LOG_FILE.

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 275</sub>

### fintsLogException

Einheitlicher Exception-Logger — immer loggen (auch ohne fints_debug),
damit nachvollziehbar ist was schiefging. Bei ServerException werden die
Bank-Rueckmeldungscodes mitgelogged (HIRMG/HIRMS).

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2108</sub>

### fintsMakeDebugLogger

PSR-3 Logger-Adapter: leitet die FinTS-Kommunikation an writeLog() weiter.
Wird als anonyme Klasse erst bei Bedarf instanziiert, weil Psr\Log\AbstractLogger
erst nach require_once vendor/autoload.php verfuegbar ist.

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 285</sub>

### fintsNormalizeIban

Normalisiert eine IBAN fuer Vergleiche: Leerzeichen entfernen, uppercase.
In DB sind IBANs oft mit Spaces gespeichert ("DE08 1705 ..."), die
FinTS-Antwort liefert sie aber kompakt ("DE08170540...").

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2061</sub>

### fintsPersistTrustState

Speichert den Device-Trust-State (Kundensystem-ID) in bank_account_fints,
damit die Bank das Geraet beim naechsten Login ohne SCA wiedererkennt.

Wichtig: VOR persist() wird forgetDialog() gerufen, sodass die aktuelle
(und bei der naechsten Session laengst abgelaufene) dialogId nicht mit
gespeichert wird — sonst bekommt man Fehler 9010/9120 "Dialog-ID nicht
gueltig" beim naechsten Sync.

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2074</sub>

### fintsSavePin

FinTS: Online-Banking-PIN verschlüsselt in defaults_oserp speichern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |
| `pin` | string |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSavePin",
  "bank_account_id": 1,
  "pin": "12345"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 47</sub>

### fintsSelectTanModeWithMedium

Selektiert TAN-Verfahren und — falls das Verfahren ein TAN-Medium verlangt
(z.B. smsTAN, pushTAN) — das erste verfuegbare Medium. Fuer Verfahren ohne
Medium (chipTAN, iTAN) wird nur der Mode gesetzt.

Ohne diesen Schritt wirft phpFinTS 3.x beim login() "tanMedium is mandatory".

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2013</sub>

### fintsSubmitDirectDebit

SEPA-Lastschrift an Bank senden.
Baut PAIN.008.003.02 XML und sendet via phpFinTS SendSEPADirectDebit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `direct_debit_order_id` | int |  |
| `pin` | string |  |
| `creditor_id` | string | Gläubiger-ID (AT-02), z.B. DE98ZZZ09999999999 |

**Nicht beschriebene Parameter:** `tan`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitDirectDebit",
  "direct_debit_order_id": 1,
  "pin": "12345",
  "creditor_id": "DE98ZZZ09999999999"
}
```

<sub>Quelle: `backend/api/banking/direct_debit.php`, Zeile 110</sub>

### fintsSubmitDirectDebitTan

TAN für SEPA-Lastschrift einreichen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tan` | string |  |
| `pin` | string |  |
| `direct_debit_order_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitDirectDebitTan",
  "tan": "",
  "pin": "12345",
  "direct_debit_order_id": 1
}
```

<sub>Quelle: `backend/api/banking/direct_debit.php`, Zeile 228</sub>

### fintsSubmitTan

FinTS: TAN einreichen fuer laufende Aktion

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tan` | string | TAN-Eingabe |
| `pin` | string | Online-Banking PIN (nochmal, da nicht in Session) |
| `bank_account_id` | int | Bankkonto-ID (zur Verifizierung) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTan",
  "tan": "123456",
  "pin": "12345",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 653</sub>

### fintsSubmitTransfer

Dispatcher: leitet je nach engine-Spalte des Auftrags weiter.
Alle neuen Aufträge nutzen 'vop_check'; Altaufträge mit 'python' in der DB
werden ebenfalls auf vop_check umgeleitet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transfer_order_id` | int |  |
| `pin` | string |  |

**Nicht beschriebene Parameter:** `tan`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTransfer",
  "transfer_order_id": 1,
  "pin": "12345"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2262</sub>

### fintsSubmitTransferBatchTan

FinTS: TAN für Sammelüberweisung einreichen. Spiegelt fintsSubmitTransferTan
für Batch-Sessions — die TAN gilt für alle Aufträge gemeinsam.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tan` | string | TAN-Eingabe (leer bei Decoupled) |
| `pin` | string | Online-Banking PIN |
| `batch_id` | string | Batch-ID aus der TAN_REQUIRED-Antwort |

**Nicht beschriebene Parameter:** `bank_account_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTransferBatchTan",
  "tan": "123456",
  "pin": "12345",
  "batch_id": "B20260101120000abcd"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 1763</sub>

### fintsSubmitTransferPhp

FinTS: Ueberweisung an Bank senden (phpFinTS-Variante, ohne VoP-Support).
Bei Banken die VoP erzwingen kommt 9076 — kein Auth-Fehler, keine PIN-Zaehler.

Wird fuer Auftraege mit engine='php' oder 'vop_optout' aufgerufen.

**Nicht beschriebene Parameter:** `pin`, `tan`, `transfer_order_id`

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 1190</sub>

### fintsSubmitTransferTan

Dispatcher für TAN-Submission.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tan` | string |  |
| `pin` | string |  |
| `transfer_order_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTransferTan",
  "tan": "123456",
  "pin": "12345",
  "transfer_order_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2282</sub>

### fintsSubmitTransferTanPhp

FinTS: TAN fuer Ueberweisung einreichen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tan` | string | TAN-Eingabe |
| `pin` | string | Online-Banking PIN |
| `transfer_order_id` | int | Ueberweisungsauftrags-ID |

**Nicht beschriebene Parameter:** `transfer_order_ids`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTransferTanPhp",
  "tan": "123456",
  "pin": "12345",
  "transfer_order_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 1355</sub>

### fintsSubmitTransferVopCheck

FinTS: Überweisung mit VoP-Prüfung senden (HKVPP + HKCCS/HKCSE).

Wenn der Namensabgleich positiv ist (RCVC), erhält der User eine TAN-Anfrage.
Bei Abweichung (RVMC/RVNM/RVNA) wird VOP_APPROVAL_REQUIRED zurückgegeben —
der User bestätigt und ruft dann fintsApproveVopTransfer auf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transfer_order_id` | int |  |
| `pin` | string |  |

**Nicht beschriebene Parameter:** `tan`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTransferVopCheck",
  "transfer_order_id": 1,
  "pin": "12345"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 889</sub>

### fintsSubmitTransferVopTan

FinTS: TAN für Überweisung mit VoP-Prüfung einreichen.
Handhabt auch: Login-TAN (login-vop) → danach VoP-Prüfung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tan` | string |  |
| `pin` | string |  |
| `transfer_order_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSubmitTransferVopTan",
  "tan": "123456",
  "pin": "12345",
  "transfer_order_id": 1
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 968</sub>

### fintsSyncTransactions

FinTS: Umsaetze von der Bank abrufen

Startet eine FinTS-Session, ruft Umsaetze ab und importiert sie.
Falls TAN erforderlich: gibt TAN-Challenge zurueck.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |
| `pin` | string | Online-Banking PIN (wird nicht gespeichert) |
| `from_date` | string | Ab-Datum (optional, default: letzte Sync oder -30 Tage) |
| `to_date` | string | Bis-Datum (optional, default: heute) |

**Nicht beschriebene Parameter:** `tan`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "fintsSyncTransactions",
  "bank_account_id": 1,
  "pin": "12345"
}
```

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 519</sub>

### fintsToUtf8

Konvertiert Bank-Antworten (oft Latin-1) zu UTF-8, damit Postgres beim
Schreiben in error_message-Spalten nicht crashed (SQLSTATE 22021).

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 266</sub>

### getAILiquidityForecast

KI-basierte 30-Tage-Liquiditätsprognose via Claude API.
Das Modell steht in den Firmeneinstellungen unter "KI und Gesundheit".
Analysiert Monatsumsätze und wiederkehrende Zahlungsrhythmen aus der
Transaktionshistorie und liefert eine tagesweise Prognose zurück.

API-Key: Umgebungsvariable ANTHROPIC_API_KEY oder defaults_oserp-Tabelle.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |
| `days` | int | Prognosezeitraum in Tagen (default 30) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getAILiquidityForecast",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking_ai.php`, Zeile 16</sub>

### getBankAccountStats

Kontostatistik (Zusammenfassung) laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankAccountStats",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/transactions.php`, Zeile 427</sub>

### getBankDocumentContent

Beleginhalt für die Vorschau (Base64). Gleiche Ablage wie die Kassenbelege,
deshalb derselbe Leseweg inklusive Zugriffsprotokoll.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `document_id` | int | Beleg |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankDocumentContent",
  "document_id": 1
}
```

<sub>Quelle: `backend/api/banking/bank_documents.php`, Zeile 182</sub>

### getBankingAlerts

Banking-Alerts ermitteln: niedrige Salden, überfällige Daueraufträge,
alte nicht-zugeordnete Umsätze, hängende TAN-Aufträge.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Optional: nur ein Konto prüfen |
| `balance_threshold` | float | Mindestsaldo für Warnung (default: 500) |

**Nicht beschriebene Parameter:** `days`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankingAlerts"
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 160</sub>

### getBankingOverview

Bankkonten-Uebersicht mit Salden und FinTS-Status

**Nicht beschriebene Parameter:** `bank_code`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankingOverview"
}
```

<sub>Quelle: `backend/api/banking/banking.php`, Zeile 9</sub>

### getBankTransaction

Einzelnen Bankumsatz mit Details laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_id` | int | Bankumsatz-ID |

**Nicht beschriebene Parameter:** `status`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankTransaction",
  "transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/transactions.php`, Zeile 344</sub>

### getBankTransactionDocuments

Belege zu einem Bankumsatz auflisten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |

**Nicht beschriebene Parameter:** `documents`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankTransactionDocuments",
  "bank_transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/bank_documents.php`, Zeile 83</sub>

### getBankTransactions

Bankumsaetze eines Kontos laden mit Zuordnungsstatus

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |
| `match_status` | string | Filter: unmatched\|matched\|booked\|ignored\|all (default: all) |
| `search` | string | Volltextsuche (optional, mehrere Begriffe UND-verknüpft) |
| `limit` | int | Max. Ergebnisse (default: 200) |
| `offset` | int | Offset fuer Paginierung (default: 0) |

**Nicht beschriebene Parameter:** `transaction_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBankTransactions",
  "bank_account_id": 1,
  "match_status": "all"
}
```

<sub>Quelle: `backend/api/banking/transactions.php`, Zeile 83</sub>

### getBookingDetail

Buchung(en) zu einem Bankumsatz oder einer Kassenbuchung ansehen.

Bankumsatz: alle über bank_transaction_acc_trans verknüpften Buchungen
(Sammelbuchung → mehrere). Kasse: die gl-Buchung bzw. die Rechnung der
Barzahlung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz (Variante Bank) |
| `trans_id` | int | gl.id / ar.id / ap.id (Variante Kasse) |
| `cash_register_id` | int | Kassenkonto (chart.id, Variante Kasse) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getBookingDetail",
  "bank_transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/booking_detail.php`, Zeile 108</sub>

### getCardSettlements

Gespeicherte Kartenabrechnungen samt Zeilen laden.

Dient als Auswahl fuer "vorhandene Abrechnung verwenden" und als Quelle fuer
den automatischen Match weiterer Umsaetze (kein erneuter Upload noetig).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | optional: nur Abrechnungen dieses Kreditors |
| `only_open` | string | '1' = nur Abrechnungen mit offenen Zeilen |

**Nicht beschriebene Parameter:** `settlement_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCardSettlements"
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 331</sub>

### getCashbookCsv

Kassenbuch als CSV (Semikolon, UTF-8 mit BOM, deutsches Zahlenformat).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |

**Nicht beschriebene Parameter:** `period_label`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashbookCsv",
  "cash_register_id": 1,
  "from_date": "2026-01-01",
  "to_date": "2026-12-31"
}
```

<sub>Quelle: `backend/api/banking/kasse_export.php`, Zeile 306</sub>

### getCashbookDatevPackage

DATEV-Paket des Kassenbuchs als ZIP-Download (Binärantwort, kein JSON):
Buchungsstapel, Kassenbuch als PDF und CSV, Belege, Belegliste, LIESMICH.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |
| `period_label` | string | Beschriftung des Zeitraums (optional) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashbookDatevPackage",
  "cash_register_id": 1,
  "from_date": "2026-01-01",
  "to_date": "2026-01-31"
}
```

<sub>Quelle: `backend/api/banking/kasse_export.php`, Zeile 330</sub>

### getCashbookExportInfo

Was der Versanddialog vorab wissen muss: Umfang des Zeitraums, Belege und
ihre Größe, Absender, gemerkter Empfänger, ob Mail und DATEV eingerichtet sind.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |

**Nicht beschriebene Parameter:** `attachments`, `body`, `cc`, `employee_id`, `force`, `period_label`, `subject`, `to`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashbookExportInfo",
  "cash_register_id": 1,
  "from_date": "2026-01-01",
  "to_date": "2026-01-31"
}
```

<sub>Quelle: `backend/api/banking/kasse_export.php`, Zeile 353</sub>

### getCashBookingSuggestion

Buchungsvorschlag aus früheren Kassenbuchungen (ohne KI, reiner History-Lookup)

Zwei Modi:
 - counter_chart_id gesetzt → letzte Beschreibung für dieses Gegenkonto.
 - amount gesetzt           → letzte (oder betragsähnlichste) frühere Buchung mit
                              diesem Betrag; liefert Gegenkonto und Buchungstext.
                              Exakter Betrag hat Vorrang; sonst die nächstliegende
                              Buchung innerhalb ±50 %.

Mit type wird nur in Buchungen derselben Richtung gesucht. Der Benutzer hat
Einnahme/Ausgabe schon gewählt — ein Vorschlag aus der Gegenrichtung würde
ein Gegenkonto liefern, das zur gewählten Richtung gar nicht passt (Erlöskonto
bei einer Ausgabe), und die Kasse besteht überwiegend aus Ausgaben.

Beispiel: gestern 900 € zur Bank (Geldtransit) → heute 1200 € getippt erkennt
„wieder zur Bank"; 60 € für die Putzfrau letzte Woche → 60 € füllt alles vor.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `amount` | float | Betrag (optional) |
| `counter_chart_id` | int | Gegenkonto-ID (optional) |
| `type` | string | 'income' \| 'expense' — Richtung (optional) |

**Nicht beschriebene Parameter:** `from_date`, `to_date`, `type_filter`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashBookingSuggestion",
  "cash_register_id": 1,
  "amount": 60,
  "type": "expense"
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 386</sub>

### getCashbookPdf

Kassenbuch als PDF drucken.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |
| `period_label` | string | Beschriftung des Zeitraums (optional) |

**Nicht beschriebene Parameter:** `amount`, `counter_chart_id`, `description`, `document_id`, `lines`, `transdate`, `type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashbookPdf",
  "cash_register_id": 1,
  "from_date": "2026-01-01",
  "to_date": "2026-12-31"
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1174</sub>

### getCashCounterCharts

Gegenkonten für Kassenbuchungen laden

Aufwand (E) und Ertrag (I) für normale Bareinnahmen/-ausgaben, zusätzlich
Transferkonten (category A): Geldtransit (Geld von/zur Bank bringen) sowie die
Bankkonten selbst. Kassenkonten werden als Transfer-Gegenkonto ausgeschlossen
(man bucht nicht gegen sich selbst) — welche das sind, sagt der Kontenrahmen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `category` | string | E = Aufwand, I = Ertrag, all = alle (default: all) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashCounterCharts",
  "category": "all"
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 186</sub>

### getCashDocumentContent

Beleginhalt als Base64 zurückgeben (für Vorschau)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `document_id` | int | Dokument-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashDocumentContent",
  "document_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1896</sub>

### getCashRegisters

Kassakonten aus dem Kontenplan laden (Kontenrahmen-unabhängig)

Ein Kassakonto ist ein Aktivkonto (category = 'A'), das Zahlungen aufnehmen
kann (link enthält AR_paid) und dessen Kontonummer eine Standard-Kassennummer
ist (1000 bei SKR03, 1600 bei SKR04) oder dessen Bezeichnung „Kasse" enthält.
So wird das richtige Konto unabhängig vom gewählten Kontenrahmen gefunden.

**Nicht beschriebene Parameter:** `category`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashRegisters"
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 119</sub>

### getCashTransactions

Kassenbuch eines Kassakontos laden – Bewegungen aus gl + acc_trans + AR + AP,
mit Anfangsbestand, laufendem Saldo, Summen und Endbestand (wie bei Lexware).

Die Liste ist chronologisch aufsteigend (älteste zuerst), jede Zeile trägt
den fortlaufenden Saldo. Der Anfangsbestand ist die Summe aller Bewegungen
vor dem Von-Datum (inkl. Eröffnungsbuchung); ohne Von-Datum ist er 0.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `from_date` | string | Von-Datum (optional, YYYY-MM-DD) |
| `to_date` | string | Bis-Datum (optional, YYYY-MM-DD) |
| `type_filter` | string | all\|income\|expense (default: all) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getCashTransactions",
  "cash_register_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 484</sub>

### getChartBookingOptions

Vorlagen, eigene Konten, Kassenkonto und Erkennung für den Dialog
„Auf Konto buchen" — alles in einer Abfrage.

Erkennung (suggestion), in dieser Reihenfolge:
  link          → auf dem Bankkonto liegt bereits ein passendes Bankbein einer
                  Dialogbuchung (z. B. Umbuchung vom anderen Konto aus gebucht,
                  Bareinzahlung aus der Kasse): nur verknüpfen
  transfer_own  → Gegen-IBAN gehört zu einem eigenen Bankkonto
  template      → Verwendungszweck/Empfänger passt zum Muster einer Vorlage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |

**Nicht beschriebene Parameter:** `bank_account_id`, `description`, `lines`, `template_key`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getChartBookingOptions",
  "bank_transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/chart_booking.php`, Zeile 47</sub>

### getDirectDebitOrders

SEPA-Lastschrift-Auftraege laden

**Nicht beschriebene Parameter:** `amount`, `bank_account_id`, `collection_date`, `debtor_iban`, `debtor_name`, `mandate_reference`, `purpose`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getDirectDebitOrders"
}
```

<sub>Quelle: `backend/api/banking/direct_debit.php`, Zeile 10</sub>

### getFintsConfig

FinTS-Konfiguration eines Bankkontos laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getFintsConfig",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking.php`, Zeile 201</sub>

### getFintsProductId

FinTS Produkt-ID aus der Firmenkonfiguration lesen.

Jeder Betreiber von OpensourceERP muss eine eigene 25-stellige FinTS-Produkt-ID
bei der Deutschen Kreditwirtschaft beantragen. Die ID identifiziert die
Banking-Software im HKVVB-Segment gegenueber den Banksystemen.

Registrierung: https://www.fints.org/de/hersteller/produktregistrierung
Formular:      docs/features/FinTS-Produktregistrierung_V1.0.4.pdf

Gespeichert wird die ID in defaults_oserp unter dem Key 'fints_product_id'.
Eingetragen wird sie ueber die Firmenkonfiguration (Tab SEPA/Bank).

**Rückgabe:** string|null 25-stellige Produkt-ID oder null falls nicht konfiguriert

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 225</sub>

### getFintsUrlByBlz

FinTS-Server-URL fuer eine deutsche Bankleitzahl ermitteln.

Liest aus backend/api/banking/fints-banks.json (aus hbci4j/blz.properties
generiert, siehe tools/refresh-fints-banks.sh).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_code` | string | Bankleitzahl (Leerzeichen werden ignoriert) |

**Nicht beschriebene Parameter:** `bank_account_id`, `fints_bank_code`, `fints_tan_mode`, `fints_url`, `fints_username`, `sync_from_date`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getFintsUrlByBlz",
  "bank_code": "17054040"
}
```

<sub>Quelle: `backend/api/banking/banking.php`, Zeile 87</sub>

### getLiquidityForecast

30-Tage-Liquiditätsvorschau für ein Konto.
Kombiniert: Kontostand + geplante Überweisungen + Daueraufträge
+ offene AR/AP-Rechnungen nach Fälligkeitsdatum.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int |  |
| `days` | int | Vorschau in Tagen (default 30) |

**Nicht beschriebene Parameter:** `from_date`, `to_date`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getLiquidityForecast",
  "bank_account_id": 1,
  "days": 30
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 266</sub>

### getMatchCandidatesForTransaction

Zuordnungs-Kandidaten für einen Bankumsatz ermitteln.

Geldeingang → offene Ausgangsrechnungen (ar/customer), Geldausgang → offene
Eingangsrechnungen (ap/vendor); Gutschriften (negativer Betrag) sind dabei,
weil sie in Sammelabbuchungen mit verrechnet werden. Strategien absteigend
nach Konfidenz, je Beleg nur der beste Treffer. Zusätzlich zwei
Sammel-Vorschläge: (a) mehrere Belegnummern im Verwendungszweck, deren
Summe den Umsatz ergibt; (b) sonst eine eindeutige Teilsumme aus den offenen
Belegen des per IBAN/Name erkannten Kontakts (Subset-Sum). Unabhängig von
den Belegen wird der Kontakt selbst erkannt (contact, siehe
_bt_contactSuggestion), damit der Dialog auch ohne offenen Beleg weiß, wer
der Zahlungsempfänger ist, und die neue Eingangsrechnung vorbelegen kann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_id` | int | Bankumsatz-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getMatchCandidatesForTransaction",
  "transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1332</sub>

### getMatchingRules

Zuordnungsregeln laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID (optional, NULL = alle) |

**Nicht beschriebene Parameter:** `rule`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getMatchingRules"
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1070</sub>

### getNextBelegnummer

Nächste fortlaufende Belegnummer eines Geldkontos (für den Zahlungsbeleg im
Rechnungseditor / die Bankmodul-Buchung)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `chart_id` | int | Geldkonto (chart.id) |
| `transdate` | string | Datum (optional, bestimmt das Jahr) |

**Nicht beschriebene Parameter:** `iban`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getNextBelegnummer",
  "chart_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 106</sub>

### getNextCashBelegnummer

Nächste fortlaufende Belegnummer eines Kassenbuchs (Vorschlag für den Dialog)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `transdate` | string | Buchungsdatum (optional, bestimmt das Jahr) |

**Nicht beschriebene Parameter:** `amount`, `counter_chart_id`, `type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getNextCashBelegnummer",
  "cash_register_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 341</sub>

### getOpenApForCash

Offene Eingangsrechnungen (Lieferantenrechnungen) für Barzahlung laden

Sortierung und Zeitraumfilter wie bei den Ausgangsrechnungen — zwei Listen
nebeneinander, die sich unterschiedlich verhalten, wären für sich genommen
schon ein Fehler.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff: Rechnungsnr. oder Lieferantenname (optional) |
| `from_date` | string | Frühestes Rechnungsdatum (optional) |
| `to_date` | string | Spätestes Rechnungsdatum (optional) |

**Nicht beschriebene Parameter:** `amount`, `ap_id`, `cash_register_id`, `transdate`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getOpenApForCash",
  "from_date": "2026-08-01",
  "to_date": "2026-08-31"
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1607</sub>

### getOpenArForCash

Offene Ausgangsrechnungen für Barzahlung laden

Neueste zuerst: bar kassiert wird in aller Regel die eben geschriebene
Rechnung, nicht die älteste offene.

Eine Suche greift bewusst über alle Zeiträume hinweg. Wer eine Rechnungsnummer
eintippt, sucht genau diese Rechnung — und die ist oft gerade deshalb nicht
im eingestellten Monat, weil sie liegengeblieben ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff: Rechnungsnr. oder Kundenname (optional) |
| `from_date` | string | Frühestes Rechnungsdatum (optional) |
| `to_date` | string | Spätestes Rechnungsdatum (optional) |

**Nicht beschriebene Parameter:** `amount`, `ar_id`, `cash_register_id`, `document_id`, `transdate`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getOpenArForCash",
  "from_date": "2026-08-01",
  "to_date": "2026-08-31"
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1440</sub>

### getOpenInvoicesForMatching

Offene Belege laden fuer Zuordnung (AR + AP). Gutschriften (negativer
Betrag) sind enthalten — sie werden in Sammelabbuchungen mit den Rechnungen
desselben Lieferanten verrechnet und muessen daher auswaehlbar sein.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | ar\|ap\|all (default: all) |
| `search` | string | Suchbegriff (optional, sucht in Rechnungsnr + Kundenname) |

**Nicht beschriebene Parameter:** `bank_account_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getOpenInvoicesForMatching",
  "type": "all"
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 13</sub>

### getSepaMandates

SEPA-Mandate laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Optional |

**Nicht beschriebene Parameter:** `creditor_name`, `issued_date`, `mandate_reference`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getSepaMandates"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 290</sub>

### getStandingOrders

Daueraufträge laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Optional: Filter nach Konto |

**Nicht beschriebene Parameter:** `amount`, `end_date`, `execution_day`, `frequency`, `purpose`, `remote_bic`, `remote_iban`, `remote_name`, `start_date`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getStandingOrders"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 14</sub>

### getTransferConfirmationPdf

Überweisungsbestätigung als PDF (eine Seite).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transfer_id` | int |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getTransferConfirmationPdf",
  "transfer_id": 1
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 676</sub>

### getTransferOrders

Ueberweisungsauftraege laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID (optional, alle wenn leer) |
| `status` | string | Filter: draft\|submitted\|executed\|all (default: all) |

**Nicht beschriebene Parameter:** `amount`, `execution_date`, `purpose`, `remote_bic`, `remote_iban`, `remote_name`, `source_id`, `source_type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getTransferOrders",
  "status": "all"
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 31</sub>

### getTransferTemplateGroups

Alle Gruppen inkl. Anzahl der Vorlagen laden

**Nicht beschriebene Parameter:** `color`, `name`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getTransferTemplateGroups"
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 13</sub>

### getTransferTemplates

Vorlagen laden (alle oder nach Gruppe)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `group_id` | int | optional |
| `bank_account_id` | int | optional |

**Nicht beschriebene Parameter:** `amount`, `include_inactive`, `purpose_template`, `remote_iban`, `remote_name`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "getTransferTemplates"
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 89</sub>

### importFintsStatements

Importiert FinTS-Kontoauszuege in bank_transactions
Duplikate werden anhand von Datum + Betrag + Verwendungszweck erkannt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |
| `$bankAccountId` | int | Bankkonto-ID |
| `$statements` | array | FinTS-Kontoauszuege |
| `$fromDate` | string | Von-Datum |
| `$toDate` | string | Bis-Datum |

**Nicht beschriebene Parameter:** `pin`, `transfer_order_id`

**Rückgabe:** int   Anzahl importierter Umsaetze

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 2139</sub>

### isFintsDebugEnabled

Ist FinTS-Debug-Logging aktiv? Wird in defaults_oserp.fints_debug (bool-like)
geschaltet. Wenn 'true'/'1'/'on' → Logger zeichnet FinTS-Kommunikation in
OSERP_DEBUG_LOG_FILE auf.

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 247</sub>

### linkDocumentToCashTransaction

Beleg einer GL-Kassenbuchung zuordnen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `gl_id` | int | GL-ID der Buchung |
| `document_id` | int | Dokument-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "linkDocumentToCashTransaction",
  "gl_id": 1,
  "document_id": 1
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1859</sub>

### linkTransactionToGl

Bankumsatz mit einem vorhandenen Bankbein einer Dialogbuchung verknüpfen —
die Gegenseite einer Umbuchung, die vom anderen Konto aus gebucht wurde,
oder eine Bareinzahlung, die in der Kasse schon gegen die Bank gebucht ist.
Es entsteht keine neue Buchung; der Umsatz gilt danach als gebucht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |
| `acc_trans_id` | int | Bankbein (aus getChartBookingOptions.existing_leg) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "linkTransactionToGl",
  "bank_transaction_id": 1,
  "acc_trans_id": 1
}
```

<sub>Quelle: `backend/api/banking/chart_booking.php`, Zeile 393</sub>

### lookupBicFromIban

BIC und Bankname aus einer deutschen IBAN ermitteln.
Extrahiert BLZ (IBAN-Zeichen 5–12), sucht in fints-banks.json.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `iban` | string |  |

**Nicht beschriebene Parameter:** `balance_threshold`, `bank_account_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "lookupBicFromIban",
  "iban": "DE08170540403500005097"
}
```

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 129</sub>

### matchTransaction

Bankumsatz einer Rechnung zuordnen (manuell oder aus Auto-Match)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz-ID |
| `target_type` | string | ar\|ap |
| `target_id` | int | AR- oder AP-ID |

**Nicht beschriebene Parameter:** `bank_account_id`, `employee_id`, `transaction_ids`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "matchTransaction",
  "bank_transaction_id": 1,
  "target_type": "ar",
  "target_id": 100
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 163</sub>

### matchTransfersToTransactions

Matcht 'submitted'-Auftraege gegen importierte Kontoauszuge des Kontos.
Eindeutige Matches (genau eine passende Buchung) werden auf 'executed'
gesetzt; mehrdeutige bleiben unveraendert und landen ggf. spaeter in der
Reconciliation-View.

Aufgerufen aus importFintsStatements() nach jedem erfolgreichen Sync und
via reconcileTransferOrders() als API.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | Dbh |  |
| `$bankAccountId` | int |  |

**Rückgabe:** int Anzahl der gematchten Auftraege

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 653</sub>

### nextBelegnummer

Nächste fortlaufende Belegnummer für einen Belegkreis (Geldkonto) und Jahr.

Belegnummern sind fortlaufende Ganzzahlen je Geldkonto (Kasse bzw. Bankkonto)
und Kalenderjahr. Es wird die höchste bereits vergebene Nummer gesucht; +1 ist
die nächste. Gibt es noch keine (z. B. zu Jahresbeginn), wird 1 zurückgegeben.

Die Nummer wird IMMER erst beim Schreiben der Buchung vergeben, nie im Dialog
vorab reserviert: Eine im Browser vorgemerkte Nummer ist beim Speichern längst
veraltet, wenn dazwischen jemand anderes gebucht hat (Kasse: doppelte 393,
vertauschte 391/392/393 im August 2026). Was der Dialog anzeigt, ist nur eine
Vorschau (getNextBelegnummer / getNextCashBelegnummer).

Gegen gleichzeitige Buchungen sperrt die Funktion den Belegkreis (Konto + Jahr)
mit einem Transaktions-Advisory-Lock. Der Lock gilt bis zum Commit, also muss
die Buchung in derselben Transaktion geschrieben werden — jeder schreibende
Aufrufer öffnet deshalb vorher eine Transaktion. Ohne Transaktion (reine
Vorschau) ist der Lock sofort wieder frei und schadet nicht.

Die höchste Nummer wird aus ALLEN Speicherorten ermittelt, damit pro Konto
eine einzige durchgehende Sequenz entsteht:
 - gl.reference (numerisch): Dialogbuchungen (Kasse, „Auf Konto buchen",
   native kivitendo-Buchungen) legen die Belegnummer hier ab.
 - acc_trans.source (numerisch): Kassen-/Faktura-/Bankzahlungen legen die
   Nummer hier ab. Native Rechnungszahlungen tragen dagegen die Rechnungsnummer
   der EIGENEN Rechnung in source — die zählen nicht mit.
 - acc_trans.memo  („Beleg N · …"): Bankabstimmungen behalten source='BANK'
   (von Faktura-Schutz/Storno benötigt) und betten die Nummer ins memo ein.

Plausibilitätsgrenze: Eine fortlaufende Nummer kann nie größer sein als die
Anzahl der Buchungen des Jahres auf dem Konto (plus Luft für gelöschte
Buchungen). Alles darüber ist keine Belegnummer, sondern eine ins Belegfeld
getippte Rechnungsnummer (252579 → die Kasse vergab 252580) oder ein Datum
(„03-2026" → 32026). Solche Werte werden ignoriert, statt die Folge in den
Rechnungsnummernkreis zu ziehen. Der frühere Ansatz, Werte auszuschließen,
die irgendeiner Rechnungsnummer gleichen, war selbst die Fehlerquelle: Nach
dem Sprung auf 252580 wurde genau diese Nummer ausgeschlossen, das Maximum
blieb bei 252579 und zwei Buchungen bekamen dieselbe 252580. Außerdem hätte
jede Lieferantenrechnung mit kleiner Nummer („1222") die Kassenfolge an
dieser Stelle dauerhaft verdoppelt.

Die CASE-Ausdrücke verhindern Cast-Fehler bei nicht-numerischem Wert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DB-Handle (DbhCompany) |
| `$chartId` | int | Geldkonto (Belegkreis) |
| `$transdate` | string | Buchungsdatum YYYY-MM-DD (bestimmt das Jahr) |

**Nicht beschriebene Parameter:** `chart_id`, `transdate`

**Rückgabe:** string Belegnummer als String (z. B. "1")

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 56</sub>

### parseSettlementPdf

PDF-Kartenabrechnung serverseitig parsen (smalot/pdfparser).

Liefert normalisierte Auszahlungszeilen zur Vorschau im Frontend (gleiche
Struktur wie der Excel/CSV-Parser). Die Datei wird hier nur gelesen, nicht
gespeichert — das Speichern uebernimmt uploadCardSettlement.

Heuristik: Whitespace entfernen (haelt umgebrochene Datums-/Betragszellen
zusammen), pro Zeile ein Auszahlungsdatum + Zeitraum (von-bis) und die
EUR-Betraege; erster Betrag = brutto, vorletzter = Gebuehr, letzter = netto.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `file_base64` | string | PDF base64-kodiert |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "parseSettlementPdf",
  "file_base64": ""
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 58</sub>

### previewCardSettlementBooking

Buchungsvorschau: zeigt die Hauptbuch-Zeilen, die bookCardSettlementLine mit
denselben Parametern schreiben wuerde — ohne etwas zu veraendern.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |
| `settlement_line_id` | int | Auszahlungszeile |
| `fee_chart_id` | int | Gebuehrenkonto |
| `clearing_chart_id` | int | Verrechnungskonto (nur ohne Rechnungen) |
| `ar_ids` | array | auszugleichende Ausgangsrechnungen |
| `ar_diffs` | array | Abweichung je Rechnung {ar_id: Rechnung − Kartenzahlung}, wird aufs Gebuehrenkonto gebucht |
| `ar_amounts` | array | Teilzahlung je Rechnung {ar_id: Betrag} (Anzahlung; Rest bleibt offen) |
| `ar_replace` | array | Rechnungen, deren Handzahlung ersetzt wird (auch teilweise bezahlte) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "previewCardSettlementBooking",
  "bank_transaction_id": 1,
  "settlement_line_id": 1,
  "fee_chart_id": 100,
  "ar_ids": [
    1,
    2
  ],
  "ar_diffs": {
    "2": 0.3
  },
  "ar_amounts": {
    "1": 757.54
  },
  "ar_replace": [
    2
  ]
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 1033</sub>

### reconcileTransferOrders

Manueller Trigger fuers Match+Expire — fuer den Fall dass der User in der
Liste auf "Status aktualisieren" klicken will, ohne neuen Sync zu starten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | optional, sonst alle Konten |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "reconcileTransferOrders",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 755</sub>

### revokeSepaMandate

SEPA-Mandat widerrufen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |
| `revoked_date` | string | YYYY-MM-DD |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "revokeSepaMandate",
  "id": 1,
  "revoked_date": "2026-04-27"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 406</sub>

### runAutoMatch

Automatisches Matching ausfuehren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |

**Nicht beschriebene Parameter:** `bank_transaction_id`, `target_id`, `target_type`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "runAutoMatch",
  "bank_account_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 113</sub>

### saveFintsConfig

FinTS-Zugangsdaten für ein Bankkonto speichern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_account_id` | int | Bankkonto-ID |
| `fints_url` | string | FinTS-Server URL |
| `fints_bank_code` | string | BLZ |
| `fints_username` | string | Online-Banking Benutzername |
| `fints_tan_mode` | string | TAN-Verfahren (optional) |
| `sync_from_date` | string | Ab-Datum für Umsatzabruf (optional) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "saveFintsConfig",
  "bank_account_id": 1,
  "fints_url": "https://banking.sparkasse.de/fints30",
  "fints_bank_code": "70050000",
  "fints_username": "testuser"
}
```

<sub>Quelle: `backend/api/banking/banking.php`, Zeile 121</sub>

### saveMatchingRule

Zuordnungsregel speichern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `rule` | object | Regel-Daten |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "saveMatchingRule",
  "rule": {
    "rule_name": "Test",
    "action_type": "assign_customer",
    "match_remote_iban": "DE89370400440532013000"
  }
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1109</sub>

### searchTransferRecipient

Suche fuer das Empfaenger-Autocomplete im Ueberweisungs-Dialog.
Liefert Kunden UND Lieferanten gemischt — gefiltert nach Name oder Kunden-/
Lieferantennummer. Sortiert: exakte Name-Treffer zuerst, dann ILIKE.
Gibt IBAN/BIC/Bank/Bank-Code zurueck damit das Frontend Felder vorbefuellen
kann ohne zweiten Roundtrip.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (Name oder Nummer), min 2 Zeichen |
| `limit` | int | optional, default 20, max 50 |

**Nicht beschriebene Parameter:** `bic`, `city`, `country`, `email`, `iban`, `name`, `street`, `type`, `zipcode`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "searchTransferRecipient",
  "query": "Mus"
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 478</sub>

### sendCashbookEmail

Kassenbuch per E-Mail versenden — PDF, CSV und/oder DATEV-Paket als Anhang.

Der Empfänger wird firmenweit gemerkt (defaults_oserp), damit er beim
nächsten Monat vorbelegt ist. Übersteigen die Anhänge KASSE_MAIL_MAX_BYTES,
wird nicht gesendet, sondern die Größe gemeldet — außer `force` ist gesetzt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `cash_register_id` | int | Kassakonto-ID (= chart.id) |
| `from_date` | string | Von-Datum (optional) |
| `to_date` | string | Bis-Datum (optional) |
| `period_label` | string | Beschriftung des Zeitraums (optional) |
| `to` | string | Empfänger, mehrere mit Komma/Semikolon |
| `cc` | string | Kopie (optional) |
| `subject` | string | Betreff |
| `body` | string | Nachrichtentext (Klartext) |
| `attachments` | array | {"pdf": true, "csv": true, "datev": true} |
| `force` | bool | Größengrenze ignorieren |
| `employee_id` | int | Absender (Store) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "sendCashbookEmail",
  "cash_register_id": 1,
  "from_date": "2026-01-01",
  "to_date": "2026-01-31",
  "to": "steuerberater@example.com",
  "subject": "Kassenbuch Januar 2026",
  "body": "Anbei das Kassenbuch.",
  "attachments": {
    "pdf": true,
    "csv": true,
    "datev": true
  }
}
```

<sub>Quelle: `backend/api/banking/kasse_export.php`, Zeile 410</sub>

### sepaSanitizeText

Bereinigt Text für den eingeschränkten SEPA-Zeichensatz (EPC).
Erlaubt: a-z A-Z 0-9 / - ? : ( ) . , ' + und Leerzeichen. Deutsche Umlaute/ß
und gängige Akzente werden transliteriert, alle übrigen Zeichen (z. B. der
Unterstrich in "Hryshchenko_Inna", &, *) durch ein Leerzeichen ersetzt.
Verhindert Bank-Fehler 9010 ("Zeichen außerhalb SEPA-Range").

<sub>Quelle: `backend/api/banking/fints.php`, Zeile 372</sub>

### setStandingOrderStatus

Dauerauftrag pausieren / reaktivieren / beenden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |
| `status` | string | active\|paused\|ended |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "setStandingOrderStatus",
  "id": 1,
  "status": "paused"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 161</sub>

### setTransactionStatus

Bankumsatz als ignoriert markieren / zuruecksetzen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_id` | int | Bankumsatz-ID |
| `status` | string | Neuer Status: ignored\|unmatched |

**Nicht beschriebene Parameter:** `bank_account_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "setTransactionStatus",
  "transaction_id": 1,
  "status": "ignored"
}
```

<sub>Quelle: `backend/api/banking/transactions.php`, Zeile 397</sub>

### setTransferTemplateActive

Vorlage (de)aktivieren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |
| `active` | bool |  |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "setTransferTemplateActive",
  "id": 1,
  "active": false
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 200</sub>

### storeAccountingDocument

Beleg-Datei im Mandanten-Datenverzeichnis ablegen und in accounting_documents
erfassen. Gemeinsamer Kern für alle Stellen, die einen Beleg an eine Buchung
hängen (Bankmodul, Kasse, Eingangsrechnungen).

Dedupliziert über den SHA-256 der Datei: derselbe Beleg wird nur einmal
gespeichert, ein erneuter Upload liefert die bestehende ID zurück. Das ist
für die GoBD wichtig — ein Beleg, eine Ablage, keine Dubletten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | offene DB-Verbindung |
| `$filename` | string | Originaldateiname |
| `$mime` | string | MIME-Type |
| `$base64` | string | Dateiinhalt base64-kodiert |
| `$vendorId` | int\|null | optionaler Lieferantenbezug |

**Rückgabe:** array {ok:bool, document_id?:int, duplicate?:bool, error?:string}

<sub>Quelle: `backend/api/banking/banking_utils.php`, Zeile 767</sub>

### suggestExpenseAccount

Aufwandskonto + Steuersatz für einen Lieferanten vorschlagen.

Bisher blieb das Feld "Aufwandskonto" im Dialog "Als Eingangsrechnung buchen"
leer — es gab schlicht keine Vorbelegung. Die Reihenfolge:
  1. gelernte Regel aus accounting_account_rules (wird beim Buchen gepflegt)
  2. das zuletzt bei diesem Lieferanten benutzte Aufwandskonto
  3. der Hausstandard aus defaults_oserp.accounting_default_debit_account
Der Steuersatz kommt aus der letzten Eingangsrechnung des Lieferanten, sonst
aus defaults_oserp.accounting_default_tax_rate.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | Lieferant |

**Nicht beschriebene Parameter:** `bank_account_id`, `bank_transaction_id`, `debit_account`, `document`, `document_id`, `documents`, `expense_chart_id`, `invnumber`, `lines`, `notes`, `rate`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "suggestExpenseAccount",
  "vendor_id": 25942
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 541</sub>

### suggestSettlementMatch

Passende Abrechnungszeile zu einem nicht zuordbaren Bankumsatz vorschlagen.

Match-Kriterium: offene Zeile mit net = Bankbetrag (auf Cent gerundet),
Auszahlungsdatum nahe am Buchungsdatum (+/- 5 Tage bevorzugt). Liefert die
Zeile inkl. gemerkter Konten-Vorbelegung des Kreditors.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "suggestSettlementMatch",
  "bank_transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 440</sub>

### suggestTransactionContact

Lieferant bzw. Kunde zu einem Bankumsatz vorschlagen (für den Dialog
„Als Eingangsrechnung buchen", der direkt aus der Umsatzliste geöffnet wird).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `transaction_id` | int | Bankumsatz-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "suggestTransactionContact",
  "transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1303</sub>

### syncSumupPayouts

SumUp-Auszahlungen rund um einen Bankumsatz abrufen und als Abrechnung speichern.

Zeitfenster: Auszahlungsdatum = Bankdatum, zur Sicherheit 3 Tage davor bis
1 Tag danach. Bereits bekannte PIDs werden beim Speichern uebersprungen
(_settlementStore). Danach wird der passende Treffer wie bei
suggestSettlementMatch zurueckgegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz (SumUp-Gutschrift) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "syncSumupPayouts",
  "bank_transaction_id": 3181
}
```

<sub>Quelle: `backend/api/banking/sumup_payouts.php`, Zeile 30</sub>

### unbookCardSettlementLine

Settlement-Buchung rueckgaengig machen (Storno der acc_trans/gl-Eintraege).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `settlement_line_id` | int | Abrechnungszeile, deren Buchung storniert wird |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "unbookCardSettlementLine",
  "settlement_line_id": 1
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 1181</sub>

### unbookTransaction

Buchung eines Bankumsatzes rueckgaengig machen (Storno der acc_trans-Eintraege)

Loescht die acc_trans-Eintraege die durch die Banking-Buchung erzeugt wurden,
setzt ar.paid / ap.paid zurueck und stellt den Umsatz auf "unmatched".

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz-ID |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "unbookTransaction",
  "bank_transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 823</sub>

### unlinkBankTransactionDocument

Verknüpfung Beleg ↔ Bankumsatz lösen. Der Beleg selbst bleibt in der Ablage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |
| `document_id` | int | Beleg |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "unlinkBankTransactionDocument",
  "bank_transaction_id": 1,
  "document_id": 1
}
```

<sub>Quelle: `backend/api/banking/bank_documents.php`, Zeile 160</sub>

### unmatchTransaction

Zuordnung aufheben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz-ID |

**Nicht beschriebene Parameter:** `bank_account_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "unmatchTransaction",
  "bank_transaction_id": 1
}
```

<sub>Quelle: `backend/api/banking/matching.php`, Zeile 1026</sub>

### updateApFromBankTransaction

Eingangsrechnung, die aus einem Bankumsatz entstand, ändern: Lieferant,
Rechnungsnummer, Text und die Aufwandspositionen (Konto, Brutto, Steuersatz).
Die Zahlungsbeine bleiben; die Positionssumme muss dem bezahlten Betrag
entsprechen. Wie kivitendos AP.pm: Erstbuchungsbeine löschen und neu schreiben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz (gebucht gegen die Eingangsrechnung) |
| `ap_id` | int | Eingangsrechnung (optional, sonst aus dem Umsatz) |
| `lines` | array | Positionen [{expense_chart_id\|debit_account, gross, rate}] |
| `vendor_id` | int | Lieferant (optional) |
| `invnumber` | string | Rechnungsnummer (optional) |
| `notes` | string | Buchungstext (optional) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateApFromBankTransaction",
  "bank_transaction_id": 1,
  "lines": [
    {
      "debit_account": "5400",
      "gross": 167.02,
      "rate": 19
    },
    {
      "debit_account": "6436",
      "gross": 10,
      "rate": 0
    }
  ]
}
```

<sub>Quelle: `backend/api/banking/booking_detail.php`, Zeile 396</sub>

### updateCashTransaction

Manuelle Kassenbuchung ändern (Datum, Richtung, Betrag, Positionen, Text,
Belegnummer) — wie createCashTransaction, nur auf eine vorhandene gl.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `gl_id` | int | Buchung |
| `cash_register_id` | int | Kassenkonto (chart.id) |
| `transdate` | string | Buchungsdatum |
| `amount` | float | Bruttobetrag gesamt |
| `type` | string | income\|expense |
| `lines` | array | Positionen [{chart_id, gross, tax_id?}] |
| `description` | string | Buchungstext (optional) |
| `document_id` | int | zusätzlich verknüpfter Beleg (optional) |

**Nicht beschriebene Parameter:** `bank_account_id`, `bank_transaction_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateCashTransaction",
  "gl_id": 1,
  "cash_register_id": 1,
  "transdate": "2026-06-04",
  "amount": 50,
  "type": "expense",
  "lines": [
    {
      "chart_id": 1,
      "gross": 50
    }
  ],
  "description": "Büromaterial"
}
```

<sub>Quelle: `backend/api/banking/booking_detail.php`, Zeile 219</sub>

### updateChartBooking

Dialogbuchung eines Bankumsatzes ändern („Auf Konto buchen" nachträglich):
Konto(en), Steuer, Text. Der Bruttobetrag ist der Umsatzbetrag und bleibt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz (gebucht, Dialogbuchung) |
| `lines` | array | Positionen [{chart_id, gross, tax_id?}] |
| `bank_account_id` | int | Ziel-Bankkonto (Alternative: Umbuchung) |
| `description` | string | Buchungstext (optional) |

**Nicht beschriebene Parameter:** `ap_id`, `invnumber`, `notes`, `vendor_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateChartBooking",
  "bank_transaction_id": 1,
  "lines": [
    {
      "chart_id": 257,
      "gross": 10
    }
  ],
  "description": "Mahngebühr"
}
```

<sub>Quelle: `backend/api/banking/booking_detail.php`, Zeile 313</sub>

### updateRecipientBankDetails

Speichert IBAN/BIC dauerhaft am Kunden bzw. Lieferanten.
Aufgerufen vom Ueberweisungs-Dialog nach Absenden, wenn die IBAN am Kontakt
fehlt oder vom Nutzer geaendert wurde.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | 'customer' oder 'vendor' |
| `id` | int | Kontakt-ID |
| `iban` | string | Pflicht, wird MOD-97-validiert |
| `bic` | string | optional |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateRecipientBankDetails",
  "type": "vendor",
  "id": 1,
  "iban": "DE89370400440532013000",
  "bic": "COBADEFFXXX"
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 600</sub>

### updateSepaMandate

SEPA-Mandat aktualisieren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `creditor_bic`, `creditor_iban`, `creditor_id`, `creditor_name`, `first_collection`, `issued_date`, `mandate_reference`, `mandate_type`, `max_amount`, `note`, `purpose`, `revoked_date`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateSepaMandate",
  "id": 1,
  "mandate_reference": "REF-001",
  "creditor_name": "Strom AG",
  "issued_date": "2026-01-01"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 362</sub>

### updateStandingOrder

Dauerauftrag ändern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `amount`, `end_date`, `execution_day`, `frequency`, `note`, `purpose`, `remote_bic`, `remote_iban`, `remote_name`, `start_date`, `status`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateStandingOrder",
  "id": 1,
  "remote_name": "Max",
  "remote_iban": "DE89370400440532013000",
  "amount": 120,
  "purpose": "Miete April",
  "frequency": "monthly",
  "execution_day": 1,
  "start_date": "2026-05-01"
}
```

<sub>Quelle: `backend/api/banking/standing_orders.php`, Zeile 112</sub>

### updateTransferOrder

Ueberweisungsauftrag aktualisieren (nur Entwuerfe)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Auftrags-ID |
| `remote_iban` | string | Empfaenger-IBAN |
| `remote_bic` | string | Empfaenger-BIC (optional) |
| `remote_name` | string | Empfaengername |
| `amount` | float | Betrag |
| `purpose` | string | Verwendungszweck |
| `execution_date` | string | Ausfuehrungsdatum (optional) |

**Nicht beschriebene Parameter:** `engine`, `instant`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateTransferOrder",
  "id": 1,
  "remote_iban": "DE89370400440532013000",
  "remote_name": "Max Mustermann",
  "amount": 100,
  "purpose": "Rechnung 2024-001"
}
```

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 229</sub>

### updateTransferTemplate

Vorlage ändern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |

**Nicht beschriebene Parameter:** `active`, `amount`, `bank_account_id`, `group_id`, `name`, `purpose_template`, `remote_bic`, `remote_iban`, `remote_name`, `sort_order`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateTransferTemplate",
  "id": 1,
  "remote_name": "Max",
  "remote_iban": "DE89370400440532013000",
  "amount": 2600,
  "purpose_template": "Lohn {MM/JJJJ}"
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 162</sub>

### updateTransferTemplateGroup

Gruppe ändern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int |  |
| `name` | string |  |

**Nicht beschriebene Parameter:** `color`, `description`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "updateTransferTemplateGroup",
  "id": 1,
  "name": "Lohn Mai",
  "color": "success"
}
```

<sub>Quelle: `backend/api/banking/transfer_templates.php`, Zeile 52</sub>

### uploadBankTransactionDocuments

Einen oder mehrere Belege hochladen und direkt an den Bankumsatz hängen.

Jede Datei wird einzeln abgelegt (Duplikaterkennung über SHA-256 in
storeAccountingDocument). Scheitert eine Datei, gehen die anderen trotzdem
durch; die Fehler kommen gesammelt zurück. Antwort enthält gleich die
aktualisierte Belegliste, damit die Oberfläche nicht noch einmal fragen muss.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `bank_transaction_id` | int | Bankumsatz |
| `documents` | array | [{filename, mime_type, file_base64}, ...] |

**Nicht beschriebene Parameter:** `document_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "uploadBankTransactionDocuments",
  "bank_transaction_id": 1,
  "documents": [
    {
      "filename": "beleg.pdf",
      "mime_type": "application/pdf",
      "file_base64": ""
    }
  ]
}
```

<sub>Quelle: `backend/api/banking/bank_documents.php`, Zeile 103</sub>

### uploadCardSettlement

Kartenabrechnung hochladen: Datei beim Kreditor ablegen + Auszahlungszeilen speichern.

Die Zeilen werden im Frontend aus Excel/CSV/PDF normalisiert und als JSON
uebergeben. Datei-Dedup ueber SHA-256 (gleiche Datei wird nicht doppelt
gespeichert -&gt; kein erneuter Upload noetig).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `provider` | string | Name des Dienstleisters (z.B. 'Flatpay') |
| `vendor_id` | int | Kreditor-ID (Kartendienstleister) |
| `filename` | string | Original-Dateiname |
| `mime_type` | string | MIME-Typ der Datei |
| `file_base64` | string | Dateiinhalt base64-kodiert |
| `lines` | array | [{payout_date, period_from, period_to, gross, fee, net, reference?}, ...]<br>                                    reference = Auszahlungs-Kennung des Dienstleisters (z. B. SumUp "PID1283966"),<br>                                    steht im Verwendungszweck des Bankumsatzes |
| `currency` | string | Waehrung (Default EUR) |

Beispiel (`POST /api/banking/`):

```json
{
  "action": "uploadCardSettlement",
  "provider": "Flatpay",
  "vendor_id": 1,
  "filename": "flatpay.csv",
  "mime_type": "text/csv",
  "file_base64": "",
  "currency": "EUR",
  "lines": [
    {
      "payout_date": "2026-06-03",
      "period_from": "2026-06-02",
      "period_to": "2026-06-02",
      "gross": 1262.67,
      "fee": 8.21,
      "net": 1254.46
    }
  ]
}
```

<sub>Quelle: `backend/api/banking/settlements.php`, Zeile 155</sub>

### uploadCashDocument

Beleg für Kassenbuchung hochladen (in accounting_documents)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `filename` | string | Dateiname |
| `mime_type` | string | MIME-Typ |
| `file_base64` | string | Base64-kodierter Inhalt |

**Nicht beschriebene Parameter:** `document_id`, `gl_id`

Beispiel (`POST /api/banking/`):

```json
{
  "action": "uploadCashDocument",
  "filename": "beleg.pdf",
  "mime_type": "application/pdf",
  "file_base64": ""
}
```

<sub>Quelle: `backend/api/banking/kasse.php`, Zeile 1788</sub>

### validateExecutionDate

Validiert das execution_date — Sofort-Ueberweisungen duerfen keinen
Termin haben, terminierte muessen &gt;= heute und &lt;= +1 Jahr liegen.

**Nicht beschriebene Parameter:** `bank_account_id`, `status`

**Rückgabe:** true|string  true bei OK, sonst Fehlermeldung

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 10</sub>

### validateIbanMod97

Validiert eine IBAN nach Format, Laenderlaenge und MOD-97-Pruefsumme.
Spiegelt die Logik aus src/core/utils/iban.js — wenn das Frontend ueberbrueckt
wird (z.B. via API-Tester), schlaegt die Pruefung trotzdem.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$iban` | string | IBAN ohne Leerzeichen, gross |

**Nicht beschriebene Parameter:** `limit`, `query`

**Rückgabe:** bool true wenn gueltig

<sub>Quelle: `backend/api/banking/transfers.php`, Zeile 435</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`buildSepaCreditTransferPainXml`, `fintsPinDecrypt`, `fintsPinEncrypt`, `fintsPinKey`, `fintsSubmitTransferBatch`, `getSettlementAccounts`

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_bd_closedError` | Sperre für abgeschlossene Zeiträume (defaults.closedto). |
| `_bd_detail` | Kopf, Beine und Positionen einer Buchung (gl, ar oder ap) in einer Abfrage. |
| `_bookBankPaymentAgainstInvoice` | Bucht EINE Bankzahlung gegen einen bestehenden AR/AP-Beleg: schreibt die zwei |
| `_bt_amountSearchCondition` | Wandelt ein Suchwort in eine SQL-Bedingung auf bt.amount, sofern es wie ein |
| `_bt_contactSuggestion` | Kontakt (Lieferant bzw. Kunde) zu einem Bankumsatz erkennen — unabhängig |
| `_bt_parseAmount` | Zahl aus deutscher oder englischer Schreibweise lesen. |
| `_btDocumentsList` | Alle Belege zu einem Bankumsatz in einer Abfrage. |
| `_bu_datum` | Datum aus der Datenbank (YYYY-MM-DD) deutsch darstellen |
| `_buildGroupSuggestion` | Sammel-Vorschlag aus Beleg-Zeilen ({target_type, target_id, open_amount, ...}) bauen. |
| `_cb_linkCounterpart` | Gegenumsatz einer Umbuchung auf dem Zielkonto verknüpfen und als gebucht |
| `_cb_loadTransaction` | Bankumsatz mit Bankkonto und dessen Konto laden. |
| `_finalizeBankTransactionBooking` | Schlussschritt jeder Bankbuchung: Vor-Mapping entfernen, Umsatz als |
| `_gl_repost` | Dialogbuchung (gl) umbuchen: Kopf aktualisieren, alle Beine neu schreiben, |
| `_kasse_cashbookPdf` | Kassenbuch als PDF rendern — Aufbau und Spalten wie in Lexware. |
| `_kasse_cashbookReport` | Kassenbuch eines Zeitraums als Bericht: Kassenkopf, Anfangsbestand, alle |
| `_kasse_documentsEnabled` | Prüft, ob die optionalen Beleg-Tabellen in der aktuellen DB vorhanden sind. |
| `_kasse_hasLinkToken` | SQL-Ausdruck: Trägt der Link-Ausdruck $linkExpr den Token $token ('AR'/'AP')? |
| `_kasse_invalidClause` | Liefert eine WHERE-Bedingung, die ungültige Konten ausschliesst – aber nur, |
| `_kasse_loadRegister` | Ein Kassenkonto (chart-Zeile) anhand seiner chart.id laden. |
| `_kasse_periodLabel` | Beschriftung des Zeitraums für Ausdruck, Dateinamen und E-Mail. |
| `_kasse_resolveLineCharts` | Konten und Steuerschlüssel aller Positionen einer Kassenbuchung in einer |
| `_kasse_rowText` | Buchungstext einer Kassenbuchzeile: Beschreibung bzw. Rechnungsnummer, |
| `_kasseExport_belegnamen` | Belegdateinamen festlegen und in den Zeilen vermerken (document_file). |
| `_kasseExport_betrag` | Deutsches Zahlenformat für CSV: 1234,56 |
| `_kasseExport_context` | Gemeinsamer Einstieg: Kassenbuch-ID prüfen, Zeitraum lesen, Bericht laden. |
| `_kasseExport_csv` | Kassenbuch als CSV (Semikolon, UTF-8 mit BOM, deutsches Zahlenformat) — |
| `_kasseExport_dateiZeitraum` | Zeitraumteil für Dateinamen: 20260101-20260131, 2026 oder gesamt |
| `_kasseExport_datevBookings` | Kassenbuchzeilen in die Form des DATEV-Generators bringen. |
| `_kasseExport_zip` | Export-Paket als ZIP-Datei im Temp-Verzeichnis bauen. |
| `_settlement_parse_de_amount` | Deutschen Geldbetrag ("1.498,26" / "-9,74") in float wandeln. |
| `_settlement_subset_sum` | Teilmengen-Suche (Subset-Sum) in Cent: Subsets, deren Summe == target. |
| `_settlementBookingPlan` | Buchungsplan einer Kartenabrechnungszeile ermitteln — gemeinsamer Kern von |
| `_settlementHasTransactionsColumn` | Gibt es die Spalte payment_settlement_lines.transactions schon? Sie kommt mit |
| `_settlementReplaceableBankLeg` | SQL-Bedingung: Bankbein einer Rechnungszahlung, das die Kartenabrechnung |
| `_settlementStore` | Abrechnungskopf + Auszahlungszeilen speichern — gemeinsamer Kern von |
| `_subsetSumUnique` | Subset-Sum in Cent: liefert die Belege, deren offene Betraege (Gutschriften |
| `_sumupBackfillTransactions` | Einzelzahlungen einer Alt-Zeile (ohne transactions) per API nachladen und |
| `_sumupPayoutLines` | Auszahlungs-Datensaetze der API je PID zu Abrechnungszeilen buendeln. |
| `_sumupTransactionDetails` | Zeitstempel + Beschreibung der Kartenzahlungen eines Zeitraums |

Ohne Beschreibung: `_callClaudeForForecast`, `_kasse_availableBalance`, `_settlementManualPayment`
