<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul hr

Endpunkt: `POST /api/hr/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

58 Funktionen: 53 Aktionen (53 beschrieben) und 5 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`approveVacationRequest`](#approvevacationrequest) | Genehmigt einen Urlaubsantrag |
| [`buildLohnsteuerTable`](#buildlohnsteuertable) | Baut die Lohnsteuertabelle fuer ein Jahr lokal (PAP-Algorithmus, kein Internet). |
| [`calculatePayrollTaxes`](#calculatepayrolltaxes) | Berechnet Lohnsteuer + Soli fuer alle Positionen eines Lohnlaufs automatisch. |
| [`createPayrollRun`](#createpayrollrun) | Erstellt einen neuen Lohnabrechnungslauf und befuellt ihn mit Mitarbeiterdaten |
| [`deletePayrollRun`](#deletepayrollrun) | Loescht einen Lohnabrechnungslauf (nur im Status draft) |
| [`deletePersonnelDocument`](#deletepersonneldocument) | Löscht ein Dokument aus der Personalakte (Zeile und Datei). |
| [`deletePersonnelTemplate`](#deletepersonneltemplate) | Firmenvorlage löschen. War sie die angepasste Fassung einer mitgelieferten |
| [`deleteVacationRequest`](#deletevacationrequest) | Loescht einen Urlaubsantrag (nur wenn pending oder als eigener Antrag) |
| [`finalizePayrollRun`](#finalizepayrollrun) | Finalisiert einen Lohnabrechnungslauf (Status: draft -&gt; final) |
| [`getHrDashboard`](#gethrdashboard) | Laedt HR-Dashboard: aktive Mitarbeiter, laufende Abrechnungen, offene Urlaubsantraege |
| [`getLohnsteuerTable`](#getlohnsteuertable) | Gibt die Lohnsteuertabelle fuer ein Jahr zurueck (alle SK, gefiltert) |
| [`getLohnsteuerTableStatus`](#getlohnsteuertablestatus) | Gibt Status und Vorschau der Lohnsteuertabelle zurueck |
| [`getPayrollRun`](#getpayrollrun) | Laedt einen einzelnen Lohnabrechnungslauf mit allen Positionen |
| [`getPayrollRuns`](#getpayrollruns) | Laedt alle Lohnabrechnungslaeufe mit Zusammenfassung |
| [`getPersonnelDocument`](#getpersonneldocument) | Streamt ein Dokument der Personalakte (binär), per GET im neuen Tab nutzbar. |
| [`getPersonnelDocumentsPdf`](#getpersonneldocumentspdf) | Mehrere PDF-Dokumente der Personalakte als ein PDF — zum Drucken in einem |
| [`getPersonnelExport`](#getpersonnelexport) | Stammdaten aller Mitarbeiter als Tabelle — für die Übergabe an Lohnbüro |
| [`getPersonnelFile`](#getpersonnelfile) | Personalakte eines Mitarbeiters: Stammdaten (Personalfragebogen) und |
| [`getPersonnelLetterDraft`](#getpersonnelletterdraft) | Entwurf eines Personalschreibens: Vorlage mit eingesetzten Stammdaten des |
| [`getPersonnelLetterPdf`](#getpersonnelletterpdf) | Vorschau eines Personalschreibens als PDF (wird nicht gespeichert). |
| [`getPersonnelMasterSheetPdf`](#getpersonnelmastersheetpdf) | Personalstammblatt als PDF: alle Stammdaten samt Vergütung, Steuer und |
| [`getPersonnelOverview`](#getpersonneloverview) | Personalübersicht: Mitarbeiter mit Kennzahlen ihrer Akte, anstehende |
| [`getPersonnelPlaceholders`](#getpersonnelplaceholders) | Liste der Bausteine für den Vorlageneditor (Schlüssel in der Reihenfolge |
| [`getPersonnelQuestionnairePdf`](#getpersonnelquestionnairepdf) | Personalfragebogen als PDF — ausgefüllt mit den gespeicherten Angaben oder |
| [`getSalarySettings`](#getsalarysettings) | Laedt Gehaltseinstellungen aller aktiven Mitarbeiter |
| [`getVacationOverview`](#getvacationoverview) | Laedt die Urlaubsübersicht fuer ein Jahr: mit Personalverwaltung alle |
| [`hirePersonnelEmployee`](#hirepersonnelemployee) | Mitarbeiter einstellen: legt in einem Zug den Mitarbeiter, seine |
| [`hrActorLogin`](#hractorlogin) | Anmeldename des Aufrufers. Bewusst aus der Sitzung und nicht aus |
| [`hrDocumentSelectSql`](#hrdocumentselectsql) | SQL für die Dokumentzeilen der Personalakte (Alias x = hr_documents) |
| [`hrFillPlaceholders`](#hrfillplaceholders) | Bausteine ersetzen — als Baustein des Editors |
| [`hrInsertDocument`](#hrinsertdocument) | Dokumentzeile anlegen; liefert sie so, wie die Akte sie anzeigt. |
| [`hrIsManager`](#hrismanager) | Darf der Aufrufer Personal verwalten? Recht hr_management oder Systemadministrator. |
| [`hrIsSystemAdmin`](#hrissystemadmin) | Ist der Aufrufer Systemadministrator? (Nur er ändert genehmigte Urlaubsanträge, |
| [`hrLetterRenderPdf`](#hrletterrenderpdf) | Personalschreiben als PDF rendern (Vorlage hr_document.tex im Vorlagensatz |
| [`hrLetterValues`](#hrlettervalues) | Werte für die Bausteine eines Personalschreibens: Mitarbeiter (Stammdaten, |
| [`hrManagementPermit`](#hrmanagementpermit) | Verlangt die Personalverwaltung (Recht hr_management oder Systemadministrator). |
| [`hrPersonnelDir`](#hrpersonneldir) | Ordner der Personalakte eines Mitarbeiters; legt ihn bei Bedarf an und |
| [`hrPersonnelPermit`](#hrpersonnelpermit) | Recht für die Personalverwaltung (hr_management, siehe hr.php). |
| [`hrSaveData`](#hrsavedata) | Stammdaten eines Mitarbeiters schreiben. Geschrieben werden nur die |
| [`hrSessionEmployeeId`](#hrsessionemployeeid) | Mitarbeiter-ID des angemeldeten Benutzers (0, wenn es zum Login keinen |
| [`hrStoreFile`](#hrstorefile) | Legt eine Datei im Aktenordner ab — entweder ein hochgeladenes Original |
| [`previewLohnsteuer`](#previewlohnsteuer) | Berechnet eine Schnell-Vorschau (ohne DB) fuer gegebene Parameter |
| [`rejectVacationRequest`](#rejectvacationrequest) | Lehnt einen Urlaubsantrag ab |
| [`savePersonnelData`](#savepersonneldata) | Stammdaten speichern (anlegen oder ändern). Nur die übergebenen Felder |
| [`savePersonnelLetter`](#savepersonnelletter) | Personalschreiben erzeugen und in der Personalakte ablegen: das PDF als |
| [`savePersonnelStaff`](#savepersonnelstaff) | Legt fest, ob ein Benutzerkonto ein Mitarbeiter ist. Konten ohne |
| [`savePersonnelTemplate`](#savepersonneltemplate) | Vorlage anlegen oder ändern. Wird eine mitgelieferte Vorlage geändert |
| [`saveSalarySettings`](#savesalarysettings) | Speichert Gehaltseinstellungen eines Mitarbeiters (INSERT oder UPDATE) |
| [`saveVacationEntitlement`](#savevacationentitlement) | Speichert oder aktualisiert den Jahresurlaubsanspruch eines Mitarbeiters |
| [`saveVacationRequest`](#savevacationrequest) | Speichert einen Urlaubsantrag mit einem oder mehreren Zeiträumen (neu oder Aktualisierung) |
| [`updatePayrollItem`](#updatepayrollitem) | Aktualisiert eine einzelne Lohnposition (editierbare Felder) |
| [`updatePersonnelDocument`](#updatepersonneldocument) | Ändert Ablagefach, Bezeichnung, Datum, Jahr und Bemerkung eines Dokuments. |
| [`uploadPersonnelDocument`](#uploadpersonneldocument) | Lädt ein Dokument in die Personalakte (multipart/form-data, Feld „file"). |

## Einzelbeschreibungen

### approveVacationRequest

Genehmigt einen Urlaubsantrag

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Antrag-ID |
| `employee_id` | int | Genehmigender Mitarbeiter |

**Nicht beschriebene Parameter:** `rejection_reason`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "approveVacationRequest",
  "id": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 797</sub>

### buildLohnsteuerTable

Baut die Lohnsteuertabelle fuer ein Jahr lokal (PAP-Algorithmus, kein Internet).
Berechnet SK 1-6 fuer Brutto 0 bis 20.000 EUR in 50-EUR-Stufen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Steuerjahr (default: aktuelles Jahr) |
| `employee_id` | int | Ausfuehrender Mitarbeiter |
| `step` | int | Schrittweite in EUR (default: 50) |
| `max_brutto` | int | Obergrenze in EUR (default: 20000) |

**Nicht beschriebene Parameter:** `steuerklasse`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "buildLohnsteuerTable",
  "year": 2025,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/hr/lohnsteuer.api.php`, Zeile 60</sub>

### calculatePayrollTaxes

Berechnet Lohnsteuer + Soli fuer alle Positionen eines Lohnlaufs automatisch.
Nutzt den PAP-Algorithmus mit den gespeicherten Gehaltseinstellungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `run_id` | int | Lohnlauf-ID |
| `kirchensteuer` | bool | Kirchensteuer berechnen (default: false) |
| `year` | int | Steuerjahr (default: aktuelles Jahr) |

**Nicht beschriebene Parameter:** `brutto_monat`, `kv_prozent`, `pv_prozent`, `rv_prozent`, `steuerklasse`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "calculatePayrollTaxes",
  "run_id": 1
}
```

<sub>Quelle: `backend/api/hr/lohnsteuer.api.php`, Zeile 186</sub>

### createPayrollRun

Erstellt einen neuen Lohnabrechnungslauf und befuellt ihn mit Mitarbeiterdaten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr |
| `month` | int | Monat (1-12) |
| `employee_id` | int | Ersteller |
| `notes` | string | Notizen (optional) |

**Nicht beschriebene Parameter:** `av_ag`, `av_an`, `brutto`, `id`, `kirchensteuer`, `kv_ag`, `kv_an`, `lohnsteuer`, `pv_ag`, `pv_an`, `rv_ag`, `rv_an`, `solidaritaetszuschlag`, `sonstige_abzuege`, `sonstige_zulagen`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "createPayrollRun",
  "year": 2024,
  "month": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 354</sub>

### deletePayrollRun

Loescht einen Lohnabrechnungslauf (nur im Status draft)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Run-ID |

**Nicht beschriebene Parameter:** `year`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "deletePayrollRun",
  "id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 538</sub>

### deletePersonnelDocument

Löscht ein Dokument aus der Personalakte (Zeile und Datei).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Dokument |

**Nicht beschriebene Parameter:** `download`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "deletePersonnelDocument",
  "id": 1
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 665</sub>

### deletePersonnelTemplate

Firmenvorlage löschen. War sie die angepasste Fassung einer mitgelieferten
Vorlage, gilt danach wieder das Original.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Vorlage |

**Nicht beschriebene Parameter:** `employee_id`, `is_staff`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "deletePersonnelTemplate",
  "id": 1
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 830</sub>

### deleteVacationRequest

Loescht einen Urlaubsantrag (nur wenn pending oder als eigener Antrag)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Antrag-ID |
| `employee_id` | int | Anfragender Mitarbeiter (fuer Berechtigungspruefung) |

**Nicht beschriebene Parameter:** `days_total`, `year`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "deleteVacationRequest",
  "id": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 856</sub>

### finalizePayrollRun

Finalisiert einen Lohnabrechnungslauf (Status: draft -&gt; final)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Run-ID |
| `employee_id` | int | Finalisierender Mitarbeiter |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "finalizePayrollRun",
  "id": 1,
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 512</sub>

### getHrDashboard

Laedt HR-Dashboard: aktive Mitarbeiter, laufende Abrechnungen, offene Urlaubsantraege

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Eingeloggter Mitarbeiter |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getHrDashboard",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 75</sub>

### getLohnsteuerTable

Gibt die Lohnsteuertabelle fuer ein Jahr zurueck (alle SK, gefiltert)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Steuerjahr |
| `steuerklasse` | int | Nur diese SK (optional) |

**Nicht beschriebene Parameter:** `kirchensteuer`, `run_id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getLohnsteuerTable",
  "year": 2025,
  "steuerklasse": 1
}
```

<sub>Quelle: `backend/api/hr/lohnsteuer.api.php`, Zeile 144</sub>

### getLohnsteuerTableStatus

Gibt Status und Vorschau der Lohnsteuertabelle zurueck

**Nicht beschriebene Parameter:** `employee_id`, `max_brutto`, `step`, `year`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getLohnsteuerTableStatus"
}
```

<sub>Quelle: `backend/api/hr/lohnsteuer.api.php`, Zeile 14</sub>

### getPayrollRun

Laedt einen einzelnen Lohnabrechnungslauf mit allen Positionen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Run-ID |

**Nicht beschriebene Parameter:** `employee_id`, `month`, `notes`, `year`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPayrollRun",
  "id": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 291</sub>

### getPayrollRuns

Laedt alle Lohnabrechnungslaeufe mit Zusammenfassung

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPayrollRuns"
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 250</sub>

### getPersonnelDocument

Streamt ein Dokument der Personalakte (binär), per GET im neuen Tab nutzbar.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Dokument |
| `download` | int | 1 = als Download statt Anzeige |

**Nicht beschriebene Parameter:** `ids`, `questionnaire_employee_id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelDocument",
  "id": 1
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 684</sub>

### getPersonnelDocumentsPdf

Mehrere PDF-Dokumente der Personalakte als ein PDF — zum Drucken in einem
Rutsch (z. B. alle Unterlagen einer Einstellung). Reihenfolge wie übergeben;
Dokumente, die kein PDF sind, werden übersprungen. Auf Wunsch hängt der
vorausgefüllte Personalfragebogen eines Mitarbeiters an — er wird nicht
abgelegt, der Mitarbeiter ergänzt und unterschreibt ihn erst.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | array | Dokumente (hr_documents.id) |
| `questionnaire_employee_id` | int | Fragebogen dieses Mitarbeiters anhängen (optional) |

**Nicht beschriebene Parameter:** `body`, `category`, `default_key`, `description`, `employment_types`, `fields`, `hiring`, `id`, `name`, `receipt`, `signature_mode`, `subject`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelDocumentsPdf",
  "ids": [
    1,
    2
  ],
  "questionnaire_employee_id": 0
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 719</sub>

### getPersonnelExport

Stammdaten aller Mitarbeiter als Tabelle — für die Übergabe an Lohnbüro
oder Steuerberater (die Oberfläche macht daraus eine CSV-Datei).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `include_inactive` | bool | Auch ausgeschiedene Mitarbeiter |

**Nicht beschriebene Parameter:** `blank`, `employee_id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelExport",
  "include_inactive": false
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 450</sub>

### getPersonnelFile

Personalakte eines Mitarbeiters: Stammdaten (Personalfragebogen) und
Dokumente. Ohne gespeicherten Fragebogen kommen Vor- und Nachname als
Vorschlag aus dem Benutzernamen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelFile",
  "employee_id": 861
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 267</sub>

### getPersonnelLetterDraft

Entwurf eines Personalschreibens: Vorlage mit eingesetzten Stammdaten des
Mitarbeiters und den Eingabefeldern der Vorlage. Die Oberfläche zeigt die
Felder als Formular und setzt die Eingaben in den Text ein.

Vorgabewerte der Felder, die mit „=" beginnen, verweisen auf eine
Stammdaten-Angabe (raw in hrLetterValues) und kommen aufgelöst zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |
| `template_id` | int | Firmenvorlage (optional) |
| `default_key` | string | Mitgelieferte Vorlage (optional) |
| `receipt_date` | string | Zugang der Kündigung (YYYY-MM-DD, optional) — Grundlage der Kündigungsfrist |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelLetterDraft",
  "employee_id": 861,
  "default_key": "warning_late"
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 1088</sub>

### getPersonnelLetterPdf

Vorschau eines Personalschreibens als PDF (wird nicht gespeichert).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |
| `letter` | array | subject, body, date, signature_mode, receipt |

**Nicht beschriebene Parameter:** `apply`, `category`, `title`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelLetterPdf",
  "employee_id": 861,
  "letter": {
    "subject": "Abmahnung",
    "body": "<p>Sehr geehrter Herr Mustermann,</p><p>…</p>",
    "signature_mode": "letter",
    "receipt": true
  }
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 1204</sub>

### getPersonnelMasterSheetPdf

Personalstammblatt als PDF: alle Stammdaten samt Vergütung, Steuer und
Sozialversicherung auf einem Blatt — für die Akte und für das Lohnbüro.
Mit file = true wird das Blatt zusätzlich in der Personalakte abgelegt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |
| `file` | bool | In der Personalakte ablegen |

**Nicht beschriebene Parameter:** `category`, `doc_date`, `doc_year`, `notes`, `title`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelMasterSheetPdf",
  "employee_id": 861,
  "file": false
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 500</sub>

### getPersonnelOverview

Personalübersicht: Mitarbeiter mit Kennzahlen ihrer Akte, anstehende
Termine (Probezeit, Befristung, Austritt, Geburtstag, Jubiläum),
Ablagefächer, Vorlagen und Vorschlagswerte für eine Einstellung — alles in
einer Abfrage.

Mitarbeiter ist, wer sich anmelden kann oder über die Personalverwaltung
eingestellt wurde (Stammdaten vorhanden).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `include_inactive` | bool | Auch ausgeschiedene (gelöschte) Mitarbeiter |

**Nicht beschriebene Parameter:** `employee_id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelOverview",
  "include_inactive": false
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 139</sub>

### getPersonnelPlaceholders

Liste der Bausteine für den Vorlageneditor (Schlüssel in der Reihenfolge
von hrLetterValues).

**Nicht beschriebene Parameter:** `default_key`, `employee_id`, `receipt_date`, `template_id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelPlaceholders"
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 1068</sub>

### getPersonnelQuestionnairePdf

Personalfragebogen als PDF — ausgefüllt mit den gespeicherten Angaben oder
leer zum Ausfüllen von Hand (neuer Mitarbeiter).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter (bei blank optional) |
| `blank` | bool | Leeres Formular |

**Nicht beschriebene Parameter:** `file`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getPersonnelQuestionnairePdf",
  "employee_id": 861,
  "blank": false
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 478</sub>

### getSalarySettings

Laedt Gehaltseinstellungen aller aktiven Mitarbeiter

**Nicht beschriebene Parameter:** `av_prozent`, `av_prozent_ag`, `brutto`, `employee_id`, `kv_prozent`, `kv_prozent_ag`, `notes`, `pv_prozent`, `pv_prozent_ag`, `rv_prozent`, `rv_prozent_ag`, `steuerklasse`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getSalarySettings"
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 144</sub>

### getVacationOverview

Laedt die Urlaubsübersicht fuer ein Jahr: mit Personalverwaltung alle
Mitarbeiter, sonst nur der angemeldete Mitarbeiter selbst

Ein Antrag gehört zu jedem Jahr, das seine Zeiträume berühren. Die genommenen
Tage zählen je Zeitraum im Jahr seines ersten Tages. Ausstehende Anträge
kommen unabhängig vom Jahr — sonst bliebe ein Antrag für das Folgejahr
unsichtbar, bis jemand das Jahr umstellt.
work_days: Arbeitstage Mo–So aus der Regelarbeitszeit (hr_work_hours), ohne
Eintrag Mo–Fr; daraus schlägt die Maske die Urlaubstage je Zeitraum vor.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `year` | int | Jahr (optional, Standard: aktuelles Jahr) |

**Nicht beschriebene Parameter:** `employee_id`, `id`, `notes`, `periods`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "getVacationOverview",
  "year": 2024
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 580</sub>

### hirePersonnelEmployee

Mitarbeiter einstellen: legt in einem Zug den Mitarbeiter, seine
Stammdaten, das Gehalt und den Urlaubsanspruch an.

Der Mitarbeiter bekommt einen Anmeldenamen (vorname.nachname), aber kein
Benutzerkonto. Dadurch erscheint er sofort in Lohnabrechnung und
Urlaubsplanung; legt der Administrator später einen Benutzer mit diesem
Anmeldenamen an, gehört er automatisch zu dieser Akte.

Urlaub: Im Eintrittsjahr ein Zwölftel je vollem Beschäftigungsmonat
(§ 5 BUrlG), auf halbe Tage aufgerundet; im Folgejahr der volle Anspruch.
Ohne Angabe einer Personalnummer wird die nächste freie vergeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `data` | array | Stammdaten (first_name, last_name, entry_date, job_title, …) |
| `brutto` | number | Monatliches Bruttogehalt (optional) |
| `steuerklasse` | int | Steuerklasse 1–6 (optional) |

**Nicht beschriebene Parameter:** `include_inactive`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "hirePersonnelEmployee",
  "data": {
    "salutation": "mr",
    "first_name": "Max",
    "last_name": "Mustermann",
    "entry_date": "2027-01-01",
    "job_title": "Kfz-Mechatroniker",
    "employment_type": "full_time",
    "weekly_hours": 40,
    "vacation_days": 28
  },
  "brutto": 3200,
  "steuerklasse": 1
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 377</sub>

### hrActorLogin

Anmeldename des Aufrufers. Bewusst aus der Sitzung und nicht aus
employee_id der Anfrage: dort steht in diesem Modul der Mitarbeiter, dessen
Akte bearbeitet wird.

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 87</sub>

### hrDocumentSelectSql

SQL für die Dokumentzeilen der Personalakte (Alias x = hr_documents)

**Nicht beschriebene Parameter:** `include_inactive`

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 114</sub>

### hrFillPlaceholders

Bausteine ersetzen — als Baustein des Editors
(&lt;span data-placeholder="key"&gt;Bezeichnung&lt;/span&gt;) und als &lt;%key%&gt;.

Fehlt die Angabe in den Stammdaten, bleibt [Bezeichnung] stehen, damit die
Lücke vor dem Drucken auffällt (Ausnahme: HR_OPTIONAL_PLACEHOLDERS).
Bausteine aus $keep (Eingabefelder der Vorlage) bleiben unverändert — sie
füllt die Oberfläche. Alle übrigen unbekannten Bausteine entfallen.

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 1043</sub>

### hrInsertDocument

Dokumentzeile anlegen; liefert sie so, wie die Akte sie anzeigt.

**Nicht beschriebene Parameter:** `category`, `doc_date`, `doc_year`, `id`, `notes`, `title`

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 609</sub>

### hrIsManager

Darf der Aufrufer Personal verwalten? Recht hr_management oder Systemadministrator.

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 25</sub>

### hrIsSystemAdmin

Ist der Aufrufer Systemadministrator? (Nur er ändert genehmigte Urlaubsanträge,
ohne dass sie wieder auf „ausstehend" fallen.)

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 40</sub>

### hrLetterRenderPdf

Personalschreiben als PDF rendern (Vorlage hr_document.tex im Vorlagensatz
der Firma, sonst die Master-Vorlage).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$letter` | array | subject, body, date, signature_mode, receipt |
| `$preview` | bool | Aufdruck VORSCHAU |

**Nicht beschriebene Parameter:** `employee_id`, `letter`

**Rückgabe:** string PDF-Inhalt

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 1142</sub>

### hrLetterValues

Werte für die Bausteine eines Personalschreibens: Mitarbeiter (Stammdaten,
sonst Benutzername), Vergütung, Urlaub, Kündigungsfrist, Firma,
Unterzeichner. Anrede, Namen, Datums- und Zahlenformat entstehen in SQL.

values: fertige Texte für den Druck (Schlüssel = Baustein).
raw:    dieselben Angaben maschinenlesbar (ISO-Datum, Zahl) — Vorgabewerte
        der Eingabefelder einer Vorlage ("default": "=notice_end").

Ohne Mitarbeiter (id 0) kommen alle Schlüssel leer zurück: die Liste der
Bausteine für den Vorlageneditor.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$employeeId` | int | Mitarbeiter |
| `$receipt` | string | Zugang der Kündigung (YYYY-MM-DD), Grundlage der Kündigungsfrist; leer = heute |

**Rückgabe:** array ['values' =&gt; [...], 'raw' =&gt; [...], 'template_set' =&gt; ...]

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 893</sub>

### hrManagementPermit

Verlangt die Personalverwaltung (Recht hr_management oder Systemadministrator).

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 16</sub>

### hrPersonnelDir

Ordner der Personalakte eines Mitarbeiters; legt ihn bei Bedarf an und
sperrt das Oberverzeichnis gegen direkten Abruf über den Webserver.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$employeeId` | int | Mitarbeiter |
| `$create` | bool | Ordner anlegen |

**Rückgabe:** string Absoluter Pfad

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 101</sub>

### hrPersonnelPermit

Recht für die Personalverwaltung (hr_management, siehe hr.php).

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 78</sub>

### hrSaveData

Stammdaten eines Mitarbeiters schreiben. Geschrieben werden nur die
übergebenen Felder — so kann die Oberfläche auch eine einzelne Angabe
nachtragen (Anschrift im Schreiben-Dialog, Austrittsdatum nach einer
Kündigung), ohne den Rest zu überschreiben. Die Feldliste steht in
HR_DATA_FIELDS; leere Angaben werden als NULL gespeichert.

**Nicht beschriebene Parameter:** `data`, `employee_id`

**Rückgabe:** array Die gespeicherte Zeile

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 309</sub>

### hrSessionEmployeeId

Mitarbeiter-ID des angemeldeten Benutzers (0, wenn es zum Login keinen
Mitarbeiter gibt).

**Nicht beschriebene Parameter:** `employee_id`

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 54</sub>

### hrStoreFile

Legt eine Datei im Aktenordner ab — entweder ein hochgeladenes Original
($uploadTmp) oder erzeugten Inhalt ($content). Der Name bekommt einen
Zeitstempel, damit nichts überschrieben wird.

**Rückgabe:** string Dateiname im Aktenordner

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 588</sub>

### previewLohnsteuer

Berechnet eine Schnell-Vorschau (ohne DB) fuer gegebene Parameter

| Parameter | Typ | Beschreibung |
|---|---|---|
| `brutto_monat` | float | Bruttogehalt |
| `steuerklasse` | int | Steuerklasse 1-6 |
| `rv_prozent` | float | RV AN-Anteil % (optional) |
| `kv_prozent` | float | KV AN-Anteil % (optional) |
| `pv_prozent` | float | PV AN-Anteil % (optional) |
| `year` | int | Steuerjahr (optional) |

**Nicht beschriebene Parameter:** `kirchensteuer`, `kist_satz`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "previewLohnsteuer",
  "brutto_monat": 3500,
  "steuerklasse": 1
}
```

<sub>Quelle: `backend/api/hr/lohnsteuer.api.php`, Zeile 276</sub>

### rejectVacationRequest

Lehnt einen Urlaubsantrag ab

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Antrag-ID |
| `employee_id` | int | Ablehnender Mitarbeiter |
| `rejection_reason` | string | Ablehnungsgrund (optional) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "rejectVacationRequest",
  "id": 1,
  "employee_id": 1,
  "rejection_reason": "Urlaubssperre"
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 826</sub>

### savePersonnelData

Stammdaten speichern (anlegen oder ändern). Nur die übergebenen Felder
werden geschrieben, siehe hrSaveData().

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |
| `data` | array | Felder der Stammdaten |

**Nicht beschriebene Parameter:** `brutto`, `steuerklasse`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "savePersonnelData",
  "employee_id": 861,
  "data": {
    "first_name": "Max",
    "last_name": "Mustermann",
    "birth_date": "1985-04-12",
    "tax_id": "12345678901"
  }
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 350</sub>

### savePersonnelLetter

Personalschreiben erzeugen und in der Personalakte ablegen: das PDF als
Datei, Betreff und Text in der Dokumentzeile (für spätere Nachvollziehbarkeit).

Mit apply übernimmt das Schreiben Angaben in die Stammdaten — eine Vorlage
kennzeichnet solche Eingabefelder mit „sets" (z. B. das Beendigungsdatum
einer Kündigung als Austrittsdatum).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |
| `category` | string | Ablagefach |
| `title` | string | Bezeichnung in der Akte |
| `letter` | array | subject, body, date, signature_mode, receipt |
| `apply` | array | Stammdaten, die mitgeschrieben werden (optional) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "savePersonnelLetter",
  "employee_id": 861,
  "category": "warning",
  "title": "Abmahnung",
  "letter": {
    "subject": "Abmahnung",
    "body": "<p>…</p>",
    "date": "2026-11-17",
    "signature_mode": "letter",
    "receipt": true
  }
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 1227</sub>

### savePersonnelStaff

Legt fest, ob ein Benutzerkonto ein Mitarbeiter ist. Konten ohne
Arbeitsverhältnis (Wandanzeige, Werkstatt-Tablet …) verschwinden aus
Personalakten, Lohn und Urlaub; ihre Daten bleiben erhalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Benutzerkonto |
| `is_staff` | bool | true = Mitarbeiter, false = kein Mitarbeiter |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "savePersonnelStaff",
  "employee_id": 861,
  "is_staff": false
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 845</sub>

### savePersonnelTemplate

Vorlage anlegen oder ändern. Wird eine mitgelieferte Vorlage geändert
(default_key ohne id), entsteht eine Firmenfassung, die sie überschreibt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Vorhandene Firmenvorlage (optional) |
| `default_key` | string | Schlüssel der mitgelieferten Vorlage (optional) |
| `category` | string | Ablagefach, in dem das Schreiben landet |
| `name` | string | Anzeigename |
| `description` | string | Wofür die Vorlage gedacht ist (optional) |
| `subject` | string | Betreff |
| `body` | string | Text (HTML mit Bausteinen) |
| `signature_mode` | string | letter \| contract \| certificate |
| `receipt` | bool | Empfangsbestätigung anfügen |
| `fields` | array | Eingabefelder [{key, label, type, required, default, hint, options, text, if, sets, context}] |
| `hiring` | bool | Beim Einstellen anbieten |
| `employment_types` | string | Beschäftigungsarten, für die sie vorgewählt ist (kommagetrennt) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "savePersonnelTemplate",
  "category": "warning",
  "name": "Abmahnung Rauchverbot",
  "subject": "Abmahnung",
  "body": "<p>Sehr geehrte …</p>",
  "signature_mode": "letter",
  "receipt": true,
  "fields": [
    {
      "key": "incident_date",
      "label": "Datum des Vorfalls",
      "type": "date",
      "required": true
    }
  ]
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 788</sub>

### saveSalarySettings

Speichert Gehaltseinstellungen eines Mitarbeiters (INSERT oder UPDATE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter-ID |
| `brutto` | float | Bruttogehalt |
| `steuerklasse` | int | Steuerklasse 1-6 |
| `kv_prozent` | float | KV AN-Anteil % |
| `pv_prozent` | float | PV AN-Anteil % |
| `rv_prozent` | float | RV AN-Anteil % |
| `av_prozent` | float | AV AN-Anteil % |
| `kv_prozent_ag` | float | KV AG-Anteil % |
| `pv_prozent_ag` | float | PV AG-Anteil % |
| `rv_prozent_ag` | float | RV AG-Anteil % |
| `av_prozent_ag` | float | AV AG-Anteil % |
| `notes` | string | Notizen (optional) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "saveSalarySettings",
  "employee_id": 1,
  "brutto": 3500,
  "steuerklasse": 1
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 195</sub>

### saveVacationEntitlement

Speichert oder aktualisiert den Jahresurlaubsanspruch eines Mitarbeiters

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter-ID |
| `year` | int | Jahr |
| `days_total` | float | Urlaubsanspruch in Tagen |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "saveVacationEntitlement",
  "employee_id": 1,
  "year": 2024,
  "days_total": 30
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 887</sub>

### saveVacationRequest

Speichert einen Urlaubsantrag mit einem oder mehreren Zeiträumen (neu oder Aktualisierung)

Antragskopf und Zeiträume entstehen in einer Abfrage; der Kopf trägt die
Gesamtspanne und die Summe der Tage. Beim Aktualisieren werden die Zeiträume
ersetzt und der Antrag steht wieder auf „ausstehend" — außer ein
Systemadministrator ändert einen genehmigten Antrag: der bleibt genehmigt
(Genehmiger und Zeitpunkt bleiben erhalten, der Kalender zieht nach).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter-ID |
| `periods` | array | Zeiträume: [{date_from, date_to, days}] (Datum YYYY-MM-DD) |
| `notes` | string | Notizen (optional) |
| `id` | int | Antrag-ID (nur bei Update) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "saveVacationRequest",
  "employee_id": 1,
  "periods": [
    {
      "date_from": "2024-07-01",
      "date_to": "2024-07-03",
      "days": 3
    },
    {
      "date_from": "2024-07-08",
      "date_to": "2024-07-10",
      "days": 3
    }
  ]
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 700</sub>

### updatePayrollItem

Aktualisiert eine einzelne Lohnposition (editierbare Felder)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Item-ID |
| `brutto` | float | Bruttogehalt |
| `kv_an` | float | KV AN-Betrag |
| `pv_an` | float | PV AN-Betrag |
| `rv_an` | float | RV AN-Betrag |
| `av_an` | float | AV AN-Betrag |
| `kv_ag` | float | KV AG-Betrag |
| `pv_ag` | float | PV AG-Betrag |
| `rv_ag` | float | RV AG-Betrag |
| `av_ag` | float | AV AG-Betrag |
| `lohnsteuer` | float | Lohnsteuer |
| `kirchensteuer` | float | Kirchensteuer |
| `solidaritaetszuschlag` | float | Solidaritaetszuschlag |
| `sonstige_abzuege` | float | Sonstige Abzuege |
| `sonstige_zulagen` | float | Sonstige Zulagen |
| `notes` | string | Notizen |

**Nicht beschriebene Parameter:** `employee_id`

Beispiel (`POST /api/hr/`):

```json
{
  "action": "updatePayrollItem",
  "id": 1,
  "brutto": 3500,
  "lohnsteuer": 450
}
```

<sub>Quelle: `backend/api/hr/hr.php`, Zeile 460</sub>

### updatePersonnelDocument

Ändert Ablagefach, Bezeichnung, Datum, Jahr und Bemerkung eines Dokuments.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Dokument |
| `category` | string | Ablagefach |
| `title` | string | Bezeichnung |
| `doc_date` | string | Datum (YYYY-MM-DD, optional) |
| `doc_year` | int | Kalenderjahr (optional) |
| `notes` | string | Bemerkung (optional) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "updatePersonnelDocument",
  "id": 1,
  "category": "income_tax",
  "title": "Lohnsteuerbescheinigung 2025",
  "doc_year": 2025
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 635</sub>

### uploadPersonnelDocument

Lädt ein Dokument in die Personalakte (multipart/form-data, Feld „file").
Erlaubt sind PDF, Bilder (JPEG, PNG, WebP) und Textdokumente bis 25 MB.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter |
| `category` | string | Ablagefach (hr_document_categories.key) |
| `title` | string | Bezeichnung (optional, sonst Dateiname) |
| `doc_date` | string | Datum des Dokuments (YYYY-MM-DD, optional) |
| `doc_year` | int | Kalenderjahr (z. B. Lohnsteuerbescheinigung, optional) |
| `notes` | string | Bemerkung (optional) |

Beispiel (`POST /api/hr/`):

```json
{
  "action": "uploadPersonnelDocument",
  "employee_id": 861,
  "category": "income_tax",
  "title": "Lohnsteuerbescheinigung",
  "doc_year": 2025
}
```

<sub>Quelle: `backend/api/hr/personnel.php`, Zeile 543</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `hrMasterSheetPdf` | Baut das Personalstammblatt: alle Stammdaten dreispaltig, möglichst auf |
| `hrQuestionnaireDraw` | Zeichnet die Abschnitte als Formular: Beschriftung klein, Wert darunter, |
| `hrQuestionnairePdf` | Baut den Fragebogen. |
| `hrQuestionnaireSections` | Abschnitte des Bogens: Titel und Felder [Beschriftung, Schlüssel, Breite]. |
| `hrQuestionnaireSql` | Abfrage für den Fragebogen: alle Angaben als fertige Anzeigetexte (Datum |
