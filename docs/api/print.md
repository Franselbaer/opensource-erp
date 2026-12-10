<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul print

Endpunkt: `POST /api/print/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

49 Funktionen: 49 Aktionen (47 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`belegeFuerSammeldruck`](#belegefuersammeldruck) | Loest die Belegliste fuer Sammeldruck/Sammel-PDF auf. |
| [`buildCardReceipts`](#buildcardreceipts) | Bereitet die gespeicherten SumUp-Kundenbelege (sumup_checkouts.receipt) fuer |
| [`buildFilename`](#buildfilename) | Baut einen sinnvollen PDF-Dateinamen |
| [`buildGiroCodePng`](#buildgirocodepng) | Erzeugt den GiroCode/EPC-QR (EPC069-12) fuer eine Rechnung als PNG. |
| [`createTemplateSet`](#createtemplateset) | Erstellt ein neues Template-Set durch Kopie eines Master-Sets |
| [`defectClassLegend`](#defectclasslegend) | Legende der im Beleg vorkommenden Mängelklassen, z. B. „GM = geringer Mangel, EM = erheblicher Mangel“ |
| [`designerDocumentTypes`](#designerdocumenttypes) | Belegarten des Drucks mit Vorlagendatei und Zustand im Set |
| [`designerFileKind`](#designerfilekind) | Ordnet eine Vorlagendatei einer Art zu |
| [`designerListImages`](#designerlistimages) | Liste der Bilder eines Vorlagensatzes (bis zwei Ebenen tief) |
| [`designerNewestDocumentId`](#designernewestdocumentid) | Neuester Beleg einer Belegart (für Vorschauen ohne Belegangabe) |
| [`designerOutputPdf`](#designeroutputpdf) | Gibt ein gerendertes Vorschau-PDF aus: binaer, als Base64 oder als gerasterte Seiten |
| [`designerRemoveDir`](#designerremovedir) | Loescht ein Arbeitsverzeichnis rekursiv (Symlinks werden nicht verfolgt) |
| [`designerResolveSet`](#designerresolveset) | Löst den Vorlagensatz auf und sagt, ob der Editor hineinschreiben darf |
| [`designerTexPath`](#designertexpath) | Prueft einen relativen Dateipfad im Vorlagensatz (nur .tex/.sty, kein Verzeichniswechsel) |
| [`detectTemplate`](#detecttemplate) | Erkennt automatisch das passende Template basierend auf Dokumenttyp |
| [`druckerVorlagenSuffix`](#druckervorlagensuffix) | Liest den template_code eines Druckers (Datei-Suffix fuer Vorlagenvarianten). |
| [`druckVermerken`](#druckvermerken) | Vermerkt den Druck von Belegen in kivitendos status-Tabelle (printed = true, |
| [`generateBatchPdf`](#generatebatchpdf) | Erzeugt aus mehreren Belegen EIN zusammengefuehrtes PDF (pdfunite) und gibt es aus. |
| [`generatePDF`](#generatepdf) | Generiert ein PDF aus einer Faktura |
| [`getTemplateDesigner`](#gettemplatedesigner) | Lädt alles, was der Vorlageneditor zum Start braucht |
| [`getTemplateDesignImage`](#gettemplatedesignimage) | Liefert ein Bild des Vorlagensatzes für die Anzeige im Editor |
| [`getTemplateDesignVersion`](#gettemplatedesignversion) | Liefert das Design-JSON einer älteren Version zum Zurückholen |
| [`getTemplateDir`](#gettemplatedir) | Gibt das Template-Verzeichnis fuer ein Set zurueck |
| [`getTemplateFile`](#gettemplatefile) | Liest eine Vorlagendatei samt der darin definierten \newcommand-Werte |
| [`getTemplateFiles`](#gettemplatefiles) | Listet die Vorlagendateien (.tex, .sty) eines Vorlagensatzes |
| [`getTemplateList`](#gettemplatelist) | Gibt die Liste verfuegbarer Template-Sets zurueck |
| [`getTemplateSet`](#gettemplateset) | Liest das konfigurierte Template-Set aus der defaults Tabelle |
| [`isLxCarsEnabled`](#islxcarsenabled) | Prüft ob die Erweiterung lxcars aktiviert ist |
| [`loadPrintData`](#loadprintdata) | Laedt alle Druckdaten fuer ein Dokument und mappt sie auf Template-Variablen |
| [`maintenancePrintRows`](#maintenanceprintrows) | Zeilen „Wartungsstand“ für den Druck aus den Fahrzeugspalten des Belegs (wartung_* aus loadPrintData). |
| [`mapFormname`](#mapformname) | Mappt internen fakturaType auf Kivitendo formname |
| [`mergeEmployeeContact`](#mergeemployeecontact) | Ergaenzt Name, Telefon und E-Mail eines aktiven Mitarbeiters aus auth.user_config. |
| [`previewTemplateDesign`](#previewtemplatedesign) | Rendert ein Design mit echten Belegdaten als PDF (ohne zu speichern) |
| [`previewTemplateFile`](#previewtemplatefile) | Rendert eine (auch ungespeicherte) Vorlagendatei mit echten Belegdaten als PDF |
| [`printBatchToPrinter`](#printbatchtoprinter) | Druckt mehrere Belege als EINEN Druckauftrag (zusammengefuehrtes PDF). |
| [`printToPrinter`](#printtoprinter) | Generiert PDF und sendet es an einen Drucker |
| [`readTemplateBankData`](#readtemplatebankdata) | Liest IBAN/BIC/Kontoinhaber aus der euro_account.tex des aktiven identpath im Set. |
| [`recursiveCopy`](#recursivecopy) | Hilfsfunktion: Rekursives Kopieren eines Verzeichnisses |
| [`removeTemplateDesign`](#removetemplatedesign) | Entfernt das Design einer Belegart und stellt die letzte Sicherung wieder her |
| [`renderDocumentPdfFile`](#renderdocumentpdffile) | Rendert ein einzelnes Dokument zu einer PDF-Datei (ohne Cleanup). |
| [`resolveTemplateDir`](#resolvetemplatedir) | Loest einen Template-Pfad zu einem Verzeichnis auf |
| [`sammelPdfErzeugen`](#sammelpdferzeugen) | Rendert mehrere Belege und fuegt sie per pdfunite zu EINEM PDF zusammen. |
| [`saveTemplateDesigns`](#savetemplatedesigns) | Speichert Designs und schreibt die Vorlagendateien in den Vorlagensatz |
| [`saveTemplateFile`](#savetemplatefile) | Speichert eine Vorlagendatei; der bisherige Stand wird als .bak-&lt;Zeit&gt; gesichert |
| [`saveTemplateSet`](#savetemplateset) | Speichert das aktive Template-Set in den Firmen-Defaults |
| [`scanTemplateSets`](#scantemplatesets) | Scannt die Vorlagensaetze (User-Kopien, Master-Sets, Symlinks) |
| [`uploadTemplateDesignImage`](#uploadtemplatedesignimage) | Legt ein Bild (Logo, Briefpapier) im Vorlagensatz ab |

## Einzelbeschreibungen

### belegeFuerSammeldruck

Loest die Belegliste fuer Sammeldruck/Sammel-PDF auf.

Zwei Wege: entweder eine explizite Liste `documents` [{id, fakturaType}]
(Auswahl in der Trefferliste) oder `type` + `where` wie bei searchDocuments
(z. B. "alle Rechnungen des Monats"). Im zweiten Fall ermittelt eine einzige
Abfrage die IDs samt Druck-Belegart, chronologisch sortiert — so wie der
Steuerberater den Stapel haben will.

**Nicht beschriebene Parameter:** `documents`, `type`, `where`

**Rückgabe:** array Liste von ['id' =&gt; int, 'fakturaType' =&gt; string]

<sub>Quelle: `backend/api/print/print.php`, Zeile 526</sub>

### buildCardReceipts

Bereitet die gespeicherten SumUp-Kundenbelege (sumup_checkouts.receipt) fuer
die Belegseite der Rechnungsvorlage auf: Zeitstempel in lokale Zeit, Betraege
im Druckformat, Kartendarstellung "girocard **** 1434".

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$json` | string\|null | json_agg der receipt-Spalten |
| `$fmt` | callable | Zahlenformatierer des Print-Backends |

**Rückgabe:** array Liste von Belegen mit einheitlichen Schluesseln

<sub>Quelle: `backend/api/print/print.php`, Zeile 1795</sub>

### buildFilename

Baut einen sinnvollen PDF-Dateinamen

<sub>Quelle: `backend/api/print/print.php`, Zeile 1914</sub>

### buildGiroCodePng

Erzeugt den GiroCode/EPC-QR (EPC069-12) fuer eine Rechnung als PNG.

Banking-Apps scannen den QR und uebernehmen Empfaenger, IBAN, BIC, Betrag und
Verwendungszweck fuer eine SEPA-Ueberweisung. Bankdaten kommen aus der
euro_account.tex des Template-Sets (dort liegt die Firmen-IBAN), der Betrag aus
dem Beleg (epc_amount, Punkt-Dezimal).

**Rückgabe:** string|null PNG-Bytes, oder null (kein QR bei falschem Belegtyp/fehlenden Daten)

<sub>Quelle: `backend/api/print/print.php`, Zeile 407</sub>

### createTemplateSet

Erstellt ein neues Template-Set durch Kopie eines Master-Sets

Kopiert templates-default/{masterSet}/ nach templates/{newName}/
und setzt defaults.templates auf den neuen Namen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `masterSet` | string | Name des Master-Sets (RB, marei, mersiha, rev-odt) |
| `newName` | string | Name des neuen Sets (nur a-z, A-Z, 0-9, _ und -) |

Beispiel (`POST /api/print/`):

```json
{
  "action": "createTemplateSet",
  "masterSet": "RB",
  "newName": "Testvorlage"
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 208</sub>

### defectClassLegend

Legende der im Beleg vorkommenden Mängelklassen, z. B. „GM = geringer Mangel, EM = erheblicher Mangel“

<sub>Quelle: `backend/api/print/print.php`, Zeile 1882</sub>

### designerDocumentTypes

Belegarten des Drucks mit Vorlagendatei und Zustand im Set

**Nicht beschriebene Parameter:** `documentType`, `sampleDocumentId`, `templateSet`

**Rückgabe:** array [{key, file, label, exists, designed, handmade, kfzOverride}]

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 77</sub>

### designerFileKind

Ordnet eine Vorlagendatei einer Art zu

**Nicht beschriebene Parameter:** `templateSet`

**Rückgabe:** array [kind, documentType|null]

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 570</sub>

### designerListImages

Liste der Bilder eines Vorlagensatzes (bis zwei Ebenen tief)

**Rückgabe:** array [{path, size, width, height}]

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 50</sub>

### designerNewestDocumentId

Neuester Beleg einer Belegart (für Vorschauen ohne Belegangabe)

**Nicht beschriebene Parameter:** `path`, `templateSet`

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 792</sub>

### designerOutputPdf

Gibt ein gerendertes Vorschau-PDF aus: binaer, als Base64 oder als gerasterte Seiten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdfPath` | string | Pfad der fertigen PDF (Arbeitsordner der Engine) |
| `$engine` | LaTeXTemplateEngine | Engine zum Aufraeumen |
| `$data` | array | Anfrage ('content-type' = application/pdf, 'format' = png) |
| `$documentId` | int | Beleg der Vorschau |

**Nicht beschriebene Parameter:** `format`

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 524</sub>

### designerRemoveDir

Loescht ein Arbeitsverzeichnis rekursiv (Symlinks werden nicht verfolgt)

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 779</sub>

### designerResolveSet

Löst den Vorlagensatz auf und sagt, ob der Editor hineinschreiben darf

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$templateSet` | string | Set-Name oder Kivitendo-Pfad ('templates/firma') |

**Rückgabe:** array ['set' =&gt; normalisierter Name, 'dir' =&gt; Verzeichnis, 'writable' =&gt; bool, 'master' =&gt; bool]

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 30</sub>

### designerTexPath

Prueft einen relativen Dateipfad im Vorlagensatz (nur .tex/.sty, kein Verzeichniswechsel)

**Rückgabe:** string|null bereinigter Pfad oder null

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 558</sub>

### detectTemplate

Erkennt automatisch das passende Template basierend auf Dokumenttyp

Mappt interne fakturaType-Bezeichnungen auf Kivitendo-kompatible Dateinamen.

<sub>Quelle: `backend/api/print/print.php`, Zeile 937</sub>

### druckerVorlagenSuffix

Liest den template_code eines Druckers (Datei-Suffix fuer Vorlagenvarianten).

**Nicht beschriebene Parameter:** `documents`, `filename`, `printerId`, `type`, `where`

<sub>Quelle: `backend/api/print/print.php`, Zeile 634</sub>

### druckVermerken

Vermerkt den Druck von Belegen in kivitendos status-Tabelle (printed = true,
eine Zeile je Druck, itime = Zeitpunkt). getFakturaData liest die Zeilen als
Kanal 'print' ins Versandprotokoll (sent_log) — ein gedruckter Beleg gilt in
der Maske nicht mehr als „Noch nicht versendet“.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$documents` | array | Liste von ['id', 'fakturaType'] |

<sub>Quelle: `backend/api/print/print.php`, Zeile 985</sub>

### generateBatchPdf

Erzeugt aus mehreren Belegen EIN zusammengefuehrtes PDF (pdfunite) und gibt es aus.

Belege entweder als Liste `documents` [{id, fakturaType}] oder per Suchfilter
`type` + `where` (wie searchDocuments, z. B. alle Rechnungen eines Monats).
Antwort als PDF-Stream (content-type=application/pdf) oder Base64-JSON.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `documents` | array | Liste von {id, fakturaType} (optional) |
| `type` | string | Belegart der Suche, wenn keine Liste (optional) |
| `where` | array | Suchfilter wie bei searchDocuments (optional) |
| `printerId` | int | Optional: Drucker, dessen template_code die Vorlagenvariante bestimmt |
| `filename` | string | Optionaler Dateiname fuer die Ausgabe |

**Nicht beschriebene Parameter:** `templateSet`

Beispiel (`POST /api/print/`):

```json
{
  "action": "generateBatchPdf",
  "documents": [
    {
      "id": 1,
      "fakturaType": "invoice"
    }
  ],
  "content-type": "application/pdf"
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 655</sub>

### generatePDF

Generiert ein PDF aus einer Faktura

Gibt Raw-PDF-Binary zurueck wenn content-type: application/pdf gesetzt ist,
sonst Base64 im JSON-Payload.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int | ID des Belegs |
| `fakturaType` | string | Belegart, siehe PRINT_TEMPLATE_MAP |
| `templateSet` | string | Optional: Vorlagen-Set, sonst aus defaults.templates |
| `templateName` | string | Optional: Vorlagendatei, sonst automatisch erkannt |
| `printerId` | int | Optional: Drucker, dessen template_code als Datei-Suffix dient |
| `content-type` | string | Optional: 'application/pdf' fuer Binaerausgabe |

Beispiel (`POST /api/print/`):

```json
{
  "action": "generatePDF",
  "fakturaID": 1,
  "fakturaType": "invoice"
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 302</sub>

### getTemplateDesigner

Lädt alles, was der Vorlageneditor zum Start braucht

Eine Abfrage liefert die aktuellen Designs und Versionen des Sets sowie je
Belegart die neuesten Belege für die Vorschau. Dazu kommen Dateisystem-
Informationen (Vorlagensätze, Bilder, Zustand der Vorlagendateien) und die
Beispieldaten eines Belegs über die vorhandene Druckdatenstrecke
(loadPrintData) — damit zeigt der Editor dieselben Felder und Werte, die
später auch im PDF stehen.

Firmendaten (defaults, defaults_oserp, bank_accounts) kommen nicht mit:
sie liegen bereits im Frontend-Store (company_config).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz, Standard: aktives Set aus defaults.templates |
| `documentType` | string | Belegart für die Beispieldaten, Standard: invoice |
| `sampleDocumentId` | int | Optional: bestimmter Beleg für die Beispieldaten |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/print/`):

```json
{
  "action": "getTemplateDesigner",
  "documentType": "invoice"
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 118</sub>

### getTemplateDesignImage

Liefert ein Bild des Vorlagensatzes für die Anzeige im Editor

PDF-Logos werden mit pdftoppm zu PNG gerastert, damit der Browser sie zeigt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz |
| `path` | string | Relativer Pfad innerhalb des Sets |

**Nicht beschriebene Parameter:** `dataUrl`, `filename`

Beispiel (`POST /api/print/`):

```json
{
  "action": "getTemplateDesignImage",
  "templateSet": "Standard",
  "path": "firma/briefkopf.png"
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 823</sub>

### getTemplateDesignVersion

Liefert das Design-JSON einer älteren Version zum Zurückholen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Version (print_template_designs.id) |

**Nicht beschriebene Parameter:** `alsoKfz`, `designs`, `templateSet`

Beispiel (`POST /api/print/`):

```json
{
  "action": "getTemplateDesignVersion",
  "id": 1
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 257</sub>

### getTemplateDir

Gibt das Template-Verzeichnis fuer ein Set zurueck

Nutzt resolveTemplateDir() fuer die Aufloesung.

<sub>Quelle: `backend/api/print/print.php`, Zeile 109</sub>

### getTemplateFile

Liest eine Vorlagendatei samt der darin definierten \newcommand-Werte

Die Werte (z. B. \firma, \strasse, \iban in ident.tex/euro_account.tex)
zeigt der Editor als Formular — so lassen sich Firmendaten pflegen, ohne
LaTeX zu lesen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz |
| `path` | string | Relativer Pfad, z. B. firma/ident.tex |

**Nicht beschriebene Parameter:** `content`

Beispiel (`POST /api/print/`):

```json
{
  "action": "getTemplateFile",
  "templateSet": "Standard",
  "path": "firma/ident.tex"
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 626</sub>

### getTemplateFiles

Listet die Vorlagendateien (.tex, .sty) eines Vorlagensatzes

Jede Datei mit Art (Belegvorlage, Firmendaten, Sprache, Einstellungen,
Sonstiges), Belegart und dem Hinweis, ob sie vom Editor erzeugt wurde.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz |

**Nicht beschriebene Parameter:** `path`

Beispiel (`POST /api/print/`):

```json
{
  "action": "getTemplateFiles",
  "templateSet": "Standard"
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 591</sub>

### getTemplateList

Gibt die Liste verfuegbarer Template-Sets zurueck

Scannt templates/ nach User-Kopien und templates-default/ nach Master-Sets.
Gibt Set-NAMEN zurueck, keine einzelnen .tex-Dateien.

Beispiel (`POST /api/print/`):

```json
{
  "action": "getTemplateList"
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 125</sub>

### getTemplateSet

Liest das konfigurierte Template-Set aus der defaults Tabelle

Liest defaults.templates (Kivitendo-kompatibel), validiert ob
das Verzeichnis existiert. Fallback auf 'Standard' Symlink.

**Rückgabe:** string Template-Set Name (z.B. 'Autoprofis', 'Standard')

<sub>Quelle: `backend/api/print/print.php`, Zeile 47</sub>

### isLxCarsEnabled

Prüft ob die Erweiterung lxcars aktiviert ist

<sub>Quelle: `backend/api/print/print.php`, Zeile 928</sub>

### loadPrintData

Laedt alle Druckdaten fuer ein Dokument und mappt sie auf Template-Variablen

**Rückgabe:** array|false ['variables' =&gt; [...], 'arrays' =&gt; [...]]

<sub>Quelle: `backend/api/print/print.php`, Zeile 1049</sub>

### maintenancePrintRows

Zeilen „Wartungsstand“ für den Druck aus den Fahrzeugspalten des Belegs (wartung_* aus loadPrintData).

**Rückgabe:** array [['label' =&gt; 'Bremsflüssigkeit', 'wert' =&gt; '01/2027', 'status' =&gt; 'fällig'|'bald fällig'|'', 'farbe' =&gt; 'warnrot'|'black'], …]

<sub>Quelle: `backend/api/print/print.php`, Zeile 1853</sub>

### mapFormname

Mappt internen fakturaType auf Kivitendo formname

<sub>Quelle: `backend/api/print/print.php`, Zeile 1007</sub>

### mergeEmployeeContact

Ergaenzt Name, Telefon und E-Mail eines aktiven Mitarbeiters aus auth.user_config.
Aktive Benutzer pflegen diese Daten in der Auth-Datenbank; die deleted_*-Spalten
der employee-Tabelle werden erst beim Loeschen des Mitarbeiters gefuellt.
Erwartet in $row die Schluessel {prefix}login und {prefix}deleted; leere Werte aus
der Auth-Datenbank ueberschreiben nichts.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$row` | array | Datensatz mit {prefix}login, {prefix}deleted, {prefix}name/tel/email |
| `$prefix` | string | Schluessel-Praefix, z. B. 'employee_' |

**Rückgabe:** array Datensatz mit ergaenzten Kontaktdaten

<sub>Quelle: `backend/api/print/print.php`, Zeile 1022</sub>

### previewTemplateDesign

Rendert ein Design mit echten Belegdaten als PDF (ohne zu speichern)

Nutzt dieselbe Engine wie der Druck: Design -&gt; .tex -&gt; Platzhalter -&gt;
latexmk. Bei Fehlern kommt das LaTeX-Protokoll und der erzeugte Quelltext
zurück, damit sich die Ursache im Editor zeigen lässt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz (für Bilder und Ressourcen) |
| `documentType` | string | Belegart |
| `design` | array | Design-JSON |
| `documentId` | int | Optional: Beleg für die Vorschau, sonst der neueste |
| `format` | string | Optional: 'png' liefert die Seiten gerastert (Browser ohne PDF-Anzeige, Tablets) |
| `content-type` | string | Optional: 'application/pdf' für Binärausgabe |

Beispiel (`POST /api/print/`):

```json
{
  "action": "previewTemplateDesign",
  "templateSet": "Standard",
  "documentType": "invoice",
  "design": {
    "page": {},
    "blocks": [],
    "body": {
      "sections": []
    }
  }
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 451</sub>

### previewTemplateFile

Rendert eine (auch ungespeicherte) Vorlagendatei mit echten Belegdaten als PDF

Der Vorlagensatz wird in einen Arbeitsordner kopiert, die bearbeitete Datei
dort ersetzt — so wirken Aenderungen an insettings.tex oder ident.tex sofort,
ohne den Satz anzufassen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz |
| `path` | string | Bearbeitete Datei (relativ) |
| `content` | string | Ihr aktueller Inhalt |
| `documentType` | string | Belegart (Standard: aus dem Dateinamen, sonst invoice) |
| `documentId` | int | Optional: Beleg, sonst der neueste |
| `format` | string | Optional: 'png' |
| `content-type` | string | Optional: 'application/pdf' |

Beispiel (`POST /api/print/`):

```json
{
  "action": "previewTemplateFile",
  "templateSet": "Standard",
  "path": "invoice.tex",
  "content": "",
  "documentType": "invoice"
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 715</sub>

### printBatchToPrinter

Druckt mehrere Belege als EINEN Druckauftrag (zusammengefuehrtes PDF).

Belegauswahl wie bei generateBatchPdf (Liste oder Suchfilter). Setzt bei
Auftraegen mit LxCars das gedruckt-Flag fuer alle gedruckten Belege.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `documents` | array | Liste von {id, fakturaType} (optional) |
| `type` | string | Belegart der Suche, wenn keine Liste (optional) |
| `where` | array | Suchfilter wie bei searchDocuments (optional) |
| `printerId` | int | ID des Druckers aus der printers-Tabelle |
| `templateSet` | string | Optional: Vorlagen-Set, sonst aus defaults.templates |

**Nicht beschriebene Parameter:** `copies`, `fakturaID`, `fakturaType`, `templateName`

Beispiel (`POST /api/print/`):

```json
{
  "action": "printBatchToPrinter",
  "documents": [
    {
      "id": 1,
      "fakturaType": "invoice"
    }
  ],
  "printerId": 1
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 704</sub>

### printToPrinter

Generiert PDF und sendet es an einen Drucker

Setzt oe_ext.gedruckt = true nach erfolgreichem Druck (nur Auftraege mit LxCars).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int | ID des Belegs |
| `fakturaType` | string | Belegart, siehe PRINT_TEMPLATE_MAP |
| `printerId` | int | ID des Druckers aus der printers-Tabelle |
| `templateSet` | string | Optional: Vorlagen-Set, sonst aus defaults.templates |
| `templateName` | string | Optional: Vorlagendatei, sonst automatisch erkannt |
| `copies` | int | Optional: Anzahl Exemplare (1-10, Standard 1) |

Beispiel (`POST /api/print/`):

```json
{
  "action": "printToPrinter",
  "fakturaID": 1,
  "fakturaType": "invoice",
  "printerId": 1,
  "copies": 1
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 781</sub>

### readTemplateBankData

Liest IBAN/BIC/Kontoinhaber aus der euro_account.tex des aktiven identpath im Set.

<sub>Quelle: `backend/api/print/print.php`, Zeile 441</sub>

### recursiveCopy

Hilfsfunktion: Rekursives Kopieren eines Verzeichnisses

Kopiert alle Dateien und Unterverzeichnisse. Symlinks werden
als regulaere Dateien kopiert (wie Kivitendos dircopy).

**Nicht beschriebene Parameter:** `fakturaID`, `fakturaType`, `printerId`, `templateName`, `templateSet`

<sub>Quelle: `backend/api/print/print.php`, Zeile 261</sub>

### removeTemplateDesign

Entfernt das Design einer Belegart und stellt die letzte Sicherung wieder her

Löscht alle Versionen der Belegart im Set und ersetzt die erzeugte
.tex-Datei durch die neueste .tex.bak-Sicherung, falls es eine gibt.
Gibt es keine, bleibt die erzeugte Datei stehen — ohne Vorlage wäre die
Belegart nicht mehr druckbar.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz |
| `documentType` | string | Belegart |

**Nicht beschriebene Parameter:** `design`, `documentId`, `format`

Beispiel (`POST /api/print/`):

```json
{
  "action": "removeTemplateDesign",
  "templateSet": "templates/firma",
  "documentType": "invoice"
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 406</sub>

### renderDocumentPdfFile

Rendert ein einzelnes Dokument zu einer PDF-Datei (ohne Cleanup).

Hilfsfunktion fuer den Sammeldruck (sammelPdfErzeugen). Gibt die Engine
mit zurueck, damit der Aufrufer das Temp-Verzeichnis spaeter aufraeumen kann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$templateSuffix` | string | template_code des Druckers (Vorlagenvariante), '' = keine |

**Rückgabe:** array|false ['path' =&gt; &lt;pdfPath&gt;, 'filename' =&gt; &lt;name&gt;, 'engine' =&gt; LaTeXTemplateEngine]

<sub>Quelle: `backend/api/print/print.php`, Zeile 468</sub>

### resolveTemplateDir

Loest einen Template-Pfad zu einem Verzeichnis auf

Unterstuetzt Kivitendo-Stil (z.B. 'templates/oserp') und
einfache Namen (z.B. 'RB' fuer Master-Sets).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$templateSet` | string | Relativer Pfad oder Name |

**Rückgabe:** string|false Absoluter Verzeichnispfad oder false

<sub>Quelle: `backend/api/print/print.php`, Zeile 77</sub>

### sammelPdfErzeugen

Rendert mehrere Belege und fuegt sie per pdfunite zu EINEM PDF zusammen.

Jeder Beleg wird einzeln archiviert (Belegablage). Ein einzelner Beleg
braucht kein Merge. Bei vielen Belegen kann das dauern, daher ohne Zeitlimit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$documents` | array | Liste von ['id', 'fakturaType'] |
| `$templateSet` | string\|null | Vorlagen-Set oder null (defaults.templates) |
| `$templateSuffix` | string | template_code des Druckers (Vorlagenvariante) |

**Rückgabe:** array ['content' =&gt; string|null, 'errors' =&gt; string[], 'count' =&gt; int, 'error_code' =&gt; string|null]

<sub>Quelle: `backend/api/print/print.php`, Zeile 571</sub>

### saveTemplateDesigns

Speichert Designs und schreibt die Vorlagendateien in den Vorlagensatz

Mehrere Belegarten in einem Aufruf (z. B. "Alle speichern"). Eine Abfrage
legt je Belegart eine neue Version an, setzt die bisherige zurück und
behält die letzten 20 Versionen. Danach entsteht aus jedem Design die
.tex-Datei. Eine handgeschriebene Vorlage wird vor dem ersten Überschreiben
als .tex.bak-&lt;Zeitstempel&gt; gesichert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz (muss unter templates/ liegen) |
| `designs` | array | Liste von {documentType, design} |
| `alsoKfz` | bool | Auftragsdesign zusätzlich als kfz_order.tex schreiben (LxCars) |

**Nicht beschriebene Parameter:** `documentType`

Beispiel (`POST /api/print/`):

```json
{
  "action": "saveTemplateDesigns",
  "templateSet": "templates/firma",
  "designs": [
    {
      "documentType": "invoice",
      "design": {
        "page": {},
        "blocks": [],
        "body": {
          "sections": []
        }
      }
    }
  ]
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 286</sub>

### saveTemplateFile

Speichert eine Vorlagendatei; der bisherige Stand wird als .bak-&lt;Zeit&gt; gesichert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz (schreibbar) |
| `path` | string | Relativer Pfad |
| `content` | string | Neuer Inhalt |

**Nicht beschriebene Parameter:** `documentId`, `documentType`, `format`

Beispiel (`POST /api/print/`):

```json
{
  "action": "saveTemplateFile",
  "templateSet": "templates/firma",
  "path": "firma/ident.tex",
  "content": "..."
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 665</sub>

### saveTemplateSet

Speichert das aktive Template-Set in den Firmen-Defaults

Im Gegensatz zum generischen saveDefaults wird hier geprueft, ob das
Verzeichnis wirklich existiert — verhindert einen toten Vorlagen-Pfad.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Set-Name ('Standard') oder Kivitendo-Pfad ('templates/oserp') |

Beispiel (`POST /api/print/`):

```json
{
  "action": "saveTemplateSet",
  "templateSet": "Standard"
}
```

<sub>Quelle: `backend/api/print/print.php`, Zeile 904</sub>

### scanTemplateSets

Scannt die Vorlagensaetze (User-Kopien, Master-Sets, Symlinks)

Gemeinsame Grundlage fuer getTemplateList() und den Vorlageneditor.

**Nicht beschriebene Parameter:** `masterSet`, `newName`

**Rückgabe:** array ['activeSet' =&gt; string, 'templateSets' =&gt; [...], 'masterSets' =&gt; [...]]

<sub>Quelle: `backend/api/print/print.php`, Zeile 137</sub>

### uploadTemplateDesignImage

Legt ein Bild (Logo, Briefpapier) im Vorlagensatz ab

Speichert unter images/ des Sets. Der Dateityp wird am Inhalt geprüft, der
Name auf sichere Zeichen beschränkt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `templateSet` | string | Vorlagensatz (schreibbar) |
| `filename` | string | Gewünschter Dateiname |
| `dataUrl` | string | Bild als data:-URL (PNG, JPEG oder PDF) |

Beispiel (`POST /api/print/`):

```json
{
  "action": "uploadTemplateDesignImage",
  "templateSet": "templates/firma",
  "filename": "logo.png",
  "dataUrl": "data:image/png;base64,..."
}
```

<sub>Quelle: `backend/api/print/template_designer.php`, Zeile 869</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`formatDate`, `formatRepairTime`
