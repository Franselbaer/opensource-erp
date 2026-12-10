<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul lxcars

Endpunkt: `POST /api/lxcars/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

278 Funktionen: 196 Aktionen (194 beschrieben) und 82 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`addCustomMangel`](#addcustommangel) | Legt einen eigenen (benutzerdefinierten) Mangel an |
| [`addInstruction`](#addinstruction) | Fügt eine neue Arbeitsanweisung zu einem Auftrag hinzu |
| [`addMangel`](#addmangel) | Fügt einen Mangel zu einem Dokument hinzu |
| [`addMasterInstruction`](#addmasterinstruction) | Fügt eine neue Master-Arbeitsanweisung hinzu (aus dem Verwaltungsdialog) |
| [`addMissingOrder`](#addmissingorder) | Meldet ein fehlendes Auftrags-Fahrzeug (erscheint in der Info-Bar). |
| [`addPartsRequest`](#addpartsrequest) | Erstellt eine Ersatzteil-Anfrage und legt gleichzeitig eine Auftragsposition an. |
| [`addSuggestedItems`](#addsuggesteditems) | Fügt bestätigte KI-Positionsvorschläge in einen Auftrag ein. |
| [`alignKbaWithCar`](#alignkbawithcar) | Gleicht die KBA-Schlüssel an die Fahrzeugfelder an. |
| [`analyzeSpecialTool`](#analyzespecialtool) | KI-Analyse: Für welche Fahrzeuge passt dieses Werkzeug? |
| [`applyMaintenanceFieldsToCar`](#applymaintenancefieldstocar) | Schreibt die Wartungsfelder eines Belegs (c_sk, c_zrd, c_zrk, c_bf, c_wd) und die |
| [`autoMatchCustomerForScan`](#automatchcustomerforscan) | Findet automatisch einen Kunden anhand Name (similarity) + exakter Adresse |
| [`cacheScanToTmp`](#cachescantotmp) | Speichert Scan-Bilder in backend/tmp/{scan_id}/ |
| [`cancelPartsRequest`](#cancelpartsrequest) | Entfernt den Bestellstatus einer Position (z.B. versehentlich angefordert) |
| [`carFhzartSql`](#carfhzartsql) | SQL-Ausdruck für die Fahrzeugart (car, truck, trailer, …) eines Fahrzeugs. |
| [`checkCarFin`](#checkcarfin) | Prüft ob eine FIN bereits vergeben ist |
| [`checkCarLicense`](#checkcarlicense) | Prüft ob ein Kennzeichen bereits vergeben ist |
| [`checkCarLicenseBatch`](#checkcarlicensebatch) | Prüft mehrere Kennzeichen auf einmal ob sie bereits vergeben sind |
| [`checkDuplicateCustomer`](#checkduplicatecustomer) | Prüft ob ein Kunde mit gleichem oder ähnlichem Namen + Adresse bereits existiert. |
| [`checkInstructionNumber`](#checkinstructionnumber) | Prüft ob eine Anweisungsnummer bereits vergeben ist |
| [`checkKmStandPlausibility`](#checkkmstandplausibility) | Prüft den km-Stand eines Belegs auf Plausibilität gegen alle anderen Aufträge/Angebote/Rechnungen desselben Fahrzeugs. |
| [`checkLocalScanner`](#checklocalscanner) | Prüft, ob der eigene Fahrzeugscheinscanner-Dienst erreichbar ist (für die Konfiguration). |
| [`clearAnprDebugSnapshots`](#clearanprdebugsnapshots) | Alle Near-miss Debug-Snapshots loeschen |
| [`clearAnprDetectionHistory`](#clearanprdetectionhistory) | Gesamte ANPR-Erkennungs-Historie löschen |
| [`clearCarChat`](#clearcarchat) | Loescht den gesamten Chat-Verlauf eines Fahrzeugs |
| [`deleteAllInstructions`](#deleteallinstructions) | Löscht alle Arbeitsanweisungen eines Auftrags |
| [`deleteAllMaengel`](#deleteallmaengel) | Löscht alle Mängel eines Dokuments |
| [`deleteAnprActuator`](#deleteanpractuator) | ANPR-Aktor loeschen |
| [`deleteAnprCamera`](#deleteanprcamera) | ANPR-Kamera loeschen |
| [`deleteCar`](#deletecar) | Löscht ein Fahrzeug anhand der ID |
| [`deleteDirectoryRecursive`](#deletedirectoryrecursive) | Löscht ein Verzeichnis rekursiv |
| [`deleteInstruction`](#deleteinstruction) | Löscht eine Arbeitsanweisung |
| [`deleteMangel`](#deletemangel) | Löscht einen Mangel |
| [`deleteMasterInstruction`](#deletemasterinstruction) | Löscht eine Master-Arbeitsanweisung |
| [`deleteOrderImage`](#deleteorderimage) | Löscht ein Bild oder Video samt Datei, Vorschaubild und aufgehobenem Original |
| [`deletePartsRequest`](#deletepartsrequest) | Löscht eine Ersatzteil-Anfrage (nur im Status pending) |
| [`deletePartsRequestPhoto`](#deletepartsrequestphoto) | Löscht ein einzelnes Foto einer Ersatzteil-Anfrage |
| [`deleteScan`](#deletescan) | Entfernt einen Scan aus der Scanliste (Soft-Delete). |
| [`deleteSpecialTool`](#deletespecialtool) | Werkzeug löschen (Regeln und Zuordnungen fallen per Kaskade mit) |
| [`deleteSpecialToolRule`](#deletespecialtoolrule) | Regel löschen |
| [`deleteWorkshopAbsence`](#deleteworkshopabsence) | Löscht eine im Planer eingetragene Abwesenheit. Urlaub aus dem |
| [`deleteWorkshopPlanBlock`](#deleteworkshopplanblock) | Nimmt einen Planungsblock aus dem Kalender (der Auftrag steht danach wieder |
| [`detectPassengerTransport`](#detectpassengertransport) | Erkennt anhand der Scan-Rohdaten, ob das Fahrzeug der Personenbeförderung |
| [`dismissAnprDetection`](#dismissanprdetection) | ANPR-Erkennung als erledigt markieren (dismiss) |
| [`dismissMissingOrder`](#dismissmissingorder) | Markiert eine "Auftrag fehlt"-Meldung als erledigt (dismiss). |
| [`extractVehicleData`](#extractvehicledata) | Gesprochene Fahrzeug-Wartungsdaten per lokalem LLM in strukturierte Felder wandeln. |
| [`generateCarregPdf`](#generatecarregpdf) | Erzeugt das Zulassungs-PDF mit FPDI |
| [`generateHuPdf`](#generatehupdf) | Generiert ein PDF mit HU-Benachrichtigungsbriefen für ausgewählte Kunden. |
| [`generateSalesText`](#generatesalestext) | Generiert einen KI-basierten Verkaufstext fuer ein Fahrzeug. |
| [`getActiveTimer`](#getactivetimer) | Gibt den aktuell laufenden Timer eines Mitarbeiters zurueck (auftragsuebergreifend). |
| [`getAllMechanicOrders`](#getallmechanicorders) | Lädt alle offenen Aufträge (unabhängig vom zugewiesenen Mechaniker) |
| [`getAnprActuators`](#getanpractuators) | Alle ANPR-Aktoren laden |
| [`getAnprCameras`](#getanprcameras) | Alle ANPR-Kameras laden |
| [`getAnprDebugSnapshots`](#getanprdebugsnapshots) | Near-miss Debug-Snapshots auflisten |
| [`getAnprDetectionHistory`](#getanprdetectionhistory) | ANPR-Erkennungs-Historie laden (fuer Config-Ansicht) |
| [`getAnprHealth`](#getanprhealth) | ANPR-Dienst-Gesundheitsprotokoll laden |
| [`getAnprLog`](#getanprlog) | journalctl-Log des ANPR-Dienstes laden |
| [`getAnprServiceConfig`](#getanprserviceconfig) | ANPR-Service-Konfiguration laden (fuer den Python-Dienst) |
| [`getAnprServiceStatus`](#getanprservicestatus) | ANPR-Service-Status prüfen |
| [`getCar`](#getcar) | Lädt ein Fahrzeug anhand der ID |
| [`getCarChat`](#getcarchat) | Laedt den Chat-Verlauf eines Fahrzeugs |
| [`getCarForInvoice`](#getcarforinvoice) | Lädt das verknüpfte Fahrzeug einer Rechnung via ar_ext |
| [`getCarForOrder`](#getcarfororder) | Lädt das verknüpfte Fahrzeug-Kennzeichen eines Auftrags |
| [`getCarOrders`](#getcarorders) | Lädt die Aufträge eines Fahrzeugs via oe_ext |
| [`getCarregData`](#getcarregdata) | Lädt Fahrzeug- und Kundendaten für das Zulassungsformular |
| [`getCarScan`](#getcarscan) | Liefert den zum Fahrzeug gespeicherten Fahrzeugschein-Scan (jüngster Eintrag aus |
| [`getCompletedOrders`](#getcompletedorders) | Aufträge bei denen alle Instructions erledigt sind (letzte 24h) |
| [`getCustomerCars`](#getcustomercars) | Lädt alle Fahrzeuge eines Kunden (für Kennzeichen-Auswahl im Auftrag) |
| [`getGutmannAccess`](#getgutmannaccess) | Setzt das Zugangs-Cookie für /gutmann/ (12 Stunden, wird bei jedem Öffnen |
| [`getHuFaelligList`](#gethufaelliglist) | Lädt die Liste der Kunden mit fälliger HU. |
| [`getInstructions`](#getinstructions) | Lädt alle Arbeitsanweisungen eines Auftrags |
| [`getLxCarsFakturaInit`](#getlxcarsfakturainit) | Lädt alle LxCars-Initialdaten für eine Faktura in einem einzigen Call. |
| [`getMaengel`](#getmaengel) | Lädt alle Mängel eines Dokuments (Auftrag oder Rechnung) |
| [`getMaengelTableConfig`](#getmaengeltableconfig) | Bestimmt Tabelle und Spaltenname anhand des Dokumenttyps |
| [`getMasterInstructions`](#getmasterinstructions) | Lädt alle Master-Arbeitsanweisungen für den Verwaltungsdialog |
| [`getMechanicOrderDetail`](#getmechanicorderdetail) | Lädt die Detaildaten eines Auftrags für den Mechaniker-Modus |
| [`getMechanicOrders`](#getmechanicorders) | Lädt alle Aufträge bei denen der eingeloggte Mitarbeiter |
| [`getMechanicPerformance`](#getmechanicperformance) | Leistungsdaten aller Mechaniker für einen Zeitraum samt Vorperiode. |
| [`getMissingOrders`](#getmissingorders) | Liefert die offenen "Auftrag fehlt"-Meldungen für die Info-Bar. |
| [`getMyReport`](#getmyreport) | Persoenliche Auswertung eines Mechanikers. |
| [`getOrderImage`](#getorderimage) | Streamt ein Bild oder Video (binär), per GET als Quelle für &lt;img&gt;/&lt;video&gt; nutzbar |
| [`getOrderImages`](#getorderimages) | Alle Bilder und Videos eines Auftrags |
| [`getOrderMediaSendOptions`](#getordermediasendoptions) | Empfänger und Versandwege für die Bilder und Videos eines Auftrags |
| [`getPartsRequestPhoto`](#getpartsrequestphoto) | Lädt alle Fotos einer Ersatzteil-Anfrage |
| [`getPartsRequestsByOrder`](#getpartsrequestsbyorder) | Lädt den Bestellstatus aller Positionen eines Auftrags |
| [`getPendingAnprDetections`](#getpendinganprdetections) | Ausstehende ANPR-Erkennungen fuer die Infoleiste laden |
| [`getPendingPartsRequests`](#getpendingpartsrequests) | Lädt alle offenen Ersatzteil-Anfragen gruppiert nach Auftrag (für InfoBar) |
| [`getRecentVendors`](#getrecentvendors) | Lädt die Top-5 meistverwendeten Lieferanten für Ersatzteil-Bestellungen |
| [`getSalesText`](#getsalestext) | Laed den gespeicherten Verkaufstext eines Fahrzeugs |
| [`getScanCrops`](#getscancrops) | Gibt alle Crop-Bilder für die Fahrzeugfelder als Base64 zurück (ein Call). |
| [`getScanDetail`](#getscandetail) | Holt Detail-Daten eines Scans (nur Textdaten). |
| [`getScanImage`](#getscanimage) | Gibt ein einzelnes Scan-Bild als Base64 zurück |
| [`getScanImages`](#getscanimages) | Gibt die Liste der gespeicherten Scan-Bilder zurück |
| [`getScanInboxStatus`](#getscaninboxstatus) | Status des Eingangsverzeichnisses für Fahrzeugscheine (Firmenkonfiguration → LxCars). |
| [`getScanOriginal`](#getscanoriginal) | Liefert das Originalfoto eines Fahrzeugscheins aus der Scanliste als Base64. |
| [`getScans`](#getscans) | Lädt die letzten Fahrzeugschein-Scans von fahrzeugschein-scanner.de, |
| [`getScanTempCrop`](#getscantempcrop) | Gibt ein einzelnes Crop-Bild aus backend/tmp/{scan_id}/ als Base64 zurück. |
| [`getScanTempCropList`](#getscantempcroplist) | Gibt die Liste der verfügbaren Crop-Felder aus backend/tmp/{scan_id}/ zurück. |
| [`getSpecialTool`](#getspecialtool) | Detail eines Werkzeugs: Stammdaten, Regeln mit Trefferzahl, passende |
| [`getSpecialToolOptions`](#getspecialtooloptions) | Auswahllisten für den Werkzeug- und Regel-Editor |
| [`getSpecialTools`](#getspecialtools) | Werkzeugliste mit Kennzahlen |
| [`getSpecialToolsForCar`](#getspecialtoolsforcar) | Spezialwerkzeuge, die zu einem Fahrzeug passen |
| [`getTeamReport`](#getteamreport) | Team-Auswertung fuer Werkstattleitung. |
| [`getWorkshopPlan`](#getworkshopplan) | Werkstattplan für einen Zeitraum — alles, was die Oberfläche braucht, in einer Abfrage. |
| [`getWorkshopPlanChanges`](#getworkshopplanchanges) | Änderungsprotokoll eines Mechanikers für Abwesenheiten oder Arbeitszeitmodell |
| [`getWorkshopPlanHistory`](#getworkshopplanhistory) | Änderungshistorie der Planung eines Auftrags (einplanen, verschieben, |
| [`gutmannDefines`](#gutmanndefines) | Liest die Defines der Apache-Weiterleitung (Gerät, Geheimnis). |
| [`labelQueueCheck`](#labelqueuecheck) | Prüft die CUPS-Queue eines Labeldruckers, bevor Etiketten eingereiht werden |
| [`linkCarToFaktura`](#linkcartofaktura) | Verknüpft einen Auftrag mit einem Fahrzeug via oe_ext (INSERT/UPDATE/DELETE) |
| [`linkCarToInvoice`](#linkcartoinvoice) | Verknüpft eine Rechnung mit einem Fahrzeug via ar_ext (INSERT/UPDATE/DELETE) |
| [`linkScanToCar`](#linkscantocar) | Verknüpft einen Scan der Scanliste dauerhaft mit einem Fahrzeug |
| [`lookupKba`](#lookupkba) | Sucht KBA-Datensätze anhand von HSN + TSN (+ optional D2) |
| [`lookupKbaByHsn`](#lookupkbabyhsn) | Sucht KBA-Datensätze nur anhand der HSN (alle TSN-Varianten) |
| [`lookupKbaFuzzy`](#lookupkbafuzzy) | Fuzzy-KBA-Lookup: prüft ob HSN+TSN exakt in kba_lxcars existiert. |
| [`mapScanData`](#mapscandata) | Mappt Scan-Rohdaten auf Car-Felder (wird im Frontend und für getScanDetails verwendet) |
| [`mapScanToCarFields`](#mapscantocarfields) | Hilfsfunktion: Mappt Scan-Rohdaten auf Car-Felder + KBA-Daten |
| [`markPartsRequestOrdered`](#markpartsrequestordered) | Markiert eine Ersatzteil-Anfrage als bestellt |
| [`markPartsRequestReceived`](#markpartsrequestreceived) | Setzt den Status einer Anfrage auf "received" (Ware eingetroffen) |
| [`prepareKba`](#preparekba) | KBA-Datensatz anlegen oder aktualisieren (Scan-Daten). |
| [`previewSpecialToolCriteria`](#previewspecialtoolcriteria) | Vorschau: Wie viele und welche Fahrzeuge treffen diese Kriterien? |
| [`printTyreLabel`](#printtyrelabel) | Druckt Reifenetiketten (4 Stück: VR, VL, HR, HL) |
| [`printYellowLabel`](#printyellowlabel) | Druckt eine grüne Plakette (gelbes Etikett) mit Kennzeichen |
| [`quickCreateCar`](#quickcreatecar) | Schnellanlage eines Fahrzeugs nur per Kennzeichen (ohne Fahrzeugschein) direkt aus der Faktura |
| [`rebuildSpecialToolMatches`](#rebuildspecialtoolmatches) | Fahrzeugprofile und Treffer-Cache komplett neu berechnen |
| [`reorderInstructions`](#reorderinstructions) | Aktualisiert die Reihenfolge der Arbeitsanweisungen nach Drag&Drop |
| [`replaceInstruction`](#replaceinstruction) | Ersetzt eine bestehende Auftrags-Anweisung durch eine Master-Anweisung. |
| [`reportAnprDetection`](#reportanprdetection) | Neue Erkennung melden (vom Python-Dienst aufgerufen) |
| [`requestPartsForItem`](#requestpartsforitem) | Markiert eine bestehende Auftragsposition als "muss bestellt werden" |
| [`resolveDisplayKba`](#resolvedisplaykba) | Baut das KBA-Anzeigeobjekt eines Fahrzeugs auf |
| [`resolveKbaWithD2`](#resolvekbawithd2) | KBA-Verknüpfung über HSN+TSN+D2 auflösen (manuelle Eingabe, kein Scan). |
| [`restartAnprService`](#restartanprservice) | ANPR-Service neu starten |
| [`restoreOrderImage`](#restoreorderimage) | Holt das unbearbeitete Bild zurück (verwirft die Markierungen) |
| [`revertPartsRequestToPending`](#revertpartsrequesttopending) | Setzt eine bestellte Ersatzteil-Anfrage zurück auf "zu bestellen" |
| [`saveAnprActuator`](#saveanpractuator) | ANPR-Aktor speichern (neu oder update) |
| [`saveAnprCamera`](#saveanprcamera) | ANPR-Kamera speichern (neu oder update) |
| [`saveCar`](#savecar) | Speichert ein neues Fahrzeug (INSERT) |
| [`saveEmployeeWorkHours`](#saveemployeeworkhours) | Speichert die Regelarbeitszeit (Sollstunden) eines Mitarbeiters je Wochentag. |
| [`saveMechanicSchedule`](#savemechanicschedule) | Speichert das Arbeitszeitmodell eines Mechanikers (Beginn, Ende und Pausen |
| [`saveOrderImageEdit`](#saveorderimageedit) | Speichert ein bearbeitetes Bild (Markierungen: Pfeil, Kreis, Stift) über das |
| [`savePartsRequestPhoto`](#savepartsrequestphoto) | Speichert ein Foto zu einer Ersatzteil-Anfrage (mehrere Fotos möglich) |
| [`saveSalesText`](#savesalestext) | Speichert den Verkaufstext eines Fahrzeugs als verkaufstext.txt |
| [`saveScanImages`](#savescanimages) | Speichert Fahrzeugschein-Bilder (Original + Feld-Ausschnitte) |
| [`saveSpecialTool`](#savespecialtool) | Werkzeug anlegen oder ändern (Upsert über die ID) |
| [`saveSpecialToolRule`](#savespecialtoolrule) | Regel anlegen oder ändern |
| [`saveSpecialToolShopOffer`](#savespecialtoolshopoffer) | Werkzeug im HugoShop anbieten: zum Verleih, zum Kauf oder beides |
| [`saveWorkshopAbsence`](#saveworkshopabsence) | Trägt eine Abwesenheit eines Mechanikers ein oder ändert sie (Krankheit, |
| [`saveWorkshopPlanBlock`](#saveworkshopplanblock) | Legt einen Planungsblock an oder ändert ihn (Einplanen, Verschieben, |
| [`saveWorkshopPlanReservation`](#saveworkshopplanreservation) | Merkt einen Auftrag vor, ohne ihn zu terminieren: Mechaniker und Planzeit |
| [`scanFahrzeugschein`](#scanfahrzeugschein) | Scannt einen Fahrzeugschein — je nach Konfiguration über den eigenen lokalen |
| [`scanInboxCleanup`](#scaninboxcleanup) | Räumt verarbeitet/ auf (älter als SCAN_INBOX_KEEP_DAYS) und löscht verwaiste |
| [`scanInboxDefaultDir`](#scaninboxdefaultdir) | Einprägsamer Standardpfad: &lt;Home des OSERP-Benutzers&gt;/Fahrzeugscheine/&lt;Mandanten-DB&gt;, |
| [`scanInboxEnsureDirs`](#scaninboxensuredirs) | Legt Eingangs- und Unterverzeichnisse an. |
| [`scanInboxHeartbeat`](#scaninboxheartbeat) | Herzschlag des Dienstes: wird im Eingangsverzeichnis abgelegt, die |
| [`scanInboxListFiles`](#scaninboxlistfiles) | Neue Dateien im Eingangsverzeichnis (ohne Unterordner, versteckte und Systemdateien). |
| [`scanInboxPaths`](#scaninboxpaths) | Pfade des Eingangsverzeichnisses eines Mandanten. |
| [`scanInboxProcessFile`](#scaninboxprocessfile) | Verarbeitet eine Datei aus dem Eingangsverzeichnis. |
| [`scanWhatsAppMedia`](#scanwhatsappmedia) | Gibt ein Bild oder PDF aus einer WhatsApp-Nachricht an den Fahrzeugscheinscanner. |
| [`searchCarForScan`](#searchcarforscan) | Sucht Fahrzeuge anhand des Kennzeichens (fuer Fahrzeugschein-Scan Zuordnung) |
| [`searchCarsForMechanic`](#searchcarsformechanic) | Sucht Fahrzeuge für die "Auftrag fehlt"-Meldung im Mechanikermodus |
| [`searchCustomerForScan`](#searchcustomerforscan) | Sucht Kunden anhand des Namens (für Fahrzeugschein-Scan Zuordnung) |
| [`searchInstructions`](#searchinstructions) | Durchsucht die Master-Tabelle für Autocomplete-Vorschläge — klug sortiert |
| [`searchMaengelliste`](#searchmaengelliste) | Durchsucht die Mängelliste (Stammdaten) für Autocomplete |
| [`searchSpecialToolVehicles`](#searchspecialtoolvehicles) | Fahrzeugsuche für die manuelle Zuordnung |
| [`searchVendors`](#searchvendors) | Sucht Lieferanten nach Name (für Lieferant-Picker im Warenkorb) |
| [`searchWorkshopPlanOrders`](#searchworkshopplanorders) | Sucht offene Aufträge für den Dialog „Einplanen" — auch solche, die nicht in |
| [`sendBringeterminWa`](#sendbringeterminwa) | Sendet WhatsApp-Terminbestaetigung fuer Bringetermin (debounced vom Frontend aufgerufen) |
| [`sendCarChatMessage`](#sendcarchatmessage) | Sendet eine Chat-Nachricht und liefert die KI-Antwort |
| [`sendHuPdfViaSftp`](#sendhupdfviasftp) | Generiert das HU-Serienbrief-PDF und versendet es per SFTP an den eLetter-Service. |
| [`sendHuWhatsAppBulk`](#sendhuwhatsappbulk) | Sendet HU-Benachrichtigungen per WhatsApp API an ausgewaehlte Kunden. |
| [`sendOrderMedia`](#sendordermedia) | Sendet Bilder und Videos eines Auftrags an den Kunden |
| [`setAllInstructionsEmployee`](#setallinstructionsemployee) | Setzt employee_id für alle Anweisungen eines Auftrags |
| [`setCarHuNotify`](#setcarhunotify) | Schaltet die HU-Benachrichtigung für ein einzelnes Fahrzeug ein oder aus. |
| [`setCarPhoneOrder`](#setcarphoneorder) | Speichert die Reihenfolge der Kunden-Telefonnummern am Fahrzeug. |
| [`setHuExcluded`](#sethuexcluded) | Setzt den HU-Serienbrief-Ausschluss für einen Kunden. |
| [`setSpecialToolRuleActive`](#setspecialtoolruleactive) | Regel ein- oder ausschalten |
| [`setSpecialToolVehicle`](#setspecialtoolvehicle) | Fahrzeug fest zuordnen, ausschließen oder die manuelle Entscheidung aufheben |
| [`startInstructionTimer`](#startinstructiontimer) | Startet den Timer fuer eine Arbeitsanweisung. |
| [`stopInstructionTimer`](#stopinstructiontimer) | Stoppt den Timer einer Arbeitsanweisung und addiert die Netto-Arbeitszeit. |
| [`suggestPlannedTimes`](#suggestplannedtimes) | KI-gestützte Zeitvorschläge für Arbeitsanweisungen. |
| [`suggestPositions`](#suggestpositions) | Generiert KI-Positionsvorschläge für einen bestehenden Auftrag. |
| [`syncOrderToCalendar`](#syncordertocalendar) | Synchronisiert Auftrags-Termine (bringetermin, fertigstellung) in den Kalender. |
| [`syncScans`](#syncscans) | Gleicht neue Scans von fahrzeugschein-scanner.de in fs_scans_lxcars ab, ohne die Liste zu liefern. |
| [`syncScansFromApi`](#syncscansfromapi) | Holt neue Scans von der externen API und speichert sie in fs_scans_lxcars |
| [`testAnprFile`](#testanprfile) | Bild oder Video mit dem Erkennungsskript testen |
| [`updateArExt`](#updatearext) | Aktualisiert ar_ext-Felder (km_stand, fertigstellung, reparaturzeit_minuten, reparaturzeit_drucken, reparaturzeit_quelle); |
| [`updateCar`](#updatecar) | Aktualisiert ein bestehendes Fahrzeug (UPDATE) |
| [`updateInstruction`](#updateinstruction) | Aktualisiert eine Arbeitsanweisung (done-Status oder Beschreibung) |
| [`updateMangel`](#updatemangel) | Aktualisiert einen Mangel (Klasse oder Notiz) |
| [`updateMasterInstruction`](#updatemasterinstruction) | Aktualisiert eine Master-Arbeitsanweisung (Beschreibung und/oder Nummer) |
| [`updateOeExt`](#updateoeext) | Aktualisiert oe_ext-Felder (km_stand, kfz_ort, gedruckt, intern, bringetermin, fertigstellung, |
| [`updateOrderImage`](#updateorderimage) | Ändert Bildunterschrift und/oder Freigabe für das Kundenportal |
| [`updatePartsRequest`](#updatepartsrequest) | Aktualisiert eine Ersatzteil-Anfrage |
| [`uploadOrderImage`](#uploadorderimage) | Lädt ein Bild zum Auftrag hoch (multipart/form-data, Feld „file“) |
| [`uploadOrderVideoChunk`](#uploadordervideochunk) | Lädt ein Video in Stücken hoch (multipart/form-data, Feld „file“ = ein Stück) |
| [`upsertSpecialKba`](#upsertspecialkba) | Schreibt KBA-Daten in special_kba_lxcars (DELETE + INSERT) |

## Einzelbeschreibungen

### addCustomMangel

Legt einen eigenen (benutzerdefinierten) Mangel an

Erzeugt einen neuen Eintrag in tuev_defect_catalog mit automatisch generiertem Code (E-001, E-002, ...)
und gibt den neuen Eintrag zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `defect_description` | string | Beschreibung des Mangels (Pflicht) |
| `possible_classes` | string | Pipe-getrennte Mängelklassen (Pflicht, z.B. "GM\|EM") |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "addCustomMangel",
  "defect_description": "Eigener Testmangel",
  "possible_classes": "GM|EM"
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 244</sub>

### addInstruction

Fügt eine neue Arbeitsanweisung zu einem Auftrag hinzu
Ergänzt automatisch die Master-Tabelle für zukünftiges Autocomplete

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `description` | string | Anweisungstext |

**Nicht beschriebene Parameter:** `data`, `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "addInstruction",
  "oe_id": 1,
  "description": "Eingangskontrolle"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 164</sub>

### addMangel

Fügt einen Mangel zu einem Dokument hinzu

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Dokument-ID |
| `doc_type` | string | 'order' oder 'invoice' (optional) |
| `defect_code` | string | Mangel-Code aus tuev_defect_catalog |
| `defect_description` | string | Beschreibung |
| `defect_class` | string | Zugewiesene Mängelklasse |
| `note` | string | Optionale Notiz |

**Nicht beschriebene Parameter:** `data`, `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "addMangel",
  "oe_id": 1,
  "defect_code": "1.1.1a",
  "defect_description": "Bremspedal: übermäßiger Verschleiß",
  "defect_class": "GM"
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 61</sub>

### addMasterInstruction

Fügt eine neue Master-Arbeitsanweisung hinzu (aus dem Verwaltungsdialog)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `description` | string | Anweisungstext |

**Nicht beschriebene Parameter:** `id`, `instruction_number`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "addMasterInstruction",
  "description": "Neue Standardanweisung"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 613</sub>

### addMissingOrder

Meldet ein fehlendes Auftrags-Fahrzeug (erscheint in der Info-Bar).
Entweder ein erkanntes Fahrzeug (c_id + Kennzeichen) oder Freitext.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Optional: Fahrzeug-ID |
| `label` | string | Anzeigetext (Kennzeichen oder Freitext) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "addMissingOrder",
  "label": "B-XX 1234"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 914</sub>

### addPartsRequest

Erstellt eine Ersatzteil-Anfrage und legt gleichzeitig eine Auftragsposition an.
Die Position wird rot markiert (pending) bis der Werkstattleiter bestellt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `parts_id` | int | Artikel-ID (optional, bei Artikelsuche) |
| `partnumber` | string | Artikelnummer (optional) |
| `description` | string | Beschreibung (Pflicht) |
| `qty` | float | Menge |
| `unit` | string | Einheit |
| `note` | string | Notiz (optional) |

**Nicht beschriebene Parameter:** `orderitem_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "addPartsRequest",
  "oe_id": 1,
  "description": "Bremsbelag vorne",
  "qty": 2,
  "unit": "Stck"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 226</sub>

### addSuggestedItems

Fügt bestätigte KI-Positionsvorschläge in einen Auftrag ein.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | ['oe_id' =&gt; int, 'items' =&gt; array] |

**Nicht beschriebene Parameter:** `items`, `oe_id`

<sub>Quelle: `backend/api/lxcars/ai_positions.php`, Zeile 131</sub>

### alignKbaWithCar

Gleicht die KBA-Schlüssel an die Fahrzeugfelder an.
HSN/TSN/D2 im Fahrzeug sind das, was der Benutzer sieht und korrigiert
(Scan-Formular, Edit-View). Die vom Scan gelieferten KBA-Rohdaten dürfen
davon nicht abweichen, sonst landet der Datensatz unter der falschen HSN.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$kbaData` | array | KBA-Felder aus dem Scan |
| `$car` | array | Fahrzeugfelder (c_2, c_3) |
| `$d2` | string | Typschlüssel D.2 aus dem Fahrzeugformular |

**Rückgabe:** array

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2425</sub>

### analyzeSpecialTool

KI-Analyse: Für welche Fahrzeuge passt dieses Werkzeug?

Die KI bekommt Werkzeugdaten und ein Profil der eigenen Flotte (Hersteller
mit HSN, Motorcodes mit Hubraum/Leistung/Kraftstoff/Baujahren, Modell-
familien) und antwortet mit Zuordnungsregeln. Bestehende KI-Regeln werden
ersetzt, manuelle Regeln und feste Zuordnungen bleiben unberührt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Werkzeug-ID |
| `ai_model` | string | Modellwahl des Benutzers, gilt nur für diesen Aufruf (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "analyzeSpecialTool",
  "id": 1,
  "ai_model": "claude-opus-5"
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 964</sub>

### applyMaintenanceFieldsToCar

Schreibt die Wartungsfelder eines Belegs (c_sk, c_zrd, c_zrk, c_bf, c_wd) und die
„fällig“-Markierungen (c_*_due) direkt ins verknüpfte Fahrzeug — für Aufträge (oe_ext)
wie Rechnungen (ar_ext), immer unabhängig vom Belegdatum. Die Markierungen erlöschen
von selbst, sobald das zugehörige Feld einen neuen Wert bekommt (Wartung erledigt ⇒
neuer Termin/km-Stand); Steuerkette ⇄ Zahnriemen löscht die Zahnriemen-Markierungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$fields` | array | Belegfelder (nur Wartungsschlüssel werden beachtet) |
| `$extTable` | string | oe_ext \| ar_ext |
| `$idColumn` | string | oe_id \| ar_id |

**Nicht beschriebene Parameter:** `data`, `oe_id`

**Rückgabe:** array gesetzte SET-Klauseln (leer = kein Wartungsfeld dabei)

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1133</sub>

### autoMatchCustomerForScan

Findet automatisch einen Kunden anhand Name (similarity) + exakter Adresse

| Parameter | Typ | Beschreibung |
|---|---|---|
| `name` | string | Haltername aus dem Scan |
| `street` | string | Straße |
| `zipcode` | string | PLZ |
| `city` | string | Ort |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "autoMatchCustomerForScan",
  "name": "Max Mustermann",
  "street": "Musterstr. 1",
  "zipcode": "12345",
  "city": "Berlin"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 3260</sub>

### cacheScanToTmp

Speichert Scan-Bilder in backend/tmp/{scan_id}/
Wird von getScanDetail() aufgerufen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$scanId` | string | Scan-ID |
| `$imageFields` | array | { 'hsnImg' =&gt; '&lt;base64&gt;', 'document_img' =&gt; '&lt;base64&gt;', ... } |

**Nicht beschriebene Parameter:** `field`, `scan_id`

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 418</sub>

### cancelPartsRequest

Entfernt den Bestellstatus einer Position (z.B. versehentlich angefordert)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `orderitem_id` | int | Position-ID |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "cancelPartsRequest",
  "orderitem_id": 100
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 367</sub>

### carFhzartSql

SQL-Ausdruck für die Fahrzeugart (car, truck, trailer, …) eines Fahrzeugs.

kba_lxcars.fhzart allein reicht nicht: Fahrzeuge mit TSN-Platzhalter (000…, typisch
für Anhänger) hängen an einem per Scan angelegten KBA-Datensatz ohne Fahrzeugart oder
an special_kba_lxcars. Dann galt z. B. ein Verkaufsanhänger nicht als Anhänger und
Auftrag wie Fahrzeugmaske verlangten Wartungsdaten.

Reihenfolge: Fahrzeugart aus special_kba_lxcars, aus kba_lxcars, sonst abgeleitet aus
der Fahrzeugklasse (Feld J bzw. alte Schlüsselnummer, z. B. O1–O4, 85): die Fahrzeugart,
die in der KBA-Datenbank bei dieser Klasse am häufigsten steht. Die Klasse kommt aus
special_kba_lxcars, kba_lxcars oder dem Fahrzeugschein-Scan des Fahrzeugs.

Erwartet in der Abfrage die Aliase c (cars_lxcars) und k (kba_lxcars, LEFT JOIN über c.kba_id).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Instanz |

**Rückgabe:** string SQL-Ausdruck (ohne Alias)

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 598</sub>

### checkCarFin

Prüft ob eine FIN bereits vergeben ist

Erwartet: { action: 'checkCarFin', data: { c_fin: '...', c_id?: &lt;aktuelle ID&gt; } }
Gibt zurück: { success: true, payload: { exists: bool, owner_name: string, c_id: int|null } }

**Nicht beschriebene Parameter:** `data`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkCarFin",
  "data": {
    "c_fin": "WBA00000000000001"
  }
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 553</sub>

### checkCarLicense

Prüft ob ein Kennzeichen bereits vergeben ist

Erwartet: { action: 'checkCarLicense', data: { c_ln: '...', c_id?: &lt;aktuelle ID&gt; } }
Gibt zurück: { success: true, payload: { exists: bool, owner_name: string } }

**Nicht beschriebene Parameter:** `c_ln`, `customer_id`, `data`, `faktura_id`, `faktura_type`, `take_over`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkCarLicense",
  "data": {
    "c_ln": "B-AB1234"
  }
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 343</sub>

### checkCarLicenseBatch

Prüft mehrere Kennzeichen auf einmal ob sie bereits vergeben sind

| Parameter | Typ | Beschreibung |
|---|---|---|
| `plates` | array | Array von Kennzeichen-Strings |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkCarLicenseBatch",
  "plates": [
    "B-AB1234",
    "M-XY5678"
  ]
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 516</sub>

### checkDuplicateCustomer

Prüft ob ein Kunde mit gleichem oder ähnlichem Namen + Adresse bereits existiert.

Erwartet: { action: 'checkDuplicateCustomer', name: '...', street: '...', zipcode: '...' }
Gibt zurück: {
  exact: [ { id, name, street, zipcode, city } ],   // Exakt gleicher Name + Adresse
  partial: [ { id, name, street, zipcode, city } ]   // Gleicher Nachname + Adresse (anderer Vorname)
}

**Nicht beschriebene Parameter:** `name`, `street`, `text`, `zipcode`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkDuplicateCustomer",
  "name": "Max Mustermann",
  "street": "Musterstr. 1",
  "zipcode": "12345"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 3356</sub>

### checkInstructionNumber

Prüft ob eine Anweisungsnummer bereits vergeben ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `number` | string | Zu prüfende Nummer |
| `exclude_number` | string | Aktuelle Nummer ausschließen (eigene) |

**Nicht beschriebene Parameter:** `employee_id`, `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkInstructionNumber",
  "number": "101",
  "exclude_number": "101"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 703</sub>

### checkKmStandPlausibility

Prüft den km-Stand eines Belegs auf Plausibilität gegen alle anderen Aufträge/Angebote/Rechnungen desselben Fahrzeugs.
Gibt den höchsten bisher erfassten km-Stand zurück (0 wenn kein Vorgänger vorhanden) sowie den Beleg,
in dem er erfasst wurde (source: {id, type, number} oder null), damit das Frontend darauf verlinken kann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Aktuelle Beleg-ID (wird ausgeschlossen) |
| `type` | string | Belegtyp der aktuellen ID: 'invoice' (ar) oder sonst oe (order/quotation) |
| `c_id` | int | Fahrzeug-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkKmStandPlausibility",
  "id": 1,
  "type": "order",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 785</sub>

### checkLocalScanner

Prüft, ob der eigene Fahrzeugscheinscanner-Dienst erreichbar ist (für die Konfiguration).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `url` | string | Optionale Dienst-URL (sonst aus der Konfiguration) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "checkLocalScanner",
  "url": ""
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2847</sub>

### clearAnprDebugSnapshots

Alle Near-miss Debug-Snapshots loeschen

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "clearAnprDebugSnapshots"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 936</sub>

### clearAnprDetectionHistory

Gesamte ANPR-Erkennungs-Historie löschen

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "clearAnprDetectionHistory"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 539</sub>

### clearCarChat

Loescht den gesamten Chat-Verlauf eines Fahrzeugs

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "clearCarChat",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/car_chat.php`, Zeile 250</sub>

### deleteAllInstructions

Löscht alle Arbeitsanweisungen eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

**Nicht beschriebene Parameter:** `order`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteAllInstructions",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 362</sub>

### deleteAllMaengel

Löscht alle Mängel eines Dokuments

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Dokument-ID |
| `doc_type` | string | 'order' oder 'invoice' (optional) |

**Nicht beschriebene Parameter:** `query`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteAllMaengel",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 181</sub>

### deleteAnprActuator

ANPR-Aktor loeschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Aktor-ID |

**Nicht beschriebene Parameter:** `camera_id`, `confidence`, `direction`, `frame_height`, `frame_width`, `kennzeichen`, `vehicle_height_px`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteAnprActuator",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 228</sub>

### deleteAnprCamera

ANPR-Kamera loeschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Kamera-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteAnprCamera",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 130</sub>

### deleteCar

Löscht ein Fahrzeug anhand der ID

Löscht den Datensatz aus cars_lxcars. Verknüpfte Aufträge (oe_ext, ar_ext)
behalten ihren Eintrag, c_id wird per ON DELETE SET NULL genullt.
special_kba_lxcars wird per ON DELETE CASCADE mitgelöscht.
Der Fahrzeugschein-Ordner wird ebenfalls entfernt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Fahrzeug-ID (c_id) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteCar",
  "id": 9999
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 260</sub>

### deleteDirectoryRecursive

Löscht ein Verzeichnis rekursiv

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$dir` | string | Absoluter Pfad |

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 321</sub>

### deleteInstruction

Löscht eine Arbeitsanweisung

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Anweisungs-ID |

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteInstruction",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 339</sub>

### deleteMangel

Löscht einen Mangel

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Mangel-ID |
| `doc_type` | string | 'order' oder 'invoice' (optional) |

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteMangel",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 156</sub>

### deleteMasterInstruction

Löscht eine Master-Arbeitsanweisung
Per-Order Kopien in oe_instructions_lxcars bleiben unberührt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Master-Anweisungs-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteMasterInstruction",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 757</sub>

### deleteOrderImage

Löscht ein Bild oder Video samt Datei, Vorschaubild und aufgehobenem Original

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Bild oder Video |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteOrderImage",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 586</sub>

### deletePartsRequest

Löscht eine Ersatzteil-Anfrage (nur im Status pending)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deletePartsRequest",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 476</sub>

### deletePartsRequestPhoto

Löscht ein einzelnes Foto einer Ersatzteil-Anfrage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |
| `path` | string | Relativer Pfad des zu löschenden Fotos |

**Nicht beschriebene Parameter:** `vendor_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deletePartsRequestPhoto",
  "id": 1,
  "path": "fahrzeuge/123/Bremsen/1_1.jpg"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 648</sub>

### deleteScan

Entfernt einen Scan aus der Scanliste (Soft-Delete).
Die Zeile bleibt mit deleted_at erhalten, damit syncScansFromApi den Scan nicht erneut
von fahrzeugschein-scanner.de importiert. Bereits daraus angelegte Fahrzeuge/Kunden
sind nicht betroffen — sie halten ihre Daten und Bilder selbst (fahrzeuge/{c_id}/fahrzeugschein).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `scan_id` | string | Scan-ID |

**Nicht beschriebene Parameter:** `take`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteScan",
  "scan_id": "1"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1707</sub>

### deleteSpecialTool

Werkzeug löschen (Regeln und Zuordnungen fallen per Kaskade mit)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Werkzeug-ID |

**Nicht beschriebene Parameter:** `active`, `criteria`, `label`, `mode`, `reason`, `tool_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteSpecialTool",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 326</sub>

### deleteSpecialToolRule

Regel löschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Regel-ID |

**Nicht beschriebene Parameter:** `criteria`, `limit`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteSpecialToolRule",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 439</sub>

### deleteWorkshopAbsence

Löscht eine im Planer eingetragene Abwesenheit. Urlaub aus dem
Personalmodul lässt sich hier nicht löschen (dort den Antrag ändern),
ebenso wenig ein Serientermin (der gehört in den Kalender). Das Löschen
steht im Änderungsprotokoll des Mechanikers.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Termin-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteWorkshopAbsence",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 1587</sub>

### deleteWorkshopPlanBlock

Nimmt einen Planungsblock aus dem Kalender (der Auftrag steht danach wieder
in der offenen Planungsliste). Die Mechaniker-Zuordnung der Arbeitsanweisungen
bleibt bestehen. Ist der Block neuer als expected_version (inzwischen von
jemand anderem geändert), bleibt er stehen und BLOCK_CHANGED kommt zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Block-ID |
| `expected_version` | string | Stand des Blocks, den der Aufrufer kennt (version aus getWorkshopPlan); leer = ohne Prüfung |

**Nicht beschriebene Parameter:** `q`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "deleteWorkshopPlanBlock",
  "id": 1,
  "expected_version": ""
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 853</sub>

### detectPassengerTransport

Erkennt anhand der Scan-Rohdaten, ob das Fahrzeug der Personenbeförderung
dient (Taxi/Mietwagen/Krankenkraftwagen) — diese haben jährliche HU (12/12).
Quelle sind die Bemerkungen (Feld 22) sowie die Aufbau-/Klassenfelder.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$scanData` | array | Scan-Rohdaten |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1908</sub>

### dismissAnprDetection

ANPR-Erkennung als erledigt markieren (dismiss)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Detection-ID |

**Nicht beschriebene Parameter:** `camera_id`, `limit`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "dismissAnprDetection",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 453</sub>

### dismissMissingOrder

Markiert eine "Auftrag fehlt"-Meldung als erledigt (dismiss).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Meldungs-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "dismissMissingOrder",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 959</sub>

### extractVehicleData

Gesprochene Fahrzeug-Wartungsdaten per lokalem LLM in strukturierte Felder wandeln.

Der Kollege spricht frei, z. B.: "Kilometerstand 120369, Zahnriemen fällig bei
Kilometer 20000, Bremsflüssigkeit fällig 02/2029". Das lokale LLM (Ollama) macht
daraus ein JSON, das das Frontend direkt in die Fahrzeugfelder setzt. Es werden
nur bekannte, erwähnte Felder zurückgegeben — nichts erfunden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `text` | string | Das Transkript (aus Whisper) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "extractVehicleData",
  "text": "Kilometerstand 120369, Zahnriemen fällig bei Kilometer 20000, Bremsflüssigkeit fällig 02/2029"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 3411</sub>

### generateCarregPdf

Erzeugt das Zulassungs-PDF mit FPDI

| Parameter | Typ | Beschreibung |
|---|---|---|
| `auftragsart` | string | Auftragsart (zulassung\|umschreibung\|abmeldung\|aenderung\|ersatz) |
| `kennzeichen` | string | Kennzeichen |
| `name` | string | Nachname |
| `vorname` | string | Vorname |

**Nicht beschriebene Parameter:** `amtlicheskenn`, `beruf`, `betriebserlaubnis`, `erklaerung`, `evb_nummer`, `fahrzeugbrief`, `fahrzeugschein`, `fin`, `firma`, `fuehrerschein`, `gebdatum`, `gebname`, `gebort`, `geschlecht`, `gewerbe_hsnr`, `gewerbe_ort`, `gewerbe_plz`, `gewerbe_strasse`, `hsnr`, `mandat_identisch`, `mandats_bank`, `mandats_bic`, `mandats_iban`, `mandats_land`, `mandats_name`, `mandats_ort`, `mandats_plz`, `mandats_strasse`, `ort`, `plz`, `roterschein`, `sonstiges`, `sonstiges_text`, `strasse`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "generateCarregPdf",
  "auftragsart": "zulassung",
  "kennzeichen": "MOL-XX123",
  "name": "Mustermann",
  "vorname": "Max"
}
```

<sub>Quelle: `backend/api/lxcars/carreg.php`, Zeile 85</sub>

### generateHuPdf

Generiert ein PDF mit HU-Benachrichtigungsbriefen für ausgewählte Kunden.

Nutzt den konfigurierbaren Brieftext aus defaults_oserp und die bestehende
LaTeX Template Engine. Pro Kunde wird eine Briefseite erzeugt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_ids` | array | Array von Kunden-IDs |
| `date_from` | string | Optional: Startdatum (YYYY-MM-DD) |
| `date_to` | string | Optional: Enddatum (YYYY-MM-DD) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "generateHuPdf",
  "customer_ids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/lxcars/hu_serienbrief.php`, Zeile 393</sub>

### generateSalesText

Generiert einen KI-basierten Verkaufstext fuer ein Fahrzeug.
Nutzt Fahrzeugdaten, alle Reparaturen aus Auftraegen, Wartungsdaten
und die Maengel des letzten Auftrags. Speichert das Ergebnis als verkaufstext.txt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |
| `current_defects` | string | Aktuelle Maengel (Freitext) |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "generateSalesText",
  "c_id": 1,
  "current_defects": "Klimaanlage kühlt nicht",
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/lxcars/sales_text.php`, Zeile 75</sub>

### getActiveTimer

Gibt den aktuell laufenden Timer eines Mitarbeiters zurueck (auftragsuebergreifend).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getActiveTimer",
  "employee_id": 5
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 995</sub>

### getAllMechanicOrders

Lädt alle offenen Aufträge (unabhängig vom zugewiesenen Mechaniker)

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAllMechanicOrders"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 73</sub>

### getAnprActuators

Alle ANPR-Aktoren laden

**Nicht beschriebene Parameter:** `actuator`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprActuators"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 150</sub>

### getAnprCameras

Alle ANPR-Kameras laden

**Nicht beschriebene Parameter:** `camera`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprCameras"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 18</sub>

### getAnprDebugSnapshots

Near-miss Debug-Snapshots auflisten

Liefert maximal 200 Eintraege, neueste zuerst.

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprDebugSnapshots"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 874</sub>

### getAnprDetectionHistory

ANPR-Erkennungs-Historie laden (fuer Config-Ansicht)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Max. Anzahl (default 200, max 500) |
| `camera_id` | int | Optional: nur fuer diese Kamera |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprDetectionHistory",
  "limit": 200
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 482</sub>

### getAnprHealth

ANPR-Dienst-Gesundheitsprotokoll laden

Liefert Heartbeats, Reconnects und Fehler der letzten 24h sowie
eine Zusammenfassung pro Kamera.

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprHealth"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 553</sub>

### getAnprLog

journalctl-Log des ANPR-Dienstes laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `lines` | int | Anzahl Zeilen (default 200, max 1000) |
| `since` | string | Zeitfilter fuer journalctl (z.B. "1 hour ago"), optional |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprLog",
  "lines": 200
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 844</sub>

### getAnprServiceConfig

ANPR-Service-Konfiguration laden (fuer den Python-Dienst)

Liefert alle aktiven Kameras mit ihren Einstellungen und Aktoren

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprServiceConfig"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 609</sub>

### getAnprServiceStatus

ANPR-Service-Status prüfen

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getAnprServiceStatus"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 640</sub>

### getCar

Lädt ein Fahrzeug anhand der ID

Erwartet: { action: 'getCar', id: &lt;c_id&gt; }
Gibt zurück: { success: true, payload: { c_id, c_ow, c_ln, ... } }

**Nicht beschriebene Parameter:** `c_id`, `id`, `type`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCar",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 747</sub>

### getCarChat

Laedt den Chat-Verlauf eines Fahrzeugs

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |

**Nicht beschriebene Parameter:** `ai_model`, `document`, `message`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCarChat",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/car_chat.php`, Zeile 16</sub>

### getCarForInvoice

Lädt das verknüpfte Fahrzeug einer Rechnung via ar_ext

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ar_id` | int | Rechnungs-ID |

**Nicht beschriebene Parameter:** `c_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCarForInvoice",
  "ar_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1498</sub>

### getCarForOrder

Lädt das verknüpfte Fahrzeug-Kennzeichen eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

**Nicht beschriebene Parameter:** `c_id`, `order`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCarForOrder",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1011</sub>

### getCarOrders

Lädt die Aufträge eines Fahrzeugs via oe_ext

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | c_id des Fahrzeugs |

**Nicht beschriebene Parameter:** `customer_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCarOrders",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 822</sub>

### getCarregData

Lädt Fahrzeug- und Kundendaten für das Zulassungsformular

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |

**Nicht beschriebene Parameter:** `auftragsart`, `kennzeichen`, `name`, `vorname`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCarregData",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/carreg.php`, Zeile 15</sub>

### getCarScan

Liefert den zum Fahrzeug gespeicherten Fahrzeugschein-Scan (jüngster Eintrag aus
car_scans_lxcars). Diese Daten hängen an der Fahrzeug-ID, nicht an HSN/TSN — sie
bleiben stehen, wenn sich die KBA-Zuordnung ändert.

field_5 (beide Zeilen von Feld 5) und d2 werden wie in kba_lxcars benannt, damit die Anzeige dieselben
Feldnamen nutzen kann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Instanz |
| `$carId` | int | Fahrzeug-ID |

**Rückgabe:** array|null Scan-Zeile oder null (kein Scan / Tabelle noch nicht ausgerollt)

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 705</sub>

### getCompletedOrders

Aufträge bei denen alle Instructions erledigt sind (letzte 24h)

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCompletedOrders"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 790</sub>

### getCustomerCars

Lädt alle Fahrzeuge eines Kunden (für Kennzeichen-Auswahl im Auftrag)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunden-ID |

**Nicht beschriebene Parameter:** `faktura_id`, `faktura_type`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getCustomerCars",
  "customer_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 869</sub>

### getGutmannAccess

Setzt das Zugangs-Cookie für /gutmann/ (12 Stunden, wird bei jedem Öffnen
der Seite erneuert). Ohne eingerichtete Weiterleitung kommt configured=false
zurück; die Seite zeigt dann den Hinweis mit dem Skriptaufruf.

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getGutmannAccess"
}
```

<sub>Quelle: `backend/api/lxcars/gutmann.php`, Zeile 37</sub>

### getHuFaelligList

Lädt die Liste der Kunden mit fälliger HU.

Fahrzeuge deren c_hu zwischen heute und heute + Vorlauf-Monate liegt
werden gruppiert nach Kunde zurückgegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `include_excluded` | array | Optional: auch abgewählte Kunden anzeigen |
| `date_from` | string | Optional: Startdatum (YYYY-MM-DD), Default: 1. des aktuellen Monats |
| `date_to` | string | Optional: Enddatum (YYYY-MM-DD), Default: letzter Tag des Monats in Vorlauf-Monaten |

**Nicht beschriebene Parameter:** `customer_id`, `excluded`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getHuFaelligList"
}
```

<sub>Quelle: `backend/api/lxcars/hu_serienbrief.php`, Zeile 18</sub>

### getInstructions

Lädt alle Arbeitsanweisungen eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getInstructions",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 50</sub>

### getLxCarsFakturaInit

Lädt alle LxCars-Initialdaten für eine Faktura in einem einzigen Call.
Ersetzt getCustomerCars + getCarForOrder/getCarForInvoice + getPartsRequestsByOrder + getRecentVendors.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `faktura_id` | int | Dokument-ID |
| `customer_id` | int | Kunden-ID |
| `faktura_type` | string | 'order', 'quotation' oder 'invoice' |

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getLxCarsFakturaInit",
  "faktura_id": 1,
  "customer_id": 1,
  "faktura_type": "order"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 895</sub>

### getMaengel

Lädt alle Mängel eines Dokuments (Auftrag oder Rechnung)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Dokument-ID |
| `doc_type` | string | 'order' oder 'invoice' (optional, default 'order') |

**Nicht beschriebene Parameter:** `defect_class`, `defect_code`, `defect_description`, `note`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMaengel",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 24</sub>

### getMaengelTableConfig

Bestimmt Tabelle und Spaltenname anhand des Dokumenttyps

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$docType` | string | 'order' (default) oder 'invoice' |

**Nicht beschriebene Parameter:** `doc_type`, `oe_id`

**Rückgabe:** array ['table' =&gt; ..., 'id_col' =&gt; ..., 'seq' =&gt; ...]

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 10</sub>

### getMasterInstructions

Lädt alle Master-Arbeitsanweisungen für den Verwaltungsdialog

**Nicht beschriebene Parameter:** `description`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMasterInstructions"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 594</sub>

### getMechanicOrderDetail

Lädt die Detaildaten eines Auftrags für den Mechaniker-Modus

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

**Nicht beschriebene Parameter:** `description`, `note`, `partnumber`, `parts_id`, `qty`, `unit`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMechanicOrderDetail",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 116</sub>

### getMechanicOrders

Lädt alle Aufträge bei denen der eingeloggte Mitarbeiter
mindestens einer Arbeitsanweisung zugeordnet ist

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMechanicOrders"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 28</sub>

### getMechanicPerformance

Leistungsdaten aller Mechaniker für einen Zeitraum samt Vorperiode.

Die Mechaniker kommen aus dem Frontend (Mitglieder der Mechaniker-Gruppe,
aufgelöst über die Mitarbeiterliste im Store). Ist die Liste leer, zählt
jeder Mitarbeiter, der im Zeitraum Anweisungen erledigt hat.

Regelarbeitszeit (Soll) je Mechaniker und Tag: hinterlegte Stunden des
Wochentags (hr_work_hours), sonst der Firmenstandard (Mo–Fr Nettominuten aus
Arbeitsbeginn/-ende/Pausen der LxCars-Konfiguration, Sa/So frei). Genehmigte
Urlaubstage zählen 0, Tage in der Zukunft zählen noch nicht mit.
Verfügbare Zeit je Mechaniker = Summe der Regelarbeitszeit im Zeitraum.

days liefert je Mechaniker und Tag Regelarbeitszeit (soll), Vorgabezeit
(planned) und benötigte Zeit (actual), order_days dasselbe je Auftrag und
Arbeitstag samt Tätigkeiten — daraus baut die Oberfläche die Auswertung pro
Tag/Woche/Monat/Fahrzeug und die Auftragsliste.

Plausibilität: Jede Anweisung im Zeitraum kommt mit Vergleichswert und
Auffälligkeit zurück (items.flag: timer | high | low), dazu alle Tage über
der Netto-Arbeitszeit (long_days) und die Kopfdaten der Aufträge (orders),
damit die Oberfläche direkt in die Aufträge verzweigen kann.

Arbeitslohn-Umsatz = Netto-Dienstleistungspositionen (parts.part_type =
'service') des Auftrags, anteilig nach dem Ist-Minuten-Anteil des
Mechanikers an allen erfassten Minuten dieses Auftrags.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_ids` | array | Mitarbeiter-IDs der Mechaniker (leer = alle aktiven) |
| `date_from` | string | Zeitraum von (YYYY-MM-DD) |
| `date_to` | string | Zeitraum bis (YYYY-MM-DD) |
| `prev_from` | string | Vorperiode von |
| `prev_to` | string | Vorperiode bis |
| `bucket` | string | Raster der Zeitreihe: day \| week \| month |
| `arbeitsbeginn` | string | Konfiguration Arbeitsbeginn (HH:MM) |
| `arbeitsende` | string | Konfiguration Arbeitsende (HH:MM) |
| `pausen` | string | Konfiguration Pausen ("09:00-09:30, 12:00-12:30") |

**Nicht beschriebene Parameter:** `employee_id`, `hours`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMechanicPerformance",
  "employee_ids": [
    1085,
    145647
  ],
  "date_from": "2026-09-01",
  "date_to": "2026-09-30",
  "prev_from": "2026-08-01",
  "prev_to": "2026-08-31",
  "bucket": "week",
  "arbeitsbeginn": "08:00",
  "arbeitsende": "17:00",
  "pausen": "10:00-10:30, 13:00-13:30"
}
```

<sub>Quelle: `backend/api/lxcars/performance.php`, Zeile 73</sub>

### getMissingOrders

Liefert die offenen "Auftrag fehlt"-Meldungen für die Info-Bar.

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMissingOrders"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 937</sub>

### getMyReport

Persoenliche Auswertung eines Mechanikers.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter-ID |
| `period` | string | 'day' \| 'week' \| 'month' |
| `date` | string | Referenzdatum (YYYY-MM-DD) |
| `arbeitsbeginn` | string | Config |
| `arbeitsende` | string | Config |
| `pausen` | string | Config |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getMyReport",
  "employee_id": 5,
  "period": "week",
  "date": "2026-03-25",
  "arbeitsbeginn": "08:00",
  "arbeitsende": "17:00",
  "pausen": "09:00-09:30, 12:00-12:30"
}
```

<sub>Quelle: `backend/api/lxcars/reports.php`, Zeile 116</sub>

### getOrderImage

Streamt ein Bild oder Video (binär), per GET als Quelle für &lt;img&gt;/&lt;video&gt; nutzbar

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Bild oder Video |
| `thumb` | int | 1 = Vorschaubild (480 px breit; beim Video ein Standbild) |
| `download` | int | 1 = als Download ausliefern |

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getOrderImage",
  "id": 1,
  "thumb": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 672</sub>

### getOrderImages

Alle Bilder und Videos eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getOrderImages",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 250</sub>

### getOrderMediaSendOptions

Empfänger und Versandwege für die Bilder und Videos eines Auftrags

Eine Abfrage: Kunde, Kennzeichen, seine Rufnummern (zuerst die, mit der er
zuletzt per WhatsApp geschrieben hat) und E-Mail-Adressen, verknüpfter
Telegram-Chat sowie welche Wege eingerichtet sind. limits nennt die Grenzen
der Dienste je Datei.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getOrderMediaSendOptions",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 711</sub>

### getPartsRequestPhoto

Lädt alle Fotos einer Ersatzteil-Anfrage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |

**Nicht beschriebene Parameter:** `path`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getPartsRequestPhoto",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 611</sub>

### getPartsRequestsByOrder

Lädt den Bestellstatus aller Positionen eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getPartsRequestsByOrder",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 413</sub>

### getPendingAnprDetections

Ausstehende ANPR-Erkennungen fuer die Infoleiste laden

Nur Einfahrten, nicht-dismissed, innerhalb TTL. Bei offenem Auftrag liefert
die Abfrage oe_id/ordnumber mit — die Infoleiste öffnet dann direkt den Auftrag.
infobar_reason nennt den Meldeanlass (order, after_close, no_order, absence,
unknown, always).

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getPendingAnprDetections"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 419</sub>

### getPendingPartsRequests

Lädt alle offenen Ersatzteil-Anfragen gruppiert nach Auftrag (für InfoBar)
Gibt pro Auftrag: ordnumber, Kunde, Fahrzeug, Anzahl offener Teile

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getPendingPartsRequests"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 749</sub>

### getRecentVendors

Lädt die Top-5 meistverwendeten Lieferanten für Ersatzteil-Bestellungen

**Nicht beschriebene Parameter:** `q`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getRecentVendors"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 824</sub>

### getSalesText

Laed den gespeicherten Verkaufstext eines Fahrzeugs

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |

**Nicht beschriebene Parameter:** `text`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getSalesText",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/sales_text.php`, Zeile 16</sub>

### getScanCrops

Gibt alle Crop-Bilder für die Fahrzeugfelder als Base64 zurück (ein Call).

Erwartet: { action: 'getScanCrops', c_id: 42 }
Gibt zurück: { success: true, payload: {
    original: { image: '&lt;base64&gt;', mime: 'image/jpeg' } | null,
    crops: { hsn: { image: '&lt;base64&gt;', mime: 'image/jpeg' }, vin: { ... }, ... }
}}

**Nicht beschriebene Parameter:** `c_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanCrops",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 250</sub>

### getScanDetail

Holt Detail-Daten eines Scans (nur Textdaten).
Bilder werden in backend/tmp/{scan_id}/ gecacht und über getScanTempCrop geladen.

Erwartet: { action: 'getScanDetail', scan_id: '...' }
Gibt zurück: { success: true, payload: { car, owner, kba, raw } }

**Nicht beschriebene Parameter:** `city`, `name`, `scan_id`, `street`, `zipcode`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanDetail",
  "scan_id": "1"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 3135</sub>

### getScanImage

Gibt ein einzelnes Scan-Bild als Base64 zurück

Erwartet: { action: 'getScanImage', c_id: 42, filename: 'crop_hsn.jpg' }

**Nicht beschriebene Parameter:** `c_id`, `filename`, `scan_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanImage",
  "c_id": 1,
  "filename": "original.jpg"
}
```

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 311</sub>

### getScanImages

Gibt die Liste der gespeicherten Scan-Bilder zurück

Erwartet: { action: 'getScanImages', c_id: 42 }
   ODER:  { action: 'getScanImages', c_ln: 'B-AB1234' }

**Nicht beschriebene Parameter:** `c_id`, `c_ln`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanImages",
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 176</sub>

### getScanInboxStatus

Status des Eingangsverzeichnisses für Fahrzeugscheine (Firmenkonfiguration → LxCars).

Liefert Pfad (und Standardpfad), Erreichbarkeit, Dienstzustand (Herzschlag des Dienstes
oserp-fahrzeugschein-eingang), wartende Dateien, letzte Verarbeitung und die
jüngsten Fehler mit Begründung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `dir` | string | Optional: Pfad aus dem Konfigurationsfeld (noch nicht gespeichert); leer = Standard |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanInboxStatus",
  "dir": ""
}
```

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 285</sub>

### getScanOriginal

Liefert das Originalfoto eines Fahrzeugscheins aus der Scanliste als Base64.
Reihenfolge: tmp-Cache → bereits angelegtes Fahrzeug (fahrzeuge/{c_id}/fahrzeugschein) →
Demo-Daten → fahrzeugschein-scanner.de (Document-Endpunkt, wird danach im tmp-Cache abgelegt).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `scan_id` | string | Scan-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanOriginal",
  "scan_id": "1"
}
```

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 360</sub>

### getScans

Lädt die letzten Fahrzeugschein-Scans von fahrzeugschein-scanner.de,
speichert neue Scans in fs_scans_lxcars und gibt die Daten paginiert aus der DB zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `per_page` | int | Einträge pro Seite (1-50, default 20) |
| `page` | int | Aktuelle Seite (1-basiert, default 1) |

**Nicht beschriebene Parameter:** `scan_id`, `search`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScans",
  "per_page": 5,
  "page": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1627</sub>

### getScanTempCrop

Gibt ein einzelnes Crop-Bild aus backend/tmp/{scan_id}/ als Base64 zurück.
Wird beim Hover im Scan-Formular aufgerufen (lazy loading).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `scan_id` | string | Scan-ID |
| `field` | string | Feldname (z.B. 'hsn', 'vin', 'registrationNumber') |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanTempCrop",
  "scan_id": "12345",
  "field": "hsn"
}
```

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 461</sub>

### getScanTempCropList

Gibt die Liste der verfügbaren Crop-Felder aus backend/tmp/{scan_id}/ zurück.
Wird nach getScanDetail aufgerufen um zu wissen, welche Crops vorhanden sind.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `scan_id` | string | Scan-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getScanTempCropList",
  "scan_id": "12345"
}
```

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 503</sub>

### getSpecialTool

Detail eines Werkzeugs: Stammdaten, Regeln mit Trefferzahl, passende
Fahrzeuge, feste Zuordnungen und Ausschlüsse

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Werkzeug-ID |
| `search` | string | Filter über die Fahrzeugliste (Kennzeichen, Marke, Modell, Motorcode, Halter) (optional) |
| `limit` | int | Maximale Fahrzeuge in der Liste (Standard 300) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getSpecialTool",
  "id": 1,
  "search": "",
  "limit": 300
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 159</sub>

### getSpecialToolOptions

Auswahllisten für den Werkzeug- und Regel-Editor

Kategorien und Lagerorte aus den vorhandenen Werkzeugen, Lagerplätze aus
dem Lagermodul, Hersteller/HSN, Motorcodes, Kraftstoffgruppen und
Fahrzeugarten aus der Flotte.

**Nicht beschriebene Parameter:** `id`, `limit`, `search`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getSpecialToolOptions"
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 105</sub>

### getSpecialTools

Werkzeugliste mit Kennzahlen

Eine Abfrage: alle Werkzeuge mit Anzahl passender Fahrzeuge, Regeln und
manuellen Zuordnungen plus Kennzahlen für die Kopfzeile.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff über Name, Nummer, Hersteller, Kategorie, Lagerort (optional) |
| `status` | string | Nur dieser Status: available \| lent \| defective (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getSpecialTools",
  "search": "",
  "status": ""
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 25</sub>

### getSpecialToolsForCar

Spezialwerkzeuge, die zu einem Fahrzeug passen

Für die Karte in der Fahrzeugansicht und im Werkstattauftrag: Name,
Lagerort, Status und warum es passt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getSpecialToolsForCar",
  "c_id": 1584
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 601</sub>

### getTeamReport

Team-Auswertung fuer Werkstattleitung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `period` | string | 'day' \| 'week' \| 'month' |
| `date` | string | Referenzdatum |
| `arbeitsbeginn` | string | Config |
| `arbeitsende` | string | Config |
| `pausen` | string | Config |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getTeamReport",
  "period": "week",
  "date": "2026-03-25",
  "arbeitsbeginn": "08:00",
  "arbeitsende": "17:00",
  "pausen": "09:00-09:30, 12:00-12:30"
}
```

<sub>Quelle: `backend/api/lxcars/reports.php`, Zeile 242</sub>

### getWorkshopPlan

Werkstattplan für einen Zeitraum — alles, was die Oberfläche braucht, in einer Abfrage.

- blocks:   Planungsblöcke, die den Zeitraum berühren, samt Auftrag, Kunde,
             Fahrzeug, Soll (minutes), Ist des Mechanikers (actual_minutes)
             und version (Stand für die Prüfung beim Speichern).
             mechanic_scheduled ist das Soll des Mechanikers an diesem Auftrag
             über ALLE Blöcke — das Ist hat kein Datum, verglichen wird darum
             immer der ganze Auftrag. order_initial / mechanic_initial sind
             die ursprüngliche Planzeit: der Stand am Ende des ersten
             Planungstages (ohne Historie die heutige Planzeit). Ein Block
             zählt dabei für den Mechaniker, bei dem er heute steht, ein
             inzwischen ausgeplanter für den damaligen.
 - unplanned: Ist-Zeit von Mechanikern, die an dem Auftrag keinen Block
             (mehr) haben — etwa nach einem Mechanikerwechsel
 - orders:   offene Aufträge (wie im Mechaniker-Modus: nicht geschlossen,
             nicht im ausgeblendeten Status, mindestens eine offene Anweisung)
             mit Vorgabezeit, bereits eingeplanter Zeit und vorbelegtem
             Mechaniker — daraus entsteht die offene Planungsliste
 - absences: Abwesenheiten im Zeitraum (Kalendertermine der Abwesenheits-
             Kategorien und genehmigter Urlaub)
 - schedules / work_hours: Arbeitszeitmodelle und Sollstunden je Mitarbeiter
 - categories, planner_category, absence_categories: Kalenderkategorien

Die Mechaniker selbst (Mitglieder der Mechaniker-Gruppe) und die
Firmen-Arbeitszeit stehen bereits im Store und werden nicht erneut geliefert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `date_from` | string | erster Tag (YYYY-MM-DD) |
| `date_to` | string | letzter Tag (YYYY-MM-DD) |
| `oe_id` | int | optional: Auftrag, dessen erster Block als focus_date zurückkommt;<br>                                 er steht außerdem immer in der offenen Planungsliste |

**Nicht beschriebene Parameter:** `category_label`, `dtend`, `dtstart`, `expected_version`, `force`, `id`, `mechanic_id`, `minutes`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getWorkshopPlan",
  "date_from": "2026-12-07",
  "date_to": "2026-12-13",
  "oe_id": 0
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 258</sub>

### getWorkshopPlanChanges

Änderungsprotokoll eines Mechanikers für Abwesenheiten oder Arbeitszeitmodell
— neueste zuerst. Protokolliert wird, was im Planer eingetragen wird; Urlaub
(Personalmodul), Termine aus dem normalen Kalender und die Farbe stehen
nicht darin.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `kind` | string | 'absence' (Abwesenheiten) oder 'schedule' (Arbeitszeitmodell) |
| `mechanic_id` | int | Mechaniker (employee.id) |
| `id` | int | nur bei 'absence': Termin-ID, dann nur die Änderungen dieser Abwesenheit |

**Nicht beschriebene Parameter:** `color`, `hours`, `schedule`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getWorkshopPlanChanges",
  "kind": "absence",
  "mechanic_id": 1085,
  "id": 0
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 1219</sub>

### getWorkshopPlanHistory

Änderungshistorie der Planung eines Auftrags (einplanen, verschieben,
Mechaniker wechseln, Dauer ändern, ausplanen) — neueste zuerst.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |

**Nicht beschriebene Parameter:** `id`, `kind`, `mechanic_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "getWorkshopPlanHistory",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 1179</sub>

### gutmannDefines

Liest die Defines der Apache-Weiterleitung (Gerät, Geheimnis).

**Rückgabe:** array{device:?string, token:?string}

<sub>Quelle: `backend/api/lxcars/gutmann.php`, Zeile 21</sub>

### labelQueueCheck

Prüft die CUPS-Queue eines Labeldruckers, bevor Etiketten eingereiht werden

Verwirft wartende Aufträge der Queue (Reste früherer Druckversuche, die der
Drucker nie abgeholt hat) und prüft per TCP, ob der Drucker erreichbar ist.
Verhindert, dass sich Aufträge in CUPS stapeln und bei Rückkehr des Druckers
dutzende Etiketten desselben Fahrzeugs ausgegeben werden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$printerCommand` | string | z.B. "lpr -P BP730-Raw" |

**Nicht beschriebene Parameter:** `c_ln`, `printerId`

**Rückgabe:** array|null ['host' =&gt; ..., 'cancelled' =&gt; n] wenn der Drucker nicht erreichbar ist, sonst null

<sub>Quelle: `backend/api/lxcars/labels.php`, Zeile 22</sub>

### linkCarToFaktura

Verknüpft einen Auftrag mit einem Fahrzeug via oe_ext (INSERT/UPDATE/DELETE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `c_id` | int\|null | Fahrzeug-ID (null = Verknüpfung lösen) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "linkCarToFaktura",
  "oe_id": 1,
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1088</sub>

### linkCarToInvoice

Verknüpft eine Rechnung mit einem Fahrzeug via ar_ext (INSERT/UPDATE/DELETE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ar_id` | int | Rechnungs-ID |
| `c_id` | int\|null | Fahrzeug-ID (null = Verknüpfung lösen) |

**Nicht beschriebene Parameter:** `data`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "linkCarToInvoice",
  "ar_id": 1,
  "c_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1527</sub>

### linkScanToCar

Verknüpft einen Scan der Scanliste dauerhaft mit einem Fahrzeug
(Kopie nach car_scans_lxcars über die DB-Funktion car_scan_link_lxcars).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Instanz |
| `$carId` | int | Fahrzeug-ID |
| `$scanId` | string | Scan-ID aus fs_scans_lxcars |

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 729</sub>

### lookupKba

Sucht KBA-Datensätze anhand von HSN + TSN (+ optional D2)

Wenn D2 angegeben ist, wird zuerst ein exakter Treffer (HSN+TSN+D2) versucht.
Gibt es keinen D2-Treffer, wird ohne D2 gesucht (Fallback).

Erwartet: { action: 'lookupKba', hsn: '0600', tsn: 'ABL', d2?: 'ABCD' }
Gibt zurück: { success: true, payload: [ { id, hsn, tsn, d2, hersteller, marke, name, ... } ] }

**Nicht beschriebene Parameter:** `d2`, `hsn`, `tsn`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "lookupKba",
  "hsn": "0600",
  "tsn": "ABL"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2193</sub>

### lookupKbaByHsn

Sucht KBA-Datensätze nur anhand der HSN (alle TSN-Varianten)

Wird verwendet wenn die TSN unvollständig ist (z.B. "000").
Gibt eine kompakte Liste mit den wichtigsten Feldern zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `hsn` | string | 4-stellige HSN |

**Nicht beschriebene Parameter:** `c_id`, `data`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "lookupKbaByHsn",
  "hsn": "0600"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2235</sub>

### lookupKbaFuzzy

Fuzzy-KBA-Lookup: prüft ob HSN+TSN exakt in kba_lxcars existiert.
Falls nicht: Suche mit OCR-typischen Zeichensubstitutionen (B↔3, O↔0, etc.)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `hsn` | string | HSN (4 Zeichen) |
| `tsn` | string | TSN (mind. 3 Zeichen) |

**Rückgabe:** array {exact: bool, suggestions: [{id, hsn, tsn, d2, hersteller, marke, name, fhzart, hubraum, leistung, kraftstoff}]}

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "lookupKbaFuzzy",
  "hsn": "B333",
  "tsn": "BAU"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2128</sub>

### mapScanData

Mappt Scan-Rohdaten auf Car-Felder (wird im Frontend und für getScanDetails verwendet)

Erwartet: { action: 'mapScanData', data: { ... Scan-Rohdaten ... } }
Gibt zurück: { success: true, payload: { car: {...}, owner: {...} } }

**Nicht beschriebene Parameter:** `data`

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1887</sub>

### mapScanToCarFields

Hilfsfunktion: Mappt Scan-Rohdaten auf Car-Felder + KBA-Daten

Gibt zurück: { car: {...}, kba: {...}, owner: {...} }
- car: Instanz-Felder für cars_lxcars (Kennzeichen, FIN, Datum, etc.)
- kba: Stammdaten für kba_lxcars (Hersteller, Modell, Hubraum, Leistung, etc.)
- owner: Halter-Information aus dem Scan

**Nicht beschriebene Parameter:** `hsn`, `tsn`

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2001</sub>

### markPartsRequestOrdered

Markiert eine Ersatzteil-Anfrage als bestellt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |
| `vendor_id` | int | Lieferanten-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "markPartsRequestOrdered",
  "id": 1,
  "vendor_id": 42
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 696</sub>

### markPartsRequestReceived

Setzt den Status einer Anfrage auf "received" (Ware eingetroffen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "markPartsRequestReceived",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 390</sub>

### prepareKba

KBA-Datensatz anlegen oder aktualisieren (Scan-Daten).
Lookup über HSN + TSN (erste 3 Zeichen) + D2.

Logik (wie im alten Projekt):
1. Exakter Match (hsn + tsn + d2) → UPDATE
2. Match ohne d2 (hsn + tsn, d2 IS NULL) → UPDATE (d2 setzen)
3. Kein Match → INSERT

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$kbaData` | array | KBA-Felder aus dem Scan |

**Rückgabe:** int|null kba_id oder null wenn keine Daten

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2446</sub>

### previewSpecialToolCriteria

Vorschau: Wie viele und welche Fahrzeuge treffen diese Kriterien?

Für den Regel-Editor — zeigt beim Tippen, was die Regel bewirken würde.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `criteria` | array | Kriterien wie bei saveSpecialToolRule |
| `limit` | int | Beispielfahrzeuge (Standard 8) |

**Nicht beschriebene Parameter:** `c_id`, `employee_id`, `mode`, `note`, `tool_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "previewSpecialToolCriteria",
  "criteria": {
    "engine_codes": [
      "CAY*"
    ],
    "fuel": [
      "Diesel"
    ]
  },
  "limit": 8
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 464</sub>

### printTyreLabel

Druckt Reifenetiketten (4 Stück: VR, VL, HR, HL)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_ln` | array | Kennzeichen |
| `name` | array | Kundenname |
| `dim` | array | Reifengröße (z.B. "205/55R16 91V") |
| `location` | array | Lagerort (z.B. "B1D4") |
| `hersteller` | array | Fahrzeughersteller |
| `fhz_typ` | array | Fahrzeugtyp |
| `hubraum` | array | Hubraum in ccm |
| `printerId` | array | Drucker-ID aus printers-Tabelle |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "printTyreLabel",
  "c_ln": "HH-AB 1234",
  "name": "Mustermann",
  "dim": "205/55R16",
  "location": "B1D4",
  "hersteller": "VW",
  "fhz_typ": "Golf",
  "hubraum": 1984,
  "printerId": 1
}
```

<sub>Quelle: `backend/api/lxcars/labels.php`, Zeile 123</sub>

### printYellowLabel

Druckt eine grüne Plakette (gelbes Etikett) mit Kennzeichen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_ln` | array | Kennzeichen |
| `printerId` | array | Drucker-ID aus printers-Tabelle |

**Nicht beschriebene Parameter:** `dim`, `fhz_typ`, `hersteller`, `hubraum`, `location`, `name`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "printYellowLabel",
  "c_ln": "HH-AB 1234",
  "printerId": 1
}
```

<sub>Quelle: `backend/api/lxcars/labels.php`, Zeile 55</sub>

### quickCreateCar

Schnellanlage eines Fahrzeugs nur per Kennzeichen (ohne Fahrzeugschein) direkt aus der Faktura

Prüft, ob das Kennzeichen schon existiert: gehört es dem gleichen Kunden, wird das
vorhandene Fahrzeug zurückgegeben; gehört es einem anderen Kunden, wird nichts angelegt.
Sonst wird ein Fahrzeug nur mit Halter + Kennzeichen angelegt und – wenn eine Faktura-ID
übergeben wurde – sofort mit dem Beleg verknüpft (oe_ext bzw. ar_ext).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Halter (c_ow) |
| `c_ln` | string | Kennzeichen |
| `faktura_id` | int\|null | Beleg-ID (optional) |
| `faktura_type` | string | 'order', 'quotation' oder 'invoice' |
| `take_over` | bool | true = Fahrzeug eines anderen Halters diesem Kunden zuordnen (nach Rückfrage) |

**Nicht beschriebene Parameter:** `plates`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "quickCreateCar",
  "customer_id": 1,
  "c_ln": "B-QC9999",
  "faktura_id": 0,
  "faktura_type": "order",
  "take_over": false
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 385</sub>

### rebuildSpecialToolMatches

Fahrzeugprofile und Treffer-Cache komplett neu berechnen

Nötig nach Datenimporten, die den Trigger umgehen (z. B. KBA-Import).
Eine Abfrage; bei 10.000 Fahrzeugen rund 0,3 s.

**Nicht beschriebene Parameter:** `id`, `purchase_price`, `rental_days`, `rental_price`, `sale_price`, `shop_rent`, `shop_sell`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "rebuildSpecialToolMatches"
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 634</sub>

### reorderInstructions

Aktualisiert die Reihenfolge der Arbeitsanweisungen nach Drag&Drop

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `order` | array | Array von Anweisungs-IDs in neuer Reihenfolge |

**Nicht beschriebene Parameter:** `limit`, `query`, `usage_weight`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "reorderInstructions",
  "oe_id": 1,
  "order": [
    3,
    1,
    2
  ]
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 386</sub>

### replaceInstruction

Ersetzt eine bestehende Auftrags-Anweisung durch eine Master-Anweisung.

Wird verwendet, wenn sich der Benutzer bei einer bereits erfassten Anweisung
vertippt hat und diese per Autocomplete durch die korrekte Master-Anweisung
ersetzen moechte. Uebernimmt Beschreibung, Anweisungsnummer und — falls im
Master hinterlegt — die geplante Zeit; analog zum Anlegen einer Anweisung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Auftrags-Anweisung (oe_instructions_lxcars) |
| `description` | string | Neue Beschreibung (Master-Anweisung) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "replaceInstruction",
  "id": 1,
  "description": "Oelwechsel durchfuehren"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 519</sub>

### reportAnprDetection

Neue Erkennung melden (vom Python-Dienst aufgerufen)

Prüft, ob das Fahrzeug bekannt ist, und lässt die Datenbank entscheiden, ob
die Einfahrt in der Infoleiste gemeldet wird (anpr_infobar_reason): einmal je
offenem Auftrag, ohne Auftrag einmal am Tag, nach Abschluss eines Auftrags
erneut. Speichert die Erkennung samt Meldeanlass.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `kennzeichen` | string | Erkanntes Kennzeichen |
| `confidence` | float | Erkennungssicherheit (0-1) |
| `direction` | string | Fahrtrichtung: 'in' oder 'out' |
| `camera_id` | int | Kamera-ID |
| `vehicle_height_px` | int | Fahrzeughoehe in Pixeln (optional) |
| `frame_width` | int | Frame-Breite (optional) |
| `frame_height` | int | Frame-Hoehe (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "reportAnprDetection",
  "kennzeichen": "B-AB 1234",
  "confidence": 0.95,
  "direction": "in",
  "camera_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 269</sub>

### requestPartsForItem

Markiert eine bestehende Auftragsposition als "muss bestellt werden"

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `orderitem_id` | int | Position-ID |
| `note` | string | Notiz (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "requestPartsForItem",
  "oe_id": 1,
  "orderitem_id": 100
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 305</sub>

### resolveDisplayKba

Baut das KBA-Anzeigeobjekt eines Fahrzeugs auf

Priorität: special_kba_lxcars vor kba_lxcars. Fehlende Stammdaten
(fhzart, klasse, ...) werden aus einem passenden kba_lxcars-Master
nachgefüllt. Wird von getCar UND updateCar genutzt, damit die Anzeige
nach dem Speichern identisch bleibt (sonst verschwinden untere Felder).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DbhCompany-Instanz |
| `$car` | array | cars_lxcars-Zeile (braucht c_id, c_2, c_3, kba_id) |

**Rückgabe:** array|null KBA-Objekt oder null

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 636</sub>

### resolveKbaWithD2

KBA-Verknüpfung über HSN+TSN+D2 auflösen (manuelle Eingabe, kein Scan).

Fall 1: Genau ein Eintrag mit HSN+TSN, d2 ist NULL → d2 setzen, verknüpfen
Fall 2: Exakter Treffer HSN+TSN+D2 vorhanden → verknüpfen (kein neuer Eintrag)
Fall 3: Einträge mit HSN+TSN existieren, aber d2 stimmt nicht überein
        → neue Variante anlegen (Klon eines bestehenden Eintrags mit neuem d2)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbank-Handle |
| `$hsn` | string | HSN (4-stellig) |
| `$tsn` | string | TSN (mind. 3 Zeichen) |
| `$d2` | string | Typschlüssel D.2 aus dem Eingabefeld |

**Rückgabe:** int|null kba_id oder null

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2355</sub>

### restartAnprService

ANPR-Service neu starten

Benötigt sudo-Berechtigung — siehe backend/services/oserp-camera-sudoers

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "restartAnprService"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 720</sub>

### restoreOrderImage

Holt das unbearbeitete Bild zurück (verwirft die Markierungen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Bild |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "restoreOrderImage",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 555</sub>

### revertPartsRequestToPending

Setzt eine bestellte Ersatzteil-Anfrage zurück auf "zu bestellen"
(z.B. wenn Lieferant nicht liefern kann)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "revertPartsRequestToPending",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 724</sub>

### saveAnprActuator

ANPR-Aktor speichern (neu oder update)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `actuator` | array | Aktor-Daten |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveAnprActuator",
  "actuator": {
    "name": "Werkstatttor",
    "type": "gate",
    "host": "192.168.1.200",
    "port": 502
  }
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 164</sub>

### saveAnprCamera

ANPR-Kamera speichern (neu oder update)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `camera` | array | Kamera-Daten |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveAnprCamera",
  "camera": {
    "name": "Zufahrt",
    "rtsp_url": "rtsp://192.168.1.100:554/stream"
  }
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 35</sub>

### saveCar

Speichert ein neues Fahrzeug (INSERT)

Erwartet: { action: 'saveCar', data: { c_ow, c_ln, ... } }
Gibt zurück: { success: true, payload: { c_id: &lt;neue ID&gt; } }

**Nicht beschriebene Parameter:** `data`, `kba`

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 10</sub>

### saveEmployeeWorkHours

Speichert die Regelarbeitszeit (Sollstunden) eines Mitarbeiters je Wochentag.

Ein leerer Wert (null) bedeutet Firmenstandard, 0 bedeutet „kein Arbeitstag".
Sind alle sieben Werte leer, gilt wieder überall der Firmenstandard.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `employee_id` | int | Mitarbeiter-ID |
| `hours` | array | Sieben Werte Mo–So in Stunden (null = Firmenstandard) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveEmployeeWorkHours",
  "employee_id": 1112,
  "hours": [
    0,
    null,
    null,
    null,
    null,
    null,
    null
  ]
}
```

<sub>Quelle: `backend/api/lxcars/performance.php`, Zeile 520</sub>

### saveMechanicSchedule

Speichert das Arbeitszeitmodell eines Mechanikers (Beginn, Ende und Pausen
je Wochentag). Die Nettostunden je Wochentag gehen zugleich nach
hr_work_hours, damit Urlaubsvorschlag und Leistungsauswertung dieselben
Sollstunden verwenden.

schedule.days hat sieben Einträge Mo–So: null = Firmenstandard,
{"off": true} = kein Arbeitstag, {"start": "07:00", "end": "16:00", "breaks": "12:00-12:30"}.
Ist schedule leer (null), gilt wieder überall der Firmenstandard.
Ändert sich das Modell, steht das im Änderungsprotokoll des Mechanikers
(getWorkshopPlanChanges, kind 'schedule'); die Farbe wird nicht protokolliert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `mechanic_id` | int | Mitarbeiter-ID |
| `schedule` | array | Arbeitszeitmodell oder null |
| `hours` | array | Sieben Nettostunden Mo–So (null = Firmenstandard, 0 = frei) |
| `color` | string | Farbe des Mechanikers im Planer (#RRGGBB); leer = automatisch.<br>                                   Fehlt der Schlüssel, bleibt die Farbe unverändert. |

**Nicht beschriebene Parameter:** `all_day`, `category_id`, `category_label`, `dtend`, `dtstart`, `id`, `note`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveMechanicSchedule",
  "mechanic_id": 1085,
  "schedule": {
    "days": [
      {
        "start": "07:00",
        "end": "16:00",
        "breaks": "12:00-12:30"
      },
      null,
      null,
      null,
      {
        "start": "07:00",
        "end": "13:00",
        "breaks": ""
      },
      {
        "off": true
      },
      {
        "off": true
      }
    ]
  },
  "hours": [
    8.5,
    null,
    null,
    null,
    6,
    0,
    0
  ],
  "color": "#1E88E5"
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 1275</sub>

### saveOrderImageEdit

Speichert ein bearbeitetes Bild (Markierungen: Pfeil, Kreis, Stift) über das
bisherige (multipart/form-data, Feld „file“)

Das unbearbeitete Bild wird beim ersten Speichern unter .orig/ im selben
Ordner aufgehoben und lässt sich mit restoreOrderImage zurückholen. Das
Format muss zum bisherigen Bild passen, der Dateiname bleibt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Bild |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveOrderImageEdit",
  "id": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 501</sub>

### savePartsRequestPhoto

Speichert ein Foto zu einer Ersatzteil-Anfrage (mehrere Fotos möglich)
Speicherort: Fahrzeug-Ordner/{Instruction} oder Kunden-Ordner/{Instruction}
Dateinamen: {requestId}_1.jpg, {requestId}_2.jpg, ...

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |
| `image` | string | Base64-kodiertes Bild |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "savePartsRequestPhoto",
  "id": 1,
  "image": "data:image/jpeg;base64,..."
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 560</sub>

### saveSalesText

Speichert den Verkaufstext eines Fahrzeugs als verkaufstext.txt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |
| `text` | string | Verkaufstext |

**Nicht beschriebene Parameter:** `ai_model`, `current_defects`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveSalesText",
  "c_id": 1,
  "text": "Gut erhaltenes Fahrzeug..."
}
```

<sub>Quelle: `backend/api/lxcars/sales_text.php`, Zeile 45</sub>

### saveScanImages

Speichert Fahrzeugschein-Bilder (Original + Feld-Ausschnitte)

Erwartet: {
  action: 'saveScanImages',
  c_id: 42,
  c_ln: 'B-AB1234',
  original_image: '&lt;base64&gt;',   (optional)
  is_pdf: false,                 (optional)
  field_images: { hsnImg: '&lt;base64&gt;', vinImg: '&lt;base64&gt;', ... },
  scan_id: '...'                 (optional — Scan wird dauerhaft mit c_id verknüpft)
}

Speichert in: {fmDataDir}/fahrzeuge/{c_id}/fahrzeugschein/
Erstellt Symlink: {fmDataDir}/fahrzeuge/0_by-plate/{c_ln} → ../{c_id}/fahrzeugschein

**Nicht beschriebene Parameter:** `c_id`, `c_ln`, `field_images`, `is_pdf`, `original_image`, `scan_id`, `temp_image_id`

<sub>Quelle: `backend/api/lxcars/scan_images.php`, Zeile 20</sub>

### saveSpecialTool

Werkzeug anlegen oder ändern (Upsert über die ID)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Werkzeug-ID (0/leer = neu) |
| `name` | string | Bezeichnung (Pflicht) |
| `tool_number` | string | Inventar-/Werkzeugnummer |
| `manufacturer` | string | Hersteller des Werkzeugs |
| `category` | string | Kategorie (z. B. Zahnriemen) |
| `description` | string | Beschreibung / Lieferumfang |
| `location` | string | Lagerort als Freitext |
| `bin_id` | int | Lagerplatz aus dem Lagermodul (optional) |
| `status` | string | available \| lent \| defective |
| `lent_to` | string | An wen verliehen |
| `ai_hint` | string | Hinweis an die KI für die Zuordnung |
| `employee_id` | int | Angemeldeter Mitarbeiter (aus dem Store) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveSpecialTool",
  "name": "Zahnriemen-Arretierwerkzeug VW 1.9 TDI PD",
  "category": "Zahnriemen",
  "location": "Schrank 2, Schublade 3",
  "status": "available",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 272</sub>

### saveSpecialToolRule

Regel anlegen oder ändern

Kriterien (alle optional, gesetzte gelten zugleich):
  makes[], hsn[], models[], engine_codes[], fuel[], vehicle_types[],
  ccm_from, ccm_to, kw_from, kw_to, year_from, year_to

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Regel-ID (0/leer = neu) |
| `tool_id` | int | Werkzeug-ID (bei neu) |
| `label` | string | Kurzbezeichnung der Regel |
| `criteria` | array | Kriterien als Objekt |
| `reason` | string | Begründung (optional) |
| `mode` | string | include (Standard) \| exclude — Ausschlussregeln ziehen Treffer wieder ab |
| `active` | bool | Regel aktiv (Standard true) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveSpecialToolRule",
  "tool_id": 1,
  "label": "VW-Konzern 1.9 TDI PD",
  "criteria": {
    "makes": [
      "VW",
      "Audi",
      "Skoda",
      "Seat"
    ],
    "fuel": [
      "Diesel"
    ],
    "ccm_from": 1850,
    "ccm_to": 2000,
    "year_from": 1999,
    "year_to": 2010
  },
  "reason": "Pumpe-Düse-Motoren",
  "mode": "include",
  "active": true
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 353</sub>

### saveSpecialToolShopOffer

Werkzeug im HugoShop anbieten: zum Verleih, zum Kauf oder beides

Legt je Angebot einen Artikel an (Verkauf: Ware, Miete: Dienstleistung),
setzt die Preise, nimmt die Artikel in alle HugoShop-Kanäle auf und
stellt die Veröffentlichung ein. Vorgaben: Verkaufspreis = Einkaufspreis,
Miete = ein Drittel des Einkaufspreises. Auf die Produktseite kommt die
Fahrzeugliste aus den Zuordnungsregeln (Hersteller, Motorcodes, Baujahre).
Abschalten nimmt die Artikel aus den Kanälen; sie bleiben für ein
Wiedereinschalten erhalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Werkzeug-ID |
| `shop_sell` | bool | Zum Kauf anbieten |
| `shop_rent` | bool | Zum Verleih anbieten |
| `purchase_price` | number | Einkaufspreis (netto, wie parts.lastcost) |
| `sale_price` | number | Verkaufspreis (leer = Einkaufspreis) |
| `rental_price` | number | Miete je Mietvorgang (leer = Einkaufspreis / 3) |
| `rental_days` | int | Mietdauer in Tagen (Standard 7) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveSpecialToolShopOffer",
  "id": 1,
  "shop_sell": true,
  "shop_rent": true,
  "purchase_price": 149.9,
  "sale_price": "",
  "rental_price": "",
  "rental_days": 7
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 666</sub>

### saveWorkshopAbsence

Trägt eine Abwesenheit eines Mechanikers ein oder ändert sie (Krankheit,
Schulung, Berufsschule …). Gespeichert wird ein Kalendertermin des
Mechanikers in einer Abwesenheits-Kategorie; er erscheint damit auch im
normalen Kalender. Eine neue Art (category_label) legt die Kategorie an und
markiert sie als Abwesenheit.

Urlaub läuft über Personal → Urlaub (Antrag und Genehmigung) und erscheint
von dort automatisch im Planer.

Eintragen und Ändern stehen im Änderungsprotokoll des Mechanikers
(getWorkshopPlanChanges, kind 'absence').

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Termin-ID (leer = neu) |
| `mechanic_id` | int | Mechaniker (employee.id) |
| `category_id` | int | Abwesenheits-Kategorie (event_category.id) |
| `category_label` | string | Neue Art, wenn keine Kategorie gewählt ist |
| `dtstart` | string | Beginn „YYYY-MM-DD HH:MM" (ganztägig: 00:00) |
| `dtend` | string | Ende „YYYY-MM-DD HH:MM" (ganztägig: Folgetag 00:00, exklusiv);<br>                                      gespeichert wird ganztägig wie im Kalender der letzte Tag |
| `all_day` | bool | Ganztägig |
| `note` | string | Bemerkung (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveWorkshopAbsence",
  "mechanic_id": 1085,
  "category_label": "Krankheit",
  "dtstart": "2026-12-09 00:00",
  "dtend": "2026-12-11 00:00",
  "all_day": true,
  "note": ""
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 1437</sub>

### saveWorkshopPlanBlock

Legt einen Planungsblock an oder ändert ihn (Einplanen, Verschieben,
Mechanikerwechsel, Dauer ändern) — eine Anweisung für alles:

1. Konflikte ermitteln: andere Blöcke desselben Mechanikers im Zeitraum,
    Abwesenheiten (Kalender und genehmigter Urlaub).
 2. Gibt es Konflikte und force ist nicht gesetzt, wird NICHTS gespeichert;
    die Konflikte kommen zurück und der Benutzer entscheidet.
 3. Sonst: Block speichern, offene Arbeitsanweisungen des Auftrags dem
    Mechaniker zuordnen (unbelegte und die des bisherigen Mechanikers —
    damit steht der Auftrag auch im Mechaniker-Modus), Historie schreiben.
    Begonnene Anweisungen (erfasste Zeit oder laufender Timer) behalten
    ihren Mechaniker, ebenso die des bisherigen Mechanikers, solange er
    noch einen anderen Block an diesem Auftrag hat.

Blöcke abgeschlossener Aufträge, die noch in der Zukunft liegen, zählen
nicht als Belegung. Beim ersten Block überhaupt entsteht die
Planer-Kategorie des Kalenders. Gibt es den Block nicht mehr (inzwischen
von jemand anderem ausgeplant) oder ist er neuer als expected_version
(inzwischen von jemand anderem geändert), kommt BLOCK_CHANGED zurück und
nichts wird gespeichert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Block-ID (leer = neuer Block) |
| `oe_id` | int | Auftrag (nur beim Anlegen nötig) |
| `mechanic_id` | int | Mechaniker (employee.id) |
| `dtstart` | string | Beginn „YYYY-MM-DD HH:MM" |
| `dtend` | string | Ende „YYYY-MM-DD HH:MM" (Beginn + Planzeit + übersprungene Pausen) |
| `minutes` | int | Planzeit in Minuten (reine Arbeitszeit) |
| `force` | bool | Überschneidung bewusst zulassen |
| `category_label` | string | Name der Planer-Kategorie, falls sie erst angelegt wird |
| `expected_version` | string | Stand des Blocks, den der Aufrufer kennt (version aus getWorkshopPlan); leer = ohne Prüfung |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveWorkshopPlanBlock",
  "oe_id": 1,
  "mechanic_id": 1085,
  "dtstart": "2026-12-08 08:00",
  "dtend": "2026-12-08 10:30",
  "minutes": 120,
  "force": false,
  "category_label": "Werkstattplanung",
  "expected_version": ""
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 607</sub>

### saveWorkshopPlanReservation

Merkt einen Auftrag vor, ohne ihn zu terminieren: Mechaniker und Planzeit
stehen fest, der Ausführungstag noch nicht. Der Auftrag bleibt (oder kommt)
in die offene Planungsliste und wird später in den Kalender gezogen.

Gespeichert wird an den offenen Arbeitsanweisungen des Auftrags — dort, wo
auch der Auftrag selbst Mechaniker und Vorgabezeit führt:

- Mechaniker: employee_id aller offenen, noch nicht begonnenen Anweisungen
   (begonnene behalten den, der daran arbeitet). mechanic_id 0 = Zuordnung
   nicht ändern.
 - Planzeit (minutes) = die noch einzuplanende Zeit des Auftrags. Die
   Vorgabezeiten der offenen Anweisungen werden im bisherigen Verhältnis so
   angepasst, dass genau diese Zeit offen bleibt (bereits eingeplante Blöcke
   und erledigte Anweisungen eingerechnet). minutes 0 = Zeiten nicht ändern.
 - Hat der Auftrag keine offene Anweisung, entsteht eine mit dem Text
   description — sonst könnte er nicht in der offenen Liste stehen.

Die Vormerkung steht in der Planungshistorie des Auftrags.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |
| `mechanic_id` | int | Mechaniker (employee.id), 0 = nicht ändern |
| `minutes` | int | Noch einzuplanende Zeit in Minuten, 0 = nicht ändern |
| `description` | string | Text der neuen Arbeitsanweisung, falls der Auftrag keine offene hat |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "saveWorkshopPlanReservation",
  "oe_id": 1,
  "mechanic_id": 1085,
  "minutes": 180,
  "description": "Inspektion"
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 1030</sub>

### scanFahrzeugschein

Scannt einen Fahrzeugschein — je nach Konfiguration über den eigenen lokalen
Scanner-Dienst (backend/fahrzeugschein-scanner, kein Bild verlässt den Rechner)
oder über die fahrzeugschein-scanner.de API (Upload).

Erwartet: { action: 'scanFahrzeugschein', image: '&lt;base64&gt;', is_pdf: false }
Gibt zurück: { success: true, payload: { car: {...}, owner: {...}, raw: {...}, images: {...} } }

**Nicht beschriebene Parameter:** `image`, `is_pdf`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "scanFahrzeugschein",
  "image": "",
  "is_pdf": false
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2632</sub>

### scanInboxCleanup

Räumt verarbeitet/ auf (älter als SCAN_INBOX_KEEP_DAYS) und löscht verwaiste
Fehlerhinweise, deren Datei der Benutzer bereits entfernt hat.

**Nicht beschriebene Parameter:** `dir`

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 265</sub>

### scanInboxDefaultDir

Einprägsamer Standardpfad: &lt;Home des OSERP-Benutzers&gt;/Fahrzeugscheine/&lt;Mandanten-DB&gt;,
z. B. /home/work/Fahrzeugscheine/ap_rebuild.

Der Benutzer ergibt sich aus dem Eigentümer des Projektverzeichnisses — so ist der
Pfad im Webserver (www-data) und im Dienst (OSERP-Benutzer) derselbe.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$dbname` | string | Mandanten-Datenbank |

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 32</sub>

### scanInboxEnsureDirs

Legt Eingangs- und Unterverzeichnisse an.

Gruppenschreibbar mit gesetztem Gruppenbit (02775): Scanner-Freigabe, Webserver
und der Dienst arbeiten als verschiedene Benutzer im selben Verzeichnis.

**Rückgabe:** bool Eingangsverzeichnis vorhanden und beschreibbar

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 77</sub>

### scanInboxHeartbeat

Herzschlag des Dienstes: wird im Eingangsverzeichnis abgelegt, die
Firmenkonfiguration zeigt daraus Dienststatus und letzte Verarbeitung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$paths` | array | scanInboxPaths() |
| `$state` | array | {method, last?: {file, ok, time, scan_id\|message}} |

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 254</sub>

### scanInboxListFiles

Neue Dateien im Eingangsverzeichnis (ohne Unterordner, versteckte und Systemdateien).

**Rückgabe:** string[] vollständige Pfade

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 92</sub>

### scanInboxPaths

Pfade des Eingangsverzeichnisses eines Mandanten.

Der überwachte Pfad steht in defaults_oserp.lxcars_scan_inbox_dir; leer =
scanInboxDefaultDir(). Unterordner verarbeitet/ und fehler/.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$dbname` | string | Mandanten-Datenbank |
| `$override` | string\|null | Pfad aus einem noch nicht gespeicherten Formularfeld; null = aus der DB |

**Rückgabe:** array {dir, done, failed, default_dir, custom}

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 52</sub>

### scanInboxProcessFile

Verarbeitet eine Datei aus dem Eingangsverzeichnis.

Erkennt den Fahrzeugschein über _scanFahrzeugscheinRun (Scanliste, tmp-Cache,
SSE-Trigger wie beim Upload) und verschiebt die Datei nach verarbeitet/ bzw.
fehler/ (dort mit &lt;datei&gt;.fehler.txt als Begründung). PDF-Scans werden vorab
mit pdftoppm zur JPEG-Seite gerastert, damit die Scanliste auch für PDF ein
Originalbild hat; fehlt pdftoppm, geht das PDF unverändert an den Scanner.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung des Mandanten |
| `$paths` | array | scanInboxPaths() |
| `$file` | string | vollständiger Pfad der Datei |

**Rückgabe:** array {ok, target, scan_id?, plate?, images?, error?, message?}

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 117</sub>

### scanWhatsAppMedia

Gibt ein Bild oder PDF aus einer WhatsApp-Nachricht an den Fahrzeugscheinscanner.

Die Datei wird wie ein Scan aus dem Eingangsverzeichnis erkannt und erscheint
in der Scanliste (PDF vorab zur JPEG-Seite gerastert, wenn pdftoppm vorhanden).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `media_id` | string | media_url der WhatsApp-Nachricht (Meta Media-ID oder lokaler Pfad) |
| `filename` | string | Dateiname für die Scanliste (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "scanWhatsAppMedia",
  "media_id": "whatsapp_cache/123456789.jpg",
  "filename": "fahrzeugschein.jpg"
}
```

<sub>Quelle: `backend/api/lxcars/scan_inbox.php`, Zeile 195</sub>

### searchCarForScan

Sucht Fahrzeuge anhand des Kennzeichens (fuer Fahrzeugschein-Scan Zuordnung)

Erwartet: { action: 'searchCarForScan', c_ln: '...' }
Gibt zurueck: { success: true, payload: [ { c_id, c_ln, owner_name, hersteller, modell } ] }

**Nicht beschriebene Parameter:** `c_ln`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchCarForScan",
  "c_ln": "B-AB"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 3322</sub>

### searchCarsForMechanic

Sucht Fahrzeuge für die "Auftrag fehlt"-Meldung im Mechanikermodus
anhand Halter-Name, Kennzeichen oder FIN.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff (Name, Kennzeichen oder FIN) |

**Nicht beschriebene Parameter:** `c_id`, `label`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchCarsForMechanic",
  "search": "MOL"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 875</sub>

### searchCustomerForScan

Sucht Kunden anhand des Namens (für Fahrzeugschein-Scan Zuordnung)

Erwartet: { action: 'searchCustomerForScan', name: '...' }
Gibt zurück: { success: true, payload: [ { id, name, street, zipcode, city } ] }

**Nicht beschriebene Parameter:** `name`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchCustomerForScan",
  "name": "Test"
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 3294</sub>

### searchInstructions

Durchsucht die Master-Tabelle für Autocomplete-Vorschläge — klug sortiert
wie die Artikelsuche (parts.php findParts)

Rangstufen (match_tier): 5000 Anweisungsnummer exakt, 3000 Beschreibung
beginnt mit dem Begriff, 2000 Nummer beginnt mit dem Begriff, 1000 ein Wort
beginnt mit dem Begriff, 500 Begriff irgendwo enthalten, sonst 0. Dazu je
getroffenem Einzelwort 100 (diktierte Sätze wie "professionellen Urlaubscheck
machen" finden den Eintrag "Urlaubscheck") und die logarithmisch gewichtete
Verwendungshäufigkeit (usage_count) — Gewicht wie bei der Artikelsuche aus
der Firmenkonfiguration, das Frontend schickt es mit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (min. 2 Zeichen) |
| `limit` | int | Anzahl Vorschläge (Standard 15) |
| `usage_weight` | number | Gewicht Verwendungshäufigkeit (Standard 40) |

**Nicht beschriebene Parameter:** `description`, `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchInstructions",
  "query": "Batte"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 441</sub>

### searchMaengelliste

Durchsucht die Mängelliste (Stammdaten) für Autocomplete

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (sucht in defect_code + defect_description) |

**Nicht beschriebene Parameter:** `defect_description`, `possible_classes`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchMaengelliste",
  "query": "Brems"
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 205</sub>

### searchSpecialToolVehicles

Fahrzeugsuche für die manuelle Zuordnung

Liefert zu jedem Treffer, ob das Werkzeug dort bereits passt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tool_id` | int | Werkzeug-ID |
| `term` | string | Suchbegriff (Kennzeichen, Marke, Modell, Motorcode, Halter) |
| `limit` | int | Maximale Treffer (Standard 20) |

**Nicht beschriebene Parameter:** `c_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchSpecialToolVehicles",
  "tool_id": 1,
  "term": "Golf",
  "limit": 20
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 558</sub>

### searchVendors

Sucht Lieferanten nach Name (für Lieferant-Picker im Warenkorb)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `q` | string | Suchbegriff (min. 2 Zeichen) |

**Nicht beschriebene Parameter:** `search`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchVendors",
  "q": "Auto"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 847</sub>

### searchWorkshopPlanOrders

Sucht offene Aufträge für den Dialog „Einplanen" — auch solche, die nicht in
der offenen Planungsliste stehen (noch ohne Arbeitsanweisung, schon ganz
eingeplant oder in einem ausgeblendeten Status). Gesucht wird in
Auftragsnummer, Kundenname und Kennzeichen (Kennzeichen auch ohne
Bindestrich und Leerzeichen). Die Zeilen sind aufgebaut wie orders in
getWorkshopPlan.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `q` | string | Suchtext (mindestens 2 Zeichen) |

**Nicht beschriebene Parameter:** `description`, `mechanic_id`, `minutes`, `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "searchWorkshopPlanOrders",
  "q": "2539"
}
```

<sub>Quelle: `backend/api/lxcars/planner.php`, Zeile 928</sub>

### sendBringeterminWa

Sendet WhatsApp-Terminbestaetigung fuer Bringetermin (debounced vom Frontend aufgerufen)

Liest den aktuellen Bringetermin aus der DB und prueft no_whatsapp.
Wird vom Frontend erst nach 360s Inaktivitaet aufgerufen, damit bei
Datum+Uhrzeit-Eingabe nur EINE Nachricht rausgeht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "sendBringeterminWa",
  "oe_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1305</sub>

### sendCarChatMessage

Sendet eine Chat-Nachricht und liefert die KI-Antwort

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |
| `message` | string | Benutzernachricht |
| `document` | array | Optional: {data: base64, media_type: string, name: string} |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "sendCarChatMessage",
  "c_id": 1,
  "message": "Haben wir schon mal die Bremsen gewechselt?",
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/lxcars/car_chat.php`, Zeile 43</sub>

### sendHuPdfViaSftp

Generiert das HU-Serienbrief-PDF und versendet es per SFTP an den eLetter-Service.

Nutzt die eLetter-Konfiguration aus defaults_oserp (eletter_hostname, eletter_username,
eletter_folder, eletter_passwd) und die PHP ssh2-Extension.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_ids` | array | Array von Kunden-IDs |
| `date_from` | string | Optional: Startdatum (YYYY-MM-DD) |
| `date_to` | string | Optional: Enddatum (YYYY-MM-DD) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "sendHuPdfViaSftp",
  "customer_ids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/lxcars/hu_serienbrief.php`, Zeile 445</sub>

### sendHuWhatsAppBulk

Sendet HU-Benachrichtigungen per WhatsApp API an ausgewaehlte Kunden.

Nutzt das genehmigte HU-Template und die Meta Cloud API.
Parameter: {{1}}=Name, {{2}}=Kennzeichen, {{3}}=HU-Datum

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_ids` | array | Array von Kunden-IDs |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "sendHuWhatsAppBulk",
  "customer_ids": [
    1
  ]
}
```

<sub>Quelle: `backend/api/lxcars/hu_serienbrief.php`, Zeile 536</sub>

### sendOrderMedia

Sendet Bilder und Videos eines Auftrags an den Kunden

Die Dateien gehen vom Server aus an den Dienst, nichts wandert durch den
Browser. WhatsApp und Telegram bekommen jede Datei als eigene Nachricht
(der Text steht an der ersten), E-Mail alle als Anhang einer Nachricht,
SMS je Datei einen Link (gültig sms_link_days Tage). Dateien über der
Grenze des Dienstes werden vorab abgelehnt (OI_SEND_LIMITS).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |
| `ids` | int[] | Bilder/Videos des Auftrags |
| `channel` | string | whatsapp \| telegram \| sms \| email |
| `to` | string | Rufnummer bzw. E-Mail-Adresse (Telegram: leer, der verknüpfte Chat des Kunden) |
| `message` | string | Begleittext (optional) |
| `subject` | string | Betreff (nur E-Mail) |
| `employee_id` | int | Absender (kommt aus dem Store) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "sendOrderMedia",
  "oe_id": 1,
  "ids": [
    1
  ],
  "channel": "whatsapp",
  "to": "+491234567890",
  "message": "Bilder zu Ihrem Fahrzeug"
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 842</sub>

### setAllInstructionsEmployee

Setzt employee_id für alle Anweisungen eines Auftrags

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `employee_id` | int\|null | Mitarbeiter-ID (null zum Leeren) |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "setAllInstructionsEmployee",
  "oe_id": 1,
  "employee_id": 5
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 732</sub>

### setCarHuNotify

Schaltet die HU-Benachrichtigung für ein einzelnes Fahrzeug ein oder aus.

Wird sowohl aus der Fahrzeug-Bearbeitung (Schalter neben dem Kennzeichen)
als auch aus der Serienbrief-Liste (Fahrzeug abwählen) genutzt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |
| `notify` | bool | true = Benachrichtigung senden, false = abgewählt |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "setCarHuNotify",
  "c_id": 1,
  "notify": false
}
```

<sub>Quelle: `backend/api/lxcars/hu_serienbrief.php`, Zeile 181</sub>

### setCarPhoneOrder

Speichert die Reihenfolge der Kunden-Telefonnummern am Fahrzeug.
Die erste Nummer ist die primäre – sie steht in der Faktura ganz oben
(Detailansicht) bzw. ganz links (Kompaktansicht). Nummern, die später
im Kundenstamm dazukommen, hängen sich hinten an.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `c_id` | int | Fahrzeug-ID |
| `order` | array | Telefonnummern in gewünschter Reihenfolge |

**Nicht beschriebene Parameter:** `oe_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "setCarPhoneOrder",
  "c_id": 1,
  "order": [
    "+49 30 123456",
    "+49 170 1234567"
  ]
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1062</sub>

### setHuExcluded

Setzt den HU-Serienbrief-Ausschluss für einen Kunden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunden-ID |
| `excluded` | bool | true = ausschließen, false = wieder einschließen |

**Nicht beschriebene Parameter:** `c_id`, `notify`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "setHuExcluded",
  "customer_id": 1,
  "excluded": true
}
```

<sub>Quelle: `backend/api/lxcars/hu_serienbrief.php`, Zeile 151</sub>

### setSpecialToolRuleActive

Regel ein- oder ausschalten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Regel-ID |
| `active` | bool | Neuer Zustand |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "setSpecialToolRuleActive",
  "id": 1,
  "active": false
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 415</sub>

### setSpecialToolVehicle

Fahrzeug fest zuordnen, ausschließen oder die manuelle Entscheidung aufheben

| Parameter | Typ | Beschreibung |
|---|---|---|
| `tool_id` | int | Werkzeug-ID |
| `c_id` | int | Fahrzeug-ID |
| `mode` | string | include \| exclude \| leer (= Eintrag entfernen, Regeln gelten wieder) |
| `note` | string | Bemerkung (optional) |
| `employee_id` | int | Angemeldeter Mitarbeiter (aus dem Store) |

**Nicht beschriebene Parameter:** `limit`, `term`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "setSpecialToolVehicle",
  "tool_id": 1,
  "c_id": 1584,
  "mode": "exclude",
  "note": "Motor getauscht",
  "employee_id": 1
}
```

<sub>Quelle: `backend/api/lxcars/special_tools.php`, Zeile 505</sub>

### startInstructionTimer

Startet den Timer fuer eine Arbeitsanweisung.
Stoppt automatisch jeden anderen laufenden Timer des gleichen Mitarbeiters
und addiert dessen verstrichene Zeit zu actual_minutes.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Anweisungs-ID |
| `employee_id` | int | Mitarbeiter-ID |
| `pausen` | string | Pausenzeiten aus Config (z.B. "09:00-09:30, 12:00-12:30") |
| `arbeitsbeginn` | string | Arbeitsbeginn (z.B. "08:00") |
| `arbeitsende` | string | Arbeitsende (z.B. "17:00") |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "startInstructionTimer",
  "id": 1,
  "employee_id": 5,
  "pausen": "09:00-09:30, 12:00-12:30",
  "arbeitsbeginn": "08:00",
  "arbeitsende": "17:00"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 854</sub>

### stopInstructionTimer

Stoppt den Timer einer Arbeitsanweisung und addiert die Netto-Arbeitszeit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Anweisungs-ID |
| `pausen` | string | Pausenzeiten aus Config |
| `arbeitsbeginn` | string | Arbeitsbeginn |
| `arbeitsende` | string | Arbeitsende |

**Nicht beschriebene Parameter:** `employee_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "stopInstructionTimer",
  "id": 1,
  "pausen": "09:00-09:30, 12:00-12:30",
  "arbeitsbeginn": "08:00",
  "arbeitsende": "17:00"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 937</sub>

### suggestPlannedTimes

KI-gestützte Zeitvorschläge für Arbeitsanweisungen.
Ermittelt geplante Zeiten aus historischen actual_minutes, gewichtet nach KBA-Ähnlichkeit und Fahrzeugalter.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "suggestPlannedTimes",
  "oe_id": 1,
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/lxcars/ai_positions.php`, Zeile 210</sub>

### suggestPositions

Generiert KI-Positionsvorschläge für einen bestehenden Auftrag.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `ai_model` | string | Optional: Modellwahl des Benutzers, gilt nur fuer diesen Aufruf |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "suggestPositions",
  "oe_id": 1,
  "ai_model": "claude-haiku-4-5"
}
```

<sub>Quelle: `backend/api/lxcars/ai_positions.php`, Zeile 16</sub>

### syncOrderToCalendar

Synchronisiert Auftrags-Termine (bringetermin, fertigstellung) in den Kalender.
Erstellt/aktualisiert Kalendereinträge wenn eine Uhrzeit gesetzt ist,
löscht sie wenn das Datum/die Zeit entfernt wird.

Kalendereinträge werden über order_id + title-Prefix identifiziert.

**Nicht beschriebene Parameter:** `ar_id`

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1395</sub>

### syncScans

Gleicht neue Scans von fahrzeugschein-scanner.de in fs_scans_lxcars ab, ohne die Liste zu liefern.
Wird von der offenen Scanliste periodisch aufgerufen; neue Zeilen melden sich per
pg_notify (Trigger fs_scans_notify) über SSE bei allen offenen Scanlisten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `take` | int | Anzahl der zuletzt abgerufenen Scans (1-50, default 20) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "syncScans",
  "take": 20
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1737</sub>

### syncScansFromApi

Holt neue Scans von der externen API und speichert sie in fs_scans_lxcars

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DB-Verbindung |
| `$apiKey` | string | API-Key für fahrzeugschein-scanner.de |
| `$take` | int | Anzahl der Scans die von der API abgerufen werden |

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1766</sub>

### testAnprFile

Bild oder Video mit dem Erkennungsskript testen

Empfängt eine hochgeladene Datei per multipart/form-data,
führt detect_plate.py darauf aus und liefert die Ergebnisse.

**Nicht beschriebene Parameter:** `lines`, `since`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "testAnprFile"
}
```

<sub>Quelle: `backend/api/lxcars/anpr.php`, Zeile 765</sub>

### updateArExt

Aktualisiert ar_ext-Felder (km_stand, fertigstellung, reparaturzeit_minuten, reparaturzeit_drucken, reparaturzeit_quelle);
Wartungsfelder und „fällig“-Markierungen (c_sk, c_zrd, c_zrk, c_bf, c_wd, c_*_due) gehen ins verknüpfte Fahrzeug
c_id wird hier NICHT angefasst — dafür ist linkCarToInvoice zuständig.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ar_id` | int | Rechnungs-ID |
| `data` | array | Key-Value-Paare der zu ändernden Felder |

**Nicht beschriebene Parameter:** `page`, `per_page`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updateArExt",
  "ar_id": 1,
  "data": {
    "km_stand": 12345
  }
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1559</sub>

### updateCar

Aktualisiert ein bestehendes Fahrzeug (UPDATE)

Erwartet: { action: 'updateCar', data: { c_id, c_ow, c_ln, ... } }
Gibt zurück: { success: true }

**Nicht beschriebene Parameter:** `data`, `id`, `kba`

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 119</sub>

### updateInstruction

Aktualisiert eine Arbeitsanweisung (done-Status oder Beschreibung)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Anweisungs-ID |
| `data` | array | Key-Value-Paare { done?, description? } |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updateInstruction",
  "id": 1,
  "data": {
    "done": true
  }
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 192</sub>

### updateMangel

Aktualisiert einen Mangel (Klasse oder Notiz)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Mangel-ID |
| `doc_type` | string | 'order' oder 'invoice' (optional) |
| `data` | array | Key-Value-Paare { defect_class?, note? } |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updateMangel",
  "id": 1,
  "data": {
    "defect_class": "EM"
  }
}
```

<sub>Quelle: `backend/api/lxcars/maengel.php`, Zeile 113</sub>

### updateMasterInstruction

Aktualisiert eine Master-Arbeitsanweisung (Beschreibung und/oder Nummer)
Ändert NICHT bestehende per-Order Kopien.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Master-Anweisungs-ID |
| `description` | string | Neue Beschreibung |
| `instruction_number` | string | Optionale neue Nummer |

**Nicht beschriebene Parameter:** `exclude_number`, `number`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updateMasterInstruction",
  "id": 1,
  "description": "Neue Beschreibung"
}
```

<sub>Quelle: `backend/api/lxcars/instructions.php`, Zeile 668</sub>

### updateOeExt

Aktualisiert oe_ext-Felder (km_stand, kfz_ort, gedruckt, intern, bringetermin, fertigstellung,
reparaturzeit_minuten, reparaturzeit_drucken, reparaturzeit_quelle)
c_id wird hier NICHT angefasst — dafür ist linkCarToFaktura zuständig.

Reparaturzeit (docs/features/lxcars.md → Reparaturzeit): ein Wert mit Quelle
manuell/gutachten bleibt stehen; wird er gelöscht (NULL), rechnet
reparaturzeit_sync() die gemessene Zeit sofort wieder ein.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrags-ID |
| `data` | array | Key-Value-Paare der zu ändernden Felder |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updateOeExt",
  "oe_id": 1,
  "data": {
    "reparaturzeit_minuten": 2880,
    "reparaturzeit_quelle": "manuell"
  }
}
```

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 1199</sub>

### updateOrderImage

Ändert Bildunterschrift und/oder Freigabe für das Kundenportal

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Bild oder Video |
| `caption` | string | Bildunterschrift (optional) |
| `portal_visible` | bool | Freigabe für den Kunden (optional) |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updateOrderImage",
  "id": 1,
  "caption": "Bremsscheibe vorne links",
  "portal_visible": true
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 456</sub>

### updatePartsRequest

Aktualisiert eine Ersatzteil-Anfrage

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Request-ID |

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "updatePartsRequest",
  "id": 1,
  "qty": 4,
  "note": "dringend"
}
```

<sub>Quelle: `backend/api/lxcars/mechanic.php`, Zeile 437</sub>

### uploadOrderImage

Lädt ein Bild zum Auftrag hoch (multipart/form-data, Feld „file“)

Ablage unter fahrzeuge/{c_id}/auftraege/{Auftragsnummer oder Datum}/ mit
neutralem Dateinamen (Zeitstempel), weil der Kunde ihn später im
Kundenportal sieht. Erlaubt sind JPEG, PNG und WebP bis 20 MB; das Frontend
verkleinert vorher. Ein neues Bild ist für den Kunden freigegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |
| `caption` | string | Bildunterschrift (optional) |
| `employee_id` | int | Mitarbeiter (optional, sonst Sitzung) |

**Nicht beschriebene Parameter:** `last`, `offset`, `total_size`, `upload_id`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "uploadOrderImage",
  "oe_id": 1,
  "caption": "Bremsscheibe vorne links"
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 315</sub>

### uploadOrderVideoChunk

Lädt ein Video in Stücken hoch (multipart/form-data, Feld „file“ = ein Stück)

php-fpm nimmt je Anfrage oft nur 2 MB an, ein Handyvideo hat leicht 100 MB.
Das Frontend schickt deshalb Stücke nacheinander; sie sammeln sich unter
.uploads/ im Datenverzeichnis. Mit dem letzten Stück (last = 1) wird die
Datei geprüft, in den Auftragsordner gelegt und die Zeile angelegt. Ist
ffmpeg installiert, entsteht ein Vorschaubild und das Video wird im
Hintergrund verkleinert (processing = true, bis das fertig ist).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `oe_id` | int | Auftrag |
| `upload_id` | string | Kennung des Uploads (32 Hex-Zeichen, vom Frontend gewürfelt) |
| `offset` | int | Position des Stücks in der Datei (Bytes) |
| `total_size` | int | Größe der ganzen Datei (Bytes) |
| `last` | int | 1 = letztes Stück |
| `caption` | string | Unterschrift (optional, beim letzten Stück) |
| `employee_id` | int | Mitarbeiter (optional, sonst Sitzung) |

**Nicht beschriebene Parameter:** `id`, `portal_visible`

Beispiel (`POST /api/lxcars/`):

```json
{
  "action": "uploadOrderVideoChunk",
  "oe_id": 1,
  "upload_id": "0123456789abcdef0123456789abcdef",
  "offset": 0,
  "total_size": 1048576,
  "last": 1
}
```

<sub>Quelle: `backend/api/lxcars/order_images.php`, Zeile 366</sub>

### upsertSpecialKba

Schreibt KBA-Daten in special_kba_lxcars (DELETE + INSERT)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | DB-Verbindung |
| `$carId` | int | Fahrzeug-ID |
| `$kbaData` | array | KBA-Felder |

<sub>Quelle: `backend/api/lxcars/cars.php`, Zeile 2274</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`parseScanDate`, `saveSpecialKba`

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_addInstructionToOe` | Kern-Logik: Fügt eine Arbeitsanweisung zu einem Auftrag hinzu |
| `_buildHuPdf` | Interne Hilfsfunktion: Baut das HU-Serienbrief-PDF über die LaTeX-Vorlage. |
| `_cacheDemoScanImages` | Demo-Modus: Kopiert Demo-Bilder in den tmp-Cache für eine Scan-ID. |
| `_calcDateRange` | Berechnet Zeitraum-Grenzen aus Periode und Referenzdatum |
| `_calcNetMinutes` | Berechnet die Netto-Arbeitsminuten zwischen zwei Zeitpunkten, |
| `_callClaudeForPositions` | Ruft die Claude API auf um Positionsvorschläge zu generieren. |
| `_callClaudeForTimes` | Ruft Claude API auf um Zeitvorschläge zu generieren. |
| `_formatCarChatInvoices` | Formatiert Rechnungshistorie fuer den Chat-Kontext |
| `_formatCarChatOrders` | Formatiert Auftragshistorie fuer den Chat-Kontext |
| `_formatCarChatVehicle` | Formatiert Fahrzeugdaten fuer den Chat-Kontext |
| `_formatVehicleText` | Formatiert Fahrzeugdaten als lesbaren Text für Claude-Prompts. |
| `_getMechanicEmployeeId` | Ermittelt die Employee-ID des eingeloggten Benutzers |
| `_getNextInstructionNumber` | Generiert die nächste Anweisungsnummer (atomar) |
| `_getPartsPhotoDir` | Ermittelt den Speicherpfad für Ersatzteil-Fotos (unter Fahrzeug/Kunde) |
| `_loadDemoScanFromCsv` | Lädt den Demo-Scan aus der CSV-Datei. |
| `_logInstructionTime` | Hält eine Arbeitszeit-Sitzung fest (oe_instruction_times_lxcars). |
| `_oiAbs` | Absoluter Pfad der Datei einer Zeile aus _oiSelectSql |
| `_oiCapture` | Sendefunktion aufrufen, die per resultInfo antwortet, und ihre Antwort lesen |
| `_oiEmployeeId` | Mitarbeiter des Uploads: employee_id aus dem Aufruf (setzt der Store wie bei |
| `_oiFixPerms` | Gruppe und Rechte einer neuen Datei wie im Dateimanager |
| `_oiFolderSql` | Ordnername des Auftrags (Alias o = oe): Auftragsnummer ohne Sonderzeichen, |
| `_oiInsertRow` | Bildzeile anlegen und zurückgeben; ohne Zeile keine Datei |
| `_oiLegacyDirSql` | Alter Ablageort im Dokumentenordner des Kunden (Alias o = oe); gilt für |
| `_oiMime` | MIME-Typ für die Auslieferung: Videoformate kennt fmGetMimeType nur zum Teil |
| `_oiNewName` | Freier Dateiname im Ordner: Zeitstempel, neutral, weil der Kunde ihn im |
| `_oiOrderDir` | Zielordner für neue Dateien eines Auftrags: unter dem Fahrzeug, ohne |
| `_oiRelDirSql` | SQL-Ausdruck für den Ordner einer Datei relativ zum Datenverzeichnis |
| `_oiSelectSql` | Zeilen mit Uploader und Ordner (Alias i = oe_images_lxcars) |
| `_oiStream` | Datei ausliefern, mit Teilabruf (Range): ohne ihn lässt sich ein Video im |
| `_oiThumb` | Vorschaubild (JPEG, OI_THUMB_WIDTH breit) unter .thumbs/ neben dem Original; |
| `_oiUploadError` | Fehlertext zu einem PHP-Uploadfehler; null, wenn der Upload in Ordnung ist |
| `_performanceAllowed` | Prüft, ob der angemeldete Benutzer die Leistungsdaten sehen darf: |
| `_persistScanData` | Speichert Scan-Rohdaten in fs_scans_lxcars (wird von scanFahrzeugschein aufgerufen). |
| `_plannedMinutesFor` | Geplante Zeit für eine Anweisung: die Planzeit der jüngsten Anweisung mit |
| `_plannerAbsenceCountFilter` | WHERE-Baustein zu _plannerAbsenceSource(): Serien mit fester Anzahl enden nach count Vorkommen. |
| `_plannerAbsenceSource` | FROM-Baustein: Kalendertermine der Abwesenheits-Kategorien, je Vorkommen |
| `_plannerGuard` | Prüft Erweiterung LxCars und Schalter feature_werkstattplaner sowie, bei |
| `_plannerHalfDaySql` | SQL-Bedingung „halber Urlaubstag": ein einzelner Tag mit 0,5 Urlaubstagen. |
| `_plannerIsDate` | Gültiges Datum „YYYY-MM-DD", das es im Kalender auch gibt (kein 31.02.)? |
| `_plannerIsTimestamp` | Gültiger Zeitstempel „YYYY-MM-DD HH:MM" (Sekunden optional)? |
| `_plannerIsVersion` | Gültige Block-Version (Zeitstempel mit Sekunden und optionalen Sekundenbruchteilen, |
| `_plannerOptionalTables` | SQL-Bausteine für Tabellen, die es nicht in jeder Firmen-DB gibt |
| `_removeTmpScanDir` | Löscht den tmp-Cache für eine Scan-ID |
| `_scanFahrzeugscheinConfig` | Liest die Scanner-Konfiguration (externer API-Key, eigener Scanner ein/aus + URL). |
| `_scanFahrzeugscheinDemo` | Demo-Modus: Simuliert einen Fahrzeugschein-Scan mit den Demo-Daten. |
| `_scanFahrzeugscheinExternal` | Upload an die externe API fahrzeugschein-scanner.de (generic-json). |
| `_scanFahrzeugscheinLocal` | Upload an den eigenen lokalen Scanner-Dienst (backend/fahrzeugschein-scanner, |
| `_scanFahrzeugscheinRun` | Kern der Fahrzeugschein-Erkennung ohne HTTP-Antwort — gemeinsam für den Upload |
| `_scanInboxPdfToJpeg` | Erste PDF-Seite als JPEG (200 dpi) über pdftoppm; null wenn nicht möglich. |
| `_scanYear2` | Zweistelliges Jahr aus dem Scan auflösen. Liegt 20JJ mehr als 5 Jahre in der |
| `_seedDemoScan` | Seeded den Demo-Scan aus der CSV in fs_scans_lxcars (idempotent via ON CONFLICT). |
| `_sendAppointmentConfirmation` | Sendet automatisch eine WhatsApp-Terminbestaetigung wenn Bringetermin gesetzt wird |
| `_stAskClaude` | Stellt der KI die Zuordnungsfrage und liefert die geparste JSON-Antwort |
| `_stNullIfEmpty` | Leerer String → NULL, sonst getrimmter Text |
| `_stParseJson` | Holt das JSON-Objekt aus einer KI-Antwort, auch wenn Text oder Code-Zäune drumherum stehen |
| `_stSanitizeCriteria` | Bereinigt Kriterien: nur bekannte Schlüssel, Listen aus Strings, Zahlen als int |
| `_stSlug` | Adresse der Produktseite aus der Bezeichnung: Kleinbuchstaben, Umlaute |
| `_stSyncShopArticles` | Führt die Shop-Artikel eines Werkzeugs nach |
| `_stToolDetail` | Baut die Detailansicht eines Werkzeugs in einer Abfrage zusammen |
| `_timeToMinutes` | Hilfsfunktion: "HH:MM" -&gt; Minuten seit Mitternacht |
| `_updateMasterAverage` | Aktualisiert den Durchschnittswert in der Master-Tabelle (Running Average) |
| `_workTimesCte` | CTE „work": jede erfasste Arbeitszeit mit ihrem BEGINN. |
| `lxcarsPortalOrderImages` | Freigegebene Bilder eines Auftrags des Kunden |
| `lxcarsPortalVehicles` | Fahrzeuge des Kunden, geprüft über den Eigentümer (cars_lxcars.c_ow) |
| `lxcarsPublicActions` | Die Aktionen, die LxCars dem öffentlichen Zugang hinzufügt |
| `ovBinary` | Pfad zu einem Programm (ffmpeg, ffprobe); einmal je Aufruf gesucht |
| `ovMakePoster` | Vorschaubild eines Videos erzeugen (ein Standbild kurz nach dem Anfang) |
| `ovNeedsTranscode` | Muss das Video umgerechnet werden? Nein, wenn es schon ein kleines |
| `ovPosterPath` | Pfad des Vorschaubilds zu einer Datei: .thumbs/&lt;Dateiname&gt;.jpg im selben Ordner |
| `ovProbe` | Eckdaten eines Videos über ffprobe |
| `ovStartTranscode` | Hintergrundlauf starten, der das Video verkleinert und die Zeile nachzieht |
| `ovTranscode` | Video als H.264/AAC-MP4 mit höchstens OV_MAX_EDGE Pixeln Kante schreiben |
| `portalOrderImage` | Liefert ein freigegebenes Bild eines eigenen Auftrags (binär, per GET als |
| `portalVehicle` | Ein Fahrzeug des angemeldeten Kunden |
| `portalVehicles` | Fahrzeuge des angemeldeten Kunden |

Ohne Beschreibung: `_availableMinutesPerDay`, `_reportTimeToMinutes`, `_stLastOrderDefectsBlock`, `_stMaintenanceBlock`, `_stRepairsBlock`, `_stVehicleBlock`, `_workDaysInRange`
