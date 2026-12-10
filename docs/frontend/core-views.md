<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: core-views

226 Dateien, 101 mit Beschreibung (45 %).

| Datei | Beschreibung |
|---|---|
| [`about.view.vue`](#srccoreviewsaboutaboutviewvue) | Über OSERP: Entstehung des Projekts, Grundsätze, Dank, Team und die |
| [`admin.view.vue`](#srccoreviewsadminadminviewvue) | Systemadministration: Benutzer, Gruppen, Firmen (Ersatz für k9o admin.pl). |
| [`admin-companies.tab.vue`](#srccoreviewsadmincomponentsadmin-companiestabvue) | – |
| [`admin-groups.tab.vue`](#srccoreviewsadmincomponentsadmin-groupstabvue) | – |
| [`admin-overview.tab.vue`](#srccoreviewsadmincomponentsadmin-overviewtabvue) | Startseite der Verwaltung: Kennzahlen, Schnellaktionen und eine ehrliche |
| [`admin-users.tab.vue`](#srccoreviewsadmincomponentsadmin-userstabvue) | – |
| [`chip-list.component.vue`](#srccoreviewsadmincomponentschip-listcomponentvue) | Kompakte Chip-Liste: die ersten Einträge, der Rest als "+n" mit Tooltip |
| [`company-delete.dialog.vue`](#srccoreviewsadmincomponentscompany-deletedialogvue) | Firma entfernen. Standard: nur die Registrierung löschen (Datenbank bleibt). |
| [`company-edit.dialog.vue`](#srccoreviewsadmincomponentscompany-editdialogvue) | Firma anlegen oder bearbeiten. |
| [`connection-test.component.vue`](#srccoreviewsadmincomponentsconnection-testcomponentvue) | "Verbindung prüfen" für Firmen-Zugangsdaten mit Ergebnisanzeige |
| [`credentials-fields.component.vue`](#srccoreviewsadmincomponentscredentials-fieldscomponentvue) | Zugangsdaten einer Firmen-Datenbank (Host, Port, DB, Benutzer, Passwort) |
| [`entity-picker.component.vue`](#srccoreviewsadmincomponentsentity-pickercomponentvue) | Auswahlliste mit Kästchen: Firmen, Gruppen oder Benutzer zuordnen. |
| [`group-edit.dialog.vue`](#srccoreviewsadmincomponentsgroup-editdialogvue) | Gruppe anlegen/bearbeiten. Die Rechte-Matrix ist nach Kategorien gegliedert, |
| [`password-field.component.vue`](#srccoreviewsadmincomponentspassword-fieldcomponentvue) | Passwortfeld mit Anzeigen/Verbergen, Generator, Kopieren und Stärkeanzeige. |
| [`user-edit.dialog.vue`](#srccoreviewsadmincomponentsuser-editdialogvue) | Benutzer anlegen/bearbeiten: Zugang, Passwort, Rolle, Firmen + Gruppen — alles |
| [`anschlagtafel.view.vue`](#srccoreviewsanschlagtafelanschlagtafelviewvue) | Anschlagtafel: zeigt per Telegram eingesprochene und via Whisper |
| [`article.edit.view.vue`](#srccoreviewsarticlearticleeditviewvue) | – |
| [`calendar.view.vue`](#srccoreviewscalendarcalendarviewvue) | – |
| [`calendar-category-manager.vue`](#srccoreviewscalendarcomponentscalendar-category-managervue) | – |
| [`calendar-color-swatches.vue`](#srccoreviewscalendarcomponentscalendar-color-swatchesvue) | – |
| [`calendar-event-detail.vue`](#srccoreviewscalendarcomponentscalendar-event-detailvue) | – |
| [`calendar-event-dialog.vue`](#srccoreviewscalendarcomponentscalendar-event-dialogvue) | – |
| [`calendar-import-dialog.vue`](#srccoreviewscalendarcomponentscalendar-import-dialogvue) | – |
| [`calendar-main.vue`](#srccoreviewscalendarcomponentscalendar-mainvue) | – |
| [`assign-call-dialog.vue`](#srccoreviewscall-historyassign-call-dialogvue) | – |
| [`call-history.view.vue`](#srccoreviewscall-historycall-historyviewvue) | – |
| [`camera.recordings.component.vue`](#srccoreviewscameracamerarecordingscomponentvue) | Aufzeichnungen: gespeicherte Clips eines Zeitraums ansehen. |
| [`camera.view.vue`](#srccoreviewscameracameraviewvue) | – |
| [`client-defaults.view.vue`](#srccoreviewsconfigclient-defaultsviewvue) | – |
| [`add.tab.vue`](#srccoreviewsconfigtabsaddtabvue) | – |
| [`ai-health.tab.vue`](#srccoreviewsconfigtabsai-healthtabvue) | Config-Tab "KI und Gesundheit" |
| [`anpr-defaults.tab.vue`](#srccoreviewsconfigtabsanpr-defaultstabvue) | – |
| [`bank.tab.vue`](#srccoreviewsconfigtabsbanktabvue) | – |
| [`beleg-quellen.config.vue`](#srccoreviewsconfigtabsbeleg-quellenconfigvue) | Belegsuche: Quellen verwalten (Postfach per IMAP, WhatsApp-Eingang, Ordner, |
| [`company.tab.vue`](#srccoreviewsconfigtabscompanytabvue) | – |
| [`crm-defaults.tab.vue`](#srccoreviewsconfigtabscrm-defaultstabvue) | – |
| [`cv-easymode.config.vue`](#srccoreviewsconfigtabscv-easymodeconfigvue) | Firmenkonfiguration → CRM → Einfacher Modus → Kunde anlegen / bearbeiten |
| [`datev.check.configuration.tab.vue`](#srccoreviewsconfigtabsdatevcheckconfigurationtabvue) | – |
| [`default.accounts.tab.vue`](#srccoreviewsconfigtabsdefaultaccountstabvue) | – |
| [`bank-account-edit.vue`](#srccoreviewsconfigtabseditbank-account-editvue) | – |
| [`buchungsgruppe-edit.vue`](#srccoreviewsconfigtabseditbuchungsgruppe-editvue) | – |
| [`master-list-edit.vue`](#srccoreviewsconfigtabseditmaster-list-editvue) | Generisches Formular für einen Eintrag einer Stammdaten-Liste. Die Felder |
| [`tax-edit.vue`](#srccoreviewsconfigtabsedittax-editvue) | – |
| [`taxzone-edit.vue`](#srccoreviewsconfigtabsedittaxzone-editvue) | – |
| [`einvoice.tab.vue`](#srccoreviewsconfigtabseinvoicetabvue) | – |
| [`eletter-status.config.vue`](#srccoreviewsconfigtabseletter-statusconfigvue) | Briefversand: Verbindung zum eingerichteten Briefdienstleister prüfen — |
| [`email-autoconfig.config.vue`](#srccoreviewsconfigtabsemail-autoconfigconfigvue) | Servereinstellungen des Postfachs automatisch ermitteln — wie beim Anlegen |
| [`email-maxsize.config.vue`](#srccoreviewsconfigtabsemail-maxsizeconfigvue) | Höchstgröße einer E-Mail ermitteln: Das Backend (detectEmailMaxSize) fragt |
| [`employees.tab.vue`](#srccoreviewsconfigtabsemployeestabvue) | – |
| [`features.tab.vue`](#srccoreviewsconfigtabsfeaturestabvue) | – |
| [`lxcars-defaults.tab.vue`](#srccoreviewsconfigtabslxcars-defaultstabvue) | – |
| [`master-lists.tab.vue`](#srccoreviewsconfigtabsmaster-liststabvue) | Stammdaten-Listen: Einheiten, Kundentypen, Warengruppen, Preisgruppen, |
| [`orders.deleteable.tab.vue`](#srccoreviewsconfigtabsordersdeleteabletabvue) | – |
| [`overview.tab.vue`](#srccoreviewsconfigtabsoverviewtabvue) | Startseite der Firmenkonfiguration: eine Kachel je Gruppe. |
| [`parts-search.config.vue`](#srccoreviewsconfigtabsparts-searchconfigvue) | Artikelsuche in Belegen: Probesuche mit den Gewichten, die gerade in den |
| [`portal-setup.dialog.vue`](#srccoreviewsconfigtabsportalportal-setupdialogvue) | Einrichtung des Kundenportals Schritt für Schritt (dev/kundenportal.md, |
| [`portal.tab.vue`](#srccoreviewsconfigtabsportalportaltabvue) | Reiter „Kundenportal“ der Firmenkonfiguration (Gruppe Funktionen). |
| [`site-config-apply.vue`](#srccoreviewsconfigtabsportalsite-config-applyvue) | Hugo-Konfiguration der Webseite ergänzen lassen (shopsiteconfigapply) |
| [`website-settings.vue`](#srccoreviewsconfigtabsportalwebsite-settingsvue) | Einstellungen einer Webseite des Kundenportals (dev/kundenportal.md): |
| [`posting.configuration.tab.vue`](#srccoreviewsconfigtabspostingconfigurationtabvue) | – |
| [`ranges.of.numbers.tab.vue`](#srccoreviewsconfigtabsrangesofnumberstabvue) | – |
| [`record.links.tab.vue`](#srccoreviewsconfigtabsrecordlinkstabvue) | – |
| [`shop-config-field.component.vue`](#srccoreviewsconfigtabsshop-config-fieldcomponentvue) | Ein Einstellungsfeld der Shop-Erweiterung. |
| [`shop-defaults.tab.vue`](#srccoreviewsconfigtabsshop-defaultstabvue) | – |
| [`sms-setup.config.vue`](#srccoreviewsconfigtabssms-setupconfigvue) | Firmenkonfiguration → CRM → SMS: Stand des SMS-Versands bei seven.io |
| [`stocktaking.tab.vue`](#srccoreviewsconfigtabsstocktakingtabvue) | – |
| [`sumup-reader-pairing.config.vue`](#srccoreviewsconfigtabssumup-reader-pairingconfigvue) | – |
| [`warehouse.tab.vue`](#srccoreviewsconfigtabswarehousetabvue) | – |
| [`whatsapp-profile-picture.config.vue`](#srccoreviewsconfigtabswhatsapp-profile-pictureconfigvue) | – |
| [`whatsapp-templates.config.vue`](#srccoreviewsconfigtabswhatsapp-templatesconfigvue) | – |
| [`access.data.card.vue`](#srccoreviewscustomer-vendorcardsaccessdatacardvue) | – |
| [`communication.card.vue`](#srccoreviewscustomer-vendorcardscommunicationcardvue) | – |
| [`conditions.card.vue`](#srccoreviewscustomer-vendorcardsconditionscardvue) | – |
| [`currency.prices.tax.card.vue`](#srccoreviewscustomer-vendorcardscurrencypricestaxcardvue) | – |
| [`info.status.card.vue`](#srccoreviewscustomer-vendorcardsinfostatuscardvue) | – |
| [`name.address.card.vue`](#srccoreviewscustomer-vendorcardsnameaddresscardvue) | – |
| [`numbers.ids.card.vue`](#srccoreviewscustomer-vendorcardsnumbersidscardvue) | – |
| [`action.bar.vue`](#srccoreviewscustomer-vendorcomponentsactionbarvue) | – |
| [`cv.easymode-switch.vue`](#srccoreviewscustomer-vendorcomponentscveasymode-switchvue) | Umschalter "Einfach \| Alle Felder" der Kunden-/Lieferantenmaske. |
| [`cv.edit.view.vue`](#srccoreviewscustomer-vendorcveditviewvue) | – |
| [`edit_current.view.vue`](#srccoreviewscustomer-vendoredit_currentviewvue) | – |
| [`billing.address.form.vue`](#srccoreviewscustomer-vendorformsbillingaddressformvue) | – |
| [`contact.form.vue`](#srccoreviewscustomer-vendorformscontactformvue) | – |
| [`shipto.form.vue`](#srccoreviewscustomer-vendorformsshiptoformvue) | – |
| [`additional-billing.tab.vue`](#srccoreviewscustomer-vendortabsadditional-billingtabvue) | – |
| [`bank.tab.vue`](#srccoreviewscustomer-vendortabsbanktabvue) | – |
| [`billing.tab.vue`](#srccoreviewscustomer-vendortabsbillingtabvue) | Stammdaten des Kunden/Lieferanten. |
| [`contacts.tab.vue`](#srccoreviewscustomer-vendortabscontactstabvue) | – |
| [`custom-vars.tab.vue`](#srccoreviewscustomer-vendortabscustom-varstabvue) | – |
| [`deliveries.tab.vue`](#srccoreviewscustomer-vendortabsdeliveriestabvue) | – |
| [`doc-chat.dialog.vue`](#srccoreviewscustomer-vendortabsdoc-chatdialogvue) | – |
| [`emails.tab.vue`](#srccoreviewscustomer-vendortabsemailstabvue) | – |
| [`files.tab.vue`](#srccoreviewscustomer-vendortabsfilestabvue) | – |
| [`history.tab.vue`](#srccoreviewscustomer-vendortabshistorytabvue) | Zeitreise: wer hat wann was am Kunden/Lieferanten geändert. |
| [`notes.tab.vue`](#srccoreviewscustomer-vendortabsnotestabvue) | – |
| [`portal.tab.vue`](#srccoreviewscustomer-vendortabsportaltabvue) | Reiter „Kundenkonto“ der Kundenakte (CRM-Ansicht): Zugang des Kunden zum |
| [`price-rules.tab.vue`](#srccoreviewscustomer-vendortabsprice-rulestabvue) | – |
| [`shipto.tab.vue`](#srccoreviewscustomer-vendortabsshiptotabvue) | – |
| [`sms.tab.vue`](#srccoreviewscustomer-vendortabssmstabvue) | Reiter SMS in der Kontaktkarte: Verlauf über alle Nummern des Kunden bzw. |
| [`telegram.tab.vue`](#srccoreviewscustomer-vendortabstelegramtabvue) | Reiter Telegram in der Kontaktkarte: Verlauf mit dem Firmen-Bot und Antworten. |
| [`turnover.tab.vue`](#srccoreviewscustomer-vendortabsturnovertabvue) | – |
| [`vendor-part-sync-curves.dialog.vue`](#srccoreviewscustomer-vendortabsvendor-part-sync-curvesdialogvue) | Preiskurven des Artikelabgleichs bearbeiten: anlegen, ändern, kopieren, |
| [`vendor-part-sync-log.dialog.vue`](#srccoreviewscustomer-vendortabsvendor-part-sync-logdialogvue) | Protokoll eines Artikelabgleichs: die Artikel des Laufs mit ihrem Ergebnis |
| [`vendor-part-sync.panel.vue`](#srccoreviewscustomer-vendortabsvendor-part-syncpanelvue) | Artikelabgleich am Lieferanten (Reiter „Belegabruf", unter dem Belegabruf): |
| [`whatsapp.tab.vue`](#srccoreviewscustomer-vendortabswhatsapptabvue) | – |
| [`load.view.vue`](#srccoreviewsdatabaseloadviewvue) | – |
| [`save.view.vue`](#srccoreviewsdatabasesaveviewvue) | – |
| [`datenloeschung.view.vue`](#srccoreviewsdatenschutzdatenloeschungviewvue) | – |
| [`datenschutz.view.vue`](#srccoreviewsdatenschutzdatenschutzviewvue) | – |
| [`api-tester.component.vue`](#srccoreviewsdeveloper-toolscomponentsapi-testercomponentvue) | – |
| [`auto-test.component.vue`](#srccoreviewsdeveloper-toolscomponentsauto-testcomponentvue) | – |
| [`database-backup.component.vue`](#srccoreviewsdeveloper-toolscomponentsdatabase-backupcomponentvue) | – |
| [`log-viewer.component.vue`](#srccoreviewsdeveloper-toolscomponentslog-viewercomponentvue) | – |
| [`requirement-specs.component.vue`](#srccoreviewsdeveloper-toolscomponentsrequirement-specscomponentvue) | – |
| [`schema-update.component.vue`](#srccoreviewsdeveloper-toolscomponentsschema-updatecomponentvue) | – |
| [`sql-query-history.component.vue`](#srccoreviewsdeveloper-toolscomponentssql-query-historycomponentvue) | – |
| [`sql-tool-log.component.vue`](#srccoreviewsdeveloper-toolscomponentssql-tool-logcomponentvue) | Audit-Protokoll des SQL-Werkzeugs (Tabelle sql_tool_log) |
| [`sql-tool.component.vue`](#srccoreviewsdeveloper-toolscomponentssql-toolcomponentvue) | – |
| [`store-tree-item.component.vue`](#srccoreviewsdeveloper-toolscomponentsstore-tree-itemcomponentvue) | – |
| [`store-viewer.component.vue`](#srccoreviewsdeveloper-toolscomponentsstore-viewercomponentvue) | – |
| [`tickets.component.vue`](#srccoreviewsdeveloper-toolscomponentsticketscomponentvue) | – |
| [`developer-tools.view.vue`](#srccoreviewsdeveloper-toolsdeveloper-toolsviewvue) | – |
| [`table-list.dialog.vue`](#srccoreviewsdeveloper-toolsdialogstable-listdialogvue) | – |
| [`docs.view.vue`](#srccoreviewsdocsdocsviewvue) | Dokumentation im System. Die Seiten liegen als Markdown in docs/features/; |
| [`document-list.send-dialog.vue`](#srccoreviewsdocument-listcomponentsdocument-listsend-dialogvue) | E-Mail-Versand aus der Belegliste: die Liste (PDF/CSV) an den Steuerberater, |
| [`document.list.view.vue`](#srccoreviewsdocument-listdocumentlistviewvue) | Belegliste fuer /rechnung, /gutschrift, /auftrag, /angebot, /lieferschein |
| [`email-body-frame.vue`](#srccoreviewsemailcomponentsemail-body-framevue) | Inhalt einer E-Mail anzeigen. |
| [`email-compose.dialog.vue`](#srccoreviewsemailcomponentsemail-composedialogvue) | E-Mail verfassen: neu, antworten, allen antworten, weiterleiten. |
| [`email-rules.dialog.vue`](#srccoreviewsemailcomponentsemail-rulesdialogvue) | Filterregeln: neue Nachrichten im Posteingang von selbst sortieren. |
| [`email-spam.dialog.vue`](#srccoreviewsemailcomponentsemail-spamdialogvue) | Spamfilter: Schalter, Umfang des Gelernten und das Protokoll der Einstufungen. |
| [`email-tags.dialog.vue`](#srccoreviewsemailcomponentsemail-tagsdialogvue) | Schlagwörter verwalten: Name, Farbe, Reihenfolge (die ersten neun liegen auf |
| [`email.view.vue`](#srccoreviewsemailemailviewvue) | E-Mail-Client: Ordner \| Nachrichtenliste \| Lesebereich. |
| [`additional.info.card.vue`](#srccoreviewsfakturacardsadditionalinfocardvue) | – |
| [`customer.info.card.vue`](#srccoreviewsfakturacardscustomerinfocardvue) | – |
| [`faktura.details.card.vue`](#srccoreviewsfakturacardsfakturadetailscardvue) | – |
| [`payment.section.card.vue`](#srccoreviewsfakturacardspaymentsectioncardvue) | – |
| [`recurring.section.card.vue`](#srccoreviewsfakturacardsrecurringsectioncardvue) | Wiederkehrende Abrechnung im Auftrag. |
| [`vehicle.section.card.vue`](#srccoreviewsfakturacardsvehiclesectioncardvue) | – |
| [`action.bar.component.vue`](#srccoreviewsfakturacomponentsactionbarcomponentvue) | – |
| [`faktura.items.table.component.vue`](#srccoreviewsfakturacomponentsfakturaitemstablecomponentvue) | – |
| [`history.drawer.component.vue`](#srccoreviewsfakturacomponentshistorydrawercomponentvue) | Belegchronik: wer hat wann was am Beleg geändert. |
| [`order.confirmation.component.vue`](#srccoreviewsfakturacomponentsorderconfirmationcomponentvue) | Bestätigung eines Verkaufsauftrags, neben Versand- und Rechnungsstatus. |
| [`sent.status.component.vue`](#srccoreviewsfakturacomponentssentstatuscomponentvue) | Versandstatus eines Belegs: auf einen Blick, ob und wie der Beleg den Kunden |
| [`create.part.dialog.vue`](#srccoreviewsfakturadialogscreatepartdialogvue) | – |
| [`edit.part.dialog.vue`](#srccoreviewsfakturadialogseditpartdialogvue) | – |
| [`gutachten.import.dialog.vue`](#srccoreviewsfakturadialogsgutachtenimportdialogvue) | Vorschau eines per KI ausgelesenen Gutachtens (PDF/Foto) vor der Übernahme |
| [`order.confirm.dialog.vue`](#srccoreviewsfakturadialogsorderconfirmdialogvue) | Auftrag bestätigen: wie hat der Kunde zugesagt (Telefon, E-Mail, WhatsApp, |
| [`send.email.dialog.vue`](#srccoreviewsfakturadialogssendemaildialogvue) | – |
| [`silverdat.import.dialog.vue`](#srccoreviewsfakturadialogssilverdatimportdialogvue) | – |
| [`sms.send.dialog.vue`](#srccoreviewsfakturadialogssmssenddialogvue) | Beleg per SMS: Text frei änderbar, das PDF geht als Link mit ({link} markiert |
| [`weroni.review.dialog.vue`](#srccoreviewsfakturadialogsweronireviewdialogvue) | Weroni – Rechtsprüfung eines importierten Gutachtens. |
| [`faktura.view.vue`](#srccoreviewsfakturafakturaviewvue) | – |
| [`follow-up-calendar.vue`](#srccoreviewsfollow-upcomponentsfollow-up-calendarvue) | – |
| [`follow-up-card.vue`](#srccoreviewsfollow-upcomponentsfollow-up-cardvue) | Post-It Style Karte für Wiedervorlagen |
| [`follow-up-dialog.vue`](#srccoreviewsfollow-upcomponentsfollow-up-dialogvue) | Dialog zum Erstellen/Bearbeiten von Wiedervorlagen |
| [`follow-up-list.vue`](#srccoreviewsfollow-upcomponentsfollow-up-listvue) | Tabellarische Listenansicht für Wiedervorlagen |
| [`follow-up-widget.vue`](#srccoreviewsfollow-upcomponentsfollow-up-widgetvue) | Kompaktes Dashboard-Widget für Wiedervorlagen |
| [`follow-up.view.vue`](#srccoreviewsfollow-upfollow-upviewvue) | – |
| [`hr.hub.vue`](#srccoreviewshrhrhubvue) | – |
| [`hr.payroll.tab.vue`](#srccoreviewshrtabshrpayrolltabvue) | – |
| [`hr.performance.checks.vue`](#srccoreviewshrtabshrperformancechecksvue) | Personal → Leistung: Plausibilitätskontrolle der erfassten Zeiten. |
| [`hr.performance.tab.vue`](#srccoreviewshrtabshrperformancetabvue) | Personal → Leistung (nur mit LxCars): Leistungsdaten der Mechaniker. |
| [`hr.performance.worktime.vue`](#srccoreviewshrtabshrperformanceworktimevue) | Personal → Leistung: Arbeitszeit-Auswertung in drei Zahlen. |
| [`hr.settings.tab.vue`](#srccoreviewshrtabshrsettingstabvue) | Personalakten: links die Mitarbeiterliste, rechts die Akte des gewählten |
| [`hr.tax.tab.vue`](#srccoreviewshrtabshrtaxtabvue) | – |
| [`hr.vacation.tab.vue`](#srccoreviewshrtabshrvacationtabvue) | – |
| [`hr.personnel.documents.vue`](#srccoreviewshrtabspersonnelhrpersonneldocumentsvue) | Personalakte eines Mitarbeiters: Dokumente hochladen (Einkommensteuer- |
| [`hr.personnel.hire.dialog.vue`](#srccoreviewshrtabspersonnelhrpersonnelhiredialogvue) | Mitarbeiter einstellen — in einer Minute: |
| [`hr.personnel.letter.dialog.vue`](#srccoreviewshrtabspersonnelhrpersonnelletterdialogvue) | Personalschreiben erstellen — in zwei Schritten: |
| [`hr.personnel.questionnaire.vue`](#srccoreviewshrtabspersonnelhrpersonnelquestionnairevue) | Stammdaten eines Mitarbeiters (Personalfragebogen): alles, was |
| [`hr.personnel.salary.vue`](#srccoreviewshrtabspersonnelhrpersonnelsalaryvue) | Gehaltseinstellungen eines Mitarbeiters: Brutto, Steuerklasse und die |
| [`hr.personnel.staff.dialog.vue`](#srccoreviewshrtabspersonnelhrpersonnelstaffdialogvue) | Wer ist Mitarbeiter? |
| [`hr.personnel.templates.dialog.vue`](#srccoreviewshrtabspersonnelhrpersonneltemplatesdialogvue) | Vorlagen für Personalschreiben pflegen. |
| [`letter.edit.view.vue`](#srccoreviewsletterslettereditviewvue) | Briefeditor: neuer Brief (an den aktuellen Kunden, an einen gesuchten |
| [`letters.view.vue`](#srccoreviewsletterslettersviewvue) | Briefliste (Kontakt → Briefe): alle Briefe an Kunden und Lieferanten mit |
| [`login.view.vue`](#srccoreviewsloginloginviewvue) | – |
| [`channel-icons.vue`](#srccoreviewsmailingscomponentschannel-iconsvue) | Kleine Symbole je Empfänger: Telegram, WhatsApp, E-Mail, bei eingerichtetem |
| [`mailing-recipients.vue`](#srccoreviewsmailingscomponentsmailing-recipientsvue) | Empfängerliste eines Rundschreibens (oder eines Verteilers). |
| [`mailing.edit.view.vue`](#srccoreviewsmailingsmailingeditviewvue) | Rundschreiben bearbeiten: Nachricht, Versandregeln und Empfänger. |
| [`mailings.view.vue`](#srccoreviewsmailingsmailingsviewvue) | Rundschreiben (Kontakt → Rundschreiben): Übersicht aller Rundschreiben mit |
| [`notfound.view.vue`](#srccoreviewsnotfoundnotfoundviewvue) | – |
| [`order-search.view.vue`](#srccoreviewsorder-searchorder-searchviewvue) | – |
| [`recurring.config.dialog.vue`](#srccoreviewsrecurring-invoicescomponentsrecurringconfigdialogvue) | Einrichtung einer wiederkehrenden Abrechnung zu einem Auftrag. |
| [`recurring.invoices.view.vue`](#srccoreviewsrecurring-invoicesrecurringinvoicesviewvue) | Wiederkehrende Rechnungen — Abos, Mieten, Wartungsverträge. |
| [`contacts-search-form.component.vue`](#srccoreviewssearchcomponentscontacts-search-formcomponentvue) | – |
| [`customer-vendor-search-form.component.vue`](#srccoreviewssearchcomponentscustomer-vendor-search-formcomponentvue) | – |
| [`document-period-nav.component.vue`](#srccoreviewssearchcomponentsdocument-period-navcomponentvue) | Monatsnavigation für die Belegsuche: Vormonat/Folgemonat blättern, |
| [`document-search-form.component.vue`](#srccoreviewssearchcomponentsdocument-search-formcomponentvue) | – |
| [`search-filters.component.vue`](#srccoreviewssearchcomponentssearch-filterscomponentvue) | – |
| [`search-results-table.component.vue`](#srccoreviewssearchcomponentssearch-results-tablecomponentvue) | – |
| [`brevo-marketing-mail.dialog.vue`](#srccoreviewssearchdialogsbrevo-marketing-maildialogvue) | – |
| [`save-query.dialog.vue`](#srccoreviewssearchdialogssave-querydialogvue) | – |
| [`saved-queries.dialog.vue`](#srccoreviewssearchdialogssaved-queriesdialogvue) | – |
| [`send-whatsapp.dialog.vue`](#srccoreviewssearchdialogssend-whatsappdialogvue) | WhatsApp-Versand eines PDF mit genehmigter Vorlage (Meta Business API). |
| [`sql-help.dialog.vue`](#srccoreviewssearchdialogssql-helpdialogvue) | – |
| [`search.view.vue`](#srccoreviewssearchsearchviewvue) | – |
| [`setup.view.vue`](#srccoreviewssetupsetupviewvue) | Setup-Assistent: richtet OSERP ohne k9o ein. |
| [`sms.view.vue`](#srccoreviewssmssmsviewvue) | Kontakt → SMS: alle SMS-Gespräche (ein- und ausgehend, auch Ausweich-SMS statt |
| [`startup.view.vue`](#srccoreviewsstartupstartupviewvue) | – |
| [`system-settings.view.vue`](#srccoreviewssystem-settingssystem-settingsviewvue) | Systemeinstellungen: die settings.ini dieser Installation bearbeiten. |
| [`tafel.view.vue`](#srccoreviewstafeltafelviewvue) | Tafel-Verwaltung (PC-Variante der Anschlagtafel). |
| [`tasks-calendar.vue`](#srccoreviewstaskscomponentstasks-calendarvue) | – |
| [`tasks-card.vue`](#srccoreviewstaskscomponentstasks-cardvue) | Post-It Style Karte für Wiedervorlagen |
| [`tasks-dialog.vue`](#srccoreviewstaskscomponentstasks-dialogvue) | Dialog zum Erstellen/Bearbeiten von Wiedervorlagen |
| [`tasks-list.vue`](#srccoreviewstaskscomponentstasks-listvue) | Tabellarische Listenansicht für Wiedervorlagen |
| [`tasks-widget.vue`](#srccoreviewstaskscomponentstasks-widgetvue) | Kompaktes Dashboard-Widget für Wiedervorlagen |
| [`tasks.view.vue`](#srccoreviewstaskstasksviewvue) | – |
| [`telegram.view.vue`](#srccoreviewstelegramtelegramviewvue) | Kontakt → Telegram: alle Chats mit dem Firmen-Bot (Kunden, Lieferanten und |
| [`designer-block.vue`](#srccoreviewstemplate-designercomponentsdesigner-blockvue) | Darstellung eines frei platzierten Bausteins auf der Seite — mit |
| [`designer-body.vue`](#srccoreviewstemplate-designercomponentsdesigner-bodyvue) | Der Fließbereich auf der Seite: Betreff, Texte, Positionstabelle, Summen, |
| [`designer-canvas.vue`](#srccoreviewstemplate-designercomponentsdesigner-canvasvue) | Die Seite im Maßstab: Bausteine lassen sich mit der Maus verschieben und |
| [`designer-code.vue`](#srccoreviewstemplate-designercomponentsdesigner-codevue) | Quelltext-Editor für LaTeX-Vorlagen (CodeMirror 6): Zeilennummern, |
| [`designer-inspector.vue`](#srccoreviewstemplate-designercomponentsdesigner-inspectorvue) | Rechte Spalte: Eigenschaften der Auswahl. Ohne Auswahl die Seite (Ränder, |
| [`designer-palette.vue`](#srccoreviewstemplate-designercomponentsdesigner-palettevue) | Linke Spalte: Bausteine, Abschnitte des Fließbereichs, Felder des Belegs |
| [`designer-source.vue`](#srccoreviewstemplate-designercomponentsdesigner-sourcevue) | Quelltext-Modus: vorhandene Vorlagendateien (.tex/.sty) des Satzes direkt |
| [`template-designer.view.vue`](#srccoreviewstemplate-designertemplate-designerviewvue) | Vorlageneditor: Druckvorlagen (Rechnung, Angebot, Auftrag, Lieferschein …) |
| [`update.view.vue`](#srccoreviewsupdateupdateviewvue) | – |
| [`signature.field.vue`](#srccoreviewsuser-configcomponentssignaturefieldvue) | Eigene Unterschrift für Briefe: hochladen (Datei, Strg+V oder |
| [`theme.field.vue`](#srccoreviewsuser-configcomponentsthemefieldvue) | Farbschema und Modus des Benutzers. Speichert sofort über den Store |
| [`user-config.view.vue`](#srccoreviewsuser-configuser-configviewvue) | – |
| [`wall-display.view.vue`](#srccoreviewswall-displaywall-displayviewvue) | – |
| [`whatsapp.view.vue`](#srccoreviewswhatsappwhatsappviewvue) | – |
| [`wiki.categories.view.vue`](#srccoreviewswikiwikicategoriesviewvue) | – |
| [`wiki.edit.view.vue`](#srccoreviewswikiwikieditviewvue) | – |
| [`wiki.list.view.vue`](#srccoreviewswikiwikilistviewvue) | – |
| [`wiki.read.view.vue`](#srccoreviewswikiwikireadviewvue) | – |

## src/core/views/about/about.view.vue

Über OSERP: Entstehung des Projekts, Grundsätze, Dank, Team und die
Einladung zum Mitmachen. Reine Leseseite in Lesebreite, ohne Datenabruf.

Aufbau, Namen und Links stehen in about.data.json, die Texte in locales/.
Beides geht über den Feature-Katalog auch an die Website
(backend/api/docs/docs.php, docs/website-schnittstelle.md) — dort ist die
Seite für Suchmaschinen, OSERP selbst ist noindex (index.html).

Öffentlich (Link auf der Loginseite): angemeldet mit Menü, sonst mit
Rückweg zur Anmeldung. Die Route ist public, deshalb stellt die Seite eine
bestehende Sitzung nach einem Neuladen selbst wieder her.

## src/core/views/admin/admin.view.vue

Systemadministration: Benutzer, Gruppen, Firmen (Ersatz für k9o admin.pl).
Lädt die komplette Übersicht in einem Aufruf (getAdminOverview) und reicht
sie an die Reiter weiter. Nach jeder Änderung wird neu geladen — die Daten
sind klein, und so stimmen Zähler und Zuordnungen überall sofort.

## src/core/views/admin/components/admin-companies.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `overview` | Object | ja |  |  |
| `openNew` | Number |  | `0` |  |
| `focusId` | Number |  | `null` |  |

**Events:** `reload`

## src/core/views/admin/components/admin-groups.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `overview` | Object | ja |  |  |
| `openNew` | Number |  | `0` |  |
| `focusId` | Number |  | `null` |  |

**Events:** `reload`

## src/core/views/admin/components/admin-overview.tab.vue

Startseite der Verwaltung: Kennzahlen, Schnellaktionen und eine ehrliche
Prüfung der Einrichtung (Benutzer ohne Firma, Gruppen ohne Wirkung, ...).
Jeder Befund führt per Klick direkt zur Stelle, an der er behoben wird.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `overview` | Object | ja |  |  |

**Events:** `go`, `reload`

## src/core/views/admin/components/admin-users.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `overview` | Object | ja |  |  |
| `openNew` | Number |  | `0` |  |
| `focusId` | Number |  | `null` |  |

**Events:** `reload`

## src/core/views/admin/components/chip-list.component.vue

Kompakte Chip-Liste: die ersten Einträge, der Rest als "+n" mit Tooltip

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array |  | `() =&gt; []` |  |
| `max` | Number |  | `3` |  |
| `emptyText` | String |  | `''` |  |
| `emptyColor` | String |  | `'grey'` |  |

## src/core/views/admin/components/company-delete.dialog.vue

Firma entfernen. Standard: nur die Registrierung löschen (Datenbank bleibt).
Die Datenbank wird nur gelöscht, wenn der Benutzer das ausdrücklich einschaltet
UND den Datenbanknamen abtippt — vorher wird ein Backup gezogen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `company` | Object |  | `null` |  |

**Events:** `update:modelValue`, `deleted`

## src/core/views/admin/components/company-edit.dialog.vue

Firma anlegen oder bearbeiten.
  Neu:   "Neue Datenbank anlegen" (Name, Kontenrahmen, Zugriff) oder
         "Vorhandene Datenbank verbinden" (Liste vom Server oder Zugang von Hand)
  Edit:  Name, Zugangsdaten (Passwort leer = unverändert), Standard, Zugriff
Das Anlegen dauert ~1 Minute — der Dialog zeigt das ehrlich an und blockt
das Schließen solange.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `overview` | Object | ja |  |  |
| `company` | Object |  | `null` |  |

**Events:** `update:modelValue`, `saved`

## src/core/views/admin/components/connection-test.component.vue

"Verbindung prüfen" für Firmen-Zugangsdaten mit Ergebnisanzeige

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `form` | Object | ja |  |  |
| `companyId` | Number |  | `null` |  |

## src/core/views/admin/components/credentials-fields.component.vue

Zugangsdaten einer Firmen-Datenbank (Host, Port, DB, Benutzer, Passwort)

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Object | ja |  |  |
| `rules` | Object | ja |  |  |
| `isNew` | Boolean |  | `true` |  |

**Events:** `update:modelValue`

## src/core/views/admin/components/entity-picker.component.vue

Auswahlliste mit Kästchen: Firmen, Gruppen oder Benutzer zuordnen.
v-model = Array der gewählten IDs. Bei vielen Einträgen mit Suchfeld,
immer mit "Alle/Keine". Einträge können eine Warnung tragen (z. B. Gruppe
wirkt in keiner gewählten Firma) und gesperrt sein (z. B. man selbst).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Array |  | `() =&gt; []` |  |
| `items` | Array |  | `() =&gt; []` | [{ id, title, subtitle?, badge?, badgeColor?, warning? }] |
| `label` | String |  | `''` |  |
| `hint` | String |  | `''` |  |
| `warning` | String |  | `''` |  |
| `emptyText` | String |  | `''` |  |
| `lockedIds` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`

## src/core/views/admin/components/group-edit.dialog.vue

Gruppe anlegen/bearbeiten. Die Rechte-Matrix ist nach Kategorien gegliedert,
jede Kategorie lässt sich mit einem Klick komplett erteilen/entziehen, ein
Suchfeld findet einzelne Rechte. Beschreibungen kommen übersetzt aus den
Locale-Dateien (rights.*), sonst aus dem Rechtekatalog der Datenbank.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `overview` | Object | ja |  |  |
| `group` | Object |  | `null` |  |
| `templateGroup` | Object |  | `null` |  |

**Events:** `update:modelValue`, `saved`

## src/core/views/admin/components/password-field.component.vue

Passwortfeld mit Anzeigen/Verbergen, Generator, Kopieren und Stärkeanzeige.
v-model = Passwort im Klartext (wird nur zum Backend geschickt, nie gespeichert).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | String |  | `''` |  |
| `label` | String |  | `''` |  |
| `hint` | String |  | `''` |  |
| `errorMessages` | [String,Array] |  | `() =&gt; []` |  |
| `rules` | Array |  | `() =&gt; []` |  |
| `generator` | Boolean |  | `true` |  |
| `strengthMeter` | Boolean |  | `true` |  |
| `autocomplete` | String |  | `'new-password'` |  |

**Events:** `update:modelValue`, `generated`

## src/core/views/admin/components/user-edit.dialog.vue

Benutzer anlegen/bearbeiten: Zugang, Passwort, Rolle, Firmen + Gruppen — alles
in einem Dialog, damit ein neuer Kollege nach dem Speichern sofort arbeiten kann.
Validierung passiert hier (Vue), das Backend prüft nur nochmal Eindeutigkeit.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `overview` | Object | ja |  |  |
| `user` | Object |  | `null` |  |
| `focusPassword` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `saved`

## src/core/views/anschlagtafel/anschlagtafel.view.vue

Anschlagtafel: zeigt per Telegram eingesprochene und via Whisper
transkribierte Sprachnotizen live auf einem Firmenbildschirm an.
Hochformat (Samsung QM50, 1080x1920), neueste Notiz oben, je Karte zuerst
der Text, darunter kleiner der Absender. Echtzeit ueber
SSE (Named Event 'voicenote_change' mit action: new | removed | cleared).
Design an Apple orientiert: dunkel, Frosted-Glass-Karten, grosse Typo.
Neue Notizen loesen einen Signalton aus (Web Audio, kein Sound-Asset noetig).

## src/core/views/article/article.edit.view.vue

## src/core/views/calendar/calendar.view.vue

## src/core/views/calendar/components/calendar-category-manager.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `categories` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`, `save`, `delete`

## src/core/views/calendar/components/calendar-color-swatches.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | String |  | `null` |  |

**Events:** `update:modelValue`

## src/core/views/calendar/components/calendar-event-detail.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `event` | Object |  | `null` |  |

**Events:** `update:modelValue`, `edit`, `delete`

## src/core/views/calendar/components/calendar-event-dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `event` | Object |  | `null` |  |
| `categories` | Array |  | `() =&gt; []` |  |
| `currentCustomer` | Object |  | `null` |  |
| `saving` | Boolean |  | `false` | true, solange die Kalenderansicht speichert — sperrt „Fertig" gegen Doppelklick |

**Events:** `update:modelValue`, `save`, `delete`

## src/core/views/calendar/components/calendar-import-dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  |  |  |
| `categories` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`, `imported`

## src/core/views/calendar/components/calendar-main.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `events` | Array |  | `() =&gt; []` |  |
| `initialView` | String |  | `'timeGridCustomWeek'` |  |
| `customButtons` | Object |  | `() =&gt; ({` |  |
| `headerToolbar` | Object |  | `null` |  |
| `height` | [String,Number] |  | `'auto'` |  |
| `contentHeight` | [String,Number] |  | `700` | null = nicht an FullCalendar durchreichen (contentHeight wird dann aus height berechnet) |
| `expandRows` | Boolean |  | `false` |  |
| `dayMaxEventRows` | [Number,Boolean] |  | `undefined` |  |
| `hiddenDays` | Array |  | `() =&gt; []` |  |
| `weekDuration` | Number |  | `7` |  |
| `slotMinHeight` | Number |  | `40` | Höhe eines Zeitraster-Slots in px (bestimmt, wie viele Stunden ohne Scrollen sichtbar sind) |
| `sideBySide` | Boolean |  | `false` | Gleichzeitige Termine nebeneinander statt überlappend (viele parallele Blöcke je Mechaniker) |

**Events:** `event-click`, `date-click`, `event-drop`, `event-resize`, `dates-set`

## src/core/views/call-history/assign-call-dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `call` | Object |  | `null` |  |

**Events:** `update:modelValue`, `assigned`

## src/core/views/call-history/call-history.view.vue

## src/core/views/camera/camera.recordings.component.vue

Aufzeichnungen: gespeicherte Clips eines Zeitraums ansehen.

Der camera-monitor zeichnet keine Dauervideos auf, sondern einen Clip je
erkannter Szene. Diese Ansicht reiht die Clips eines Zeitraums auf einer
Zeitleiste (eine Spur je Kamera) auf und spielt sie nacheinander ab — so
lässt sich z. B. ein Vormittag am Stück durchsehen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cameras` | Array |  | `() =&gt; []` | Kameras aus der Elternansicht (dort bereits geladen) |

## src/core/views/camera/camera.view.vue

## src/core/views/config/client-defaults.view.vue

## src/core/views/config/tabs/add.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `openPanel` | String |  | `''` |  |

## src/core/views/config/tabs/ai-health.tab.vue

Config-Tab "KI und Gesundheit"

Bündelt alles rund um Prozesse & KI: Spracheingabe (lokaler Whisper-Dienst
inkl. Fachbegriffe-Glossar), lokale KI (Ollama) und die Gewichtung der
KI-Positionsvorschläge. "Gesundheit" im Sinne von ergonomischem, tippen-armem
Arbeiten — die Spracheingabe entlastet Kollegen, die schlecht tippen können.

Ganz oben der zentrale Schalter „Externe KI (Cloud) verwenden" mit dem
Datenschutzhinweis — aus heißt: kein Assistent ruft die Anthropic-API auf.

Alle Werte landen als key/value in defaults_oserp (Prop `crmDefaults`), das
der Parent per Deep-Watcher automatisch speichert.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |

## src/core/views/config/tabs/anpr-defaults.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |

## src/core/views/config/tabs/bank.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |
| `crmDefaults` | Object |  | `null` |  |

## src/core/views/config/tabs/beleg-quellen.config.vue

Belegsuche: Quellen verwalten (Postfach per IMAP, WhatsApp-Eingang, Ordner,
Lieferanten-Portal mit Login). Passwoerter gehen nur beim Speichern zum
Server und kommen nie zurueck (has_secret).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `vendorId` | Number |  | `null` | Am Lieferanten (Reiter "Belegabruf"): nur dessen Portale, neue Quelle = Portal fuer ihn |
| `vendorName` | String |  | `''` |  |

## src/core/views/config/tabs/company.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/crm-defaults.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |
| `openPanel` | String |  | `''` | openPanel: von der Suche gesetzt, um direkt zu einer Überschrift zu springen |

## src/core/views/config/tabs/cv-easymode.config.vue

Firmenkonfiguration → CRM → Einfacher Modus → Kunde anlegen / bearbeiten

Legt fest, was die Kunden-/Lieferantenmaske im einfachen Modus zeigt:
Felder je Karte und Reiter. Gespeichert wird in defaults_oserp
(cv_easymode_default, cv_easymode_fields, cv_easymode_tabs) über den
Deep-Watcher der Elternansicht — hier wird nur crmDefaults beschrieben.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |

## src/core/views/config/tabs/datev.check.configuration.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/default.accounts.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |
| `searchQuery` | String |  | `''` |  |

## src/core/views/config/tabs/edit/bank-account-edit.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `item` | Object | ja |  |  |

**Events:** `save`, `cancel`, `delete`

## src/core/views/config/tabs/edit/buchungsgruppe-edit.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `item` | Object | ja |  |  |

**Events:** `save`, `cancel`, `delete`

## src/core/views/config/tabs/edit/master-list-edit.vue

Generisches Formular für einen Eintrag einer Stammdaten-Liste. Die Felder
kommen aus masterListsConfig.js (definition.fields); Prozentwerte werden
hier zwischen Bruch (DB) und Prozent (Anzeige) umgerechnet.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `definition` | Object | ja |  |  |
| `item` | Object | ja |  |  |
| `siblings` | Array |  | `() =&gt; []` |  |
| `saving` | Boolean |  | `false` |  |

**Events:** `save`, `cancel`, `delete`

## src/core/views/config/tabs/edit/tax-edit.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `item` | Object | ja |  |  |

**Events:** `save`, `cancel`, `delete`

## src/core/views/config/tabs/edit/taxzone-edit.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `item` | Object | ja |  |  |

**Events:** `save`, `cancel`, `delete`

## src/core/views/config/tabs/einvoice.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/eletter-status.config.vue

Briefversand: Verbindung zum eingerichteten Briefdienstleister prüfen —
LetterXpress meldet Anmeldung und Guthaben, PIN AG (SFTP/FTPS) Anmeldung
und Erreichbarkeit des Einlieferungsordners.

## src/core/views/config/tabs/email-autoconfig.config.vue

Servereinstellungen des Postfachs automatisch ermitteln — wie beim Anlegen
eines Kontos in Thunderbird. Das Backend (emailAutoconfig) fragt die
Autoconfig-Quellen ab, hier werden die Felder der Firmenkonfiguration
damit befüllt. Gespeichert wird erst mit dem normalen Speichern-Knopf.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  | Die crmDefaults der Firmenkonfiguration — die Felder werden direkt befüllt |

## src/core/views/config/tabs/email-maxsize.config.vue

Höchstgröße einer E-Mail ermitteln: Das Backend (detectEmailMaxSize) fragt
den SMTP-Server (SIZE im EHLO) und die PHP-Grenze post_max_size ab und
liefert den nutzbaren Wert, der hier ins Feld „Maximale E-Mail-Größe"
eingetragen wird. Gespeichert wird erst mit dem normalen Speichern-Knopf.

Ist PHP die engere Grenze, liefert das Backend dazu den Befehl, der
post_max_size und upload_max_filesize in der zuständigen Datei anhebt
(php_fix, phpLimitFix in backend/api/config.php). Er steht zum Kopieren
unter der Meldung; ausgeführt wird er vom Administrator auf dem Server.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  | Die crmDefaults der Firmenkonfiguration — das Größenfeld wird direkt befüllt |

## src/core/views/config/tabs/employees.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `searchQuery` | String |  | `''` |  |

## src/core/views/config/tabs/features.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |
| `crmDefaults` | Object |  | `null` |  |
| `extensions` | Array |  | `null` | Katalog der verfügbaren Erweiterungen inklusive Aktivierungszustand |
| `recurringActive` | Number |  | `0` | Anzahl laufender wiederkehrender Abrechnungen (aus getDefaults) |

**Events:** `toggle-extension`

## src/core/views/config/tabs/lxcars-defaults.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |

## src/core/views/config/tabs/master-lists.tab.vue

Stammdaten-Listen: Einheiten, Kundentypen, Warengruppen, Preisgruppen,
Preisfaktoren, Abteilungen, Zahlungs-/Lieferbedingungen, Sprachen,
Projekttypen, Projektstatus, Anreden. Darstellung aus masterListsConfig.js,
Daten aus getMasterLists (eine Abfrage für alle Listen).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `openPanel` | String |  | `''` |  |

## src/core/views/config/tabs/orders.deleteable.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/overview.tab.vue

Startseite der Firmenkonfiguration: eine Kachel je Gruppe.
Zeigt ehrliche Kennzahlen (Anzahl Bereiche bzw. echte Eintragszahlen
aus dem Store) und navigiert per Klick in die Gruppe.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cards` | Array | ja |  |  |

**Events:** `select`

## src/core/views/config/tabs/parts-search.config.vue

Artikelsuche in Belegen: Probesuche mit den Gewichten, die gerade in den
Feldern darüber stehen (auch ungespeichert) — so sieht man sofort, wie sich
eine Änderung auf die Vorschlagsliste auswirkt. Dazu der Neuaufbau der
Verwendungsstatistik (parts_usage_oserp), die sonst Trigger pflegen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |

## src/core/views/config/tabs/portal/portal-setup.dialog.vue

Einrichtung des Kundenportals Schritt für Schritt (dev/kundenportal.md,
„Einrichtungsdialoge“): Webseite wählen oder anlegen, Webadresse, HugoCMS
(mit Verbindungsprüfung), Zugang, Seiten, Funktionen, Paket installieren
und Weiterleiter prüfen, einschalten. Jeder Schritt erklärt, worum es
geht, und speichert beim Weitergehen; weiter geht es erst, wenn die
Angaben stimmen bzw. die Prüfung bestanden ist.

Dieselben Felder wie in der Karte der Webseite (websiteSettingsConfig.js,
dargestellt über shop-config-field) — dieselben Hilfetexte, dieselben
Aktionen (saveWebsiteSettings, testWebsiteHugoCms, installWebsitePackage,
testWebsiteBackendUrl). Zum Neukonfigurieren mit website-id öffnen: dann
sind die gespeicherten Werte vorbelegt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `websiteId` | Number |  | `0` | Webseite zum Neukonfigurieren, 0 = wählen oder anlegen |

**Events:** `update:modelValue`, `done`, `cancel`

## src/core/views/config/tabs/portal/portal.tab.vue

Reiter „Kundenportal“ der Firmenkonfiguration (Gruppe Funktionen).
Webseiten des Kundenportals (dev/kundenportal.md): je Webseite in HugoCMS,
über die Kunden ihr Konto erreichen, eine Karte mit Name, Schalter,
Kennzahlen und den Einstellungen (website-settings.vue, dort auch „Paket
installieren“ unter „Verbindung prüfen“). Dazu Webseiten anlegen und löschen.

Recht: edit_shop_config — wie die Kanäle des Shops. Aufruf mit
?tab=portal&website=&lt;id&gt; klappt die Einstellungen dieser Webseite auf.

## src/core/views/config/tabs/portal/site-config-apply.vue

Hugo-Konfiguration der Webseite ergänzen lassen (shopsiteconfigapply)

Steht unter den Befunden der Konfigurationsprüfung: ein Knopf für alle
automatisch behebbaren Befunde (befund.apply), mit Vorschau vor dem
Schreiben. Geschrieben wird von HugoCMS, nicht von hier — der Server
ermittelt die Korrekturen aus einer frischen Prüfung, die Vorschau zeigt
nur, was gemeint ist. Danach meldet der Baustein „applied“, und die
aufrufende Karte prüft erneut.

Kein Knopf, wenn HugoCMS den Befehl noch nicht kennt (stand.available);
ein Hinweis, wenn er dort abgeschaltet ist oder die Webseite keine
einzelne hugo.json/config.json hat.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `befunde` | Array |  | `null` | Befunde der Konfigurationsprüfung (site_checks) |
| `stand` | Object |  | `null` | Stand der Übernahme aus der Prüfung (site_apply): available, allowed, supported, file |
| `api` | String | ja |  | Endpunkt und Aktion: /api/portal/ mit applyWebsiteSiteConfig oder /api/shop/ mit applyShopSiteConfig |
| `action` | String | ja |  |  |
| `payload` | Object |  | `() =&gt; ({` | Felder der Anfrage: website_id oder channel_id, dazu url und key aus dem Formular |
| `disabled` | Boolean |  | `false` |  |

**Events:** `applied`

## src/core/views/config/tabs/portal/website-settings.vue

Einstellungen einer Webseite des Kundenportals (dev/kundenportal.md):
HugoCMS, Zugang (Schlüssel, Herkünfte, Adresse des Portal-Zugangs),
Adressen der Seiten, Vorlagensatz, Kontaktformular. Die Felder stehen in
websiteSettingsConfig.js und werden über shop-config-field dargestellt —
wie die Kanalkarte des Shops, aus der diese Felder stammen.

Gespeichert wird verzögert nach jeder Änderung (saveWebsiteSettings).
Die Schlüssel (Geheimnisse) kommen über getWebsiteSecrets mit und stehen
verdeckt im Feld, damit man sie im Fehlerfall ansehen und mit HugoCMS
vergleichen kann; ein geleertes Feld behält den gespeicherten Wert.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `websiteId` | Number | ja |  |  |
| `websiteName` | String |  | `''` | Name der Webseite — daraus wird eine leere Webadresse vorbelegt, wenn er wie eine Domain aussieht |
| `settings` | Object |  | `() =&gt; ({` | settings der Webseite, wie getWebsites sie liefert |
| `secretsSet` | Object |  | `() =&gt; ({` | Geheimnisse: Schlüssel -&gt; hinterlegt |
| `secrets` | Object |  | `() =&gt; ({` | Geheimnisse: Schlüssel -&gt; Wert (getWebsiteSecrets) |
| `templateSets` | Array |  | `() =&gt; []` | Vorlagensätze (getWebsites: template_sets) |
| `signingKey` | String |  | `''` | Öffentlicher Signaturschlüssel dieser Installation |
| `backendUrlVorschlag` | String |  | `''` | Adresse, unter der OpensourceERP gerade läuft, mit Portal-Zugang — für ein leeres backend_url |

## src/core/views/config/tabs/posting.configuration.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/ranges.of.numbers.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |
| `searchQuery` | String |  | `''` |  |

## src/core/views/config/tabs/record.links.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/shop-config-field.component.vue

Ein Einstellungsfeld der Shop-Erweiterung.

Herausgelöst aus shop-defaults.tab.vue, damit dieselbe Darstellung sowohl
auf oberster Ebene als auch innerhalb einer Gruppe gilt — die PayPal-Felder
stehen in zwei Gruppen, je eine für Test- und Echtbetrieb.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `field` | Object | ja |  | Felddefinition aus shopDefaultsConfig.js |
| `breit` | Boolean |  | `false` | Das Feld nimmt die ganze Zeile ein statt der halben — für die Einrichtungsdialoge, in denen jedes Feld allein unter seiner Erklärung steht. Dazu derselbe Abstand für jede Feldart: die Karten der Firmenkonfiguration setzen je Art eigene Abstände, nebeneinander im Raster stünden Eingabe-, Auswahl- und Ankreuzfelder dann versetzt |
| `werte` | Object | ja |  | Die Werte: Einstellungen des Mandanten (defaults_oserp) oder eines Kanals |
| `quellen` | Object |  | `() =&gt; ({` | Zusätzliche Auswahllisten des Tabs, nach Quelle. Für Listen, die nicht in der Firmenkonfiguration stehen — die Vorlagensätze etwa liegen im Dateisystem und holt der Tab beim Shop. |
| `gesetzt` | Object |  | `() =&gt; ({` | Geheimnisse: Schlüssel -&gt; hinterlegt ja/nein. Ihre Werte liefert das Backend nie aus. Ohne diese Angabe stünde an jedem Passwortfeld "hinterlegt", auch wenn nichts gespeichert ist. |

**Events:** `add`

**Slots:** `append`

## src/core/views/config/tabs/shop-defaults.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `crmDefaults` | Object | ja |  |  |
| `crmSecrets` | Object |  | `() =&gt; ({` | Geheimnisse: Schlüssel -&gt; hinterlegt ja/nein. Die Werte kommen nie mit |
| `openPanel` | String |  | `''` | Unterbereich aus der Seitenleiste oder der Suche: Name der Überschrift |

## src/core/views/config/tabs/sms-setup.config.vue

Firmenkonfiguration → CRM → SMS: Stand des SMS-Versands bei seven.io
(Guthaben, Verbrauch dieses Monats) und Einrichtung des Eingangs – eingehende
SMS und Zustellberichte kommen über einen Webhook, den dieser Knopf bei
seven.io anmeldet (registerSmsWebhook).

## src/core/views/config/tabs/stocktaking.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/sumup-reader-pairing.config.vue

## src/core/views/config/tabs/warehouse.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `defaults` | Object | ja |  |  |

## src/core/views/config/tabs/whatsapp-profile-picture.config.vue

## src/core/views/config/tabs/whatsapp-templates.config.vue

## src/core/views/customer-vendor/cards/access.data.card.vue

## src/core/views/customer-vendor/cards/communication.card.vue

## src/core/views/customer-vendor/cards/conditions.card.vue

## src/core/views/customer-vendor/cards/currency.prices.tax.card.vue

## src/core/views/customer-vendor/cards/info.status.card.vue

## src/core/views/customer-vendor/cards/name.address.card.vue

## src/core/views/customer-vendor/cards/numbers.ids.card.vue

## src/core/views/customer-vendor/components/action.bar.vue

## src/core/views/customer-vendor/components/cv.easymode-switch.vue

Umschalter "Einfach | Alle Felder" der Kunden-/Lieferantenmaske.

Segment-Umschalter statt Haken: beide Sichten stehen nebeneinander, so ist
sichtbar, dass es eine zweite gibt. Die Wahl wird sofort pro Benutzer
gespeichert, Standard kommt aus der Firmenkonfiguration.

## src/core/views/customer-vendor/cv.edit.view.vue

## src/core/views/customer-vendor/edit_current.view.vue

## src/core/views/customer-vendor/forms/billing.address.form.vue

## src/core/views/customer-vendor/forms/contact.form.vue

## src/core/views/customer-vendor/forms/shipto.form.vue

## src/core/views/customer-vendor/tabs/additional-billing.tab.vue

## src/core/views/customer-vendor/tabs/bank.tab.vue

## src/core/views/customer-vendor/tabs/billing.tab.vue

Stammdaten des Kunden/Lieferanten.

Zwei Darstellungen derselben Karten:
- Einfacher Modus: eine ruhige Spalte in Lesebreite, nur die Karten mit
  mindestens einem freigegebenen Feld (Firmenkonfiguration → CRM →
  Einfacher Modus). Trägt ein ausgeblendetes Feld einen Wert, steht das
  unten als Hinweis — nichts geht unbemerkt verloren.
- Alle Felder: die gewohnte zweispaltige Ansicht.

## src/core/views/customer-vendor/tabs/contacts.tab.vue

## src/core/views/customer-vendor/tabs/custom-vars.tab.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`

## src/core/views/customer-vendor/tabs/deliveries.tab.vue

## src/core/views/customer-vendor/tabs/doc-chat.dialog.vue

## src/core/views/customer-vendor/tabs/emails.tab.vue

## src/core/views/customer-vendor/tabs/files.tab.vue

## src/core/views/customer-vendor/tabs/history.tab.vue

Zeitreise: wer hat wann was am Kunden/Lieferanten geändert.

Quelle sind die Diffs aus cv_history_oserp (Trigger beim Speichern) und,
als Vorgeschichte, die kivitendo-Ereignisse aus history_erp. Mehrere
Trigger-Zeilen desselben Speicherns (Stammdaten + Erweiterung + Kontakte)
werden zu einem Ereignis zusammengefasst.

Der Schieberegler reist durch die Ereignisse: aus den Diffs wird der Stand
der Stammdaten vor dem gewählten Ereignis zurückgerechnet und gegen heute
gestellt — ohne dass irgendwo Schnappschüsse gespeichert werden.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cvId` | [String,Number] | ja |  |  |
| `src` | String |  | `'C'` |  |
| `profile` | Object |  | `() =&gt; ({` | Aktueller Stand der Stammdaten — Ausgangspunkt der Zeitreise |
| `active` | Boolean |  | `false` | Reiter ist sichtbar: dann laden |

## src/core/views/customer-vendor/tabs/notes.tab.vue

## src/core/views/customer-vendor/tabs/portal.tab.vue

Reiter „Kundenkonto“ der Kundenakte (CRM-Ansicht): Zugang des Kunden zum
Kundenkonto auf der Webseite (Kundenportal, dev/shop-konto-freischaltung.md F3).

Hat der Kunde noch keinen Zugang, schickt der Mitarbeiter ihm von hier den
Link zum Einrichten — per WhatsApp an eine seiner Nummern oder per Mail.
Hat er einen, lässt sich der Zugang sperren (setPortalAccountLock, ohne
den Kunden auf „veraltet“ zu setzen) und zurücksetzen (resetPortalAccount:
Kennwort weg, der Kunde richtet den Zugang über die Freischaltung neu ein).
Der Reiter erscheint nur, wenn eine Webseite des Kundenportals eingeschaltet
ist (oserpStore.hasPortalWebsite); zum Versand angeboten werden die
Webseiten, die die Konto-Freischaltung anbieten (getPortalActivationStatus).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cvId` | [Number,String] | ja |  |  |
| `phoneNumbers` | Array |  | `() =&gt; []` |  |

## src/core/views/customer-vendor/tabs/price-rules.tab.vue

## src/core/views/customer-vendor/tabs/shipto.tab.vue

## src/core/views/customer-vendor/tabs/sms.tab.vue

Reiter SMS in der Kontaktkarte: Verlauf über alle Nummern des Kunden bzw.
Lieferanten (und seine Zuordnung), neue SMS an die gewählte Nummer.
Mobilnummern stehen vorn – Festnetz empfängt keine SMS.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cvId` | [Number,String] | ja |  |  |
| `src` | String |  | `'C'` |  |
| `phoneNumbers` | Array |  | `() =&gt; []` |  |
| `preselect` | String |  | `''` | Vorgewählte Nummer (Telefonknopf „SMS“ an einer Nummer) |

## src/core/views/customer-vendor/tabs/telegram.tab.vue

Reiter Telegram in der Kontaktkarte: Verlauf mit dem Firmen-Bot und Antworten.
Ist der Kunde noch nicht verknüpft, steht dort der Link auf den Bot – jede
SMS trägt ihn ohnehin im Antwort-Hinweis.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cvId` | [Number,String] | ja |  |  |
| `src` | String |  | `'C'` |  |

## src/core/views/customer-vendor/tabs/turnover.tab.vue

## src/core/views/customer-vendor/tabs/vendor-part-sync-curves.dialog.vue

Preiskurven des Artikelabgleichs bearbeiten: anlegen, ändern, kopieren,
löschen (vendor_part_sync_curves).

Eine Kurve ist eine Liste von Stützpunkten — Einkaufspreis und Aufschlag in
Prozent. Gerechnet wird nur in der Datenbank: die Rechenbeispiele unter den
Stützpunkten holt der Dialog von dort (getVendorPartSyncCurvePreview), auch
für noch nicht gespeicherte Eingaben.

    &lt;VendorPartSyncCurvesDialog v-model="offen" :curves="curves" :curve-id="…" @saved="load" /&gt;

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `curves` | Array |  | `() =&gt; []` | Preiskurven aus getVendorPartSync (id, name, description, points) |
| `curveId` | Number |  | `0` | Kurve, die beim Öffnen gezeigt wird; 0 = die erste |

**Events:** `update:modelValue`, `saved`

## src/core/views/customer-vendor/tabs/vendor-part-sync-log.dialog.vue

Protokoll eines Artikelabgleichs: die Artikel des Laufs mit ihrem Ergebnis
(geändert, unverändert, unbekannt, Fehler — seitenweise, nach Ergebnis
gefiltert, Fehler zuerst) und das Protokoll des Läufers. Neben jeder
Artikelnummer steht ein Knopf, der sie in die Zwischenablage kopiert.

Geöffnet wird der Dialog in der Shop-Übersicht mit einem Klick auf den
Lauf und am Lieferanten (Reiter „Belegabruf") über „Protokoll anzeigen" —
dort auch für frühere Läufe und ohne Shop-Erweiterung. Solange der Lauf
arbeitet, fragt der Dialog regelmäßig nach.

    &lt;VendorPartSyncLogDialog v-model="offen" :sync-id="lauf.id" /&gt;

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `syncId` | [Number,String] |  | `null` | Lauf, dessen Protokoll gezeigt wird (vendor_part_syncs.id) |

**Events:** `update:modelValue`

## src/core/views/customer-vendor/tabs/vendor-part-sync.panel.vue

Artikelabgleich am Lieferanten (Reiter „Belegabruf", unter dem Belegabruf):
ein Knopf startet im Backend den Läufer, der Preise, Verfügbarkeit und
Artikelangaben beim Lieferanten abholt und in parts / parts_ext übernimmt.
Der Läufer arbeitet als eigener Prozess; diese Karte fragt den Stand ab,
solange er läuft.

Die Artikelliste und das Protokoll eines Laufs zeigt ein Dialog
(vendor-part-sync-log.dialog.vue): „Protokoll anzeigen" am Stand des
Laufs und an jedem früheren Lauf; die Shop-Übersicht öffnet denselben
Dialog mit einem Klick auf den Lauf.

Probelauf: Änderungen nur ermitteln, nichts schreiben.
Debug: ausführliches Protokoll.
Begrenzung: nur die ersten N Artikel abrufen (leer = alle).
Aufschlag: Verkaufspreis = gelieferter Einkaufspreis + Prozent; mit
„Zufällig" je Artikel um ± die angegebene Spanne gestreut (je Artikel fest).
Preiskurve: statt des festen Aufschlags einer, der sich nach dem
Einkaufspreis richtet — hoch bei günstigen Artikeln, niedrig bei teuren.
Die Kurven samt Rechenbeispielen kommen aus der Datenbank
(vendor_part_sync_curves); gerechnet wird nur dort.
Psychologische Preise: Bruttopreis auf eine Endung mit 8 (11,98 statt 12,01).
Preisdatei: Excel/CSV des Lieferanten, geht mit dem Start an das Backend;
das Abrufprogramm entscheidet anhand von Lieferant und Datei, was zu tun ist.
Zeitfenster und Pause: wann und in welchem Takt im Portal des Lieferanten
abgerufen wird; außerhalb des Fensters ruht der Lauf. Liegt das Ende vor dem
Beginn, reicht das Fenster über Mitternacht.
Abruf-Optionen: als was der Portalpreis gilt, was als verfügbar zählt und ob
die Bezeichnung mitkommt. Alles zusammen geht als fetch_settings an das
Backend und von dort an das Abrufprogramm, wo es vor dessen eigener
Konfiguration geht; Vorgabe für den nächsten Lauf ist der letzte.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `vendorId` | Number | ja |  |  |
| `vendorName` | String |  | `''` |  |

## src/core/views/customer-vendor/tabs/whatsapp.tab.vue

## src/core/views/database/load.view.vue

## src/core/views/database/save.view.vue

## src/core/views/datenschutz/datenloeschung.view.vue

## src/core/views/datenschutz/datenschutz.view.vue

## src/core/views/developer-tools/components/api-tester.component.vue

## src/core/views/developer-tools/components/auto-test.component.vue

## src/core/views/developer-tools/components/database-backup.component.vue

## src/core/views/developer-tools/components/log-viewer.component.vue

## src/core/views/developer-tools/components/requirement-specs.component.vue

## src/core/views/developer-tools/components/schema-update.component.vue

## src/core/views/developer-tools/components/sql-query-history.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `database` | String | ja |  |  |

**Events:** `select-query`

## src/core/views/developer-tools/components/sql-tool-log.component.vue

Audit-Protokoll des SQL-Werkzeugs (Tabelle sql_tool_log)

Jede Ausführung, Änderung, Löschung, Ablehnung und jeder Fehler mit
Benutzer, IP und Statement — neueste zuerst. Nur lesbar, es gibt keinen
Löschpfad. Steht Systemadministratoren auch offen, wenn das Werkzeug
selbst abgeschaltet ist.

## src/core/views/developer-tools/components/sql-tool.component.vue

## src/core/views/developer-tools/components/store-tree-item.component.vue

## src/core/views/developer-tools/components/store-viewer.component.vue

## src/core/views/developer-tools/components/tickets.component.vue

## src/core/views/developer-tools/developer-tools.view.vue

## src/core/views/developer-tools/dialogs/table-list.dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `database` | String |  | `'company'` |  |

**Events:** `close`, `insert-table`

## src/core/views/docs/docs.view.vue

Dokumentation im System. Die Seiten liegen als Markdown in docs/features/;
ihr Front Matter (Gruppe, Erweiterung, Rubrik, Reihenfolge) gliedert die
Navigation: Kernsystem nach Rubriken, darunter die Erweiterungen (LxCars,
Shop). Systemadministratoren veröffentlichen den Feature-Katalog von hier
aus auf der Website (docs/website-schnittstelle.md).

## src/core/views/document-list/components/document-list.send-dialog.vue

E-Mail-Versand aus der Belegliste: die Liste (PDF/CSV) an den Steuerberater,
    die Belege als Sammel-PDF an einen Empfänger oder ein einzelner Beleg an
    den Kunden. Was angehängt wird, bestimmt die aufrufende Ansicht über
    attachmentOptions — der Dialog zeigt nur die Auswahl und sammelt Adressen,
    Betreff und Text ein. Das Zusammenstellen und Senden macht die Ansicht.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `initialTo` | String |  | `''` |  |
| `initialCc` | String |  | `''` |  |
| `initialBcc` | String |  | `''` |  |
| `initialSubject` | String |  | `''` |  |
| `initialBody` | String |  | `''` |  |
| `attachmentOptions` | Array |  | `() =&gt; []` | [{ key, label, hint, checked }] — welche Anhänge zur Wahl stehen |
| `slowHint` | String |  | `''` | Hinweistext, wenn der Versand länger dauern kann |
| `sending` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `send`, `cancel`

## src/core/views/document-list/document.list.view.vue

Belegliste fuer /rechnung, /gutschrift, /auftrag, /angebot, /lieferschein
    und /artikel. Welcher Typ gezeigt wird, steht in der Route (meta.listType) —
    so teilen sich alle Listen eine Ansicht und bleiben in Bedienung und Optik
    identisch. Klick auf eine Zeile oeffnet den Beleg bzw. den Artikel.

    Belege zeigen Netto, USt und Brutto (Rechnungen zusätzlich den offenen
    Betrag) und die Summen über alle Treffer des Filters. Die Liste lässt sich
    drucken, als PDF/CSV/Excel exportieren und per E-Mail versenden; markierte
    Belege (oder alle Treffer) gehen als Sammel-PDF zum Drucker, als Download
    oder per E-Mail — mit denselben Druckvorlagen wie der Einzelbeleg.

## src/core/views/email/components/email-body-frame.vue

Inhalt einer E-Mail anzeigen.

HTML-Nachrichten laufen in einem iframe ohne Skripte (sandbox ohne
allow-scripts) und mit eigener Content-Security-Policy: Was die Nachricht
mitbringt, kann die Anwendung nicht anfassen. Bilder von fremden Servern
(Zählpixel) bleiben gesperrt, bis der Benutzer sie freigibt (allowRemote).
Eingebettete Bilder (cid:) kommen aus den Anhängen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `html` | String |  | `''` |  |
| `text` | String |  | `''` |  |
| `attachments` | Array |  | `() =&gt; []` |  |
| `allowRemote` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |

## src/core/views/email/components/email-compose.dialog.vue

E-Mail verfassen: neu, antworten, allen antworten, weiterleiten.

- Kopf wie in einem Mailprogramm: Von, An (Cc/Bcc bei Bedarf), Betreff —
  Empfänger als Chips mit Vorschlägen aus Kunden, Lieferanten, Ansprechpersonen.
- Text mit Formatierung (fett, Listen, Links); die Signatur des Mitarbeiters
  steht schon drin, bei Antworten über dem Zitat.
- „Mit KI formulieren“: Stichworte genügen, die KI schreibt den Text —
  bei einer Antwort mit Blick auf die Nachricht des Absenders.
- Dateien anhängen, auf den Dialog ziehen oder aus der Zwischenablage einfügen.
- Eine neue Nachricht wird laufend im Browser zwischengespeichert.
- Vor dem Senden: Hinweis bei fehlendem Betreff oder vergessenem Anhang.
- Strg+Enter sendet.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `initial` | Object |  | `() =&gt; ({` | Vorbelegung: {to[], cc[], subject, quote_html, quote_text, attachments[], in_reply_to, references, origin_uid, origin_folder, origin_mode} quote_html steht unter der Signatur (Zitat bzw. weitergeleitete Nachricht), quote_text ist dieselbe Nachricht als Text — Grundlage für den KI-Entwurf. |

**Events:** `update:modelValue`, `sent`

## src/core/views/email/components/email-rules.dialog.vue

Filterregeln: neue Nachrichten im Posteingang von selbst sortieren.

- Liste der Regeln in der Reihenfolge ihres Ablaufs; Schalter, Bearbeiten, Löschen.
- Eine Regel: Bedingungen (Von, An, Betreff, Text) und Aktionen (verschieben,
  Schlagwort, gelesen, Stern, Papierkorb).
- „Jetzt auf den Posteingang anwenden“ sortiert, was schon da ist.
- Mit „seed“ öffnet der Dialog gleich eine neue Regel (aus einer Nachricht).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `folders` | Array |  | `() =&gt; []` |  |
| `tags` | Array |  | `() =&gt; []` | [{name, label}] |
| `seed` | Object |  | `null` | [{key, label, color}] |

**Events:** `update:modelValue`, `changed`

## src/core/views/email/components/email-spam.dialog.vue

Spamfilter: Schalter, Umfang des Gelernten und das Protokoll der Einstufungen.
Jede Einstufung lässt sich hier zurücknehmen („Kein Spam“) — daraus lernt der Filter.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `junkFolder` | String |  | `''` |  |

**Events:** `update:modelValue`, `changed`

## src/core/views/email/components/email-tags.dialog.vue

Schlagwörter verwalten: Name, Farbe, Reihenfolge (die ersten neun liegen auf
den Tasten 1–9). Gespeichert wird die ganze Liste für die Firma; an den
Nachrichten selbst hält der Mailserver die Schlagwörter fest.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `tags` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`, `saved`

## src/core/views/email/email.view.vue

E-Mail-Client: Ordner | Nachrichtenliste | Lesebereich.

Bedienung wie in einem Mailprogramm, nur schneller:
- Jede Aktion (löschen, verschieben, Spam, Archiv) wirkt sofort und lässt
  sich über „Rückgängig“ zurücknehmen — keine Rückfragen.
- Tastenkürzel (Taste ? zeigt sie), Mehrfachauswahl, Ziehen in Ordner.
- Lernender Spamfilter: „Spam“ und „Kein Spam“ sind die Lehrmeister; was der
  Filter selbst verschoben hat, steht mit Begründung an der Nachricht.
- Bilder fremder Server (Zählpixel) bleiben gesperrt, bis man sie freigibt.

## src/core/views/faktura/cards/additional.info.card.vue

## src/core/views/faktura/cards/customer.info.card.vue

## src/core/views/faktura/cards/faktura.details.card.vue

## src/core/views/faktura/cards/payment.section.card.vue

## src/core/views/faktura/cards/recurring.section.card.vue

Wiederkehrende Abrechnung im Auftrag.

Ohne Einrichtung eine Zeile mit dem Angebot, den Auftrag wiederkehrend
abzurechnen. Mit Einrichtung der Zustand auf einen Blick: Rhythmus,
nächste Rechnung, bisher erzeugt, offen — und was jetzt fällig ist, lässt
sich direkt hier erzeugen. Alles Weitere im Dialog.

Der Hinweis lässt sich mit „Verbergen" firmenweit abschalten (Schalter
feature_recurring in defaults_oserp, Firmenkonfiguration → Features).
Aufträge mit bestehender Abrechnung zeigen die Karte trotzdem: das sind
Daten, keine Werbung. Der Abschnitt gehört der Karte, damit bei
abgeschalteter Funktion kein leerer Abschnitt in der Auftragsmaske bleibt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `oeId` | Number |  | `null` |  |
| `hasCustomer` | Boolean |  | `false` |  |

**Events:** `invoices-created`

## src/core/views/faktura/cards/vehicle.section.card.vue

## src/core/views/faktura/components/action.bar.component.vue

## src/core/views/faktura/components/faktura.items.table.component.vue

## src/core/views/faktura/components/history.drawer.component.vue

Belegchronik: wer hat wann was am Beleg geändert.

Quelle sind die Diffs aus record_history_oserp (Trigger auf Kopf, Positionen
und LxCars-Erweiterung), dazu kivitendo-Vorgeschichte, Belegkette und
Wiedervorlagen (getFakturaHistory) sowie der Versand aus dem Store
(faktura.data.sent_log). Faktura speichert jedes Feld einzeln — Zeilen
derselben Person kurz hintereinander werden deshalb zu einer Bearbeitung
zusammengefasst und netto gezeigt (A → B → C erscheint als A → C, eine kurz
angelegte und wieder gelöschte Position verschwindet).

Die Zeitreise rechnet aus den Diffs den Stand von Kopf und Positionen vor
einer Bearbeitung zurück und stellt ihn gegen heute — ohne Schnappschüsse.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `fakturaId` | [Number,String] |  | `null` |  |
| `fakturaType` | String |  | `'invoice'` |  |
| `current` | [Object,Boolean] |  | `null` | Aktueller Beleg (faktura.data): Ausgangspunkt der Zeitreise, Versandprotokoll |
| `positions` | Array |  | `() =&gt; []` | Positionen wie in der Maske (mit id, description, qty …) |
| `docLabel` | String |  | `''` | Überschrift, z. B. „Auftrag 253625“ |

**Events:** `update:modelValue`, `open-record`

## src/core/views/faktura/components/order.confirmation.component.vue

Bestätigung eines Verkaufsauftrags, neben Versand- und Rechnungsstatus.
Daten: confirmation_status aus getFakturaData (SQL-Funktion
oe_confirmation_status) — bestätigt ja/nein, wie/wann/von wem, Betrag
damals und die offenen Vorschläge der KI aus Anruf, WhatsApp und E-Mail.

Ein schlichter Vuetify-Alert (tonal), je nach Stand:
  - Vorschlag „Zusage erkannt“ (info) mit Zitat → Bestätigen / Verwerfen
  - Vorschlag „Absage erkannt“ (error) mit Zitat → Zur Kenntnis
  - Auftragseingang (warning) → Bestätigen
  - Bestätigt (success) mit Kanal, Zeitpunkt, Mitarbeiter; ist der Auftrag
    seitdem teurer geworden, steht das dabei → neu bestätigen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `status` | Object | ja |  | confirmation_status aus getFakturaData: {confirmed, amount, confirmation, suggestions[]} |
| `busy` | Boolean |  | `false` | Aktion läuft — Knöpfe sperren |

**Events:** `confirm`, `dismiss`, `revoke`, `open-source`

## src/core/views/faktura/components/sent.status.component.vue

Versandstatus eines Belegs: auf einen Blick, ob und wie der Beleg den Kunden
erreicht hat (E-Mail, WhatsApp, Post, DHL) oder gedruckt wurde. Die Einträge
kommen aus getFakturaData (sent_log: record_links → email_journal /
whatsapp_messages, dhl_shipments, postal_dispatches, status = Ausdrucke).
Ein nur gedruckter Beleg heißt „Gedruckt“ statt „Versendet“.

Bei Aufträgen steht rechts daneben der Rechnungsstatus (invoice_status aus
getFakturaData, SQL-Funktion oe_invoice_status): welche Rechnung ist aus dem
Auftrag entstanden — anklickbar — oder „Noch keine Rechnung“ mit dem Knopf,
sie gleich zu erstellen.

Dazwischen steht bei Verkaufsaufträgen die Bestätigung (Slot confirmation,
order.confirmation.component.vue) — in der Reihenfolge des Ablaufs:
versendet → bestätigt → berechnet.

Alles schlichte Vuetify-Alerts (tonal): grün = erledigt, rot = fehlt noch.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `entries` | Array |  | `() =&gt; []` | sent_log aus getFakturaData: [{channel, sent_at, recipient, subject, status, employee_name}] |
| `autoSendHint` | String |  | `''` | Hinweistext, wenn der Beleg beim Drucken automatisch versendet wird (leer = kein Auto-Versand) |
| `invoiceStatus` | Object |  | `null` | invoice_status aus getFakturaData (nur Aufträge): {state, count, invoices: [{id, number, transdate, amount, paid, storno}]} — null blendet den Block aus |
| `canCreateInvoice` | Boolean |  | `true` | Darf aus diesem Beleg eine Rechnung erstellt werden? (Knopf „Rechnung erstellen“) |
| `withConfirmation` | Boolean |  | `false` | Slot „confirmation“ (Auftragsbestätigung) zwischen Versand und Rechnung anzeigen |

**Events:** `open-invoice`, `create-invoice`

**Slots:** `confirmation`

## src/core/views/faktura/dialogs/create.part.dialog.vue

## src/core/views/faktura/dialogs/edit.part.dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `item` | Object |  | `null` |  |

**Events:** `update:modelValue`, `save`, `save-as-new`

## src/core/views/faktura/dialogs/gutachten.import.dialog.vue

Vorschau eines per KI ausgelesenen Gutachtens (PDF/Foto) vor der Übernahme
in den Auftrag: Fahrzeug, Gutachtendaten, abwählbare Positionen, Summen.

## src/core/views/faktura/dialogs/order.confirm.dialog.vue

Auftrag bestätigen: wie hat der Kunde zugesagt (Telefon, E-Mail, WhatsApp,
vor Ort, Unterschrift, Kundenportal, Sonstiges), wann, und optional eine
Notiz. Kommt der Dialog von einem Vorschlag der KI, sind Kanal und Zeitpunkt
vorbelegt und das Zitat steht dabei. Bestätigt wird der aktuelle Betrag —
die Auftragsmaske meldet später, wenn er steigt.

Der zuletzt gewählte Kanal wird im Browser gemerkt (Vorbelegung beim
nächsten Mal); ohne Speicher gilt Telefon.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `suggestion` | Object |  | `null` | Vorschlag der KI, der übernommen wird (null = von Hand bestätigen) |
| `amount` | [Number,String] |  | `0` | Aktueller Bruttobetrag des Auftrags |
| `subtitle` | String |  | `''` | Auftragsnummer und Kunde für die Kopfzeile |
| `busy` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `submit`

## src/core/views/faktura/dialogs/send.email.dialog.vue

## src/core/views/faktura/dialogs/silverdat.import.dialog.vue

## src/core/views/faktura/dialogs/sms.send.dialog.vue

Beleg per SMS: Text frei änderbar, das PDF geht als Link mit ({link} markiert
die Stelle). Zähler mit SMS-Teilen und Kosten; typografische Zeichen, die eine
SMS verteuern, lassen sich mit einem Klick ersetzen. Der Empfänger öffnet den
Beleg im Browser; der Chat zeigt später, ob der Link geöffnet wurde.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `phoneOptions` | Array |  | `() =&gt; []` | [{ title, value, mobile }] – Mobilnummern zuerst |
| `defaultPhone` | String |  | `''` |  |
| `defaultText` | String |  | `''` |  |
| `attachmentName` | String |  | `''` |  |
| `loading` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `send`

## src/core/views/faktura/dialogs/weroni.review.dialog.vue

Weroni – Rechtsprüfung eines importierten Gutachtens.

Zeigt Entscheidung (Ampel), Prüfpunkte, Ansprüche des Kunden, nächste
Schritte und die von Weroni formulierte Kommunikation an Kunde und
Versicherung – editierbar, mit Versand per E-Mail/WhatsApp und Protokoll.

## src/core/views/faktura/faktura.view.vue

## src/core/views/follow-up/components/follow-up-calendar.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array |  | `() =&gt; []` |  |

**Events:** `edit`, `mark-done`, `mark-undone`, `create`, `date-change`, `create-with-date`

## src/core/views/follow-up/components/follow-up-card.vue

Post-It Style Karte für Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `followUp` | Object | ja |  |  |
| `color` | String |  | `'amber-lighten-5'` |  |
| `done` | Boolean |  | `false` |  |

**Events:** `click`, `done`, `undone`, `delete`

## src/core/views/follow-up/components/follow-up-dialog.vue

Dialog zum Erstellen/Bearbeiten von Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `followUp` | Object |  | `null` |  |
| `employees` | Array |  | `() =&gt; []` |  |
| `contextLink` | Object |  | `null` | Für Context-basierte Verknüpfung (z.B. aus Kundenansicht) |
| `onSave` | Function |  | `null` | @save des Elternteils: als Prop deklariert, damit der Dialog auf dessen Promise warten kann — der Knopf bleibt bis zur Antwort gesperrt (Doppelklick) |

**Events:** `update:modelValue`

## src/core/views/follow-up/components/follow-up-list.vue

Tabellarische Listenansicht für Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array |  | `() =&gt; []` |  |
| `search` | String |  | `''` |  |

**Events:** `edit`, `done`, `undone`, `delete`, `delete-all`

## src/core/views/follow-up/components/follow-up-widget.vue

Kompaktes Dashboard-Widget für Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `maxDisplay` | Number |  | `5` |  |

**Events:** `refresh`

## src/core/views/follow-up/follow-up.view.vue

## src/core/views/hr/hr.hub.vue

## src/core/views/hr/tabs/hr.payroll.tab.vue

## src/core/views/hr/tabs/hr.performance.checks.vue

Personal → Leistung: Plausibilitätskontrolle der erfassten Zeiten.

Zeigt die vom Backend markierten Auffälligkeiten (performance.php):
- day   : Tag mit mehr Ist-Zeit als die Netto-Arbeitszeit aus der Konfiguration
- timer : einzelne Anweisung länger als ein ganzer Arbeitstag (Timer vergessen?)
- high  : mindestens das Dreifache der Vorgabe bzw. des üblichen Werts
- low   : höchstens ein Drittel der Vorgabe bzw. des üblichen Werts

Jeder Auftrag ist ein echter Link auf die Faktura-Ansicht (auch Strg-Klick
bzw. „In neuem Tab öffnen“).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `rows` | Array |  | `() =&gt; []` | Aufbereitete Zeilen aus hr.performance.tab.vue (checkRows) |
| `threshold` | Number |  | `480` | Netto-Arbeitszeit je Tag in Minuten |
| `showMechanic` | Boolean |  | `false` |  |

**Events:** `select`

## src/core/views/hr/tabs/hr.performance.tab.vue

Personal → Leistung (nur mit LxCars): Leistungsdaten der Mechaniker.

Links die Mechaniker mit Kurzverlauf, rechts entweder der Vergleich
aller („Alle") oder die Einzelauswertung. Alle Zahlen kommen mit EINEM
Aufruf für alle Mechaniker, der Wechsel zwischen ihnen lädt nichts nach.

Kennzahlen:
- Leistungsgrad  = Vorgabezeit / Ist-Zeit (über 100 % = schneller als Vorgabe)
- Auslastung     = Ist-Zeit / Regelarbeitszeit (je Mitarbeiter und Wochentag
                   hinterlegt, sonst Nettominuten je Tag aus der Konfiguration;
                   Urlaub und künftige Tage zählen nicht)
- Arbeitszeit    = Regelarbeitszeit · vorgegebene · benötigte Arbeitszeit pro
                   Tag/Woche/Monat/Fahrzeug (hr.performance.worktime.vue)
- Arbeitslohn    = Dienstleistungspositionen der Aufträge, anteilig nach Ist-Minuten

Plausibilität: Tage über der Netto-Arbeitszeit und auffällige Einzelzeiten
(hr.performance.checks.vue). Aufträge sind überall anklickbar.

## src/core/views/hr/tabs/hr.performance.worktime.vue

Personal → Leistung: Arbeitszeit-Auswertung in drei Zahlen.

Regelarbeitszeit (Soll) · vorgegebene Arbeitszeit · benötigte Arbeitszeit,
wahlweise pro Tag, Woche, Monat oder Fahrzeug — in der Teamansicht
zusätzlich pro Mitarbeiter. Die Tageswerte kommen fertig aus der Abfrage
der Leistungsdaten, hier wird nur gruppiert und formatiert.
Pro Fahrzeug gibt es keine Regelarbeitszeit (nur Vorgabe und benötigt).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `days` | Array |  | `() =&gt; []` | Zeilen je Mitarbeiter und Tag: { employee_id, day, soll, planned, actual } (Minuten) |
| `vehicles` | Array |  | `() =&gt; []` | Zeilen je Mitarbeiter und Auftrag: { employee_id, oe_id, day, planned, actual } |
| `orders` | Object |  | `() =&gt; ({` | Kopfdaten der Aufträge: oe_id → { ordnumber, kennzeichen, customer } |
| `names` | Object |  | `null` | Teamansicht: employee_id → Name; schaltet die Gruppierung „Mitarbeiter" frei |
| `period` | String |  | `'month'` | Gewählter Zeitraum der Seite (week \| month \| quarter \| year) für die Vorauswahl |

**Events:** `select`

## src/core/views/hr/tabs/hr.settings.tab.vue

Personalakten: links die Mitarbeiterliste, rechts die Akte des gewählten
Mitarbeiters mit Stammdaten, Gehalt und Dokumenten.

Die häufigen Handgriffe liegen obenauf:
- „Mitarbeiter einstellen" führt in einer Maske zu Akte, Vertrag und
  Unterlagen.
- In der Akte öffnet je Ablagefach ein Knopf (Abmahnung, Kündigung,
  Vertrag, Zeugnis …) sofort die passenden Vorlagen.
- Die Leiste „Anstehend" zeigt, was demnächst Aufmerksamkeit braucht:
  Probezeit, Befristung, Ein- und Austritt, Geburtstag, Jubiläum.

Der ganze Reiter verlangt das Recht Personalverwaltung („hr_management",
Backend prüft dasselbe); der Hub blendet ihn ohne das Recht aus.

## src/core/views/hr/tabs/hr.tax.tab.vue

## src/core/views/hr/tabs/hr.vacation.tab.vue

## src/core/views/hr/tabs/personnel/hr.personnel.documents.vue

Personalakte eines Mitarbeiters: Dokumente hochladen (Einkommensteuer-
nachweise, Verträge, Krankmeldungen …), ansehen, umsortieren, löschen.
Erzeugte Schreiben (Abmahnung, Kündigung …) landen ebenfalls hier.
Ablagefächer kommen aus der Datenbank (hr_document_categories).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `employee_id` | Number | ja |  |  |
| `documents` | Array |  | `() =&gt; []` |  |
| `categories` | Array |  | `() =&gt; []` |  |

**Events:** `changed`, `letter`

## src/core/views/hr/tabs/personnel/hr.personnel.hire.dialog.vue

Mitarbeiter einstellen — in einer Minute:

1. Eine Maske mit den Angaben, die Vertrag und Lohnbüro brauchen. Was im
   Betrieb üblich ist (Wochenstunden, Urlaubstage, nächste
   Personalnummer), ist vorbelegt; die Beschäftigungsart stellt die
   übrigen Vorgaben passend ein.
2. Unterlagen: Arbeitsvertrag und weitere Schreiben sind aus diesen
   Angaben bereits fertig. Ein Klick legt alles in der Personalakte ab und
   öffnet ein einziges PDF zum Drucken.

Alles Weitere (Steuer-ID, Krankenkasse, Bankverbindung) trägt der
Mitarbeiter in den mitgedruckten Personalfragebogen ein.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `employees` | Array |  | `() =&gt; []` |  |
| `templates` | Array |  | `() =&gt; []` |  |
| `categories` | Array |  | `() =&gt; []` |  |
| `suggest` | Object |  | `() =&gt; ({` | Vorschlagswerte aus getPersonnelOverview: nächste Personalnummer, übliche Werte |

**Events:** `update:modelValue`, `hired`

## src/core/views/hr/tabs/personnel/hr.personnel.letter.dialog.vue

Personalschreiben erstellen — in zwei Schritten:

1. Vorlage wählen: Suchfeld und Ablagefächer als Filter, jede Vorlage mit
   einem Satz Beschreibung. Wird der Dialog aus einem Schnellknopf der
   Akte geöffnet (Abmahnung, Kündigung …), ist das Fach vorgewählt.
2. Ausfüllen: links die wenigen Eingabefelder der Vorlage, rechts sofort
   der fertige Text. Stammdaten (Name, Eintritt, Vergütung,
   Kündigungsfrist) sind bereits eingesetzt. „Ablegen und drucken"
   erzeugt das PDF und legt es in die Personalakte.

Wer am Wortlaut feilen will, schaltet auf „Text bearbeiten" um; dann gilt
der Text im Editor.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `employee` | Object |  | `null` |  |
| `templates` | Array |  | `() =&gt; []` |  |
| `categories` | Array |  | `() =&gt; []` |  |
| `category_key` | String |  | `null` | Vorgewähltes Ablagefach (Schnellknopf der Akte) |
| `preset` | Object |  | `null` | Vorlage ohne Auswahlschritt (Einstellungsassistent) |
| `quiet` | Boolean |  | `false` | Nach dem Ablegen kein PDF öffnen (der Aufrufer druckt gesammelt) |

**Events:** `update:modelValue`, `saved`, `data-changed`

## src/core/views/hr/tabs/personnel/hr.personnel.questionnaire.vue

Stammdaten eines Mitarbeiters (Personalfragebogen): alles, was
Lohnabrechnung, Verträge und Schreiben brauchen. Die Feldliste (Abschnitte,
Feldtyp, Auswahlwerte) steht einmal im Skript; das Formular wird daraus
aufgebaut. Gespeichert wird der ganze Bogen. Angaben, die noch fehlen
(missing), sind markiert.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `employee_id` | Number | ja |  |  |
| `data` | Object |  | `() =&gt; ({` |  |
| `missing` | Array |  | `() =&gt; []` | Schlüssel der Angaben, die für Lohnabrechnung und Schreiben noch fehlen |

**Events:** `saved`

## src/core/views/hr/tabs/personnel/hr.personnel.salary.vue

Gehaltseinstellungen eines Mitarbeiters: Brutto, Steuerklasse und die
Sozialversicherungssätze (Arbeitnehmer- und Arbeitgeberanteil).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `salary` | Object | ja |  |  |

## src/core/views/hr/tabs/personnel/hr.personnel.staff.dialog.vue

Wer ist Mitarbeiter?

Nicht jedes Benutzerkonto gehört zu einem Menschen mit Arbeitsvertrag: die
Wandanzeige in der Werkstatt, ein Tablet, ein Schnittstellen-Benutzer. Hier
wird je Konto gewählt, ob es als Mitarbeiter geführt wird. Ausgenommene
Konten erscheinen weder in den Personalakten noch in Lohn und Urlaub; ihre
Anmeldung und ihre Daten bleiben unberührt. Jeder Schalter speichert sofort.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `accounts` | Array |  | `() =&gt; []` | Zeilen aus getPersonnelOverview.accounts: { employee_id, name, login, is_staff, has_data } |

**Events:** `update:modelValue`, `changed`

## src/core/views/hr/tabs/personnel/hr.personnel.templates.dialog.vue

Vorlagen für Personalschreiben pflegen.

Eine Vorlage besteht aus
- dem Text mit Bausteinen: Stammdaten (Anrede, Name, Eintrittsdatum,
  Vergütung …) setzt das Programm beim Erstellen eines Schreibens ein;
- Eingabefeldern: was bei jedem Schreiben neu gefragt wird (Datum des
  Vorfalls, Beendigungsdatum, Betrag …). Ein Eingabefeld steht ebenfalls
  als Baustein im Text.

Mitgelieferte Vorlagen lassen sich anpassen — das Original bleibt erhalten
und kommt mit „Original wiederherstellen" zurück. Eigene Vorlagen kommen
dazu, am schnellsten als Kopie einer vorhandenen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `templates` | Array |  | `() =&gt; []` |  |
| `categories` | Array |  | `() =&gt; []` |  |

**Events:** `update:modelValue`, `changed`

## src/core/views/letters/letter.edit.view.vue

Briefeditor: neuer Brief (an den aktuellen Kunden, an einen gesuchten
Empfänger oder als Kopie eines Briefs) oder vorhandener Brief.

Links der Empfänger mit Adresse, Ansprechperson, Datum, Ihr Zeichen und
Unterzeichner; rechts Textbaustein, Betreff, Anrede (vorgeschlagen aus
Ansprechperson/Kunde) und der Text. Darunter das Versandprotokoll.
Aktionen: speichern, PDF, E-Mail, Post, Kopie, löschen. Vor E-Mail- und
Postversand wird automatisch gespeichert.

Vorschau (zuschaltbar): der Brief so, wie er gedruckt wird — als
Seitenbilder aus der Druckvorlage, kurz nach jeder Änderung neu gesetzt.
Strg+S speichert sofort, Strg+P öffnet das PDF.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [String,Number] |  | `null` |  |

## src/core/views/letters/letters.view.vue

Briefliste (Kontakt → Briefe): alle Briefe an Kunden und Lieferanten mit
Volltextsuche, Filtern nach Empfängerart, Versandstatus und Zeitraum.
Ein Klick auf die Zeile öffnet den Brief im Editor.

## src/core/views/login/login.view.vue

## src/core/views/mailings/components/channel-icons.vue

Kleine Symbole je Empfänger: Telegram, WhatsApp, E-Mail, bei eingerichtetem
Postdienst auch Brief — kräftig,
wenn der Weg offen steht, blass, wenn nicht. WhatsApp unterscheidet das
kostenlose offene Fenster (grün) von „nur per Vorlage“ (orange).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `recipient` | Object | ja |  |  |
| `settings` | Object |  | `() =&gt; ({` |  |
| `config` | Object |  | `() =&gt; ({` |  |
| `detailed` | Boolean |  | `false` |  |

## src/core/views/mailings/components/mailing-recipients.vue

Empfängerliste eines Rundschreibens (oder eines Verteilers).

Oben die Wege, Empfänger hereinzuholen: Suche (Kunde/Lieferant), Vorschlag
nach Kundentyp/Umsatz/Ort/Kanal, die Liste als Verteiler sichern. Darunter
die gespeicherten Verteiler als An/Aus-Chips: angeschaltet = seine Mitglieder
sind in der Liste (Herkunft list:&lt;id&gt;), ausgeschaltet = wieder draußen.
Dynamische Verteiler (gespeicherte Vorschlagskriterien) frischen sich beim
Anschalten und beim Versandstart selbst auf. Darunter die Tabelle mit den
erreichbaren Kanälen je Empfänger und dem geplanten Kanal (vor dem Start)
bzw. dem Versandstatus (danach). Läuft der Versand, ist die Liste eingefroren
und sagt das auch – mit dem Knopf zum Pausieren.
Die Zahl der Empfänger ist auf `max` begrenzt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Array |  | `() =&gt; []` |  |
| `readonly` | Boolean |  | `false` |  |
| `showStatus` | Boolean |  | `false` |  |
| `initialFilter` | String |  | `''` |  |
| `settings` | Object |  | `() =&gt; ({ channels: []` | Vorbelegung aus der Übersicht (Kanal oder Status) |
| `config` | Object |  | `() =&gt; ({` |  |
| `lists` | Array |  | `() =&gt; []` |  |
| `businesses` | Array |  | `() =&gt; []` |  |
| `max` | Number |  | `300` |  |
| `listIds` | Array |  | `() =&gt; []` | Gewählte Verteiler (ids) – v-model:list-ids |
| `status` | String |  | `'draft'` | Status des Rundschreibens (für den Eingefroren-Hinweis) |

**Events:** `update:modelValue`, `update:listIds`, `lists-changed`, `pause`, `copy`

## src/core/views/mailings/mailing.edit.view.vue

Rundschreiben bearbeiten: Nachricht, Versandregeln und Empfänger.

Links die Nachricht (Titel, Betreff für E-Mail, Text mit Bausteinen,
optional gestaltete E-Mail) mit Vorschau für einen echten Empfänger; rechts
die Versandregeln: Kanäle in Reihenfolge, WhatsApp-Vorlage für Empfänger
ohne kostenloses Fenster, Etappen und Zeitfenster, dazu die Planung
(wer bekommt die Nachricht worüber, was kostet es). Unten die Empfänger.

Gespeichert wird automatisch (1,5 s nach der letzten Änderung), solange
das Rundschreiben nicht läuft. Während des Versands zeigt die Seite den
Fortschritt und stößt fällige Etappen selbst an.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [String,Number] |  | `null` |  |

## src/core/views/mailings/mailings.view.vue

Rundschreiben (Kontakt → Rundschreiben): Übersicht aller Rundschreiben mit
Fortschritt und Status sowie die Verteiler (gespeicherte Empfängerlisten).

Solange ein Rundschreiben läuft, stößt die offene Seite fällige Etappen
selbst an — der Versand hängt nicht am Cron, der Cron sorgt nur dafür,
dass es auch ohne offenen Browser weitergeht.

## src/core/views/notfound/notfound.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [String,Number] |  | `null` |  |

## src/core/views/order-search/order-search.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `message` | Object |  | `() =&gt; ({ title: ''` |  |
| `messages` | Array |  | `() =&gt; []` |  |

## src/core/views/recurring-invoices/components/recurring.config.dialog.vue

Einrichtung einer wiederkehrenden Abrechnung zu einem Auftrag.

Links die Einstellungen in der Reihenfolge, in der man darüber nachdenkt:
Wie oft, wie lange, wieviel, welche Positionen, wie zugestellt. Rechts die
Vorschau, die bei jeder Änderung aus der Datenbank neu rechnet — mit genau
den Funktionen, die später auch die Rechnungen erzeugen. Was in der
Vorschau steht, wird so berechnet. Ein Satz oben fasst die Einstellung
zusammen; wer ihn liest und nickt, kann speichern.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `oeId` | Number |  | `null` |  |

**Events:** `update:modelValue`, `saved`, `deleted`

## src/core/views/recurring-invoices/recurring.invoices.view.vue

Wiederkehrende Rechnungen — Abos, Mieten, Wartungsverträge.

Drei Fragen, drei Reiter: Was ist jetzt zu berechnen (Fällig), was läuft
(Abrechnungen), was kommt (Vorschau). Die Kennzahlen oben beantworten die
Frage nach dem wiederkehrenden Umsatz auf einen Blick. Fällige Rechnungen
sind vorausgewählt; ein Klick erzeugt, bucht und verschickt sie. Was die
Mahnsperre anhält, bleibt sichtbar und wird bewusst freigegeben.

## src/core/views/search/components/contacts-search-form.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`

## src/core/views/search/components/customer-vendor-search-form.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Object | ja |  |  |
| `typeFilter` | String | ja |  |  |
| `showAdditionalCriteria` | Boolean | ja |  |  |

**Events:** `update:modelValue`, `update:showAdditionalCriteria`

## src/core/views/search/components/document-period-nav.component.vue

Monatsnavigation für die Belegsuche: Vormonat/Folgemonat blättern,
Monat aus einem Raster wählen, "Dieser Monat" und "Alle" als Schnellzugriff.
modelValue: { year, month } (month 1-12) oder null = kein Zeitraum.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Object |  | `null` | { year, month } oder null |

**Events:** `update:modelValue`, `clear`

## src/core/views/search/components/document-search-form.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Object |  | `() =&gt; ({` |  |
| `documentType` | String | ja |  |  |

**Events:** `update:modelValue`

**Slots:** `period`

## src/core/views/search/components/search-filters.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `typeFilter` | String | ja |  |  |
| `useSqlQuery` | Boolean | ja |  |  |
| `sqlQuery` | String | ja |  |  |

**Events:** `update:typeFilter`, `update:useSqlQuery`, `update:sqlQuery`, `search`

**Slots:** `default`, `sql-actions`

## src/core/views/search/components/search-results-table.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `searchResults` | Array |  | `() =&gt; []` |  |
| `totalResults` | Number |  | `0` |  |
| `itemsPerPage` | Number |  | `10` |  |
| `page` | Number |  | `1` |  |
| `loading` | Boolean |  | `false` |  |
| `loadedDataType` | String | ja |  |  |
| `selected` | Array |  | `() =&gt; []` |  |

**Events:** `update:selected`, `update:options`, `row-click`, `refresh`, `open-brevo-dialog`

## src/core/views/search/dialogs/brevo-marketing-mail.dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `data` | Object | ja |  |  |

**Events:** `submit`, `close`

## src/core/views/search/dialogs/save-query.dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean | ja |  |  |
| `query` | String | ja |  |  |
| `typeFilter` | String | ja |  |  |

**Events:** `update:modelValue`, `saved`

## src/core/views/search/dialogs/saved-queries.dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean | ja |  |  |
| `typeFilter` | String | ja |  |  |

**Events:** `update:modelValue`, `select-query`

## src/core/views/search/dialogs/send-whatsapp.dialog.vue

WhatsApp-Versand eines PDF mit genehmigter Vorlage (Meta Business API).
Lädt die Vorlagen selbst, wählt die Faktura-Vorlage aus der Config vor,
belegt die Platzhalter {{1}} Anrede, {{2}} Beleg, {{3}} Betrag und zeigt
die fertige Nachricht als Vorschau. Handynummern stehen in der Auswahl vorn.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `initialPhone` | String |  | `''` | Hauptnummer des Kunden |
| `phoneList` | Array |  | `() =&gt; []` | Weitere Nummern: Strings oder {number, label} |
| `attachmentName` | String |  | `''` | Dateiname des Anhangs (Anzeige) |
| `salutation` | String |  | `''` | Vorbelegung {{1}}: Anrede + Name |
| `docRef` | String |  | `''` | Vorbelegung {{2}}: z. B. "Ihre Rechnung Nr. 123" |
| `amount` | String |  | `''` | Vorbelegung {{3}}: formatierter Betrag |
| `sending` | Boolean |  | `false` | Versand läuft (vom Aufrufer gesteuert) |

**Events:** `update:modelValue`, `send`, `cancel`

## src/core/views/search/dialogs/sql-help.dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean | ja |  |  |
| `typeFilter` | String | ja |  |  |

**Events:** `update:modelValue`

## src/core/views/search/search.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `message` | Object |  | `() =&gt; ({ title: ''` |  |
| `messages` | Array |  | `() =&gt; []` |  |
| `crmView` | Boolean |  | `false` |  |

## src/core/views/setup/setup.view.vue

Setup-Assistent: richtet OSERP ohne k9o ein.
  1. Datenbankserver prüfen (Server wird untersucht: Rechte, vorhandene Datenbanken)
  2. Auth-Datenbank: neu anlegen oder vorhandene (k9o) übernehmen
  3. Administrator anlegen bzw. vorhandenen Benutzer bestimmen
  4. Erste Firma mit Kontenrahmen anlegen (optional)
  5. Zusammenfassung, Installation, Weiter zur Anmeldung
Backend: backend/api/setup/setup.php (probe, install)

## src/core/views/sms/sms.view.vue

Kontakt → SMS: alle SMS-Gespräche (ein- und ausgehend, auch Ausweich-SMS statt
WhatsApp und Belege aus der Faktura) und neue SMS an Kunden oder freie Nummern.
?phone=&lt;nummer&gt;&cv=&lt;id&gt; öffnet direkt das Gespräch (Telefonknöpfe).

## src/core/views/startup/startup.view.vue

## src/core/views/system-settings/system-settings.view.vue

Systemeinstellungen: die settings.ini dieser Installation bearbeiten.
Nur für Systemadministratoren — die Route verlangt requiresAdmin, das
Backend prüft requireSystemAdmin().

Das Formular entsteht aus dem Schema, das das Backend mitliefert
(systemSettingsSchema): Abschnitte, Schlüssel, Arten. Eine eigene Liste
führt die Ansicht nicht. Beschriftet ist jedes Feld mit seinem Schlüssel
aus der Datei; die Beschreibung erscheint am i-Symbol.

Gespeichert wird nicht automatisch, sondern nach einer Rückfrage mit allen
Änderungen: ein falscher Datenbankzugang sperrt alle aus.

## src/core/views/tafel/tafel.view.vue

Tafel-Verwaltung (PC-Variante der Anschlagtafel).
Hinzufuegen, Loeschen und Umsortieren (Drag & Drop) von Notizen direkt vom PC —
bisher ging das nur per Telegram-Sprachnachricht. Nutzt dieselbe Datenquelle
(voice_notes) und denselben SSE-Kanal (voicenote_change) wie die Anschlagtafel
auf dem TV. Ein hier hinzugefuegter Eintrag erscheint live auf dem TV, ein hier
geloeschter verschwindet dort, und die Reihenfolge wird auf dem TV live uebernommen.

## src/core/views/tasks/components/tasks-calendar.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array |  | `() =&gt; []` |  |

**Events:** `edit`, `mark-done`, `mark-undone`, `create`, `date-change`

## src/core/views/tasks/components/tasks-card.vue

Post-It Style Karte für Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `task` | Object | ja |  |  |
| `color` | String |  | `'amber-lighten-5'` |  |
| `done` | Boolean |  | `false` |  |

**Events:** `click`, `done`, `undone`, `delete`

## src/core/views/tasks/components/tasks-dialog.vue

Dialog zum Erstellen/Bearbeiten von Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `task` | Object |  | `null` |  |
| `employees` | Array |  | `() =&gt; []` |  |
| `contextLink` | Object |  | `null` | Für Context-basierte Verknüpfung (z.B. aus Kundenansicht) |

**Events:** `update:modelValue`, `save`

## src/core/views/tasks/components/tasks-list.vue

Tabellarische Listenansicht für Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array |  | `() =&gt; []` |  |
| `search` | String |  | `''` |  |

**Events:** `edit`, `done`, `undone`, `delete`

**Slots:** `default`

## src/core/views/tasks/components/tasks-widget.vue

Kompaktes Dashboard-Widget für Wiedervorlagen

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `maxDisplay` | Number |  | `5` |  |

**Events:** `refresh`

## src/core/views/tasks/tasks.view.vue

## src/core/views/telegram/telegram.view.vue

Kontakt → Telegram: alle Chats mit dem Firmen-Bot (Kunden, Lieferanten und
noch unbekannte Absender) und die Antworten. Unbekannte Chats lassen sich
einem Kunden zuordnen – danach stehen sie in seiner Kontakthistorie.
?chat=&lt;id&gt; öffnet direkt einen Chat (Info-Leiste).

## src/core/views/template-designer/components/designer-block.vue

Darstellung eines frei platzierten Bausteins auf der Seite — mit
Beispielwerten statt Platzhaltern, in der Schriftgröße und Ausrichtung,
die später auch im PDF gelten. Keine Interaktion: Ziehen, Auswahl und
Griffe liegen im Canvas.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `block` | Object | ja |  |  |
| `page` | Object | ja |  |  |
| `sample` | Object |  | `null` |  |
| `scale` | Number | ja |  |  |
| `imageUrl` | String |  | `''` |  |

## src/core/views/template-designer/components/designer-body.vue

Der Fließbereich auf der Seite: Betreff, Texte, Positionstabelle, Summen,
Unterschrift — in der Reihenfolge, in der sie später gedruckt werden.
Abschnitte lassen sich anklicken (Eigenschaften rechts) und mit der Maus
umsortieren. Gezeigt werden Beispielwerte des gewählten Belegs.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `sections` | Array | ja |  |  |
| `page` | Object | ja |  |  |
| `sample` | Object |  | `null` |  |
| `scale` | Number | ja |  |  |
| `selectedId` | String |  | `null` |  |

**Events:** `select`, `reorder`, `detach`

## src/core/views/template-designer/components/designer-canvas.vue

Die Seite im Maßstab: Bausteine lassen sich mit der Maus verschieben und
an acht Griffen in der Größe ändern, der Fließbereich an seinen Kanten.
Beim Ziehen rasten Kanten an Rändern, Nachbarbausteinen und den
DIN-5008-Marken ein (Hilfslinien erscheinen); Alt gedrückt = frei.

Der Canvas ändert Position und Größe direkt im Design (die Objekte gehören
der Ansicht) und meldet jeden abgeschlossenen Zug mit 'commit' — so landet
ein Zug als ein Schritt im Verlauf. Alles andere (Inhalt, Eigenschaften)
geschieht im Eigenschaften-Bereich.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `design` | Object | ja |  |  |
| `sample` | Object |  | `null` |  |
| `scale` | Number |  | `3` |  |
| `selectedId` | String |  | `null` |  |
| `pageView` | String |  | `'first'` |  |
| `showGrid` | Boolean |  | `true` | 'first' \| 'following' |
| `showDin` | Boolean |  | `false` |  |
| `gridStep` | Number |  | `1` |  |
| `imageUrls` | Object |  | `() =&gt; ({` |  |

**Events:** `select`, `commit`, `edit`, `drop`, `reorder`, `detach`

## src/core/views/template-designer/components/designer-code.vue

Quelltext-Editor für LaTeX-Vorlagen (CodeMirror 6): Zeilennummern,
Hervorhebung von Befehlen, Kommentaren und kivitendo-Platzhaltern
&lt;%feld%&gt;, Suchen/Ersetzen, Rückgängig. Der Inhalt läuft über v-model;
'save' meldet Strg+S nach oben.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | String |  | `''` |  |
| `readonly` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `save`, `cursor`

## src/core/views/template-designer/components/designer-inspector.vue

Rechte Spalte: Eigenschaften der Auswahl. Ohne Auswahl die Seite (Ränder,
Schrift, Farben, Marken, Hintergrund), sonst der Baustein oder Abschnitt.
Texte bekommen ein Feld-Menü mit Beispielwerten und Vorschläge aus der
Firmenkonfiguration — ein Klick fügt den Wert an der Cursorposition ein.

Die Komponente ändert die übergebenen Objekte direkt und meldet jede
abgeschlossene Eingabe mit 'commit' an den Verlauf.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `design` | Object | ja |  |  |
| `selected` | String |  | `null` |  |
| `fieldGroups` | Array |  | `() =&gt; []` | null = Seite, 'body', Baustein-ID oder Abschnitts-ID |
| `suggestions` | Array |  | `() =&gt; []` |  |
| `images` | Array |  | `() =&gt; []` |  |
| `sample` | Object |  | `null` |  |

**Events:** `commit`, `delete`, `duplicate`, `move-section`, `reorder`, `select`, `to-block`, `to-section`

## src/core/views/template-designer/components/designer-palette.vue

Linke Spalte: Bausteine, Abschnitte des Fließbereichs, Felder des Belegs
und Bilder des Vorlagensatzes. Ein Klick legt den Baustein an einer
sinnvollen Stelle an, Ziehen auf die Seite platziert ihn dort. Felder
lassen sich in den gerade bearbeiteten Text einfügen oder als neuen
Textbaustein auf die Seite ziehen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array | ja |  |  |
| `sections` | Array | ja |  | paletteItems() |
| `fieldGroups` | Array | ja |  | sectionTemplates() |
| `sample` | Object |  | `null` | fieldCatalog() |
| `images` | Array |  | `() =&gt; []` |  |
| `imageUrls` | Object |  | `() =&gt; ({` |  |
| `writable` | Boolean |  | `false` |  |
| `uploading` | Boolean |  | `false` |  |
| `hasCompanyLogo` | Boolean |  | `false` |  |

**Events:** `add-block`, `add-section`, `insert-field`, `add-image`, `upload`, `use-company-logo`

## src/core/views/template-designer/components/designer-source.vue

Quelltext-Modus: vorhandene Vorlagendateien (.tex/.sty) des Satzes direkt
bearbeiten — Belegvorlagen, Firmendaten (ident.tex, euro_account.tex),
Einstellungen (insettings.tex), Sprachdateien.

Links die Dateien nach Art, in der Mitte der Editor mit PDF-Vorschau,
rechts ein Formular mit den \newcommand-Werten der Datei (Firma, Straße,
IBAN …) samt Vorschlägen aus der Firmenkonfiguration — Firmendaten lassen
sich so pflegen, ohne LaTeX zu lesen. Jede Speicherung sichert den alten
Stand als .bak-&lt;Zeit&gt;.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `templateSet` | String | ja |  |  |
| `writable` | Boolean |  | `false` |  |
| `docTypes` | Array |  | `() =&gt; []` |  |
| `docType` | String |  | `'invoice'` |  |
| `suggestions` | Object |  | `() =&gt; ({` |  |
| `documentId` | Number |  | `null` | companySuggestions() |
| `initialPath` | String |  | `''` |  |

**Events:** `dirty`, `files`

## src/core/views/template-designer/template-designer.view.vue

Vorlageneditor: Druckvorlagen (Rechnung, Angebot, Auftrag, Lieferschein …)
per Drag & Drop gestalten — nur für Systemadministratoren.

Links die Palette (Bausteine, Abschnitte, Felder mit Beispielwerten,
Bilder), in der Mitte die Seite im Maßstab, rechts die Eigenschaften der
Auswahl. Das Design ist JSON und wird im Backend versioniert gespeichert;
beim Speichern entsteht daraus die .tex-Datei im Vorlagensatz, die der
Druck wie jede andere Vorlage verwendet. Die PDF-Vorschau rendert das
aktuelle (auch ungespeicherte) Design mit einem echten Beleg.

Firmendaten (Adresse, Steuernummer, Bank …) kommen aus dem Store und
werden als Vorschläge angeboten; Felder und Beispielwerte liefert das
Backend aus derselben Druckdatenstrecke, die auch das PDF füllt.

## src/core/views/update/update.view.vue

## src/core/views/user-config/components/signature.field.vue

Eigene Unterschrift für Briefe: hochladen (Datei, Strg+V oder
Hineinziehen) oder mit Maus, Finger bzw. Stift zeichnen. Ein Foto oder
Scan vom Blatt wird freigestellt (heller Hintergrund → durchsichtig) und
auf die Schrift zugeschnitten. Gespeichert wird sofort; die Vorschau zeigt
die Unterschrift so, wie sie im Brief über der Linie steht.

## src/core/views/user-config/components/theme.field.vue

Farbschema und Modus des Benutzers. Speichert sofort über den Store
(employee_config_oserp: theme_palette, theme_mode); useUserPrefs
wendet die Änderung live an.

## src/core/views/user-config/user-config.view.vue

## src/core/views/wall-display/wall-display.view.vue

## src/core/views/whatsapp/whatsapp.view.vue

## src/core/views/wiki/wiki.categories.view.vue

## src/core/views/wiki/wiki.edit.view.vue

## src/core/views/wiki/wiki.list.view.vue

## src/core/views/wiki/wiki.read.view.vue
