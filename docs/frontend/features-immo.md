<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-immo

192 Dateien, 192 mit Beschreibung (100 %).

| Datei | Beschreibung |
|---|---|
| [`billing-adjustments.vue`](#srcfeaturesimmocomponentsbillingbilling-adjustmentsvue) | Korrekturen der Abrechnung: Umbuchung von Kosten zwischen zwei Mietern (Paar, Summe null) und Einzelkorrekturen (Zuschlag, Abzug, Rundung), |
| [`billing-ampel.vue`](#srcfeaturesimmocomponentsbillingbilling-ampelvue) | Frist als Ampel mit Resttagen (§ 556 Abs. 3 BGB); ampel kommt aus der Datenbank (red, yellow, green, done) |
| [`billing-compare-table.vue`](#srcfeaturesimmocomponentsbillingbilling-compare-tablevue) | Vergleich zweier Abrechnungen je Mieter und Kostenart (Antwort von compareSettlements). Props: compare, label |
| [`billing-cost-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-cost-dialogvue) | Kostenposition anlegen oder ändern (saveCostItem). Neue Positionen gehören zum Abrechnungskreis der Abrechnung, im Leistungszeitraum |
| [`billing-cost-take-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-cost-take-dialogvue) | Kostenposition übernehmen: mode "ap" = aus einer ERP-Eingangsrechnung (costItemFromAp), mode "proposal" = aus einem Beleg-Vorschlag der |
| [`billing-create-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-create-dialogvue) | Abrechnung anlegen: Haus (Abrechnungskreis) und Jahr wählen, der Zeitraum wird von der Datenbank vorgeschlagen (suggestSettlementPeriod) |
| [`billing-legacy-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-legacy-dialogvue) | Bereits erstellte Abrechnung nacherfassen (Altbestand): Haus, Zeitraum, je Mieter Kostenanteil, Vorauszahlung und Zustelldatum; |
| [`billing-owner-gate.vue`](#srcfeaturesimmocomponentsbillingbilling-owner-gatevue) | Zeigt den Inhalt nur, wenn ein Eigentümer gewählt ist; sonst eine Auswahl "Für wen rechnen Sie ab?". |
| [`billing-practice-table.vue`](#srcfeaturesimmocomponentsbillingbilling-practice-tablevue) | Vergleich "rechtlich geprüfte Rechnung" gegen "bisherige Praxis" je Mieter und Kostenart (Antwort von compareSettlementPractice). Props: compare, label |
| [`billing-reason-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-reason-dialogvue) | Allgemeine Rückfrage mit Begründung (bestätigen, stornieren, neue Fassung, Verspätung entschuldigen, Vorauszahlung korrigieren …). |
| [`billing-send-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-send-dialogvue) | Versand der Mieterabrechnung: je Mieter ein Anschreiben (Vorlage bk_settlement_cover) als Entwurf anlegen, Vorschau, fehlende Angaben |
| [`billing-status-chip.vue`](#srcfeaturesimmocomponentsbillingbilling-status-chipvue) | Status der Abrechnung: Name aus dem Statuskatalog der Datenbank; Farbe nach den Kennzeichen des Katalogs (bearbeitbar, gesperrt, ersetzt) |
| [`billing-step-check.vue`](#srcfeaturesimmocomponentsbillingbilling-step-checkvue) | Schritt 1 – Vollständigkeit: was fehlt noch (Ablesungen, Kostenbelege, Klärungspunkte, Verteilregeln), jeweils mit Sprung zur Stelle, |
| [`billing-step-costs.vue`](#srcfeaturesimmocomponentsbillingbilling-step-costsvue) | Schritt 2 – Kosten: Kostenpositionen je Kostenart mit Betrag, Zeitraum, angesetztem Anteil, Verteilerschlüssel und Beleg; Vorjahresvergleich |
| [`billing-step-finalize.vue`](#srcfeaturesimmocomponentsbillingbilling-step-finalizevue) | Schritt 6 – Festschreiben: Zusammenfassung, Bedingungen (berechnet, keine sperrenden Befunde, Warnungen bestätigt) und der deutliche Rückfragedialog. |
| [`billing-step-prepay.vue`](#srcfeaturesimmocomponentsbillingbilling-step-prepayvue) | Schritt 3 – Vorauszahlungen: Soll laut Vertrag und Ist aus dem Bankabgleich je Mieter, manuelle Korrektur mit Pflicht-Begründung |
| [`billing-step-result.vue`](#srcfeaturesimmocomponentsbillingbilling-step-resultvue) | Schritt 4 – Berechnen und Vorschau: Ergebnis je Mieter (Kosten, Vorauszahlung, Nachzahlung oder Guthaben), aufklappbar bis zur einzelnen |
| [`billing-step-review.vue`](#srcfeaturesimmocomponentsbillingbilling-step-reviewvue) | Schritt 5 – Rechtsprüfung: alle Befunde nach Schwere (sperrend, bestätigungspflichtig, Hinweis) mit Rechtsgrundlage, Folge und dem, was zu tun |
| [`billing-step-tenants.vue`](#srcfeaturesimmocomponentsbillingbilling-step-tenantsvue) | Schritt 7 – Mieterabrechnungen: je Mieter das Mieterblatt am Bildschirm (getSettlementSheet), PDF-Vorschau und Ablegen (Druckdienst), |
| [`billing-stepper.vue`](#srcfeaturesimmocomponentsbillingbilling-steppervue) | Fortschritt des Ablaufs: jeder Schritt ist jederzeit anspringbar; Zustand (done, warn, todo, idle) kommt vom Arbeitsplatz |
| [`billing-tenant-lines.vue`](#srcfeaturesimmocomponentsbillingbilling-tenant-linesvue) | Rechenweg einer Mieterzeile: je Kostenart Schlüssel, Gesamtmenge, Anteil, Zeitanteil und Betrag (settlement_lines_immo über getSettlement). |
| [`billing-year-dialog.vue`](#srcfeaturesimmocomponentsbillingbilling-year-dialogvue) | Jahr anlegen: Abrechnungen für alle Häuser des Eigentümers in einem Zug (createSettlementYear). Erst die Vorschau (dry_run) mit dem, |
| [`immo-clarification-card.vue`](#srcfeaturesimmocomponentsclarificationsimmo-clarification-cardvue) | Ein Klärungspunkt (A20): Frage, Erläuterung, Bezug, Dringlichkeit, getroffene Annahme; Beantworten je Antwortart, |
| [`immo-compliance-dialog.vue`](#srcfeaturesimmocomponentscomplianceimmo-compliance-dialogvue) | Wiederverwendbarer Dialog „Rechtsprüfung“ für jeden Vorgang (Abrechnung, Mieterhöhung, Kündigung, Schreiben …). |
| [`immo-compliance-panel.vue`](#srcfeaturesimmocomponentscomplianceimmo-compliance-panelvue) | Rechtsprüfung eines Vorgangs (A14): Befunde nach Schwere, Rechtsgrundlage, Folge, Abhilfe-Link, |
| [`contract-deposit-tab.vue`](#srcfeaturesimmocomponentscontractscontract-deposit-tabvue) | Reiter „Kaution“: Vereinbarung (Art, Höhe, Raten), Anlage (Konto, Verzinsung), Bewegungen (Einzahlung, Zinsgutschrift, |
| [`contract-increases-tab.vue`](#srcfeaturesimmocomponentscontractscontract-increases-tabvue) | Reiter „Mieterhöhung“ der Vertragsakte: Möglichkeit nach § 558 (frühester Termin, Höchstbetrag, Sperren) und die Vorgänge des Vertrags. |
| [`contract-letters-tab.vue`](#srcfeaturesimmocomponentscontractscontract-letters-tabvue) | Reiter „Schriftverkehr“: Schreiben zu diesem Vertrag (Bereich Schriftverkehr, spät gebunden). |
| [`contract-overview-tab.vue`](#srcfeaturesimmocomponentscontractscontract-overview-tabvue) | Reiter „Übersicht“ der Vertragsakte: Eckdaten, Parteien, Gegenstände, Laufzeit und Kündigungsregeln, Bedingungen, |
| [`contract-payments-tab.vue`](#srcfeaturesimmocomponentscontractscontract-payments-tabvue) | Reiter „Zahlungen“: Mietkonto des Vertrags (Bereich Geld, spät gebunden). Fehlt die Funktion, kommt ein Hinweis statt eines Fehlers. |
| [`contract-rent-tab.vue`](#srcfeaturesimmocomponentscontractscontract-rent-tabvue) | Reiter „Miete“: laufende Positionen (Miete, Vorauszahlungen, Zuschläge, Stellplatz …) mit Änderung zum Stichtag, |
| [`contract-termination-tab.vue`](#srcfeaturesimmocomponentscontractscontract-termination-tabvue) | Reiter „Kündigung“: Terminrechner mit Rechtsgrundlage (beide Seiten), Kündigung erfassen (Formprüfung durch die Rechtsprüfung), |
| [`contracts-lookup.vue`](#srcfeaturesimmocomponentscontractscontracts-lookupvue) | Suchfeld für einen Datensatz einer Tabelle (Person, Einheit, Haus, Eigentümer …) über entityLookup. |
| [`contracts-subnav.vue`](#srcfeaturesimmocomponentscontractscontracts-subnavvue) | Untermenü des Bereichs Verträge: Verträge, Mieterhöhungen, Kautionen. |
| [`immo-ai-consent.vue`](#srcfeaturesimmocomponentsdocumentsimmo-ai-consentvue) | KI-Einwilligung und Auftragsverarbeitung (Datenschutz), bevor das erste Dokument an einen KI-Dienst geht. |
| [`immo-correspondence-file.vue`](#srcfeaturesimmocomponentsdocumentsimmo-correspondence-filevue) | Korrespondenzakte: alle ein- und ausgehenden Schreiben zu einem Mieter, Vertrag, einer Einheit oder einem Haus, |
| [`immo-document-file.vue`](#srcfeaturesimmocomponentsdocumentsimmo-document-filevue) | Objektakte: alle Dokumente eines Dings (Haus, Einheit, Vertrag, Darlehen …) nach Kategorien, |
| [`immo-document-flow.vue`](#srcfeaturesimmocomponentsdocumentsimmo-document-flowvue) | Status-Fließband eines Dokuments: hochgeladen → in Auslesung → Vorschlag liegt vor → geprüft und übernommen. |
| [`immo-document-intake.vue`](#srcfeaturesimmocomponentsdocumentsimmo-document-intakevue) | Beleg-Eingang: Dateien ziehen, auswählen oder mit der Kamera aufnehmen (mehrere auf einmal; PDF, Bild, |
| [`immo-document-viewer.vue`](#srcfeaturesimmocomponentsdocumentsimmo-document-viewervue) | Dokumentvorschau: PDF und Bild direkt, Text als Text, alles andere als Download. |
| [`immo-extraction-review.vue`](#srcfeaturesimmocomponentsdocumentsimmo-extraction-reviewvue) | Vorschlags-Prüfung (Herzstück): die ausgelesenen Felder eines Dokuments mit Vertrauenswert und Fundstelle. |
| [`immo-letter-receive-dialog.vue`](#srcfeaturesimmocomponentsdocumentsimmo-letter-receive-dialogvue) | Posteingang: ein eingehendes Schreiben (Brief, E-Mail, Telefonat, Vermerk) erfassen und zuordnen. |
| [`immo-letter-text.vue`](#srcfeaturesimmocomponentsdocumentsimmo-letter-textvue) | Text eines Schreibens als Vorschau. Der Server liefert HTML mit Platzhaltern &lt;%name%&gt;; hier wird nur Text |
| [`immo-link-picker.vue`](#srcfeaturesimmocomponentsdocumentsimmo-link-pickervue) | Bezüge wählen: ein Dokument oder Schreiben kann an beliebig viele Dinge gehängt werden |
| [`immo-prefill-button.vue`](#srcfeaturesimmocomponentsdocumentsimmo-prefill-buttonvue) | Knopf „Aus Dokument ausfüllen“ für beliebige Formulare. Dokument wählen (oder neu hochladen), Vorschlag mit Quelle, |
| [`immo-template-admin.vue`](#srcfeaturesimmocomponentsdocumentsimmo-template-adminvue) | Vorlagen und Textbausteine verwalten. Jede Änderung legt eine neue Fassung an (die alte endet am Vortag); |
| [`calc-input.vue`](#srcfeaturesimmocomponentsfinancecalc-inputvue) | Zahlenfeld des Rechners; mit Regler, wenn min/max angegeben sind. Emittiert Zahl oder null. |
| [`finance-chart.vue`](#srcfeaturesimmocomponentsfinancefinance-chartvue) | Linienkurve (SVG, ohne Zusatzpaket): points = [{ x: Datum/Zahl, y: Zahl }]; zweite Reihe optional |
| [`finance-kpi.vue`](#srcfeaturesimmocomponentsfinancefinance-kpivue) | Kennzahl-Kachel: Bezeichnung, Wert, Hinweis; tone = good \| warn \| bad \| '' |
| [`finance-loans-tab.vue`](#srcfeaturesimmocomponentsfinancefinance-loans-tabvue) | Darlehensübersicht mit Kennzahlen, Zinsbindungs-Radar und Anlegen eines Darlehens |
| [`finance-recommendations.vue`](#srcfeaturesimmocomponentsfinancefinance-recommendationsvue) | Empfehlungen mit Quelle und Rechenweg (Beleg aus der Datenbank, Rechtsgrundlage, Regel). Annehmen legt eine Frist an, Verwerfen verlangt einen Grund, |
| [`finance-tax-tab.vue`](#srcfeaturesimmocomponentsfinancefinance-tax-tabvue) | Steuer: Eigentümer und Jahr wählen, darunter Abschreibung, Erhaltungsaufwand, Anlage V, Grundsteuer und Spekulationsfrist |
| [`handover-photos.vue`](#srcfeaturesimmocomponentsfinancehandover-photosvue) | Fotos zu einem Raum oder Zähler im Übergabeprotokoll: Kamera des Handys (capture) oder vorhandenes Bild. Die Dateien bleiben bis zum |
| [`loan-create-dialog.vue`](#srcfeaturesimmocomponentsfinanceloan-create-dialogvue) | Darlehen anlegen: Vertrag, Gläubiger, Darlehenssumme, Konditionen der ersten Phase und erste Auszahlung in einem Zug |
| [`loan-events.vue`](#srcfeaturesimmocomponentsfinanceloan-eventsvue) | Ereignisse eines Darlehens (Sondertilgung, Zinsänderung, Prolongation ...) mit Anzeige des Sondertilgungsrechts |
| [`loan-schedule.vue`](#srcfeaturesimmocomponentsfinanceloan-schedulevue) | Tilgungsplan als Kurve und Tabelle (Plan und Ist), Restschuld zum Stichtag, CSV-Export |
| [`loan-termination.vue`](#srcfeaturesimmocomponentsfinanceloan-terminationvue) | Zinsbindungs-Radar je Darlehen: Ende der Zinsbindung, Sonderkündigungsrecht nach § 489 BGB (beide Lesarten mit Daten) und Anschlussvergleich. |
| [`ops-deadlines.vue`](#srcfeaturesimmocomponentsfinanceops-deadlinesvue) | Fristenliste aus einer Auswertungsfunktion (Gewährleistung, Versicherung) mit Tabelle der Stammdaten darunter |
| [`ops-energy.vue`](#srcfeaturesimmocomponentsfinanceops-energyvue) | Energieausweis: Pflichtstatus, Ausweise, UNVERBINDLICHE Schätzung, Pflichtangaben im Inserat |
| [`ops-obligations.vue`](#srcfeaturesimmocomponentsfinanceops-obligationsvue) | Pflichten- und Wartungskalender: Fälligkeiten, "Erledigt" mit Nachweis-Dokument, Wiederholung wird serverseitig fortgeschrieben |
| [`ops-rental.vue`](#srcfeaturesimmocomponentsfinanceops-rentalvue) | Neuvermietung: Inserate, Bewerber, Besichtigungen; DSGVO-Löschung abgelaufener Bewerberdaten |
| [`prospect-calculator.vue`](#srcfeaturesimmocomponentsfinanceprospect-calculatorvue) | Ankaufsrechner: Eingaben links, zwei Fälle (Basisfall und Vergleichsfall) nebeneinander, Live-Rechnung beim Verstellen. |
| [`prospect-closing.vue`](#srcfeaturesimmocomponentsfinanceprospect-closingvue) | Abschluss: Vollzugsprüfung, Kaufpreisaufteilung (Grund/Gebäude) und Überführung in den Bestand. |
| [`prospect-create-dialog.vue`](#srcfeaturesimmocomponentsfinanceprospect-create-dialogvue) | Kaufkandidat anlegen: nur die wenigen Angaben, die man beim Inserat schon kennt; alles Weitere in der Akte |
| [`prospect-diligence.vue`](#srcfeaturesimmocomponentsfinanceprospect-diligencevue) | Due-Diligence-Checkliste (Prüfpunkte mit Stand, Unterlage, Befund) und Risikobericht mit Ampel |
| [`prospect-financing.vue`](#srcfeaturesimmocomponentsfinanceprospect-financingvue) | Finanzierungsangebote zu einem Kandidaten erfassen und nach Gesamtkosten in der Zinsbindung vergleichen |
| [`tax-annex.vue`](#srcfeaturesimmocomponentsfinancetax-annexvue) | Anlage-V-Zuarbeit je Eigentümer und Jahr zum Durchsehen und Exportieren (kein Steuerbescheid, keine Steuerberatung) |
| [`tax-capex.vue`](#srcfeaturesimmocomponentsfinancetax-capexvue) | Investitionen und Erhaltungsaufwand: Einordnung, 15-Prozent-Grenze (anschaffungsnahe Herstellungskosten), Verteilung nach § 82b EStDV |
| [`tax-depreciation.vue`](#srcfeaturesimmocomponentsfinancetax-depreciationvue) | Abschreibung (AfA) je Eigentümer und Jahr: Stränge mit Satz und Betrag, Strang anlegen, Jahr festschreiben |
| [`tax-property.vue`](#srcfeaturesimmocomponentsfinancetax-propertyvue) | Grundsteuer: Bescheide mit Raten und Einspruchsfrist; Bescheid erfassen erzeugt die Raten in der Datenbank |
| [`tax-speculation.vue`](#srcfeaturesimmocomponentsfinancetax-speculationvue) | Spekulationsfrist (§ 23 EStG): je Erwerb eine Ampel mit dem Datum, ab dem ein Verkauf steuerfrei wäre; Gewinnschätzung bei Verkaufspreis |
| [`immo-attachment-tab.vue`](#srcfeaturesimmocomponentsimmo-attachment-tabvue) | Reiter eines Datensatzes: Dokumente, Notizen, Fristen, Klärungspunkte, Verlauf. |
| [`immo-entity-detail.vue`](#srcfeaturesimmocomponentsimmo-entity-detailvue) | Generische Detailansicht: Kopf, Felder, Unterlisten der Kind-Tabellen (eingebettete Listen |
| [`immo-entity-dialog.vue`](#srcfeaturesimmocomponentsimmo-entity-dialogvue) | Dialog mit dem generischen Formular (Anlegen, Bearbeiten, zum Stichtag ändern). |
| [`immo-entity-form.vue`](#srcfeaturesimmocomponentsimmo-entity-formvue) | Generisches Formular einer Tabelle aus den Metadaten (metaEntity). |
| [`immo-entity-list.vue`](#srcfeaturesimmocomponentsimmo-entity-listvue) | Generische Liste einer Tabelle, serverseitig (entityList): Suche, Filter-Chips je Spalte |
| [`immo-field.vue`](#srcfeaturesimmocomponentsimmo-fieldvue) | Ein Feld nach Spaltenart der Metadaten (kind): Text, Langtext, Zahl, Geld, Prozent, |
| [`immo-json-editor.vue`](#srcfeaturesimmocomponentsimmo-json-editorvue) | Strukturierter Editor für jsonb-Felder: flache Objekte als Schlüssel-Wert-Zeilen, |
| [`immo-profit-badge.vue`](#srcfeaturesimmocomponentsimmo-profit-badgevue) | Gewinn-Anzeige (A17). Ruft getImmoProfitBadge (Fachpaket Zahlungen/Hauptbuch); ist die Funktion |
| [`immo-ref-link.vue`](#srcfeaturesimmocomponentsimmo-ref-linkvue) | Verweis auf einen Datensatz (Entitätstyp + Nummer) als Link mit Klartext. |
| [`immo-search.vue`](#srcfeaturesimmocomponentsimmo-searchvue) | Globale Suche im Modulkopf (search): Personen, Eigentümer, Grundstücke, Häuser, Einheiten, |
| [`immo-tree-node.vue`](#srcfeaturesimmocomponentsimmo-tree-nodevue) | Knoten des Objekt-Baums (Eigentümer → Grundstück → Haus → Einheit), Kinder werden beim |
| [`immo-upload-dialog.vue`](#srcfeaturesimmocomponentsimmo-upload-dialogvue) | Beleg hochladen (immoDocumentUpload, multipart). Dokumente entstehen nur über den Upload, |
| [`immo-building-meters.vue`](#srcfeaturesimmocomponentsmetersimmo-building-metersvue) | Reiter „Zähler“ in der Haus-Detailseite: Zählerbaum des Hauses mit schnellen Wegen zu Ablesung, Rundgang und Fälligkeiten. |
| [`immo-doc-preview-dialog.vue`](#srcfeaturesimmocomponentsmetersimmo-doc-preview-dialogvue) | Vorschau eines Belegs (Bild, PDF, Text) mit Download. Die Datei kommt über immoDocumentDownload (inline); der Server |
| [`immo-meter-consumption.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-consumptionvue) | Verbrauch je Jahr mit Vorjahresvergleich (Balken, Veränderung in Prozent), je Messstelle; auch für virtuelle Messstellen |
| [`immo-meter-devices.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-devicesvue) | Geräte einer Messstelle (auch frühere) mit Registern, Eichfrist und Fernauslesung. Anlegen und Bearbeiten über die |
| [`immo-meter-documents.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-documentsvue) | Belege am Zähler (A18): alle verknüpften Dokumente der Messstelle und ihrer Geräte und Ablesungen (Versorgerrechnung, |
| [`immo-meter-due.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-duevue) | Fälligkeiten rund um die Zähler eines Hauses: fehlende Ablesungen zum Stichtag, abgelaufene und bald ablaufende Eichfristen, |
| [`immo-meter-node.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-nodevue) | Ein Knoten des Zählerbilds: Karte der Messstelle (Sparte, Zuordnung, Seriennummer, letzter Stand, Verbrauch im Zeitraum, |
| [`immo-meter-readings-compact.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-readings-compactvue) | Verlaufskurve einer Messstelle für die Übersicht der Akte (nur die Kurve, ohne Tabelle). |
| [`immo-meter-readings.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-readingsvue) | Ablesungen einer Messstelle: Verlaufskurve und Tabelle (Datum, Register, Stand, Art, Herkunft, Beleg). Neue Ablesung, |
| [`immo-meter-tariff.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-tariffvue) | Liefervertrag und Tarif der Messstelle. Der Tarifcheck (getTariffOverview / checkTariff) wird gerade gebaut und |
| [`immo-meter-tree.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-treevue) | Zählerbaum eines Hauses als Bild: Hauptzähler, Unterzähler und die Rest-Messstelle mit Vorzeichen, letztem Stand, |
| [`immo-meter-upload-dialog.vue`](#srcfeaturesimmocomponentsmetersimmo-meter-upload-dialogvue) | Beleg am Zähler hochladen: wird automatisch mit der Messstelle (oder dem gewählten Gerät) verknüpft. |
| [`immo-reading-batch.vue`](#srcfeaturesimmocomponentsmetersimmo-reading-batchvue) | Ablesung erfassen als Tabelle: alle Zähler eines Hauses zum Stichtag auf einen Blick (Vorwert, neuer Wert, Verbrauch sofort, |
| [`immo-reading-chart.vue`](#srcfeaturesimmocomponentsmetersimmo-reading-chartvue) | Verlaufskurve der Zählerstände (SVG, ohne Zusatzpaket). Fallende Stände und Schätzungen sind markiert; die Punkte |
| [`immo-reading-dialog.vue`](#srcfeaturesimmocomponentsmetersimmo-reading-dialogvue) | Einzelne Ablesung erfassen: Register, Datum, Stand, Ableseweise; zeigt Vorwert und Verbrauch sofort und danach die |
| [`immo-reading-rounds.vue`](#srcfeaturesimmocomponentsmetersimmo-reading-roundsvue) | Ablese-Rundgänge eines Hauses: neuen Rundgang starten (Stichtag, Name) und angefangene Rundgänge fortsetzen. |
| [`immo-round-proposal.vue`](#srcfeaturesimmocomponentsmetersimmo-round-proposalvue) | Vorschlag aus einem Zählerfoto zum Bestätigen oder Korrigieren (A22): erkannte Zählernummer und Zuordnung, je Register der |
| [`immo-round-step.vue`](#srcfeaturesimmocomponentsmetersimmo-round-stepvue) | Ein Zähler im Ablese-Rundgang (für das Handy gebaut): große Eingabe je Register ODER Foto aufnehmen. Nach dem Foto erscheint |
| [`immo-structure-dialog.vue`](#srcfeaturesimmocomponentsmetersimmo-structure-dialogvue) | Strukturänderung am Zählerbaum: Zählerwechsel (changeMeterSwap) und Unterzähler hinzufügen (changeSubmeter). |
| [`money-account-statement.vue`](#srcfeaturesimmocomponentsmoneymoney-account-statementvue) | Mietkonto eines Vertrags: Kontoauszug (Soll, Haben, Saldo), offene Posten mit Verzugstagen, Verrechnung nach § 366/367 BGB |
| [`money-amount.vue`](#srcfeaturesimmocomponentsmoneymoney-amountvue) | Betrag in der Landesschreibweise; mit signed werden Minusbeträge hervorgehoben (Rückstand, Verlust) |
| [`money-bank-accounts.vue`](#srcfeaturesimmocomponentsmoneymoney-bank-accountsvue) | Bankkonten des Eigentümers im Bank-Eingang: zeigt die verknüpften Konten des ERP (Bank, IBAN, letzter Abruf, offene Umsätze), |
| [`money-charge-dialog.vue`](#srcfeaturesimmocomponentsmoneymoney-charge-dialogvue) | Eine Sollstellung stornieren (Fehler, falsche Anlage) oder ausbuchen (Forderung ist nicht mehr einbringlich). |
| [`money-contract-picker.vue`](#srcfeaturesimmocomponentsmoneymoney-contract-pickervue) | Vertragssuche mit Treffern vom Server (Vertragsnummer, Titel); modelValue = Vertrags-Nummer (id) |
| [`money-manual-charge-dialog.vue`](#srcfeaturesimmocomponentsmoneymoney-manual-charge-dialogvue) | Manuelle Sollstellung (z. B. Schlüsselersatz, Nachzahlung, Mahngebühr, Reparaturumlage) auf einem Vertrag. |
| [`money-owner-gate.vue`](#srcfeaturesimmocomponentsmoneymoney-owner-gatevue) | Zeigt den Inhalt nur, wenn ein Eigentümer gewählt ist; sonst eine Auswahl ("Für wen wollen Sie arbeiten?"). |
| [`money-payment-dialog.vue`](#srcfeaturesimmocomponentsmoneymoney-payment-dialogvue) | Zahlung zuordnen (von Hand): Vertrag suchen, Zahler (Mieter, Amt, Dritter), offene Posten mit Betragsfeldern |
| [`money-plan-dialog.vue`](#srcfeaturesimmocomponentsmoneymoney-plan-dialogvue) | Zahlungsvereinbarung: Raten, Stundung oder Kostenübernahme durch Dritte (Amt) für gewählte offene Posten. |
| [`money-plan-table.vue`](#srcfeaturesimmocomponentsmoneymoney-plan-tablevue) | Abgleich einer Zahlung mit dem Vertrag: je Posten Soll (offen vorher), Zahlung (Ist), Rest danach. |
| [`money-profit-drill.vue`](#srcfeaturesimmocomponentsmoneymoney-profit-drillvue) | Drilldown einer Ergebniszeile bis zur Buchung: zeigt die Zahlungszuordnungen, manuellen Posten und Belegbuchungen, |
| [`money-reduction-dialog.vue`](#srcfeaturesimmocomponentsmoneymoney-reduction-dialogvue) | Mietminderung erfassen und auf die Sollstellungen anwenden. |
| [`money-tabs.vue`](#srcfeaturesimmocomponentsmoneymoney-tabsvue) | Unterreiter des Bereichs "Geld": Gewinn, Bank-Eingang, Sollstellung, Mietkonten, Mahnwesen, |
| [`money-trend-chart.vue`](#srcfeaturesimmocomponentsmoneymoney-trend-chartvue) | Monatsverlauf des Ergebnisses als Balken (SVG, ohne Zusatzbibliothek) mit gestricheltem Soll-Strich, falls vorhanden. |
| [`money-waterfall.vue`](#srcfeaturesimmocomponentsmoneymoney-waterfallvue) | Wasserfall des Ergebnisses als waagerechte Balken (auch auf dem Handy lesbar): Einnahmen bauen auf, Ausgaben mindern, |
| [`immo-xlinks.vue`](#srcfeaturesimmocomponentsnavimmo-xlinksvue) | Querverbindungen: aus einer Akte (Eigentümer, Grundstück, Haus, Einheit, Person) mit einem Klick in die Nachbarbereiche. |
| [`object-meters.vue`](#srcfeaturesimmocomponentsobjectobject-metersvue) | Zähler einer Einheit oder eines Grundstücks mit letzter Ablesung (Reiter „Zähler“ der Objektakte). |
| [`object-result.vue`](#srcfeaturesimmocomponentsobjectobject-resultvue) | Ergebnis eines Hauses oder Eigentümers für ein Jahr (Reiter „Ergebnis“ der Objektakte): Einnahmen, Ausgaben, Gewinn, |
| [`object-settlements.vue`](#srcfeaturesimmocomponentsobjectobject-settlementsvue) | Abrechnungen eines Hauses (Reiter „Abrechnungen“ der Objektakte). Ein Aufruf: getSettlementDeadlineOverview {building_id} liefert Zeitraum, Frist und Stand je Abrechnung; hier wird nur gelistet. |
| [`object-tariff.vue`](#srcfeaturesimmocomponentsobjectobject-tariffvue) | Lieferverträge (Strom, Gas, Wasser …) eines Hauses oder Eigentümers mit Ampel (Reiter „Lieferverträge“ der Objektakte). |
| [`immo-process-list.vue`](#srcfeaturesimmocomponentsprocessesimmo-process-listvue) | Liste der Vorgänge mit Filtern (meine, überfällig, Status, Objektart) und Fortschrittsbalken. |
| [`immo-process-start.vue`](#srcfeaturesimmocomponentsprocessesimmo-process-startvue) | Vorgang starten: Katalog der Vorlagen (Daten der Vorgangsmaschine) nach Bereich gruppiert, mit Suche. |
| [`immo-process-step-panel.vue`](#srcfeaturesimmocomponentsprocessesimmo-process-step-panelvue) | Aktiver Schritt eines Vorgangs (rechts in der Ausführung). Der Inhalt richtet sich nach der Schrittart aus den Daten |
| [`immo-process-steps.vue`](#srcfeaturesimmocomponentsprocessesimmo-process-stepsvue) | Schrittliste eines Vorgangs (links in der Ausführung): Status, Fälligkeit, übersprungen/erledigt, |
| [`immo-process-today.vue`](#srcfeaturesimmocomponentsprocessesimmo-process-todayvue) | „Heute zu tun“: bereite offene Schritte des Benutzers (überfällige zuerst). |
| [`immo-compliance-rules.vue`](#srcfeaturesimmocomponentssettingsimmo-compliance-rulesvue) | Prüfregeln: an/aus nur mit Begründung; Systemregeln bleiben nachvollziehbar. |
| [`immo-legal-params.vue`](#srcfeaturesimmocomponentssettingsimmo-legal-paramsvue) | Rechtsparameter mit Quelle, Stand und Status; Überschreibung nur mit Begründung. |
| [`immo-number-ranges.vue`](#srcfeaturesimmocomponentssettingsimmo-number-rangesvue) | Nummernkreise (Verträge, Belege …) mit Muster, Startwert und Zurücksetzen. |
| [`immo-roles.vue`](#srcfeaturesimmocomponentssettingsimmo-rolesvue) | Rollen mit ihren Rechten (bearbeitbar außer Systemrollen) und Geltungsbereiche je Benutzer. |
| [`immo-selfcheck.vue`](#srcfeaturesimmocomponentssettingsimmo-selfcheckvue) | Selbstprüfung des Moduls (immo_platform_selfcheck) als Ampel. |
| [`immo-settings-list.vue`](#srcfeaturesimmocomponentssettingsimmo-settings-listvue) | Einstellungen des Moduls nach Gruppen; Änderung mit Begründung bei rechtlich relevanten Werten. |
| [`tariff-ampel.vue`](#srcfeaturesimmocomponentstarifftariff-ampelvue) | Ampel eines Liefervertrags als Marke mit Symbol und Wort (nie nur Farbe). Die Farbe kommt aus der Datenbank |
| [`tariff-check-panel.vue`](#srcfeaturesimmocomponentstarifftariff-check-panelvue) | Ergebnis des Tarifchecks (checkTariff) in verständlichen Sätzen: Urteil und Ampel, die Gründe der Warnung, die Rechtslage der |
| [`tariff-compare.vue`](#srcfeaturesimmocomponentstarifftariff-comparevue) | „Jetzt vergleichen“: (1) Links zu Vergleichsportalen mit vorbelegter Postleitzahl und Verbrauch (aus checkTariff), (2) ein gefundenes Angebot |
| [`tariff-contract-dialog.vue`](#srcfeaturesimmocomponentstarifftariff-contract-dialogvue) | Liefervertrag anlegen oder ändern (saveSupplyContract). Neu: Eigentümer, Art (Strom, Gas, Wasser …), Beginn, Lieferant, Zähler |
| [`tariff-price-dialog.vue`](#srcfeaturesimmocomponentstarifftariff-price-dialogvue) | Preisstand eines Liefervertrags erfassen oder ändern (saveSupplyPrice). Ein neuer Stand beendet den früheren derselben Art |
| [`house-schema.vue`](#srcfeaturesimmocomponentsvisualhouse-schemavue) | Schemazeichnung eines Hauses: Dach, darunter die Etagen von oben nach unten, je Etage die Einheiten von links nach rechts. |
| [`wizard-meter-tree.vue`](#srcfeaturesimmocomponentswizardwizard-meter-treevue) | Baum-Vorschau der Zähler aus den gewählten Mustern je Medium: Hauptzähler, Unterzähler je Einheit, Rest. |
| [`wizard-owner-dialog.vue`](#srcfeaturesimmocomponentswizardwizard-owner-dialogvue) | Eigentümer direkt im Assistenten anlegen: Name, Art (Person, Unternehmen …), Kurzname, Verwaltungsart. |
| [`wizard-units-table.vue`](#srcfeaturesimmocomponentswizardwizard-units-tablevue) | Schnellerfassung der Einheiten als Tabelle: Zeilen erzeugen ("5 Wohnungen"), danach Bezeichnung, Art, Lage, Fläche, |
| [`immo.billing.vue`](#srcfeaturesimmoviewsbillingimmobillingvue) | Abrechnungen: je Haus und Jahr eine Zeile mit Status, Frist (§ 556 Abs. 3 BGB) als Ampel, Zustellstand und offenen Punkten. |
| [`immo.settlement.vue`](#srcfeaturesimmoviewsbillingimmosettlementvue) | Arbeitsplatz einer Nebenkostenabrechnung: ein Ablauf mit sichtbarem Fortschritt (Vollständigkeit, Kosten, Vorauszahlungen, Berechnen, Rechtsprüfung, |
| [`immo.clarifications.vue`](#srcfeaturesimmoviewsclarificationsimmoclarificationsvue) | „Zu klären“ (A20): offene Klärungspunkte, sperrende zuerst. Antworten, Zurückstellen, Verwerfen und manuelles Anlegen. |
| [`immo.compliance.vue`](#srcfeaturesimmoviewscomplianceimmocompliancevue) | Rechtsprüfung (A14): alle Befunde über alle Objekte – sperrende zuerst. Filter nach Schwere und Status; ein Klick öffnet |
| [`immo.contract-new.vue`](#srcfeaturesimmoviewscontractsimmocontract-newvue) | Assistent „Neuer Vertrag“ in acht Schritten: 1 Art, 2 Parteien, 3 Objekt und Einheiten (Stellplatz/Schuppen als Position oder als eigener |
| [`immo.contract.vue`](#srcfeaturesimmoviewscontractsimmocontractvue) | Vertragsakte: Kopf mit Parteien, Objekt, Laufzeit und Status; Reiter für Miete, Mieterhöhung, Kündigung, Kaution, |
| [`immo.contracts.vue`](#srcfeaturesimmoviewscontractsimmocontractsvue) | Vertragsliste: Miete, Gewerbe, Pacht (wir erhalten / wir zahlen), Stellplatz, Schuppen. |
| [`immo.deposits.vue`](#srcfeaturesimmoviewscontractsimmodepositsvue) | Kautionen: Übersicht je Eigentümer – vereinbart, gehalten, offen, Abgleich mit dem Kautionskonto im Hauptbuch (Kautionsprüfer). |
| [`immo.rent-increase-new.vue`](#srcfeaturesimmoviewscontractsimmorent-increase-newvue) | Assistent „Mieterhöhung“ in vier Schritten: 1 Vertrag und Art (§ 558, § 557a, § 557b, § 559, § 560, Vereinbarung), |
| [`immo.rent-increase.vue`](#srcfeaturesimmoviewscontractsimmorent-increasevue) | Vorgang „Mieterhöhung“: Zahlen, Fristen (Zugang, Wirksamkeit, Zustimmung, Klage, Sonderkündigungsrecht), Empfänger mit Zustimmung / |
| [`immo.rent-increases.vue`](#srcfeaturesimmoviewscontractsimmorent-increasesvue) | Mieterhöhungen: „Wo ist eine Erhöhung möglich und wie hoch?“ – Potenzial je Vertrag (frühester Zugang, Wirksamkeit, Kappungsgrenze, |
| [`immo.document.vue`](#srcfeaturesimmoviewsdocumentsimmodocumentvue) | Ein Dokument: links die Vorschau (PDF, Bild), rechts Angaben, Bezüge und die KI-Auslesung mit der |
| [`immo.documents.vue`](#srcfeaturesimmoviewsdocumentsimmodocumentsvue) | Dokumente: Eingangskorb (Ablegen per Ziehen, Auswählen oder Kamera, Status-Fließband, Filter), |
| [`immo.letter-new.vue`](#srcfeaturesimmoviewsdocumentsimmoletter-newvue) | Neues Schreiben: aus einer Vorlage, als freier Text oder als KI-Entwurf – an einen Empfänger oder als Serienbrief |
| [`immo.letter.vue`](#srcfeaturesimmoviewsdocumentsimmolettervue) | Ein Schreiben (Brief, E-Mail, Eingang): Text mit Live-Vorschau, fehlende Angaben nachtragen, Anhänge aus der Akte, |
| [`immo.letters.vue`](#srcfeaturesimmoviewsdocumentsimmolettersvue) | Schriftverkehr: alle Schreiben (Entwürfe, versendet, Eingang), Korrespondenzakte je Mieter, Vertrag, Einheit oder Haus, |
| [`immo.acquisition.vue`](#srcfeaturesimmoviewsfinanceimmoacquisitionvue) | Ankauf ("Haus kaufen"): Kandidaten nach Stand als Pipeline, Kandidaten anlegen, mehrere Kandidaten vergleichen. |
| [`immo.finance.vue`](#srcfeaturesimmoviewsfinanceimmofinancevue) | Finanzen: Darlehen (mit Zinsbindungs-Radar), Steuer und Empfehlungen; der Reiter steht in der Adresse (?tab=loans\|tax\|recommendations) |
| [`immo.handover.vue`](#srcfeaturesimmoviewsfinanceimmohandovervue) | Übergabeprotokoll für das Handy: Wohnung und Art, Räume mit Zustand, Zählerstände, Schlüssel, Unterschrift auf dem Bildschirm (als Bilddokument) |
| [`immo.loan.vue`](#srcfeaturesimmoviewsfinanceimmoloanvue) | Darlehensakte: Konditionen (Phasen), Auszahlungen, Tilgungsplan, Ereignisse, Zinsbindungs-Radar mit § 489 BGB, Sicherheiten, Objekte, Dokumente |
| [`immo.operations.vue`](#srcfeaturesimmoviewsfinanceimmooperationsvue) | Betrieb: Pflichten, Technik, Energie, Versicherung, Mängel und Aufträge, Gewährleistung, Schlüssel, Neuvermietung, Empfehlungen |
| [`immo.prospect.vue`](#srcfeaturesimmoviewsfinanceimmoprospectvue) | Akte eines Kaufkandidaten: Überblick, Rechner (mit Szenarien), Prüfung (Due Diligence und Risikobericht), Finanzierungsangebote, |
| [`immo.dashboard.vue`](#srcfeaturesimmoviewsimmodashboardvue) | Startseite: "Heute zu tun" oben, darunter Karten nach Dringlichkeit. Alle Daten kommen in EINEM immoBatch-Aufruf |
| [`immo.entity-list.view.vue`](#srcfeaturesimmoviewsimmoentity-listviewvue) | Generische Liste einer Tabelle (Route immo-entities). ?new=1 öffnet gleich das Formular. |
| [`immo.explorer.vue`](#srcfeaturesimmoviewsimmoexplorervue) | „Alle Daten“: Verzeichnis aller Tabellen nach Fachbereich mit Suche; Klick öffnet die generische Liste. |
| [`immo.layout.vue`](#srcfeaturesimmoviewsimmolayoutvue) | Rahmen des Moduls Immoabrechnung: Reiternavigation, Eigentümerwahl, globale Suche, |
| [`immo.object-detail.vue`](#srcfeaturesimmoviewsimmoobject-detailvue) | Detailseite einer Ebene des Objekt-Baums (Eigentümer, Grundstück, Haus, Einheit) mit fester |
| [`immo.objects.vue`](#srcfeaturesimmoviewsimmoobjectsvue) | Häuser auf einen Blick: je Haus eine Karte mit Foto oder Schemazeichnung (Etagen, Belegung), Adresse, Belegung und Monatsmiete. |
| [`immo.parties.vue`](#srcfeaturesimmoviewsimmopartiesvue) | Personen (Mieter, Verpächter, Versorger …): Liste mit Rollen- und Namensverweisen. |
| [`immo.party-detail.vue`](#srcfeaturesimmoviewsimmoparty-detailvue) | Person mit Namenshistorie, Anschriften, Kontakten, Rollen und Verknüpfung zu Kunde/Lieferant. |
| [`immo.record.view.vue`](#srcfeaturesimmoviewsimmorecordviewvue) | Generische Detailseite eines Datensatzes (Route immo-record). |
| [`immo.settings.vue`](#srcfeaturesimmoviewsimmosettingsvue) | Einstellungen: Rechtsparameter, Prüfregeln, Rollen und Geltungsbereiche, Nummernkreise, Modul-Einstellungen, Selbstprüfung. |
| [`immo.meter-point.vue`](#srcfeaturesimmoviewsmetersimmometer-pointvue) | Messstellen-Akte: Übersicht (Verbrauch je Jahr mit Vorjahresvergleich, Verlauf), Geräte mit Registern und Eichfrist, |
| [`immo.meters.vue`](#srcfeaturesimmoviewsmetersimmometersvue) | Zähler: Haus wählen, dann Zählerbaum (Bild), Ablesung erfassen (Tabelle), Ablese-Rundgang (Handy) und Fälligkeiten. |
| [`immo.reading-round.vue`](#srcfeaturesimmoviewsmetersimmoreading-roundvue) | Ablese-Rundgang fürs Handy: Zähler in sinnvoller Reihenfolge, je Zähler große Eingabe oder Foto, KI-Vorschläge zum |
| [`immo.money-account.vue`](#srcfeaturesimmoviewsmoneyimmomoney-accountvue) | Mietkonto eines Vertrags (Route immo-money-account, :id = Vertrag). Der Inhalt steckt in money-account-statement. |
| [`immo.money-accounts.vue`](#srcfeaturesimmoviewsmoneyimmomoney-accountsvue) | Mietkonten und Rückstandsliste: Alterung der offenen Posten, alle Verträge mit Rückstand (Verzugstage, Hinweis auf |
| [`immo.money-bank.vue`](#srcfeaturesimmoviewsmoneyimmomoney-bankvue) | Bank-Eingang (Fließband): noch nicht zugeordnete Bankumsätze der Mietkonten mit dem besten Vorschlag je Zeile |
| [`immo.money-charges.vue`](#srcfeaturesimmoviewsmoneyimmomoney-chargesvue) | Sollstellung: Monatslauf (Vorschau, dann Erzeugen) und Liste aller Sollstellungen mit Filtern, Stornieren, Ausbuchen |
| [`immo.money-close.vue`](#srcfeaturesimmoviewsmoneyimmomoney-closevue) | Periodenabschluss mit Sperre: Zeitraum wählen, Prüfliste ansehen (Vorschau), festschreiben. Danach sind Sollstellungen und |
| [`immo.money-dunning.vue`](#srcfeaturesimmoviewsmoneyimmomoney-dunningvue) | Mahnwesen: Mahnvorschläge mit Stufe, Zinsen (Rechenweg sichtbar), Gebühr und Hinweis auf den kündigungsrelevanten Rückstand; |
| [`immo.money-outlook.vue`](#srcfeaturesimmoviewsmoneyimmomoney-outlookvue) | Vorschau und Kontrolle: Liquiditätsvorschau (offene und künftige Sollstellungen, erwartete Einzelposten), Kautionskonto-Prüfer |
| [`immo.money-owner.vue`](#srcfeaturesimmoviewsmoneyimmomoney-ownervue) | Eigentümerabrechnung und Verwalterhonorar (für Kunden mit Fremdverwaltung): Zeitraum wählen, Abrechnung berechnen |
| [`immo.money-profit.vue`](#srcfeaturesimmoviewsmoneyimmomoney-profitvue) | Gewinn-Cockpit (Anforderung A17: "In der Buchhaltung will ich stets über den Gewinn informiert werden"). |
| [`immo.process.vue`](#srcfeaturesimmoviewsprocessesimmoprocessvue) | Vorgangs-Ausführung: links die Schrittliste (Status, Fälligkeit, Zweige, Unter-Vorgänge), rechts der aktive Schritt |
| [`immo.processes.vue`](#srcfeaturesimmoviewsprocessesimmoprocessesvue) | Vorgänge: „Heute zu tun“, laufende Vorgänge (Filter, Fortschritt) und „Vorgang starten“ (Katalog der Vorlagen). |
| [`immo.reminders.vue`](#srcfeaturesimmoviewsremindersimmoremindersvue) | Fristen und Erinnerungen (Fristen-Ampel): überfällig, fällig, kommend, zurückgestellt – aus allen Quellen |
| [`immo.supply-contract.vue`](#srcfeaturesimmoviewstariffimmosupply-contractvue) | Liefervertrag (Strom, Gas, Wasser, Fernwärme …): Ergebnis des Tarifchecks in Sätzen, Preisstände mit Verlauf, Verbrauch, „Jetzt vergleichen“ |
| [`immo.tariff.vue`](#srcfeaturesimmoviewstariffimmotariffvue) | Tarifcheck: alle laufenden Lieferverträge (Strom, Gas, Wasser, Fernwärme …) je Haus mit Ampel. Die Datenbank rechnet (getTariffOverview): |
| [`immo.wizard.vue`](#srcfeaturesimmoviewswizardimmowizardvue) | Assistent "Haus anlegen": Eigentümer und Vorlage, Grundstück, Haus, Einheiten, Heizung, Zähler, Kostenarten, |

## src/features/immo/components/billing/billing-adjustments.vue

Korrekturen der Abrechnung: Umbuchung von Kosten zwischen zwei Mietern (Paar, Summe null) und Einzelkorrekturen (Zuschlag, Abzug, Rundung),
jeweils mit Pflicht-Begründung. Quelle und Aktionen: getSettlementAdjustments, saveSettlementAdjustmentPair, saveSettlementAdjustment (Fachpaket p9d).

## src/features/immo/components/billing/billing-ampel.vue

Frist als Ampel mit Resttagen (§ 556 Abs. 3 BGB); ampel kommt aus der Datenbank (red, yellow, green, done)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `ampel` | String |  | `'green'` |  |
| `days_left` | Number |  | `null` |  |

## src/features/immo/components/billing/billing-compare-table.vue

Vergleich zweier Abrechnungen je Mieter und Kostenart (Antwort von compareSettlements). Props: compare, label

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `compare` | Object | ja |  |  |
| `label` | String |  | `''` |  |

## src/features/immo/components/billing/billing-cost-dialog.vue

Kostenposition anlegen oder ändern (saveCostItem). Neue Positionen gehören zum Abrechnungskreis der Abrechnung, im Leistungszeitraum
ist der Abrechnungszeitraum vorbelegt. Props: modelValue, cost_item_id (leer = neu), preset { cost_type_code? }. Events: saved, upload

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `cost_item_id` | [Number,String] |  | `null` |  |
| `preset` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`, `saved`, `upload`

## src/features/immo/components/billing/billing-cost-take-dialog.vue

Kostenposition übernehmen: mode "ap" = aus einer ERP-Eingangsrechnung (costItemFromAp), mode "proposal" = aus einem Beleg-Vorschlag der
KI (costItemFromProposal). Die Position gehört zum Abrechnungskreis der Abrechnung; Kostenart und Zeitraum bestimmt der Benutzer.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `mode` | String |  | `'ap'` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/billing/billing-create-dialog.vue

Abrechnung anlegen: Haus (Abrechnungskreis) und Jahr wählen, der Zeitraum wird von der Datenbank vorgeschlagen (suggestSettlementPeriod)
und kann angepasst werden. Props: modelValue, preset { building_id?, billing_group_id?, year? }. Event: created(settlement_id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `preset` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`, `created`

## src/features/immo/components/billing/billing-legacy-dialog.vue

Bereits erstellte Abrechnung nacherfassen (Altbestand): Haus, Zeitraum, je Mieter Kostenanteil, Vorauszahlung und Zustelldatum;
die Abrechnung wird sofort festgeschrieben übernommen (immoSettlementImportLegacy). Ohne Zustelldatum entsteht ein Klärungspunkt.
Das PDF der damaligen Abrechnung lässt sich anhängen. Event: imported(settlement_id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |

**Events:** `update:modelValue`, `imported`

## src/features/immo/components/billing/billing-owner-gate.vue

Zeigt den Inhalt nur, wenn ein Eigentümer gewählt ist; sonst eine Auswahl "Für wen rechnen Sie ab?".
Hat der Benutzer genau einen Eigentümer, wird er sofort gewählt.

**Slots:** `default`

## src/features/immo/components/billing/billing-practice-table.vue

Vergleich "rechtlich geprüfte Rechnung" gegen "bisherige Praxis" je Mieter und Kostenart (Antwort von compareSettlementPractice). Props: compare, label

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `compare` | Object | ja |  |  |
| `label` | String |  | `''` |  |

## src/features/immo/components/billing/billing-reason-dialog.vue

Allgemeine Rückfrage mit Begründung (bestätigen, stornieren, neue Fassung, Verspätung entschuldigen, Vorauszahlung korrigieren …).
Props: modelValue, title, text, label, confirm (Knopftext), color, busy, error, required (Begründung Pflicht), no_reason (nur Rückfrage).
Der Slot "fields" nimmt zusätzliche Felder auf. Event: confirm(reason)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `title` | String |  | `''` |  |
| `text` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `confirm` | String |  | `'OK'` |  |
| `color` | String |  | `'primary'` |  |
| `busy` | Boolean |  |  |  |
| `error` | String |  | `''` |  |
| `required` | Boolean |  | `true` |  |
| `no_reason` | Boolean |  |  |  |
| `disabled` | Boolean |  |  |  |

**Events:** `update:modelValue`, `confirm`

**Slots:** `fields`

## src/features/immo/components/billing/billing-send-dialog.vue

Versand der Mieterabrechnung: je Mieter ein Anschreiben (Vorlage bk_settlement_cover) als Entwurf anlegen, Vorschau, fehlende Angaben
ergänzen, Anschreiben und Abrechnung als ein PDF ablegen und senden (immoCommunicationSend), danach den Versand anstoßen (immoDispatchRun).
Mit mehreren Mietern ("Alle versenden") läuft dasselbe nacheinander; Mieter mit fehlenden Angaben bleiben als Entwurf stehen.
Im Testbetrieb (Einstellung dispatch_mode = test) geht nichts hinaus; der Bildschirm sagt das deutlich.
Props: modelValue, rows (Mieterzeilen aus der Abrechnung). Event: done

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `rows` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`, `done`

## src/features/immo/components/billing/billing-status-chip.vue

Status der Abrechnung: Name aus dem Statuskatalog der Datenbank; Farbe nach den Kennzeichen des Katalogs (bearbeitbar, gesperrt, ersetzt)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `code` | String |  | `''` |  |
| `name` | String |  | `''` |  |

## src/features/immo/components/billing/billing-step-check.vue

Schritt 1 – Vollständigkeit: was fehlt noch (Ablesungen, Kostenbelege, Klärungspunkte, Verteilregeln), jeweils mit Sprung zur Stelle,
an der man es behebt. Quelle: getSettlementPrecheck (Datenbank). Die Texte der Punkte kommen von der Datenbank.

## src/features/immo/components/billing/billing-step-costs.vue

Schritt 2 – Kosten: Kostenpositionen je Kostenart mit Betrag, Zeitraum, angesetztem Anteil, Verteilerschlüssel und Beleg; Vorjahresvergleich
(getCostOverview); anlegen, ändern, löschen, aus ERP-Eingangsrechnung oder KI-Vorschlag übernehmen. Alle Zahlen liefert die Datenbank.

## src/features/immo/components/billing/billing-step-finalize.vue

Schritt 6 – Festschreiben: Zusammenfassung, Bedingungen (berechnet, keine sperrenden Befunde, Warnungen bestätigt) und der deutliche Rückfragedialog.
Nach dem Festschreiben ist die Abrechnung gesperrt; Änderungen nur über eine neue Fassung (mit Begründung). Weitere Aktionen: stornieren, abschließen.
Das Tor prüft die Datenbank (finalizeSettlement); die Bedingungen hier sind nur die sichtbare Vorabanzeige.

## src/features/immo/components/billing/billing-step-prepay.vue

Schritt 3 – Vorauszahlungen: Soll laut Vertrag und Ist aus dem Bankabgleich je Mieter, manuelle Korrektur mit Pflicht-Begründung
(setSettlementPrepayCorrection), Vorschlag der neuen Vorauszahlung (§ 560 Abs. 4 BGB) und Korrekturen zwischen Mietern.

## src/features/immo/components/billing/billing-step-result.vue

Schritt 4 – Berechnen und Vorschau: Ergebnis je Mieter (Kosten, Vorauszahlung, Nachzahlung oder Guthaben), aufklappbar bis zur einzelnen
Kostenart mit Schlüssel, Gesamtmenge und Anteil; Leerstandsanteil des Vermieters; Heizkosten (HeizkostenV) und CO2-Aufteilung;
Vorschau vor dem Rechnen (forecastSettlement); Vergleich mit dem Vorjahr und mit der bisherigen Praxis (compareSettlements, compareSettlementPractice).
Gerechnet wird ausschließlich in der Datenbank.

## src/features/immo/components/billing/billing-step-review.vue

Schritt 5 – Rechtsprüfung: alle Befunde nach Schwere (sperrend, bestätigungspflichtig, Hinweis) mit Rechtsgrundlage, Folge und dem, was zu tun
ist; Bestätigen mit Begründung (confirmComplianceFinding); Formprüfung je Mieterabrechnung (getSettlementFormCheck). Die Prüfung läuft in der Datenbank.

## src/features/immo/components/billing/billing-step-tenants.vue

Schritt 7 – Mieterabrechnungen: je Mieter das Mieterblatt am Bildschirm (getSettlementSheet), PDF-Vorschau und Ablegen (Druckdienst),
Zustellung erfassen (recordSettlementDelivery bzw. bei importierten Abrechnungen immoSettlementImportDelivery), Fristen (getSettlementDeadlines,
Verspätung nicht zu vertreten), Einwendungen und Belegeinsicht (getSettlementEvidence). Ein Versand aus dem Programm gibt es hier nicht:
das PDF wird abgelegt und die Zustellung vermerkt.

## src/features/immo/components/billing/billing-stepper.vue

Fortschritt des Ablaufs: jeder Schritt ist jederzeit anspringbar; Zustand (done, warn, todo, idle) kommt vom Arbeitsplatz

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `steps` | Array | ja |  |  |
| `active` | String |  | `''` |  |

**Events:** `select`

## src/features/immo/components/billing/billing-tenant-lines.vue

Rechenweg einer Mieterzeile: je Kostenart Schlüssel, Gesamtmenge, Anteil, Zeitanteil und Betrag (settlement_lines_immo über getSettlement).
Heizkosten nach HeizkostenV (Grund- und Verbrauchskosten, Kürzung) und CO2-Aufteilung stehen als eigene Blöcke. Props: tenant (Mieterzeile)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `tenant` | Object | ja |  |  |

## src/features/immo/components/billing/billing-year-dialog.vue

Jahr anlegen: Abrechnungen für alle Häuser des Eigentümers in einem Zug (createSettlementYear). Erst die Vorschau (dry_run) mit dem,
was angelegt und was übersprungen wird, dann das Anlegen. Event: created(Liste der neuen Abrechnungen)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `year_default` | Number |  | `null` |  |

**Events:** `update:modelValue`, `created`

## src/features/immo/components/clarifications/immo-clarification-card.vue

Ein Klärungspunkt (A20): Frage, Erläuterung, Bezug, Dringlichkeit, getroffene Annahme; Beantworten je Antwortart,
Zurückstellen, Verwerfen (mit Begründung). Hat die Antwort eine Folgeaktion, wird sie vor dem Übernehmen angezeigt
(„Mit dieser Antwort wird … gesetzt“) und muss bestätigt werden.

Props: item (Zeile aus immoClarificationsList)
Events: changed

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `item` | Object | ja |  |  |

**Events:** `changed`

## src/features/immo/components/compliance/immo-compliance-dialog.vue

Wiederverwendbarer Dialog „Rechtsprüfung“ für jeden Vorgang (Abrechnung, Mieterhöhung, Kündigung, Schreiben …).

Props: modelValue, entity_type, entity_id, title (optional), rule_code (optional), auto_run
Events: update:modelValue, status({ blocking, warning_open, can_finalize })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `entity_type` | String | ja |  |  |
| `entity_id` | [Number,String] | ja |  |  |
| `title` | String |  | `''` |  |
| `rule_code` | String |  | `''` |  |
| `auto_run` | Boolean |  | `true` |  |

**Events:** `update:modelValue`, `status`

## src/features/immo/components/compliance/immo-compliance-panel.vue

Rechtsprüfung eines Vorgangs (A14): Befunde nach Schwere, Rechtsgrundlage, Folge, Abhilfe-Link,
Bestätigung warnender Befunde mit Begründung, nicht geprüfte und abgeschaltete Regeln, erneut prüfen.

  sperrend  – nicht überspringbar, muss behoben werden
  warnend   – nur mit Begründung bestätigbar (Benutzer und Zeit werden festgehalten)
  Hinweis   – nur zur Kenntnis

Props: entity_type, entity_id, rule_code (Regel hervorheben), auto_run (beim Öffnen prüfen)
Events: status({ blocking, warning_open, can_finalize })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity_type` | String | ja |  |  |
| `entity_id` | [Number,String] | ja |  |  |
| `rule_code` | String |  | `''` |  |
| `auto_run` | Boolean |  |  |  |

**Events:** `status`

## src/features/immo/components/contracts/contract-deposit-tab.vue

Reiter „Kaution“: Vereinbarung (Art, Höhe, Raten), Anlage (Konto, Verzinsung), Bewegungen (Einzahlung, Zinsgutschrift,
Rückzahlung, Verrechnung, Korrektur) und Abrechnung bei Auszug. Bewegungen sind unveränderlich; Fehler werden nur durch eine
Korrekturbuchung mit Begründung berichtigt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `data` | Object | ja |  |  |
| `contract_id` | Number | ja |  |  |
| `readonly` | Boolean |  |  |  |

**Events:** `changed`

## src/features/immo/components/contracts/contract-increases-tab.vue

Reiter „Mieterhöhung“ der Vertragsakte: Möglichkeit nach § 558 (frühester Termin, Höchstbetrag, Sperren) und die Vorgänge des Vertrags.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `data` | Object | ja |  |  |
| `contract_id` | Number | ja |  |  |
| `readonly` | Boolean |  |  |  |

**Events:** `changed`

## src/features/immo/components/contracts/contract-letters-tab.vue

Reiter „Schriftverkehr“: Schreiben zu diesem Vertrag (Bereich Schriftverkehr, spät gebunden).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `contract_id` | Number | ja |  |  |

## src/features/immo/components/contracts/contract-overview-tab.vue

Reiter „Übersicht“ der Vertragsakte: Eckdaten, Parteien, Gegenstände, Laufzeit und Kündigungsregeln, Bedingungen,
Optionen, Klauseln und (bei Pacht) die Pachtangaben. Listen sind die generischen Listen der Plattform (Anlegen/Ändern/Löschen
mit allen Prüfungen der Datenbank).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `data` | Object | ja |  |  |
| `contract_id` | Number | ja |  |  |
| `readonly` | Boolean |  |  |  |

**Events:** `changed`

## src/features/immo/components/contracts/contract-payments-tab.vue

Reiter „Zahlungen“: Mietkonto des Vertrags (Bereich Geld, spät gebunden). Fehlt die Funktion, kommt ein Hinweis statt eines Fehlers.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `contract_id` | Number | ja |  |  |

## src/features/immo/components/contracts/contract-rent-tab.vue

Reiter „Miete“: laufende Positionen (Miete, Vorauszahlungen, Zuschläge, Stellplatz …) mit Änderung zum Stichtag,
Mietverlauf als Zeitstrahl, Staffelplan und Indexklauseln mit Indexständen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `data` | Object | ja |  |  |
| `contract_id` | Number | ja |  |  |
| `readonly` | Boolean |  |  |  |

**Events:** `changed`, `open-increase`

## src/features/immo/components/contracts/contract-termination-tab.vue

Reiter „Kündigung“: Terminrechner mit Rechtsgrundlage (beide Seiten), Kündigung erfassen (Formprüfung durch die Rechtsprüfung),
Widerspruch/Härte, Anwenden ins Vertragsende und Folgeschritte (Auszug, Kautionsabrechnung, Schlussabrechnung) als Vorgang.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `data` | Object | ja |  |  |
| `contract_id` | Number | ja |  |  |
| `readonly` | Boolean |  |  |  |

**Events:** `changed`

## src/features/immo/components/contracts/contracts-lookup.vue

Suchfeld für einen Datensatz einer Tabelle (Person, Einheit, Haus, Eigentümer …) über entityLookup.
Props: modelValue (Schlüssel), entity, label, filter (optional), error, clearable
Event: update:modelValue, picked(item)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | [Number,String] |  | `null` |  |
| `entity` | String | ja |  |  |
| `label` | String |  | `''` |  |
| `error` | String |  | `''` |  |
| `clearable` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `picked`

## src/features/immo/components/contracts/contracts-subnav.vue

Untermenü des Bereichs Verträge: Verträge, Mieterhöhungen, Kautionen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `current` | String |  | `'immo-contracts'` |  |

## src/features/immo/components/documents/immo-ai-consent.vue

KI-Einwilligung und Auftragsverarbeitung (Datenschutz), bevor das erste Dokument an einen KI-Dienst geht.
Zeigt Schalter, Einwilligung und Vertrag, den Einwilligungstext und die fehlenden Schritte.
Ohne Freigabe bleibt alles von Hand nutzbar – die KI ist nie Voraussetzung.

Props: owner_id (Eigentümer; leer = für den ganzen Mandanten), compact (nur Kurzzeile)
Events: status({ ok, missing[], provider_code, is_external })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `owner_id` | [Number,String] |  | `null` |  |
| `compact` | Boolean |  | `false` |  |

**Events:** `status`

## src/features/immo/components/documents/immo-correspondence-file.vue

Korrespondenzakte: alle ein- und ausgehenden Schreiben zu einem Mieter, Vertrag, einer Einheit oder einem Haus,
chronologisch (neueste zuerst) mit Versandstand und Zugang. Auch in anderen Bereichen einbindbar.

Props: entity_type, entity_id, embedded

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity_type` | String | ja |  |  |
| `entity_id` | [Number,String] | ja |  |  |

## src/features/immo/components/documents/immo-document-file.vue

Objektakte: alle Dokumente eines Dings (Haus, Einheit, Vertrag, Darlehen …) nach Kategorien,
dazu die Vollständigkeits-Anzeige ("Energieausweis fehlt"), die Aufbewahrungsfrist je Dokument
und für Abrechnungen das Belegpaket (Belege je Kostenposten, Lücken).
Auch Dokumente zugehöriger Dinge (Einheiten eines Hauses …) lassen sich einblenden.

Props: entity_type, entity_id, embedded
Events: changed

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity_type` | String | ja |  |  |
| `entity_id` | [Number,String] | ja |  |  |

**Events:** `changed`

## src/features/immo/components/documents/immo-document-flow.vue

Status-Fließband eines Dokuments: hochgeladen → in Auslesung → Vorschlag liegt vor → geprüft und übernommen.
Props: document_status, extraction_status, compact (nur Punkte)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `document_status` | String |  | `'uploaded'` |  |
| `extraction_status` | String |  | `''` |  |
| `compact` | Boolean |  | `false` |  |

## src/features/immo/components/documents/immo-document-intake.vue

Beleg-Eingang: Dateien ziehen, auswählen oder mit der Kamera aufnehmen (mehrere auf einmal; PDF, Bild,
E-Rechnung als XML). Je Datei Dokumentart wählen oder erkennen lassen, dazu die Bezüge (Haus, Einheit,
Vertrag, Zähler, Darlehen …) – ein Dokument hängt an beliebig vielen Dingen. Optional gleich auslesen lassen.
E-Rechnungen (XML) werden strukturiert gelesen, ohne KI.

Props: links (Vorbelegung der Bezüge), owner_id (Eigentümer), embedded (ohne Karte)
Events: done(Liste der Ergebnisse { document_id, duplicate, name, extraction_id? })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `links` | Array |  | `() =&gt; []` |  |
| `owner_id` | [Number,String] |  | `null` |  |

**Events:** `done`

## src/features/immo/components/documents/immo-document-viewer.vue

Dokumentvorschau: PDF und Bild direkt, Text als Text, alles andere als Download.
Die Datei kommt über den Download-Endpunkt (immoDocumentDownload, mit Rechteprüfung und Zugriffsprotokoll).

Props: document { id, mime_type, original_name, title }, page (Seite, zu der ein PDF springt)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `document` | Object | ja |  |  |
| `page` | Number |  | `0` |  |

## src/features/immo/components/documents/immo-extraction-review.vue

Vorschlags-Prüfung (Herzstück): die ausgelesenen Felder eines Dokuments mit Vertrauenswert und Fundstelle.
Je Feld übernehmen, ändern, verwerfen, später entscheiden oder als Klärungspunkt anlegen. Nichts wird ohne
ausdrückliche Entscheidung geschrieben; übernommene Werte behalten ihren Herkunftsnachweis (Dokument, Seite, Zitat).
Gruppiert nach Ziel-Datensatz (z. B. Kostenbeleg, Ablesung, Preisstand bei einer Versorgerrechnung).

Props: extraction_id, document { id, title, document_type_code }
Events: applied(result), goto_page(Seite)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `extraction_id` | [Number,String] | ja |  |  |
| `document` | Object | ja |  |  |

**Events:** `applied`, `goto_page`

## src/features/immo/components/documents/immo-letter-receive-dialog.vue

Posteingang: ein eingehendes Schreiben (Brief, E-Mail, Telefonat, Vermerk) erfassen und zuordnen.
Scan oder E-Mail-Datei kann angehängt werden; eine Antwortfrist legt automatisch eine Frist an.

Props: modelValue, defaults { in_reply_to_id, entity_links[] }
Events: update:modelValue, saved(Antwort mit communication_id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `defaults` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/documents/immo-letter-text.vue

Text eines Schreibens als Vorschau. Der Server liefert HTML mit Platzhaltern &lt;%name%&gt;; hier wird nur Text
angezeigt (kein v-html). Platzhalter ohne Wert stehen rot markiert im Text – das Schreiben ist dann nicht versendbar.

Props: html (Text vom Server), subject (Betreff, optional)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `html` | String |  | `''` |  |
| `subject` | String |  | `''` |  |
| `labels` | Object |  | `() =&gt; ({` |  |

## src/features/immo/components/documents/immo-link-picker.vue

Bezüge wählen: ein Dokument oder Schreiben kann an beliebig viele Dinge gehängt werden
(Haus, Einheit, Vertrag, Zähler, Darlehen …). Art wählen, Treffer suchen, hinzufügen.

v-model: Liste { entity_type, entity_id, label }
Props: label (Überschrift), only_types (Liste erlaubter Arten, leer = alle mit Dokumentenablage)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `hide_empty` | Boolean |  | `false` |  |
| `modelValue` | Array |  | `() =&gt; []` |  |
| `only_types` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`

## src/features/immo/components/documents/immo-prefill-button.vue

Knopf „Aus Dokument ausfüllen“ für beliebige Formulare. Dokument wählen (oder neu hochladen), Vorschlag mit Quelle,
Vertrauen und Zitat ansehen, die gewünschten Felder ankreuzen – sie werden ins Formular übernommen, aber noch nicht
gespeichert. Gespeichert wird erst mit dem Speichern-Knopf des Formulars.

Props:
  entity     Tabelle des Formulars (z. B. contracts_immo); daraus ergibt sich das Formular der Vorbelegung
  form_code  Formular der Vorbelegung ausdrücklich (sonst aus entity)
  id         Datensatz (leer bei Neuanlage)
Events: fill({ values, fields, applied, skipped }) – values: Schlüssel -&gt; Wert der angekreuzten Felder

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity` | String |  | `''` |  |
| `form_code` | String |  | `''` |  |
| `id` | [Number,String] |  | `null` |  |

**Events:** `fill`

## src/features/immo/components/documents/immo-template-admin.vue

Vorlagen und Textbausteine verwalten. Jede Änderung legt eine neue Fassung an (die alte endet am Vortag);
danach beginnt die rechtliche Prüfung von vorn. Zu sehen ist, wer wann geprüft hat. Nicht geprüfte Vorlagen
lassen sich nutzen, werden aber so gekennzeichnet. Vorschau mit echten Daten eines Vertrags.

## src/features/immo/components/finance/calc-input.vue

Zahlenfeld des Rechners; mit Regler, wenn min/max angegeben sind. Emittiert Zahl oder null.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | [Number,String] |  | `null` |  |
| `label` | String | ja |  |  |
| `suffix` | String |  | `''` |  |
| `hint` | String |  | `''` |  |
| `error` | [String,Array] |  | `''` |  |
| `min` | Number |  | `0` |  |
| `max` | Number |  | `null` |  |
| `step` | Number |  | `1` |  |

**Events:** `update:modelValue`

## src/features/immo/components/finance/finance-chart.vue

Linienkurve (SVG, ohne Zusatzpaket): points = [{ x: Datum/Zahl, y: Zahl }]; zweite Reihe optional

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `series` | Array |  | `() =&gt; []` |  |
| `label` | String |  | `''` | [{ points: [{ x, y }] }] |
| `xformat` | Function |  | `v =&gt; String(v).slice(0` |  |

## src/features/immo/components/finance/finance-kpi.vue

Kennzahl-Kachel: Bezeichnung, Wert, Hinweis; tone = good | warn | bad | ''

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `label` | String | ja |  |  |
| `value` | [String,Number] |  | `null` |  |
| `hint` | String |  | `''` |  |
| `tone` | String |  | `''` |  |

**Slots:** `default`

## src/features/immo/components/finance/finance-loans-tab.vue

Darlehensübersicht mit Kennzahlen, Zinsbindungs-Radar und Anlegen eines Darlehens

## src/features/immo/components/finance/finance-recommendations.vue

Empfehlungen mit Quelle und Rechenweg (Beleg aus der Datenbank, Rechtsgrundlage, Regel). Annehmen legt eine Frist an, Verwerfen verlangt einen Grund,
"Später" stellt zurück. Es sind Hinweise aus festen Regeln, keine Beratung. Bereich: finance (Darlehen, Steuer ...) oder operations (Betrieb, Gebäude).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `owner_id` | Number |  | `null` |  |
| `area` | String |  | `'finance'` |  |

## src/features/immo/components/finance/finance-tax-tab.vue

Steuer: Eigentümer und Jahr wählen, darunter Abschreibung, Erhaltungsaufwand, Anlage V, Grundsteuer und Spekulationsfrist

## src/features/immo/components/finance/handover-photos.vue

Fotos zu einem Raum oder Zähler im Übergabeprotokoll: Kamera des Handys (capture) oder vorhandenes Bild. Die Dateien bleiben bis zum
Abschluss im Speicher und werden dann als Dokumente an das Protokoll gehängt (siehe immo.handover.vue).

v-model: Liste von { key, file, url }
Props: label (Beschriftung für Screenreader und Dokumenttitel)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Array |  | `() =&gt; []` |  |
| `label` | String |  | `''` |  |
| `slot` | String |  | `''` |  |

**Events:** `update:modelValue`

## src/features/immo/components/finance/loan-create-dialog.vue

Darlehen anlegen: Vertrag, Gläubiger, Darlehenssumme, Konditionen der ersten Phase und erste Auszahlung in einem Zug

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/finance/loan-events.vue

Ereignisse eines Darlehens (Sondertilgung, Zinsänderung, Prolongation ...) mit Anzeige des Sondertilgungsrechts

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `loan_id` | [Number,String] | ja |  |  |
| `events` | Array |  | `() =&gt; []` |  |

**Events:** `changed`

## src/features/immo/components/finance/loan-schedule.vue

Tilgungsplan als Kurve und Tabelle (Plan und Ist), Restschuld zum Stichtag, CSV-Export

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `loan_id` | [Number,String] | ja |  |  |
| `fixed_until` | String |  | `''` |  |

## src/features/immo/components/finance/loan-termination.vue

Zinsbindungs-Radar je Darlehen: Ende der Zinsbindung, Sonderkündigungsrecht nach § 489 BGB (beide Lesarten mit Daten) und Anschlussvergleich.
Die Vorfälligkeitsschätzung ist UNVERBINDLICH; maßgeblich ist allein der Bescheid der Bank.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `loan_id` | [Number,String] | ja |  |  |

## src/features/immo/components/finance/ops-deadlines.vue

Fristenliste aus einer Auswertungsfunktion (Gewährleistung, Versicherung) mit Tabelle der Stammdaten darunter

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `fn` | String | ja |  |  |
| `title` | String | ja |  |  |
| `icon` | String |  | `'mdi-timer-outline'` |  |
| `building_id` | [Number,String] |  | `null` |  |

**Slots:** `default`

## src/features/immo/components/finance/ops-energy.vue

Energieausweis: Pflichtstatus, Ausweise, UNVERBINDLICHE Schätzung, Pflichtangaben im Inserat

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] |  | `null` |  |

## src/features/immo/components/finance/ops-obligations.vue

Pflichten- und Wartungskalender: Fälligkeiten, "Erledigt" mit Nachweis-Dokument, Wiederholung wird serverseitig fortgeschrieben

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] |  | `null` |  |

## src/features/immo/components/finance/ops-rental.vue

Neuvermietung: Inserate, Bewerber, Besichtigungen; DSGVO-Löschung abgelaufener Bewerberdaten

## src/features/immo/components/finance/prospect-calculator.vue

Ankaufsrechner: Eingaben links, zwei Fälle (Basisfall und Vergleichsfall) nebeneinander, Live-Rechnung beim Verstellen.
Gerechnet wird in der Datenbank (calcImmoProspect); die Oberfläche zeigt nur an. Jede Rechnung ist eine Schätzung auf Grundlage der Eingaben.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `prospect` | Object | ja |  |  |

**Events:** `calculated`

## src/features/immo/components/finance/prospect-closing.vue

Abschluss: Vollzugsprüfung, Kaufpreisaufteilung (Grund/Gebäude) und Überführung in den Bestand.
Die Überführung legt Grundstück, Haus, Einheiten, Eigentum und Erwerb an (ein Aufruf) und meldet sich am Vorgang "Haus kaufen" zurück.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `prospect` | Object | ja |  |  |

**Events:** `changed`

## src/features/immo/components/finance/prospect-create-dialog.vue

Kaufkandidat anlegen: nur die wenigen Angaben, die man beim Inserat schon kennt; alles Weitere in der Akte

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/finance/prospect-diligence.vue

Due-Diligence-Checkliste (Prüfpunkte mit Stand, Unterlage, Befund) und Risikobericht mit Ampel

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `prospect_id` | [Number,String] | ja |  |  |

**Events:** `changed`

## src/features/immo/components/finance/prospect-financing.vue

Finanzierungsangebote zu einem Kandidaten erfassen und nach Gesamtkosten in der Zinsbindung vergleichen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `prospect_id` | [Number,String] | ja |  |  |

## src/features/immo/components/finance/tax-annex.vue

Anlage-V-Zuarbeit je Eigentümer und Jahr zum Durchsehen und Exportieren (kein Steuerbescheid, keine Steuerberatung)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `owner_id` | Number |  | `null` |  |
| `year` | Number | ja |  |  |

## src/features/immo/components/finance/tax-capex.vue

Investitionen und Erhaltungsaufwand: Einordnung, 15-Prozent-Grenze (anschaffungsnahe Herstellungskosten), Verteilung nach § 82b EStDV

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `owner_id` | Number |  | `null` |  |

## src/features/immo/components/finance/tax-depreciation.vue

Abschreibung (AfA) je Eigentümer und Jahr: Stränge mit Satz und Betrag, Strang anlegen, Jahr festschreiben

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `owner_id` | Number |  | `null` |  |
| `year` | Number | ja |  |  |

## src/features/immo/components/finance/tax-property.vue

Grundsteuer: Bescheide mit Raten und Einspruchsfrist; Bescheid erfassen erzeugt die Raten in der Datenbank

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `year` | Number | ja |  |  |

## src/features/immo/components/finance/tax-speculation.vue

Spekulationsfrist (§ 23 EStG): je Erwerb eine Ampel mit dem Datum, ab dem ein Verkauf steuerfrei wäre; Gewinnschätzung bei Verkaufspreis

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `owner_id` | Number |  | `null` |  |

## src/features/immo/components/immo-attachment-tab.vue

Reiter eines Datensatzes: Dokumente, Notizen, Fristen, Klärungspunkte, Verlauf.
Ist die API-Funktion noch nicht gebaut (IMMO_FUNCTION_UNKNOWN / IMMO_NOT_IMPLEMENTED),
erscheint ein erklärender Leerzustand statt eines Fehlers.

Props: kind ('documents'|'notes'|'deadlines'|'clarifications'|'history'), entity_type, entity_id

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `kind` | String | ja |  |  |
| `entity_type` | String | ja |  |  |
| `entity_id` | [String,Number] | ja |  |  |

## src/features/immo/components/immo-entity-detail.vue

Generische Detailansicht: Kopf, Felder, Unterlisten der Kind-Tabellen (eingebettete Listen
mit Anlegen) und Reiter für Dokumente, Notizen, Fristen, Klärungspunkte, Verlauf, soweit
der Entitätstyp sie erlaubt.

Props:
  entity, id
  featured   feste Unterlisten als eigene Reiter vorn: [{ entity, column, title? }]
  back_to    Route-Objekt für den Rückweg
  extra_tabs weitere Reiter [{ key, title, icon }] – Inhalt im Slot "tab-&lt;key&gt;"
Slots: header-extra (neben dem Titel), summary (über den Reitern), tab-&lt;key&gt;
Events: loaded(record), deleted

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity` | String | ja |  |  |
| `id` | [String,Number] | ja |  |  |
| `featured` | Array |  | `() =&gt; []` |  |
| `back_to` | Object |  | `null` |  |
| `extra_tabs` | Array |  | `() =&gt; []` |  |

**Events:** `loaded`, `deleted`

**Slots:** `default`, `header-extra`, `summary`

## src/features/immo/components/immo-entity-dialog.vue

Dialog mit dem generischen Formular (Anlegen, Bearbeiten, zum Stichtag ändern).

Props: modelValue (offen), entity, id, defaults, mode ('auto'|'change'), title, hide
Events: update:modelValue, saved(result)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `entity` | String | ja |  |  |
| `id` | [String,Number] |  | `null` |  |
| `defaults` | Object |  | `() =&gt; ({` |  |
| `mode` | String |  | `'auto'` |  |
| `title` | String |  | `''` |  |
| `hide` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/immo-entity-form.vue

Generisches Formular einer Tabelle aus den Metadaten (metaEntity).

Props:
  entity   Tabellenname (z. B. buildings_immo)
  id       Schlüssel des Datensatzes; leer = Neuanlage
  defaults Vorbelegung bei Neuanlage, z. B. { building_id: 5 }
  mode     'auto' (Standard: create/edit nach id) | 'change' (zum Stichtag ändern)
  effective_on  Vorbelegung des Stichtags im Modus change
  hide     Spalten, die nicht gezeigt werden (z. B. die Verweisspalte einer Unterliste)
Events:
  saved(result)   Antwort von entitySave/entityChangeFrom
  cancel
  dirty(bool)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity` | String | ja |  |  |
| `id` | [String,Number] |  | `null` |  |
| `defaults` | Object |  | `() =&gt; ({` |  |
| `mode` | String |  | `'auto'` |  |
| `effective_on` | String |  | `''` |  |
| `hide` | Array |  | `() =&gt; []` |  |

**Events:** `saved`, `cancel`, `dirty`

## src/features/immo/components/immo-entity-list.vue

Generische Liste einer Tabelle, serverseitig (entityList): Suche, Filter-Chips je Spalte
nach Feldart, Sortierung, Seiten, Spaltenwahl, Stichtag bei Zeitraum-Tabellen, CSV-Export.

Props:
  entity          Tabellenname
  parent_column   Verweisspalte einer Unterliste (fester Filter) + parent_id
  parent_id
  defaults        Vorbelegung beim Anlegen (Standard: { [parent_column]: parent_id })
  embedded        eingebettet (kompakt, ohne Kopf)
  title           Überschrift (leer = Name der Tabelle)
  navigate        Zeilenklick öffnet die Detailseite (Standard: ja, Kataloge öffnen das Formular)
Events: open(row), changed

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity` | String | ja |  |  |
| `parent_column` | String |  | `''` |  |
| `parent_id` | [String,Number] |  | `null` |  |
| `defaults` | Object |  | `() =&gt; ({` |  |
| `embedded` | Boolean |  |  |  |
| `title` | String |  | `''` |  |
| `navigate` | Boolean |  | `true` |  |
| `base_filter` | Array |  | `() =&gt; []` |  |

**Events:** `open`, `changed`

## src/features/immo/components/immo-field.vue

Ein Feld nach Spaltenart der Metadaten (kind): Text, Langtext, Zahl, Geld, Prozent,
Datum, Zeitpunkt, Uhrzeit, Ja/Nein, Katalog-Auswahl, Verweis mit Suche, Liste, jsonb.

Props: column (Spalte aus metaEntity), entity (Tabelle), modelValue, label_text (Klartext
       des Verweises, für die Anzeige vor der Suche), error (Text), disabled
Events: update:modelValue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `column` | Object | ja |  |  |
| `entity` | String | ja |  |  |
| `modelValue` |  |  | `null` |  |
| `label_text` | String |  | `''` |  |
| `error` | String |  | `''` |  |
| `disabled` | Boolean |  |  |  |
| `extra_options` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`

## src/features/immo/components/immo-json-editor.vue

Strukturierter Editor für jsonb-Felder: flache Objekte als Schlüssel-Wert-Zeilen,
alles andere (Listen, Verschachteltes) als Text mit Prüfung. Umschaltbar.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` |  |  | `null` |  |
| `label` | String |  | `''` |  |
| `disabled` | Boolean |  |  |  |
| `error` | String |  | `''` |  |

**Events:** `update:modelValue`

## src/features/immo/components/immo-profit-badge.vue

Gewinn-Anzeige (A17). Ruft getImmoProfitBadge (Fachpaket Zahlungen/Hauptbuch); ist die Funktion
noch nicht verfügbar, fehlt der Eigentümer oder fehlt das Recht ledger.view_profit, zeigt sie
einen Leerzustand statt eines Fehlers.

Props: compact (kleine Form für die Kopfzeile)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `compact` | Boolean |  |  |  |

## src/features/immo/components/immo-ref-link.vue

Verweis auf einen Datensatz (Entitätstyp + Nummer) als Link mit Klartext.
Props: entity_type, entity_id, plain (nur Text ohne Link), label (Label vom Server, unverändert)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity_type` | String |  | `''` |  |
| `entity_id` | [Number,String] |  | `null` |  |
| `plain` | Boolean |  | `false` |  |
| `label` | String |  | `''` |  |

## src/features/immo/components/immo-search.vue

Globale Suche im Modulkopf (search): Personen, Eigentümer, Grundstücke, Häuser, Einheiten,
Verträge, Zähler, Dokumente, Vorgänge, Fristen. Strg+K / "/" setzt den Fokus hierher.

## src/features/immo/components/immo-tree-node.vue

Knoten des Objekt-Baums (Eigentümer → Grundstück → Haus → Einheit), Kinder werden beim
Aufklappen geladen. Props: node { type, entity, id, label, sub }, depth

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `node` | Object | ja |  |  |
| `depth` | Number |  | `0` |  |

## src/features/immo/components/immo-upload-dialog.vue

Beleg hochladen (immoDocumentUpload, multipart). Dokumente entstehen nur über den Upload,
nicht über das generische Formular.

Props: modelValue (offen), link { entity_type, entity_id } optional (Verknüpfung beim Hochladen)
Events: update:modelValue, uploaded({ document_id, duplicate })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `link` | Object |  | `null` |  |
| `preset_type` | String |  | `null` |  |

**Events:** `update:modelValue`, `uploaded`

## src/features/immo/components/meters/immo-building-meters.vue

Reiter „Zähler“ in der Haus-Detailseite: Zählerbaum des Hauses mit schnellen Wegen zu Ablesung, Rundgang und Fälligkeiten.

Props: building_id

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] | ja |  |  |

## src/features/immo/components/meters/immo-doc-preview-dialog.vue

Vorschau eines Belegs (Bild, PDF, Text) mit Download. Die Datei kommt über immoDocumentDownload (inline); der Server
liefert nur Bilder, PDF und Text inline aus, alles andere nur als Download.

Props: modelValue, doc { id, title, original_name, mime_type }

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `doc` | Object |  | `null` |  |

**Events:** `update:modelValue`

## src/features/immo/components/meters/immo-meter-consumption.vue

Verbrauch je Jahr mit Vorjahresvergleich (Balken, Veränderung in Prozent), je Messstelle; auch für virtuelle Messstellen
(Rest). Ein Aufruf mit allen Jahren (immoBatch von getPointConsumption).

Props: point_id, unit (Kurzzeichen), years (Anzahl, Standard 5)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `point_id` | [Number,String] | ja |  |  |
| `unit` | String |  | `''` |  |
| `years` | Number |  | `5` |  |

## src/features/immo/components/meters/immo-meter-devices.vue

Geräte einer Messstelle (auch frühere) mit Registern, Eichfrist und Fernauslesung. Anlegen und Bearbeiten über die
generischen Formulare, Zählerwechsel über die Strukturänderung.

Props: point (Messstelle), building_id (für den Zählerwechsel)
Events: changed

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `point` | Object | ja |  |  |
| `building_id` | [Number,String] |  | `null` |  |

**Events:** `changed`

## src/features/immo/components/meters/immo-meter-documents.vue

Belege am Zähler (A18): alle verknüpften Dokumente der Messstelle und ihrer Geräte und Ablesungen (Versorgerrechnung,
Wartung, Eichschein, Foto) mit Vorschau und Download direkt hier; „Beleg hochladen“ verknüpft automatisch.

Props: point_id, devices [{ id, serial_no }]

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `point_id` | [Number,String] | ja |  |  |
| `devices` | Array |  | `() =&gt; []` |  |

**Events:** `changed`

## src/features/immo/components/meters/immo-meter-due.vue

Fälligkeiten rund um die Zähler eines Hauses: fehlende Ablesungen zum Stichtag, abgelaufene und bald ablaufende Eichfristen,
offene Plausibilitätsbefunde und die Zähler-Erinnerungen aus der Fristen-Sammelstelle.

Props: building_id, key_date

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] | ja |  |  |
| `key_date` | String |  | `''` |  |

## src/features/immo/components/meters/immo-meter-node.vue

Ein Knoten des Zählerbilds: Karte der Messstelle (Sparte, Zuordnung, Seriennummer, letzter Stand, Verbrauch im Zeitraum,
Warnsymbole, Rechenweg) und darunter die Kinder. Rekursiv.

Props: node (Knoten aus getMeterTree), findings (Map Messstelle -&gt; offene Befunde), units (Map Einheit -&gt; Name), to (Stichtag/Zeitraumende)
Events: read(point), edit(point), swap(point), add_submeter(point)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `node` | Object | ja |  |  |
| `findings` | Object |  | `() =&gt; ({` |  |
| `units` | Object |  | `() =&gt; ({` |  |
| `names` | Object |  | `() =&gt; ({` |  |
| `to` | String |  | `''` |  |

**Events:** `read`, `edit`, `swap`, `add_submeter`

## src/features/immo/components/meters/immo-meter-readings-compact.vue

Verlaufskurve einer Messstelle für die Übersicht der Akte (nur die Kurve, ohne Tabelle).

Props: point_id, unit (Kurzzeichen)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `point_id` | [Number,String] | ja |  |  |
| `unit` | String |  | `''` |  |

## src/features/immo/components/meters/immo-meter-readings.vue

Ablesungen einer Messstelle: Verlaufskurve und Tabelle (Datum, Register, Stand, Art, Herkunft, Beleg). Neue Ablesung,
Korrektur über das generische Formular, Foto/Beleg der Ablesung ansehen.

Props: point { id, name, unit_code }, registers [{ id, label, register_type_code }]

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `point` | Object | ja |  |  |
| `registers` | Array |  | `() =&gt; []` |  |

**Events:** `changed`

## src/features/immo/components/meters/immo-meter-tariff.vue

Liefervertrag und Tarif der Messstelle. Der Tarifcheck (getTariffOverview / checkTariff) wird gerade gebaut und
spät gebunden: ist er in der Datenbank noch nicht vorhanden, erklärt ein Hinweis, was hier erscheint. Die Verträge der
Messstelle selbst kommen aus den Verknüpfungen (supply_contract_points_immo).

Props: point_id, building_id

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `point_id` | [Number,String] | ja |  |  |
| `building_id` | [Number,String] |  | `null` |  |

## src/features/immo/components/meters/immo-meter-tree.vue

Zählerbaum eines Hauses als Bild: Hauptzähler, Unterzähler und die Rest-Messstelle mit Vorzeichen, letztem Stand,
Verbrauch im Zeitraum, Warnsymbolen und aufklappbarem Rechenweg. Strukturänderungen (Zählerwechsel, Unterzähler,
Messstelle anlegen) laufen über die Änderungsfunktionen bzw. die generischen Formulare.

Props: building_id, period_from, period_to (JJJJ-MM-TT), compact
Events: loaded(flat: [{ point, node }]) – für Stapel und Fälligkeiten
expose: reload()

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] | ja |  |  |
| `period_from` | String | ja |  |  |
| `period_to` | String | ja |  |  |

**Events:** `loaded`

## src/features/immo/components/meters/immo-meter-upload-dialog.vue

Beleg am Zähler hochladen: wird automatisch mit der Messstelle (oder dem gewählten Gerät) verknüpft.

Props: modelValue, point_id, devices [{ id, serial_no }], document_type_code (Vorgabe)
Events: update:modelValue, uploaded({ document_id, duplicate })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `point_id` | [Number,String] | ja |  |  |
| `devices` | Array |  | `() =&gt; []` |  |
| `document_type_code` | String |  | `'utility_invoice'` |  |

**Events:** `update:modelValue`, `uploaded`

## src/features/immo/components/meters/immo-reading-batch.vue

Ablesung erfassen als Tabelle: alle Zähler eines Hauses zum Stichtag auf einen Blick (Vorwert, neuer Wert, Verbrauch sofort,
Hinweis sofort farbig). Speichern in einem Aufruf (saveReadingsBatch); danach steht je Zeile das Ergebnis der Plausibilität.
Zwischenablesung bei Mieterwechsel: Ableseweise „Mieterwechsel“, Einheit und Mietvertrag wählen.

Props: building_id, key_date
Events: saved

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] | ja |  |  |
| `key_date` | String |  | `''` |  |

**Events:** `saved`

## src/features/immo/components/meters/immo-reading-chart.vue

Verlaufskurve der Zählerstände (SVG, ohne Zusatzpaket). Fallende Stände und Schätzungen sind markiert; die Punkte
sind Schaltflächen (Tastatur) und nennen Datum und Stand.

Props: points [{ id, date, value, estimated }], unit (Kurzzeichen)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `points` | Array |  | `() =&gt; []` |  |
| `unit` | String |  | `''` |  |

## src/features/immo/components/meters/immo-reading-dialog.vue

Einzelne Ablesung erfassen: Register, Datum, Stand, Ableseweise; zeigt Vorwert und Verbrauch sofort und danach die
Befunde der Plausibilität (verändern oder verhindern die Ablesung nie).

Props: modelValue, point { id, name, unit_code }, on (Vorgabedatum, JJJJ-MM-TT)
Events: update:modelValue, saved

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `point` | Object |  | `null` |  |
| `on` | String |  | `''` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/meters/immo-reading-rounds.vue

Ablese-Rundgänge eines Hauses: neuen Rundgang starten (Stichtag, Name) und angefangene Rundgänge fortsetzen.
Der Rundgang selbst ist die Handy-Ansicht (Route immo-reading-round).

Props: building_id, key_date

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] | ja |  |  |
| `key_date` | String |  | `''` |  |

## src/features/immo/components/meters/immo-round-proposal.vue

Vorschlag aus einem Zählerfoto zum Bestätigen oder Korrigieren (A22): erkannte Zählernummer und Zuordnung, je Register der
erkannte Wert mit Einheit und Vertrauen, Stichtag. Ein Vorschlag ist nie eine Tatsache: erst „Übernehmen“ erzeugt die
Ablesung (confirmReadingProposal). Auffällige Werte brauchen eine Begründung (IMMO_NEEDS_CONFIRMATION), ein erkannter
Gerätewechsel ausdrücklich eine Entscheidung.

Props: proposal, point (zugeordnete Messstelle oder null), points (zur Auswahl, wenn nicht zugeordnet), key_date, show_point (Name zeigen)
Events: changed (Vorschlag wurde übernommen oder abgelehnt)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `proposal` | Object | ja |  |  |
| `point` | Object |  | `null` |  |
| `points` | Array |  | `() =&gt; []` |  |
| `key_date` | String |  | `''` |  |
| `show_point` | Boolean |  | `false` |  |

**Events:** `changed`

## src/features/immo/components/meters/immo-round-step.vue

Ein Zähler im Ablese-Rundgang (für das Handy gebaut): große Eingabe je Register ODER Foto aufnehmen. Nach dem Foto erscheint
(sobald die Auslesung läuft) der Vorschlag zum Bestätigen; ohne KI geht alles von Hand. Speichern führt zum nächsten Zähler.

Props: step (Zähler des Rundgangs), round, position, total, points, proposals_of_point
Events: saved, prev, next, reload

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `step` | Object | ja |  |  |
| `round` | Object | ja |  |  |
| `position` | Number |  | `1` |  |
| `total` | Number |  | `1` |  |
| `points` | Array |  | `() =&gt; []` |  |
| `proposals_of_point` | Array |  | `() =&gt; []` |  |

**Events:** `saved`, `prev`, `next`, `reload`

## src/features/immo/components/meters/immo-structure-dialog.vue

Strukturänderung am Zählerbaum: Zählerwechsel (changeMeterSwap) und Unterzähler hinzufügen (changeSubmeter).
Erst Vorschau (dry_run, nichts wird gespeichert), dann Ausführen. Fehlt die Funktion in der Datenbank, steht ein Hinweis
statt eines Fehlers und der Anwender kann stattdessen die Messstelle im Formular bearbeiten.

Props: modelValue, kind ('swap'|'submeter'), point (bei swap die Messstelle, bei submeter die Rest-Messstelle), building_id, on
Events: update:modelValue, saved

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `kind` | String | ja |  |  |
| `point` | Object |  | `null` |  |
| `building_id` | [Number,String] |  | `null` |  |
| `on` | String |  | `''` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/money/money-account-statement.vue

Mietkonto eines Vertrags: Kontoauszug (Soll, Haben, Saldo), offene Posten mit Verzugstagen, Verrechnung nach § 366/367 BGB
erklärt, Zahlungsvereinbarung, Mietminderungen und die Knöpfe Sollstellung hinzufügen, Mahnung vorbereiten, Minderung, Zahlungsplan.
Wird von der Ansicht "Mietkonto" benutzt und kann in andere Vertragsansichten eingebettet werden.
Props: contract_id (Zahl)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `contract_id` | Number | ja |  |  |

**Events:** `loaded`

## src/features/immo/components/money/money-amount.vue

Betrag in der Landesschreibweise; mit signed werden Minusbeträge hervorgehoben (Rückstand, Verlust)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `value` | [Number,String] |  | `null` |  |
| `signed` | Boolean |  |  |  |
| `dash` | Boolean |  | `true` |  |

## src/features/immo/components/money/money-bank-accounts.vue

Bankkonten des Eigentümers im Bank-Eingang: zeigt die verknüpften Konten des ERP (Bank, IBAN, letzter Abruf, offene Umsätze),
ruft die Umsätze wie im Banking-Modul ab (FinTS mit PIN und TAN) und verknüpft ein Konto des ERP mit dem Eigentümer.
Erst ein verknüpftes Konto bringt Umsätze in den Bank-Eingang.

Events: synced({ bank_account_id, imported_count }) nach einem Abruf, changed() nach Verknüpfen oder Lösen

**Events:** `synced`, `changed`

## src/features/immo/components/money/money-charge-dialog.vue

Eine Sollstellung stornieren (Fehler, falsche Anlage) oder ausbuchen (Forderung ist nicht mehr einbringlich).
Beides braucht eine Begründung; Ausbuchen auch einen Grund aus dem Katalog, optional einen Teilbetrag.
Rechtsbezug Ausbuchen: § 397 BGB (Erlass), § 195 ff. BGB (Verjährung) – siehe Hinweis im Dialog.
Props: modelValue, mode ('cancel'|'writeoff'), charge { id, label, open }

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `mode` | String |  | `'cancel'` |  |
| `charge` | Object |  | `null` |  |

**Events:** `update:modelValue`, `done`

## src/features/immo/components/money/money-contract-picker.vue

Vertragssuche mit Treffern vom Server (Vertragsnummer, Titel); modelValue = Vertrags-Nummer (id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | [Number,String] |  | `null` |  |
| `label` | String |  | `''` |  |
| `initial` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`

## src/features/immo/components/money/money-manual-charge-dialog.vue

Manuelle Sollstellung (z. B. Schlüsselersatz, Nachzahlung, Mahngebühr, Reparaturumlage) auf einem Vertrag.
Props: modelValue, contract_id (optional, sonst Auswahl), contract_label

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `contract_id` | Number |  | `null` |  |
| `contract_label` | String |  | `''` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/money/money-owner-gate.vue

Zeigt den Inhalt nur, wenn ein Eigentümer gewählt ist; sonst eine Auswahl ("Für wen wollen Sie arbeiten?").
Hat der Benutzer genau einen Eigentümer, wird er sofort gewählt.

**Slots:** `default`

## src/features/immo/components/money/money-payment-dialog.vue

Zahlung zuordnen (von Hand): Vertrag suchen, Zahler (Mieter, Amt, Dritter), offene Posten mit Betragsfeldern
(vorbelegt aus dem Plan der Datenbank), Rest (Guthaben, offen lassen, zurückweisen), Sammelzahlung auf mehrere Verträge.
Vorschau und Buchung laufen über previewImmoPayment, assignImmoPaymentManually und bookImmoPayment (parts).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `tx` | Object |  | `null` |  |
| `initial_contract` | Number |  | `null` | { bank_transaction_id, amount, transdate, remote_name, purpose } |
| `initial_label` | String |  | `''` |  |

**Events:** `update:modelValue`, `booked`

## src/features/immo/components/money/money-plan-dialog.vue

Zahlungsvereinbarung: Raten, Stundung oder Kostenübernahme durch Dritte (Amt) für gewählte offene Posten.
Die Raten werden von der Datenbank berechnet (letzte Rate gleicht Rundung aus). Verfallklausel und Unterschrift des Schuldners
sind Teil der Vereinbarung; ohne Unterschrift bleibt sie ein Entwurf.
Props: modelValue, contract_id

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `contract_id` | Number |  | `null` |  |

**Events:** `update:modelValue`, `done`

## src/features/immo/components/money/money-plan-table.vue

Abgleich einer Zahlung mit dem Vertrag: je Posten Soll (offen vorher), Zahlung (Ist), Rest danach.
Miete und Nebenkosten-Vorauszahlung stehen getrennt. Der Rest der Zahlung steht als eigene Zeile (Guthaben/offen).
Props: plan (Plan der Datenbank: lines[], amount, allocated, remainder), editable (Beträge je Zeile änderbar)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `plan` | Object |  | `null` |  |
| `editable` | Boolean |  |  |  |

**Events:** `amount`

## src/features/immo/components/money/money-profit-drill.vue

Drilldown einer Ergebniszeile bis zur Buchung: zeigt die Zahlungszuordnungen, manuellen Posten und Belegbuchungen,
aus denen die Zahl besteht, mit Herkunft. Jede Zeile führt zum Datensatz.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `category_code` | String |  | `''` |  |
| `title` | String |  | `''` |  |
| `owner_id` | Number |  | `null` |  |
| `building_id` | Number |  | `null` |  |
| `year` | Number |  | `null` |  |

**Events:** `update:modelValue`

## src/features/immo/components/money/money-reduction-dialog.vue

Mietminderung erfassen und auf die Sollstellungen anwenden.
Rechtsgrundlage: § 536 BGB (Minderung kraft Gesetzes bei Mangel), § 536c BGB (Mängelanzeige), bei Wohnraum § 536 Abs. 4 BGB
(abweichende Vereinbarung zum Nachteil des Mieters unwirksam). Ohne Mängelanzeige warnt das Programm, speichert aber.
Props: modelValue, contract_id

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `contract_id` | Number |  | `null` |  |

**Events:** `update:modelValue`, `done`

## src/features/immo/components/money/money-tabs.vue

Unterreiter des Bereichs "Geld": Gewinn, Bank-Eingang, Sollstellung, Mietkonten, Mahnwesen,
Vorschau und Kontrolle, Eigentümerabrechnung, Periodenabschluss. Jede Ansicht bindet ihn unter dem Seitenkopf ein.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `counts` | Object |  | `() =&gt; ({` | Zähler je Reiter, z. B. { bank: 4 } |

## src/features/immo/components/money/money-trend-chart.vue

Monatsverlauf des Ergebnisses als Balken (SVG, ohne Zusatzbibliothek) mit gestricheltem Soll-Strich, falls vorhanden.
Props: months [{ month: 'JJJJ-MM-01', profit, soll? }]

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `months` | Array |  | `() =&gt; []` |  |

## src/features/immo/components/money/money-waterfall.vue

Wasserfall des Ergebnisses als waagerechte Balken (auch auf dem Handy lesbar): Einnahmen bauen auf, Ausgaben mindern,
am Ende steht das Ergebnis. Reine CSS-Darstellung, keine Zusatzbibliothek.
Props: lines [{ category_code, name, amount, direction, in_profit }], result

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `lines` | Array |  | `() =&gt; []` |  |
| `result` | Number |  | `0` |  |

**Events:** `drill`

## src/features/immo/components/nav/immo-xlinks.vue

Querverbindungen: aus einer Akte (Eigentümer, Grundstück, Haus, Einheit, Person) mit einem Klick in die Nachbarbereiche.
Props: kind (owner | plot | building | unit | party), entity_id. Zeigt nur Ziele, die es gibt und für die der Benutzer das Recht hat.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `kind` | String | ja |  |  |
| `entity_id` | [Number,String] | ja |  |  |

## src/features/immo/components/object/object-meters.vue

Zähler einer Einheit oder eines Grundstücks mit letzter Ablesung (Reiter „Zähler“ der Objektakte).
Für Häuser gibt es den Zählerbaum (immo-building-meters). Ein Aufruf: getMeterTree mit der letzten Ablesung je Messstelle. Die Datenbank liefert die Ablesung, hier wird nur angezeigt.
Props: scope { type: unit|plot, id }

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `scope` | Object | ja |  |  |

## src/features/immo/components/object/object-result.vue

Ergebnis eines Hauses oder Eigentümers für ein Jahr (Reiter „Ergebnis“ der Objektakte): Einnahmen, Ausgaben, Gewinn,
Vorjahr und Hochrechnung. Die Datenbank rechnet (immo_api_profit_badge, Recht ledger.view_profit); hier wird nur angezeigt.
Ohne gewählten Eigentümer bietet das Haus eine Auswahl an.
Props: scope { type: building|owner, id }

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `scope` | Object | ja |  |  |

## src/features/immo/components/object/object-settlements.vue

Abrechnungen eines Hauses (Reiter „Abrechnungen“ der Objektakte). Ein Aufruf: getSettlementDeadlineOverview {building_id} liefert Zeitraum, Frist und Stand je Abrechnung; hier wird nur gelistet.
Props: building_id

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `building_id` | [Number,String] | ja |  |  |

## src/features/immo/components/object/object-tariff.vue

Lieferverträge (Strom, Gas, Wasser …) eines Hauses oder Eigentümers mit Ampel (Reiter „Lieferverträge“ der Objektakte).
Die Datenbank rechnet die Ampel (getTariffOverview); ein Klick führt zum Vertrag mit Vergleich.
Props: scope { type: building|owner, id }

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `scope` | Object | ja |  |  |

## src/features/immo/components/processes/immo-process-list.vue

Liste der Vorgänge mit Filtern (meine, überfällig, Status, Objektart) und Fortschrittsbalken.

Props: entity_type, entity_id (festes Objekt, z. B. aus der Objektansicht), embedded
Events: open(process)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entity_type` | String |  | `''` |  |
| `entity_id` | [Number,String] |  | `null` |  |

**Events:** `open`

## src/features/immo/components/processes/immo-process-start.vue

Vorgang starten: Katalog der Vorlagen (Daten der Vorgangsmaschine) nach Bereich gruppiert, mit Suche.
Nach der Wahl einer Vorlage wird der Bezug (Objekt oder Vertrag) über die Suche gewählt.

Props: preset { entity_type, entity_id } optional (Bezug vorbelegt, z. B. aus der Objektansicht)
Events: started(process_id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `preset` | Object |  | `null` |  |

**Events:** `started`

## src/features/immo/components/processes/immo-process-step-panel.vue

Aktiver Schritt eines Vorgangs (rechts in der Ausführung). Der Inhalt richtet sich nach der Schrittart aus den Daten
(process_step_kinds_immo): Eingabe, Entscheidung, Dokument anfordern, Schreiben erzeugen, Versand, Frist, Prüfung,
Zahlung, Buchung, KI-Auslesung, Benachrichtigung, Warten auf Dritte, Unter-Vorgang, Freigabe.

Aktionen: Erledigen, Überspringen (nur mit Begründung), Zurücksetzen, Wiederholen (neue Runde).
Props: process, step (Instanz), def (Schrittdefinition), defs (alle Definitionen), steps (alle Instanzen),
       context, deadlines, forms
Events: changed (Vorgang neu laden)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `process` | Object | ja |  |  |
| `step` | Object | ja |  |  |
| `def` | Object |  | `null` |  |
| `defs` | Array |  | `() =&gt; []` |  |
| `steps` | Array |  | `() =&gt; []` |  |
| `context` | Object |  | `() =&gt; ({` |  |
| `deadlines` | Array |  | `() =&gt; []` |  |
| `forms` | Object |  | `() =&gt; ({` |  |
| `templates` | Array |  | `() =&gt; []` |  |

**Events:** `changed`

## src/features/immo/components/processes/immo-process-steps.vue

Schrittliste eines Vorgangs (links in der Ausführung): Status, Fälligkeit, übersprungen/erledigt,
nicht anwendbare Zweige (gedämpft) und aufklappbare Unter-Vorgänge.

Props: steps (aktuelle Runde), selected (Schrittcode), children (Unter-Vorgänge)
Events: select(code)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `steps` | Array |  | `() =&gt; []` |  |
| `selected` | String |  | `''` |  |
| `children` | Array |  | `() =&gt; []` |  |

**Events:** `select`

## src/features/immo/components/processes/immo-process-today.vue

„Heute zu tun“: bereite offene Schritte des Benutzers (überfällige zuerst).
Props: limit (Anzahl, 0 = alle), compact

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `limit` | Number |  | `0` |  |
| `compact` | Boolean |  |  |  |

## src/features/immo/components/settings/immo-compliance-rules.vue

Prüfregeln: an/aus nur mit Begründung; Systemregeln bleiben nachvollziehbar.

## src/features/immo/components/settings/immo-legal-params.vue

Rechtsparameter mit Quelle, Stand und Status; Überschreibung nur mit Begründung.

## src/features/immo/components/settings/immo-number-ranges.vue

Nummernkreise (Verträge, Belege …) mit Muster, Startwert und Zurücksetzen.

## src/features/immo/components/settings/immo-roles.vue

Rollen mit ihren Rechten (bearbeitbar außer Systemrollen) und Geltungsbereiche je Benutzer.

## src/features/immo/components/settings/immo-selfcheck.vue

Selbstprüfung des Moduls (immo_platform_selfcheck) als Ampel.

## src/features/immo/components/settings/immo-settings-list.vue

Einstellungen des Moduls nach Gruppen; Änderung mit Begründung bei rechtlich relevanten Werten.

## src/features/immo/components/tariff/tariff-ampel.vue

Ampel eines Liefervertrags als Marke mit Symbol und Wort (nie nur Farbe). Die Farbe kommt aus der Datenbank
(red, yellow, green, grey); der Text steht in immo.tariff.ampel.&lt;farbe&gt;.
Props: ampel, compact

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `ampel` | String |  | `'grey'` |  |
| `compact` | Boolean |  |  |  |

## src/features/immo/components/tariff/tariff-check-panel.vue

Ergebnis des Tarifchecks (checkTariff) in verständlichen Sätzen: Urteil und Ampel, die Gründe der Warnung, die Rechtslage der
Grundversorgung (Frist und Rechtsgrundlage kommen aus den Rechtsparametern der Datenbank), das Kündigungsfenster und die Kennzahlen.
Alle Zahlen, Termine und Urteile liefert die Datenbank; hier werden sie nur in Sätze gesetzt.

Props: check (Antwort von checkTariff), contract (Antwort von getSupplyContract.contract)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `check` | Object | ja |  |  |
| `contract` | Object |  | `null` |  |

## src/features/immo/components/tariff/tariff-compare.vue

„Jetzt vergleichen“: (1) Links zu Vergleichsportalen mit vorbelegter Postleitzahl und Verbrauch (aus checkTariff), (2) ein gefundenes Angebot
gegen den laufenden Vertrag rechnen (compareTariff), (3) den Wechsel vermerken (switchSupplier: alter Vertrag endet, neuer beginnt).
An ein Portal gehen nur Postleitzahl und Verbrauch; Namen, Adresse und Vertragsdaten verlassen das System nie.

Props: contract_id, check (Antwort von checkTariff, enthält die Portale), contract
Events: switched(new_contract_id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `contract_id` | [Number,String] | ja |  |  |
| `check` | Object |  | `null` |  |
| `contract` | Object |  | `null` |  |

**Events:** `switched`

## src/features/immo/components/tariff/tariff-contract-dialog.vue

Liefervertrag anlegen oder ändern (saveSupplyContract). Neu: Eigentümer, Art (Strom, Gas, Wasser …), Beginn, Lieferant, Zähler
und die beiden wichtigsten Preise. Ändern: Stammdaten ohne Preise (Preisstände pflegt der Reiter „Preise“).
Die Datenbank prüft alles (Postleitzahl, Zähler-Art, Fristen); Fehler stehen am Feld.

Props: modelValue, contract (Antwort von getSupplyContract.contract; leer = neu), defaults { owner_id }
Events: update:modelValue, saved(contract_id)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `contract` | Object |  | `null` |  |
| `defaults` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/tariff/tariff-price-dialog.vue

Preisstand eines Liefervertrags erfassen oder ändern (saveSupplyPrice). Ein neuer Stand beendet den früheren derselben Art
automatisch am Tag davor (das macht die Datenbank). Der Verlauf bleibt erhalten.

Props: modelValue, contract_id, price (vorhandener Stand mit id; leer = neu), unit_code (Vorschlag aus dem Vertrag)
Events: update:modelValue, saved

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `contract_id` | [Number,String] | ja |  |  |
| `price` | Object |  | `null` |  |
| `unit_code` | String |  | `''` |  |

**Events:** `update:modelValue`, `saved`

## src/features/immo/components/visual/house-schema.vue

Schemazeichnung eines Hauses: Dach, darunter die Etagen von oben nach unten, je Etage die Einheiten von links nach rechts.
Farbe = Belegung (vermietet, leer, Eigennutzung). Einheiten ohne Etage (Schuppen, Stellplätze) stehen als Nebenflächen daneben.
Ohne Einheiten erscheint ein leeres Haus.

units: [{ id, name, floor, position, status, is_ancillary, tenants[] }]   compact: ohne Beschriftung (für Karten)
selected: gewählte Einheit   Event select(unit): Klick auf eine Einheit (nur wenn nicht compact)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `units` | Array |  | `() =&gt; []` |  |
| `compact` | Boolean |  | `false` |  |
| `selected` | Number |  | `null` |  |

**Events:** `select`

## src/features/immo/components/wizard/wizard-meter-tree.vue

Baum-Vorschau der Zähler aus den gewählten Mustern je Medium: Hauptzähler, Unterzähler je Einheit, Rest.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `media` | Array | ja |  |  |
| `units` | Array | ja |  |  |

## src/features/immo/components/wizard/wizard-owner-dialog.vue

Eigentümer direkt im Assistenten anlegen: Name, Art (Person, Unternehmen …), Kurzname, Verwaltungsart.
Legt Person, Namen und Eigentümer mit EINEM Aufruf an (saveOwner) und meldet den neuen Eigentümer zurück.
Auswahllisten kommen aus der Datenbank (ein immoBatch beim Öffnen).
Props: modelValue. Events: update:modelValue, created({ key, label })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `created`

## src/features/immo/components/wizard/wizard-units-table.vue

Schnellerfassung der Einheiten als Tabelle: Zeilen erzeugen ("5 Wohnungen"), danach Bezeichnung, Art, Lage, Fläche,
Personen und Belegung je Zeile ändern. Auf dem Handy wird jede Zeile zu einer kleinen Karte.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `units` | Array | ja |  |  |
| `unit_types` | Array |  | `() =&gt; []` |  |
| `occupancy` | Array |  | `() =&gt; []` |  |
| `errors` | Object |  | `() =&gt; ({` |  |

## src/features/immo/views/billing/immo.billing.vue

Abrechnungen: je Haus und Jahr eine Zeile mit Status, Frist (§ 556 Abs. 3 BGB) als Ampel, Zustellstand und offenen Punkten.
Häuser, für die das abgelaufene Jahr noch nicht abgerechnet ist, stehen als offene Aufgabe in der Liste.
Quelle: getSettlementDeadlineOverview; fehlt sie in der Datenbank, getSettlementCockpit (dieselbe Zeilenform wird daraus gebildet).

## src/features/immo/views/billing/immo.settlement.vue

Arbeitsplatz einer Nebenkostenabrechnung: ein Ablauf mit sichtbarem Fortschritt (Vollständigkeit, Kosten, Vorauszahlungen, Berechnen, Rechtsprüfung,
Festschreiben, Mieterabrechnungen). Jeder Schritt ist jederzeit anspringbar. Alle Zahlen, Befunde und Zustände kommen aus der Datenbank.

## src/features/immo/views/clarifications/immo.clarifications.vue

„Zu klären“ (A20): offene Klärungspunkte, sperrende zuerst. Antworten, Zurückstellen, Verwerfen und manuelles Anlegen.
Filter: Thema, nur sperrende, auch zurückgestellte; gewählter Eigentümer aus der Kopfzeile.

## src/features/immo/views/compliance/immo.compliance.vue

Rechtsprüfung (A14): alle Befunde über alle Objekte – sperrende zuerst. Filter nach Schwere und Status; ein Klick öffnet
die Rechtsprüfung des Bezugs (Befunde, Rechtsgrundlage, Folge, Abhilfe, Bestätigung mit Begründung, erneut prüfen).

## src/features/immo/views/contracts/immo.contract-new.vue

Assistent „Neuer Vertrag“ in acht Schritten: 1 Art, 2 Parteien, 3 Objekt und Einheiten (Stellplatz/Schuppen als Position oder als eigener
Pachtvertrag), 4 Laufzeit und Kündigung, 5 Miete und Nebenkosten, 6 Staffel/Index, 7 Kaution, 8 Prüfung und Anlegen.
Optional werden die Felder aus einem hochgeladenen Vertrag vorbefüllt (KI-Auslesung, nur nach Einwilligung).
Gespeichert wird mit einem Aufruf (saveLease); der Vertrag entsteht als Entwurf, die Rechtsprüfung läuft, danach „Aktivieren“.

## src/features/immo/views/contracts/immo.contract.vue

Vertragsakte: Kopf mit Parteien, Objekt, Laufzeit und Status; Reiter für Miete, Mieterhöhung, Kündigung, Kaution,
Zahlungen, Dokumente, Schriftverkehr, Fristen, Klärungspunkte, Rechtsprüfung und Verlauf.
Alle Daten kommen mit einem Aufruf (getLease); die Reiter laden ihre Zusatzdaten erst beim Öffnen.

## src/features/immo/views/contracts/immo.contracts.vue

Vertragsliste: Miete, Gewerbe, Pacht (wir erhalten / wir zahlen), Stellplatz, Schuppen.
Filter nach Richtung, Art, Status, Haus und Stichtag; Summe der Soll-Miete getrennt nach Einnahmen und Ausgaben.
Die Miete je Vertrag kommt aus getRentAt (Stand am Stichtag), Parteien und Gegenstände aus den Vertragstabellen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `scope` | Object |  | `null` |  |
| `embedded` | Boolean |  | `false` |  |

## src/features/immo/views/contracts/immo.deposits.vue

Kautionen: Übersicht je Eigentümer – vereinbart, gehalten, offen, Abgleich mit dem Kautionskonto im Hauptbuch (Kautionsprüfer).
Die Bewegungen selbst pflegt man in der Vertragsakte (Reiter Kaution). Rechtsgrundlage: § 551 BGB (Höchstgrenze, Raten, getrennte Anlage).

## src/features/immo/views/contracts/immo.rent-increase-new.vue

Assistent „Mieterhöhung“ in vier Schritten: 1 Vertrag und Art (§ 558, § 557a, § 557b, § 559, § 560, Vereinbarung),
2 Berechnung mit Live-Rechnung und Begründungsmittel, 3 Entwurf und Rechtsprüfung, 4 Empfänger, Schreiben und Versand.
Alle Zahlen und Fristen rechnet die Datenbank (getRentIncreaseOptions, getIndexRent, calcModernization, createRentIncrease);
die Oberfläche zeigt sie an und bestätigt nur.

## src/features/immo/views/contracts/immo.rent-increase.vue

Vorgang „Mieterhöhung“: Zahlen, Fristen (Zugang, Wirksamkeit, Zustimmung, Klage, Sonderkündigungsrecht), Empfänger mit Zustimmung /
Teilzustimmung / Ablehnung, Versand, Wirksamwerden (Übernahme in den Vertrag), Zurückziehen und Rechtsprüfung.

## src/features/immo/views/contracts/immo.rent-increases.vue

Mieterhöhungen: „Wo ist eine Erhöhung möglich und wie hoch?“ – Potenzial je Vertrag (frühester Zugang, Wirksamkeit, Kappungsgrenze,
Vergleichsmiete, Höchstbetrag, Sperren), laufende Vorgänge und Erinnerungen. Rechtsgrundlagen: §§ 557 bis 560 BGB.

## src/features/immo/views/documents/immo.document.vue

Ein Dokument: links die Vorschau (PDF, Bild), rechts Angaben, Bezüge und die KI-Auslesung mit der
Vorschlags-Prüfung. Ohne KI-Freigabe bleibt alles von Hand nutzbar (Angaben, Bezüge, Ablage).

## src/features/immo/views/documents/immo.documents.vue

Dokumente: Eingangskorb (Ablegen per Ziehen, Auswählen oder Kamera, Status-Fließband, Filter),
Objektakte (Dokumente je Haus, Einheit, Vertrag … mit Vollständigkeits-Anzeige) und KI und Datenschutz.
Tab über ?tab=inbox|file|ai

## src/features/immo/views/documents/immo.letter-new.vue

Neues Schreiben: aus einer Vorlage, als freier Text oder als KI-Entwurf – an einen Empfänger oder als Serienbrief
an mehrere Mieter (z. B. Ankündigung der Ablesung). Es entsteht immer zuerst ein Entwurf; versendet wird erst nach
der Prüfung auf der Seite des Schreibens.
Vorbelegung über die Adresse: ?entity_type=contract&entity_id=5&template_code=meter_reading_request

## src/features/immo/views/documents/immo.letter.vue

Ein Schreiben (Brief, E-Mail, Eingang): Text mit Live-Vorschau, fehlende Angaben nachtragen, Anhänge aus der Akte,
Formprüfung (Schriftform / Textform, Zugangsnachweis) über die Rechtsprüfung, Versandweg und Einreihung zum Versand,
danach Versandstand, Zugang (Zugangsfiktion laut Regel) und Antworten. Ungelöste Platzhalter sperren den Versand.
Der eigentliche Versand läuft im Versanddienst; bis dahin steht das Schreiben „wartet auf Versanddienst“.

## src/features/immo/views/documents/immo.letters.vue

Schriftverkehr: alle Schreiben (Entwürfe, versendet, Eingang), Korrespondenzakte je Mieter, Vertrag, Einheit oder Haus,
Posteingang erfassen und Vorlagenverwaltung. Tab über ?tab=all|file|templates; ?tab=file&entity_type=…&entity_id=…

## src/features/immo/views/finance/immo.acquisition.vue

Ankauf ("Haus kaufen"): Kandidaten nach Stand als Pipeline, Kandidaten anlegen, mehrere Kandidaten vergleichen.
Die Rechnung (Rendite, Cashflow ...) steht in der Akte des Kandidaten; verglichen werden die Basisfälle.

## src/features/immo/views/finance/immo.finance.vue

Finanzen: Darlehen (mit Zinsbindungs-Radar), Steuer und Empfehlungen; der Reiter steht in der Adresse (?tab=loans|tax|recommendations)

## src/features/immo/views/finance/immo.handover.vue

Übergabeprotokoll für das Handy: Wohnung und Art, Räume mit Zustand, Zählerstände, Schlüssel, Unterschrift auf dem Bildschirm (als Bilddokument)

## src/features/immo/views/finance/immo.loan.vue

Darlehensakte: Konditionen (Phasen), Auszahlungen, Tilgungsplan, Ereignisse, Zinsbindungs-Radar mit § 489 BGB, Sicherheiten, Objekte, Dokumente

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [String,Number] |  | `null` |  |

## src/features/immo/views/finance/immo.operations.vue

Betrieb: Pflichten, Technik, Energie, Versicherung, Mängel und Aufträge, Gewährleistung, Schlüssel, Neuvermietung, Empfehlungen

## src/features/immo/views/finance/immo.prospect.vue

Akte eines Kaufkandidaten: Überblick, Rechner (mit Szenarien), Prüfung (Due Diligence und Risikobericht), Finanzierungsangebote,
Abschluss (Kaufpreisaufteilung, Überführung in den Bestand) und Dokumente.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [String,Number] |  | `null` |  |

## src/features/immo/views/immo.dashboard.vue

Startseite: "Heute zu tun" oben, darunter Karten nach Dringlichkeit. Alle Daten kommen in EINEM immoBatch-Aufruf
(components/dashboard/useDashboard.js); jede Karte ist robust gegen eine noch fehlende Fachfunktion.

## src/features/immo/views/immo.entity-list.view.vue

Generische Liste einer Tabelle (Route immo-entities). ?new=1 öffnet gleich das Formular.

## src/features/immo/views/immo.explorer.vue

„Alle Daten“: Verzeichnis aller Tabellen nach Fachbereich mit Suche; Klick öffnet die generische Liste.

## src/features/immo/views/immo.layout.vue

Rahmen des Moduls Immoabrechnung: Reiternavigation, Eigentümerwahl, globale Suche,
Gewinn-Anzeige (klein) und der Inhalt der Unteransichten. Lädt die Boot-Daten einmal.

## src/features/immo/views/immo.object-detail.vue

Detailseite einer Ebene des Objekt-Baums (Eigentümer, Grundstück, Haus, Einheit) mit fester
Anordnung: Kopf mit Adresse und Status, Reiter Einheiten, Verträge, Zähler, Kosten, Vorgänge,
dazu Felder, weitere Unterlisten und die Reiter Dokumente, Notizen, Fristen u. a.
Die Ebene steht in route.meta.immo_level.

## src/features/immo/views/immo.objects.vue

Häuser auf einen Blick: je Haus eine Karte mit Foto oder Schemazeichnung (Etagen, Belegung), Adresse, Belegung und Monatsmiete.
Ein Klick öffnet das Haus. Das Foto lässt sich an der Karte hochladen.

## src/features/immo/views/immo.parties.vue

Personen (Mieter, Verpächter, Versorger …): Liste mit Rollen- und Namensverweisen.

## src/features/immo/views/immo.party-detail.vue

Person mit Namenshistorie, Anschriften, Kontakten, Rollen und Verknüpfung zu Kunde/Lieferant.

## src/features/immo/views/immo.record.view.vue

Generische Detailseite eines Datensatzes (Route immo-record).

## src/features/immo/views/immo.settings.vue

Einstellungen: Rechtsparameter, Prüfregeln, Rollen und Geltungsbereiche, Nummernkreise, Modul-Einstellungen, Selbstprüfung.

## src/features/immo/views/meters/immo.meter-point.vue

Messstellen-Akte: Übersicht (Verbrauch je Jahr mit Vorjahresvergleich, Verlauf), Geräte mit Registern und Eichfrist,
Ablesungen als Tabelle und Kurve, Plausibilitätsbefunde, Belege (A18) und Liefervertrag/Tarif.
Route immo-meter-point (/:id), Reiter über ?tab=

## src/features/immo/views/meters/immo.meters.vue

Zähler: Haus wählen, dann Zählerbaum (Bild), Ablesung erfassen (Tabelle), Ablese-Rundgang (Handy) und Fälligkeiten.
Route immo-meters, Haus über ?building=, Reiter über ?tab= (tree | readings | round | due).
Alte Verweise der Fristen (?point=, ?device=) führen direkt in die Messstellen-Akte.

## src/features/immo/views/meters/immo.reading-round.vue

Ablese-Rundgang fürs Handy: Zähler in sinnvoller Reihenfolge, je Zähler große Eingabe oder Foto, KI-Vorschläge zum
Bestätigen (einzeln oder Stapel), Fortschritt, Unterbrechen und Fortsetzen (der Stand liegt in der Datenbank), Zusammenfassung
mit Auffälligkeiten. Funktioniert auch ohne KI. Route immo-reading-round (/:id)

## src/features/immo/views/money/immo.money-account.vue

Mietkonto eines Vertrags (Route immo-money-account, :id = Vertrag). Der Inhalt steckt in money-account-statement.

## src/features/immo/views/money/immo.money-accounts.vue

Mietkonten und Rückstandsliste: Alterung der offenen Posten, alle Verträge mit Rückstand (Verzugstage, Hinweis auf
kündigungsrelevanten Rückstand nach § 543 Abs. 2 Satz 1 Nr. 3 BGB), Suche zum Mietkonto eines Vertrags.

## src/features/immo/views/money/immo.money-bank.vue

Bank-Eingang (Fließband): noch nicht zugeordnete Bankumsätze der Mietkonten mit dem besten Vorschlag je Zeile
(Vertrag, Monat/Posten, Erkennungsgrund, Sicherheit). Ein Klick bucht – Miete und Nebenkosten-Vorauszahlung getrennt;
der Abgleich zeigt Soll, Zahlung und Differenz. Alle sicheren auf einmal buchen (mit Vorschau), Teil-, Über- und
Sammelzahlung, Zahlung durch das Amt, manuelle Zuordnung, Ablehnen mit Lernen und Rückgängig.
Tasten: Pfeil hoch/runter wählt, Enter bucht, A ordnet von Hand zu, D zeigt Einzelheiten, X lehnt ab.

## src/features/immo/views/money/immo.money-charges.vue

Sollstellung: Monatslauf (Vorschau, dann Erzeugen) und Liste aller Sollstellungen mit Filtern, Stornieren, Ausbuchen
und manuellen Sollstellungen. Der Lauf ist wiederholbar: schon erzeugte Posten werden nicht doppelt angelegt.

## src/features/immo/views/money/immo.money-close.vue

Periodenabschluss mit Sperre: Zeitraum wählen, Prüfliste ansehen (Vorschau), festschreiben. Danach sind Sollstellungen und
Buchungen im Zeitraum gesperrt (Unveränderbarkeit, § 146 Abs. 4 AO, GoBD). Wiedereröffnen nur mit Begründung (mindestens 10 Zeichen);
jede Wiedereröffnung steht im Protokoll.

## src/features/immo/views/money/immo.money-dunning.vue

Mahnwesen: Mahnvorschläge mit Stufe, Zinsen (Rechenweg sichtbar), Gebühr und Hinweis auf den kündigungsrelevanten Rückstand;
Mahnung anlegen, Mahnschreiben erzeugen (Schriftverkehr, Entwurf), Zahlungsvereinbarung (Raten, Stundung), Ausbuchen mit
Begründung, Mietminderung erfassen. Bereits angelegte Mahnungen mit Versandstand.
Rechtsgrundlage: § 286 BGB (Verzug), § 288 BGB (Verzugszinsen), § 543 Abs. 2 Satz 1 Nr. 3 und § 569 Abs. 3 BGB (Kündigung wegen Zahlungsverzug).

## src/features/immo/views/money/immo.money-outlook.vue

Vorschau und Kontrolle: Liquiditätsvorschau (offene und künftige Sollstellungen, erwartete Einzelposten), Kautionskonto-Prüfer
(§ 551 BGB: höchstens drei Monatsmieten, Ratenzahlung, getrennte Anlage), Rücklagen mit Zuführung und Entnahme, Forderungen mit
bald endender Verjährung (§§ 195, 199 BGB).

## src/features/immo/views/money/immo.money-owner.vue

Eigentümerabrechnung und Verwalterhonorar (für Kunden mit Fremdverwaltung): Zeitraum wählen, Abrechnung berechnen
(Einnahmen, Kosten, Honorar, Auszahlung), Status Entwurf, Freigegeben, Versendet, Ausgezahlt; Honorar je Verwaltungsvertrag.
Grundlage ist die Ergebnisrechnung auf Zuflussbasis; das Honorar folgt der Regel des Verwaltungsvertrags.

## src/features/immo/views/money/immo.money-profit.vue

Gewinn-Cockpit (Anforderung A17: "In der Buchhaltung will ich stets über den Gewinn informiert werden").
Ergebnis je Eigentümer oder Haus, Monat/Jahr/rollierend, Zufluss (Ist) gegen Soll, Vorjahr, Hochrechnung zum Jahresende,
Wasserfall, Monatsverlauf, Aufstellung nach Kategorien mit Drilldown bis zur Buchung und Herkunft jeder Zahl.

## src/features/immo/views/processes/immo.process.vue

Vorgangs-Ausführung: links die Schrittliste (Status, Fälligkeit, Zweige, Unter-Vorgänge), rechts der aktive Schritt
je Schrittart, darunter Verlauf, Fristen, Klärungspunkte, Dokumente und Notizen. Aktionen: Erledigen, Überspringen
(nur mit Begründung), Zurücksetzen, Wiederholen, Vorgang abbrechen, Rechtsprüfung.

## src/features/immo/views/processes/immo.processes.vue

Vorgänge: „Heute zu tun“, laufende Vorgänge (Filter, Fortschritt) und „Vorgang starten“ (Katalog der Vorlagen).
Reiter über ?tab=today|running|start.

## src/features/immo/views/reminders/immo.reminders.vue

Fristen und Erinnerungen (Fristen-Ampel): überfällig, fällig, kommend, zurückgestellt – aus allen Quellen
(Fristen, Empfehlungen, Klärungspunkte, Versandnachweise, Aufbewahrung …). Erledigen, Zurückstellen, Ausblenden,
neue Frist anlegen. Quellen, die noch nicht angebunden sind, werden ausgewiesen.

## src/features/immo/views/tariff/immo.supply-contract.vue

Liefervertrag (Strom, Gas, Wasser, Fernwärme …): Ergebnis des Tarifchecks in Sätzen, Preisstände mit Verlauf, Verbrauch, „Jetzt vergleichen“
mit Portal-Links und Wechsel, Belege. Route immo-supply-contract (/:id), Reiter über ?tab=.
Der Bildschirm lädt mit EINEM immoBatch (Vertrag und Tarifcheck ohne Speichern). Fehlt das Recht zum Prüfen, erscheint der Vertrag ohne Prüfergebnis.

## src/features/immo/views/tariff/immo.tariff.vue

Tarifcheck: alle laufenden Lieferverträge (Strom, Gas, Wasser, Fernwärme …) je Haus mit Ampel. Die Datenbank rechnet (getTariffOverview):
Grundversorgung, Preis über Referenz, Kündigungsfrist, Preisgarantie, fehlende Angaben. Ein Klick öffnet den Vertrag mit Vergleich.
Der Bildschirm lädt mit EINEM immoBatch (Übersicht, Häuser, Eigentümer).

## src/features/immo/views/wizard/immo.wizard.vue

Assistent "Haus anlegen": Eigentümer und Vorlage, Grundstück, Haus, Einheiten, Heizung, Zähler, Kostenarten,
Mieter (später), Zusammenfassung mit Vorschau. Der Entwurf liegt in der Datenbank; alles ist später änderbar.
