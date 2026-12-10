<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-lxcars

41 Dateien, 24 mit Beschreibung (59 %).

| Datei | Beschreibung |
|---|---|
| [`diag-portal-buttons.vue`](#srcfeatureslxcarscomponentsdiag-portal-buttonsvue) | Fahrzeug an die Werkstatt-Portale übergeben: AAG-Online, HGS-Data und die |
| [`instructions.section.card.vue`](#srcfeatureslxcarscomponentsinstructionssectioncardvue) | – |
| [`maengel.section.card.vue`](#srcfeatureslxcarscomponentsmaengelsectioncardvue) | – |
| [`maintenance-due-button.vue`](#srcfeatureslxcarscomponentsmaintenance-due-buttonvue) | src/features/lxcars/components/maintenance-due-button.vue |
| [`maintenance.section.card.vue`](#srcfeatureslxcarscomponentsmaintenancesectioncardvue) | – |
| [`order-images.camera.dialog.vue`](#srcfeatureslxcarscomponentsorder-imagescameradialogvue) | Kamera für Bilder am Auftrag (docs/features/lxcars.md → Bilder und Videos am Auftrag) |
| [`order-images.editor.dialog.vue`](#srcfeatureslxcarscomponentsorder-imageseditordialogvue) | Bild am Auftrag markieren (docs/features/lxcars.md → Bilder und Videos am Auftrag) |
| [`order-images.section.card.vue`](#srcfeatureslxcarscomponentsorder-imagessectioncardvue) | Bilder und Videos am Auftrag (docs/features/lxcars.md → Bilder und Videos am Auftrag) |
| [`order-images.send.dialog.vue`](#srcfeatureslxcarscomponentsorder-imagessenddialogvue) | Bilder und Videos eines Auftrags an den Kunden senden |
| [`parts-requests.section.card.vue`](#srcfeatureslxcarscomponentsparts-requestssectioncardvue) | – |
| [`scan-inbox-status.component.vue`](#srcfeatureslxcarscomponentsscan-inbox-statuscomponentvue) | Statusblock „Eingangsverzeichnis für Fahrzeugscheine“ (Firmenkonfiguration → LxCars). |
| [`special-tools.section.card.vue`](#srcfeatureslxcarscomponentsspecial-toolssectioncardvue) | Karte "Spezialwerkzeug" in der Fahrzeugansicht und im Werkstattauftrag: |
| [`suggest-positions-dialog.vue`](#srcfeatureslxcarscomponentssuggest-positions-dialogvue) | – |
| [`car.edit.view.vue`](#srcfeatureslxcarsviewscarcareditviewvue) | – |
| [`car.scan.view.vue`](#srcfeatureslxcarsviewscarcarscanviewvue) | – |
| [`carreg.view.vue`](#srcfeatureslxcarsviewscarcarregviewvue) | – |
| [`car-chat.card.vue`](#srcfeatureslxcarsviewscarcomponentscar-chatcardvue) | – |
| [`car-files.dialog.vue`](#srcfeatureslxcarsviewscarcomponentscar-filesdialogvue) | – |
| [`car-sell.dialog.vue`](#srcfeatureslxcarsviewscarcomponentscar-selldialogvue) | – |
| [`rotes-heft.dialog.vue`](#srcfeatureslxcarsviewscarcomponentsrotes-heftdialogvue) | – |
| [`send-email.dialog.vue`](#srcfeatureslxcarsviewscarcomponentssend-emaildialogvue) | – |
| [`gutmann.view.vue`](#srcfeatureslxcarsviewsgutmanngutmannviewvue) | Hella Gutmann mega macs X als Seite in LxCars (docs/features/gutmann.md). |
| [`hu-serienbrief.view.vue`](#srcfeatureslxcarsviewshu-serienbriefhu-serienbriefviewvue) | – |
| [`mechanic-order.view.vue`](#srcfeatureslxcarsviewsmechanicmechanic-orderviewvue) | – |
| [`mechanic.view.vue`](#srcfeatureslxcarsviewsmechanicmechanicviewvue) | – |
| [`planner-absence-dialog.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-absence-dialogvue) | Abwesenheit eines Mechanikers eintragen: Krankheit, Schulung, Berufsschule … |
| [`planner-block-dialog.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-block-dialogvue) | Planungsblock anlegen oder bearbeiten: Auftrag, Mechaniker, Tag, Beginn und |
| [`planner-changes.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-changesvue) | Änderungsprotokoll eines Mechanikers im Werkstattplaner: wer hat wann eine |
| [`planner-load.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-loadvue) | Auslastungsanzeige des Werkstattplaners: Balken in Ampelfarbe, dazu |
| [`planner-month-grid.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-month-gridvue) | Monatsübersicht des Werkstattplaners für die langfristige Vorausplanung: |
| [`planner-open-list.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-open-listvue) | Offene Planungsliste: offene Werkstattaufträge, die noch nicht (oder noch |
| [`planner-report.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-reportvue) | Auswertung des Werkstattplaners für den sichtbaren Zeitraum: |
| [`planner-schedule-dialog.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-schedule-dialogvue) | Arbeitszeiten je Mechaniker: für jeden Wochentag Firmenstandard, eigene |
| [`planner-time-grid.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-time-gridvue) | Zeitraster des Werkstattplaners: die Zeit läuft senkrecht, jede Spalte ist |
| [`planner-week-board.vue`](#srcfeatureslxcarsviewsplannercomponentsplanner-week-boardvue) | Wochenübersicht des Werkstattplaners: eine Zeile je Mechaniker, eine Spalte |
| [`planner.view.vue`](#srcfeatureslxcarsviewsplannerplannerviewvue) | Werkstattplaner (LxCars, Schalter feature_werkstattplaner). |
| [`reports.view.vue`](#srcfeatureslxcarsviewsreportsreportsviewvue) | – |
| [`criteria-chips.vue`](#srcfeatureslxcarsviewsspecial-toolscomponentscriteria-chipsvue) | Zeigt die Kriterien einer Zuordnungsregel als Chips: Listen (Hersteller, |
| [`special-tool-rule.dialog.vue`](#srcfeatureslxcarsviewsspecial-toolscomponentsspecial-tool-ruledialogvue) | Regel-Editor mit Live-Vorschau: Während der Benutzer Kriterien setzt, |
| [`special-tool.dialog.vue`](#srcfeatureslxcarsviewsspecial-toolscomponentsspecial-tooldialogvue) | Werkzeug anlegen, bearbeiten und zuordnen — alles in einem Dialog mit drei |
| [`special-tools.view.vue`](#srcfeatureslxcarsviewsspecial-toolsspecial-toolsviewvue) | Spezialwerkzeug-Übersicht unter Lager. Jedes Werkzeug zeigt sofort, zu wie |

## src/features/lxcars/components/diag-portal-buttons.vue

Fahrzeug an die Werkstatt-Portale übergeben: AAG-Online, HGS-Data und die
Gutmann-Diagnose (mega macs). Ein Baustein für Fahrzeugmaske, Auftrag und
Mechaniker-Auftrag, damit die Knöpfe überall gleich aussehen (Wiedererkennung).
Die Logik dahinter liefert useDiagPortals.js bzw. die Fahrzeugmaske selbst.

## src/features/lxcars/components/instructions.section.card.vue

## src/features/lxcars/components/maengel.section.card.vue

## src/features/lxcars/components/maintenance-due-button.vue

src/features/lxcars/components/maintenance-due-button.vue
    Chip „fällig“ am Wartungsfeld (Auftrag, Werkstatt-Modus, Fahrzeug).
    Rot „fällig“ = Termin/km erreicht (nicht klickbar) oder von Hand markiert (Haken),
    Gelb „bald fällig“, umrandet mit leerem Kästchen = nichts anliegend.
    Klick setzt/entfernt die Hand-Markierung; ein automatisch erreichter Termin
    erlischt erst mit dem neuen Termin bzw. km-Stand (Wartung erledigt).

## src/features/lxcars/components/maintenance.section.card.vue

## src/features/lxcars/components/order-images.camera.dialog.vue

Kamera für Bilder am Auftrag (docs/features/lxcars.md → Bilder und Videos am Auftrag)

Zeigt das Kamerabild direkt in der Anwendung (getUserMedia). Der Dialog
bleibt nach dem Auslösen offen, so lassen sich mehrere Fotos hintereinander
aufnehmen, ohne jedes Mal die Kamera-App des Geräts zu öffnen und das Foto
dort zu bestätigen. Jedes Foto geht sofort per „shot“ an die Bilderkarte,
die es im Hintergrund hochlädt.

Der Umschalter Foto | Video wechselt in die Videoaufnahme (MediaRecorder):
Der Auslöser wird zum Aufnahmeknopf, eine Uhr zeigt die Länge, Stopp
beendet den Clip und gibt ihn wie ein Foto per „shot“ an die Karte. Auch
hier bleibt die Kamera offen für den nächsten Clip. Das Mikrofon wird erst
im Videomodus angefragt; verweigert der Benutzer es, läuft die Aufnahme
ohne Ton.

Lässt sich die Kamera nicht öffnen (Zugriff verweigert, kein Gerät), bietet
der Dialog den bisherigen Weg über die Kamera-App an („fallback“).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `initialMode` | String |  | `'photo'` | Modus beim Öffnen: photo \| video |

**Events:** `update:modelValue`, `shot`, `fallback`

## src/features/lxcars/components/order-images.editor.dialog.vue

Bild am Auftrag markieren (docs/features/lxcars.md → Bilder und Videos am Auftrag)

Bewusst einfach: Pfeil, Kreis, Rechteck und Freihandstift in vier Farben,
dazu Rückgängig. Gezeichnet wird mit Maus, Finger oder Stift direkt auf dem
Bild. Die Zeichenfläche rechnet in den Pixeln des Originals, die Anzeige
skaliert nur – das gespeicherte Bild ist so scharf wie das Original.

Speichern ersetzt das Bild am Auftrag; der Server hebt das unbearbeitete
Original auf (saveOrderImageEdit), der Betrachter kann es zurückholen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `image` | Object |  | `null` | Zeile aus oe_images_lxcars (nur Bilder) |

**Events:** `update:modelValue`, `saved`

## src/features/lxcars/components/order-images.section.card.vue

Bilder und Videos am Auftrag (docs/features/lxcars.md → Bilder und Videos am Auftrag)

Aufnehmen: „Foto aufnehmen“ öffnet die Kamera in der Anwendung
(order-images.camera.dialog.vue) für mehrere Fotos hintereinander; ohne
Kamerazugriff des Browsers (kein HTTPS, Zugriff verweigert) bleibt die
Kamera-App des Geräts (capture="environment"). „Video aufnehmen“ öffnet
dieselbe Kamera im Videomodus (Start/Stopp, mehrere Clips hintereinander);
kann der Browser nicht filmen, bleibt auf Tablet und Handy die Kamera-App.
„Dateien wählen“ öffnet die
Galerie bzw. den Dateidialog; am Schreibtisch lassen sich Dateien auch auf
die Karte ziehen.

Hochladen: eine Warteschlange, nacheinander. Bilder werden im Browser
verkleinert, Videos gehen in Stücken hoch (php-fpm nimmt je Anfrage oft
nur 2 MB) und werden auf dem Server im Hintergrund verkleinert. Der Server
legt alles unter dem Fahrzeug ab: fahrzeuge/{c_id}/auftraege/{Nummer}/.

Betrachter: Unterschrift, Freigabe für das Kundenportal, Markieren
(order-images.editor.dialog.vue), Senden (order-images.send.dialog.vue),
Herunterladen, Löschen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `oeId` | [Number,String] |  | `null` | Auftrag; null bei noch nicht gespeichertem Beleg |
| `ensureOeId` | Function |  | `null` | Speichert den Beleg bei Bedarf und liefert die Auftrags-ID |

## src/features/lxcars/components/order-images.send.dialog.vue

Bilder und Videos eines Auftrags an den Kunden senden
(docs/features/lxcars.md → Bilder und Videos am Auftrag)

Ein Dialog für alle Wege: oben die Dateien zum An- und Abwählen, darunter
der Weg (WhatsApp, Telegram, SMS, E-Mail), der Empfänger – vorbelegt aus
dem Kunden des Auftrags – und der Begleittext. Nicht eingerichtete Wege
sind ausgegraut. Dateien, die für den gewählten Weg zu groß sind, werden
markiert, bevor gesendet wird; der Server prüft dasselbe noch einmal.

Das Senden macht der Server (sendOrderMedia) – keine Datei wandert durch
den Browser.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `oeId` | [Number,String] |  | `null` |  |
| `images` | Array |  | `() =&gt; []` | Alle Bilder und Videos des Auftrags |
| `preselect` | Array |  | `() =&gt; []` | Vorauswahl beim Öffnen (IDs); leer = alle, solange es wenige sind |

**Events:** `update:modelValue`, `sent`

## src/features/lxcars/components/parts-requests.section.card.vue

## src/features/lxcars/components/scan-inbox-status.component.vue

Statusblock „Eingangsverzeichnis für Fahrzeugscheine“ (Firmenkonfiguration → LxCars).

Pflegt das überwachte Verzeichnis (vorbelegt mit dem Standardpfad) und zeigt
den Zustand des Dienstes oserp-fahrzeugschein-eingang (Herzschlag im
Verzeichnis), wartende Dateien, letzte Verarbeitung und die jüngsten Fehler mit
Begründung. Der Status folgt dem Feld, auch bevor es gespeichert ist — so sieht
man sofort, ob ein eigener Pfad passt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `werte` | Object | ja |  | Einstellungen des Mandanten (defaults_oserp); das Pfadfeld lxcars_scan_inbox_dir wird hier gepflegt |

## src/features/lxcars/components/special-tools.section.card.vue

Karte "Spezialwerkzeug" in der Fahrzeugansicht und im Werkstattauftrag:
Welche Werkzeuge passen zu diesem Fahrzeug und wo liegen sie? Klick auf
ein Werkzeug öffnet es in der Spezialwerkzeug-Übersicht.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `cId` | [Number,String] |  | `null` |  |

## src/features/lxcars/components/suggest-positions-dialog.vue

## src/features/lxcars/views/car/car.edit.view.vue

## src/features/lxcars/views/car/car.scan.view.vue

## src/features/lxcars/views/car/carreg.view.vue

## src/features/lxcars/views/car/components/car-chat.card.vue

## src/features/lxcars/views/car/components/car-files.dialog.vue

## src/features/lxcars/views/car/components/car-sell.dialog.vue

## src/features/lxcars/views/car/components/rotes-heft.dialog.vue

## src/features/lxcars/views/car/components/send-email.dialog.vue

## src/features/lxcars/views/gutmann/gutmann.view.vue

Hella Gutmann mega macs X als Seite in LxCars (docs/features/gutmann.md).

Die Oberfläche des Diagnosegeräts kommt über die Apache-Weiterleitung
/gutmann/ (install/gutmann-proxy.sh) und läuft hier in einem Rahmen unter
der normalen Navigation. public/gutmann-bridge.js|css werden vom Proxy in
die Seite des Geräts gehängt: Browser-Kennung, WebSocket über HTTPS und
OSERP-Farben. Der Hell/Dunkel-Modus wird beim Laden (?oserp=…) und bei
jedem Wechsel (postMessage) mitgegeben.

Zugang: Apache lässt /gutmann/ nur mit dem Cookie oserp_gutmann durch; das
setzt getGutmannAccess (nur mit OSERP-Sitzung) bei jedem Öffnen der Seite.
Danach ein kurzer HEAD auf das Manifest des Geräts: Gerät aus
(502/503), Apache verweigert (403, veraltete Weiterleitung) oder
Weiterleitung fehlt (dann liefert Apache per FallbackResource die
OSERP-Startseite als text/html) — jeweils ein Hinweis statt eines leeren
Rahmens. Apache gibt die Geräteadresse als Header X-Gutmann-Device mit;
daraus entsteht der Notfallknopf, der das Gerät direkt öffnet, wenn die
Weiterleitung nicht geht. Der Rahmen nutzt die volle Fensterbreite. Fahrzeuge kommen nicht über diese Seite, sondern
über asanetwork: offene Aufträge erscheinen im Gerät als Auftragsliste.

## src/features/lxcars/views/hu-serienbrief/hu-serienbrief.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `message` | Object |  | `() =&gt; ({ title: ''` |  |
| `messages` | Array |  | `() =&gt; []` |  |

## src/features/lxcars/views/mechanic/mechanic-order.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [String,Number] | ja |  |  |

## src/features/lxcars/views/mechanic/mechanic.view.vue

## src/features/lxcars/views/planner/components/planner-absence-dialog.vue

Abwesenheit eines Mechanikers eintragen: Krankheit, Schulung, Berufsschule …
Die Arten sind Kalenderkategorien — eine neue Art wird einfach eingetippt
und steht danach zur Auswahl. Urlaub kommt aus Personal → Urlaub und
erscheint von selbst im Planer. Unter dem Formular steht das
Änderungsprotokoll (planner-changes).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `absence` | Object |  | `null` |  |
| `preset` | Object |  | `null` | bestehende Abwesenheit (Kalendertermin) oder null |

**Events:** `update:modelValue`, `saved`

## src/features/lxcars/views/planner/components/planner-block-dialog.vue

Planungsblock anlegen oder bearbeiten: Auftrag, Mechaniker, Tag, Beginn und
Planzeit. Das Ende ergibt sich aus der Planzeit und den Pausen des
Mechanikers. Steht der Termin noch nicht fest, wird der Auftrag nur
vorgemerkt: Mechaniker und Planzeit ohne Tag (er bleibt in der offenen
Planung). Bei bestehenden Blöcken zeigt der Dialog den Soll-Ist-Vergleich
des Auftrags; die Änderungshistorie der Planung steht bei jedem Auftrag.
Gespeichert wird in der Ansicht (dort sitzt die Konfliktabfrage).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `block` | Object |  | `null` |  |
| `preset` | Object |  | `null` | bestehender Block oder null |
| `statusColors` | Object |  | `() =&gt; ({` | neu: { oe_id, mechanicId, date, minute, minutes } |
| `saving` | Boolean |  | `false` |  |
| `check` | Function |  | `null` | (form) =&gt; [{ text, soft }] — Hinweise der Ansicht zu Konflikten am gewählten Platz |

**Events:** `update:modelValue`, `save`, `reserve`, `delete`, `open-order`

## src/features/lxcars/views/planner/components/planner-changes.vue

Änderungsprotokoll eines Mechanikers im Werkstattplaner: wer hat wann eine
Abwesenheit eingetragen, geändert oder gelöscht (kind „absence") bzw. das
Arbeitszeitmodell geändert (kind „schedule"). Steht in den Dialogen für
Abwesenheiten und Arbeitszeiten.

Protokolliert wird, was im Planer eingetragen wird — Urlaub aus dem
Personalmodul, Termine aus dem normalen Kalender und die Farbe nicht.
Ohne Einträge zeigt der Baustein nichts.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `kind` | String | ja |  |  |
| `mechanicId` | Number |  | `null` | 'absence' \| 'schedule' |
| `absenceId` | Number |  | `null` |  |
| `active` | Boolean |  | `false` | nur diese Abwesenheit (sonst alle des Mechanikers) |
| `limit` | Number |  | `8` | der Dialog ist offen |

## src/features/lxcars/views/planner/components/planner-load.vue

Auslastungsanzeige des Werkstattplaners: Balken in Ampelfarbe, dazu
Prozent und „geplant / verfügbar". Wird im Spaltenkopf, in der
Wochenübersicht, im Monat und in der Auswertung verwendet.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `load` | Object | ja |  | Tagesbild oder Summe aus dem Store: planned, capacity, pct, level, outside, absent, double, over |
| `compact` | Boolean |  | `false` |  |

## src/features/lxcars/views/planner/components/planner-month-grid.vue

Monatsübersicht des Werkstattplaners für die langfristige Vorausplanung:
je Tag die Auslastung der gewählten Mechaniker, die eingeplanten Aufträge
in der Farbe ihres Mechanikers, Abwesenheiten und Konflikte. Ein Klick auf
den Tag öffnet ihn, ein Klick auf einen Auftrag dessen Block. Blöcke lassen
sich auf einen anderen Tag ziehen (Mechaniker und Uhrzeit bleiben), Aufträge
aus der offenen Planungsliste auf einen Tag.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `mechanics` | Array | ja |  |  |
| `dates` | Array | ja |  | [{ id, name, color }] |
| `month` | String | ja |  | volle Wochen, die den Monat abdecken |
| `highlightOrder` | Number |  | `null` | „2026-12" |
| `onDrop` | Function |  | `null` |  |

**Events:** `day-click`, `week-click`, `block-click`

## src/features/lxcars/views/planner/components/planner-open-list.vue

Offene Planungsliste: offene Werkstattaufträge, die noch nicht (oder noch
nicht mit ihrer ganzen Vorgabezeit) im Kalender stehen. Mechaniker und
Planzeit stehen an den Arbeitsanweisungen und lassen sich per Klick über
den Dialog vormerken (ohne Termin); verbindlich terminiert wird durch
Ziehen in den Kalender oder im selben Dialog mit Datum und Uhrzeit.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `orders` | Array | ja |  |  |
| `statusColors` | Object |  | `() =&gt; ({` |  |
| `highlightOrder` | Number |  | `null` |  |
| `onDrop` | Function |  | `null` |  |

**Events:** `plan`

## src/features/lxcars/views/planner/components/planner-report.vue

Auswertung des Werkstattplaners für den sichtbaren Zeitraum:
Auslastung je Mechaniker (verfügbare Zeit gegen geplante Zeit) und der
Soll-Ist-Vergleich je Auftrag und Mechaniker.

Soll ist die eingeplante Zeit des Mechanikers für den ganzen Auftrag (alle
seine Blöcke, auch außerhalb des Zeitraums), Ist die von ihm erfasste Zeit.
Die Ist-Zeit hat kein Datum — verglichen wird darum immer der ganze Auftrag,
sonst entstünden bei Aufträgen über die Wochengrenze falsche Abweichungen.
Wurde die Planzeit nachträglich geändert, steht die ursprüngliche dabei
(Stand am Ende des ersten Planungstages). Hat ein Mechaniker Zeit an einem
Auftrag erfasst, an dem er keinen Block (mehr) hat — etwa nach einem
Mechanikerwechsel —, steht sie bei ihm als „Ist ohne Plan": Sie zählt zu
seiner Ist-Zeit, aber nicht zur Abweichung.
Die Abweichung zählt nur Aufträge, an denen schon Zeit erfasst wurde —
und erst, wenn sie feststeht: der Auftrag ist fertig oder das Soll schon
überschritten. Ein laufender Auftrag unter dem Soll wäre sonst „Zeit
gespart", obwohl noch Arbeit offen ist.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `mechanics` | Array | ja |  |  |
| `dates` | Array | ja |  | [{ id, name }] |

**Events:** `block-click`

## src/features/lxcars/views/planner/components/planner-schedule-dialog.vue

Arbeitszeiten je Mechaniker: für jeden Wochentag Firmenstandard, eigene
Zeiten (Beginn, Ende, Pausen) oder frei. Daraus rechnet der Planer die
verfügbare Zeit; die Nettostunden gehen zugleich in die Sollstunden des
Personalmoduls (Urlaub, Leistung).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `mechanic` | Number |  | `null` |  |

**Events:** `update:modelValue`, `saved`

## src/features/lxcars/views/planner/components/planner-time-grid.vue

Zeitraster des Werkstattplaners: die Zeit läuft senkrecht, jede Spalte ist
ein Mechaniker an einem Tag. Tagesansicht = alle Mechaniker eines Tages,
Wochenansicht eines Mechanikers = seine Tage nebeneinander.

Jede Spalte zeigt Arbeitszeit (außerhalb grau), Pausen, Abwesenheiten und
die Planungsblöcke in ihrer geplanten Dauer. Blöcke lassen sich ziehen
(andere Uhrzeit, anderer Mechaniker, anderer Tag) und unten an der Kante in
der Dauer ändern. Überschneidungen stehen nebeneinander und sind rot markiert.

Jeder Block nennt Auftragsnummer, Kunde, Kennzeichen und Planzeit — auch der
kürzeste (dann in einer Zeile). Blöcke abgeschlossener Aufträge, die noch in
der Zukunft liegen, sind blass und belegen keine Zeit.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `columns` | Array | ja |  | [{ key, date, mechanicId, title, subtitle, hint, isToday }] |
| `gridStart` | Number |  | `420` |  |
| `gridEnd` | Number |  | `1080` |  |
| `ppm` | Number |  | `1` |  |
| `statusColors` | Object |  | `() =&gt; ({` | Pixel je Minute |
| `highlightOrder` | Number |  | `null` |  |
| `onDrop` | Function |  | `null` |  |

**Events:** `block-click`, `slot-click`, `block-resize`, `absence-click`, `column-click`

## src/features/lxcars/views/planner/components/planner-week-board.vue

Wochenübersicht des Werkstattplaners: eine Zeile je Mechaniker, eine Spalte
je Tag. Jede Zelle zeigt die Auslastung des Tages und die Blöcke in der
Reihenfolge ihrer Uhrzeit. Blöcke lassen sich in eine andere Zelle ziehen
(anderer Tag oder anderer Mechaniker, die Uhrzeit bleibt), Aufträge aus der
offenen Planungsliste landen auf dem ersten freien Platz des Tages.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `mechanics` | Array | ja |  |  |
| `dates` | Array | ja |  | [{ id, name }] |
| `statusColors` | Object |  | `() =&gt; ({` | ISO-Daten der Woche |
| `highlightOrder` | Number |  | `null` |  |
| `onDrop` | Function |  | `null` |  |

**Events:** `block-click`, `cell-click`, `day-click`, `mechanic-click`, `absence-click`

## src/features/lxcars/views/planner/planner.view.vue

Werkstattplaner (LxCars, Schalter feature_werkstattplaner).

Aufbau wie eine Personalplanung: links die offene Planungsliste, rechts der
Kalender. Tag = eine Spalte je Mechaniker mit senkrechter Zeit; Woche =
Übersicht aller Mechaniker (oder das Zeitraster eines Mechanikers); Monat =
Auslastung je Tag für die Vorausplanung. Der Reiter „Auswertung" zeigt
Auslastung und Soll-Ist für den sichtbaren Zeitraum.

Jede Änderung geht über planBlock(): dort sitzen die Konfliktprüfung und
die Rückfrage, ob eine Überschneidung zugelassen werden soll. Alle offenen
Planer aktualisieren sich über SSE (calendar_change, faktura_change).
Gegen gleichzeitiges Ändern schickt jede Änderung den Stand (version) des
Blocks mit, den diese Ansicht kennt; ist der Block inzwischen neuer, lehnt
der Server ab und der Plan wird neu geladen.

Datenhaltung ohne eigene Tabellen: siehe backend/api/lxcars/planner.php.

## src/features/lxcars/views/reports/reports.view.vue

## src/features/lxcars/views/special-tools/components/criteria-chips.vue

Zeigt die Kriterien einer Zuordnungsregel als Chips: Listen (Hersteller,
Motorcodes, …) gruppiert mit Beschriftung, Zahlenbereiche als ein Chip.
Ohne Kriterien steht "Alle Fahrzeuge" — das ist bewusst sichtbar, denn so
eine Regel trifft wirklich alles.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `criteria` | Object |  | `() =&gt; ({` |  |
| `color` | String |  | `'primary'` |  |
| `max` | Number |  | `10` | Mehr Chips je Gruppe werden hinter "+n" zusammengefasst |

## src/features/lxcars/views/special-tools/components/special-tool-rule.dialog.vue

Regel-Editor mit Live-Vorschau: Während der Benutzer Kriterien setzt,
zeigt die rechte Seite, wie viele und welche Fahrzeuge die Regel trifft.
So sieht man sofort, ob "VW 1.9 Diesel" zu breit oder zu eng ist.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `toolId` | Number | ja |  |  |
| `rule` | Object |  | `null` | Bestehende Regel zum Bearbeiten, null = neue Regel |
| `options` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`, `saved`

## src/features/lxcars/views/special-tools/components/special-tool.dialog.vue

Werkzeug anlegen, bearbeiten und zuordnen — alles in einem Dialog mit drei
Reitern: Stammdaten, Zuordnung (KI-Einschätzung + Regeln) und die
passenden Fahrzeuge. Ein neues Werkzeug wird nach dem Speichern sofort
von der KI bewertet, damit der Benutzer direkt die Fahrzeuge sieht.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `toolId` | Number |  | `null` | null = neues Werkzeug |
| `options` | Object |  | `() =&gt; ({` |  |

**Events:** `update:modelValue`, `changed`

## src/features/lxcars/views/special-tools/special-tools.view.vue

Spezialwerkzeug-Übersicht unter Lager. Jedes Werkzeug zeigt sofort, zu wie
vielen Fahrzeugen es passt; Werkzeuge ohne Zuordnung fallen auf und
lassen sich mit einem Klick von der KI bewerten. Die Kennzahlen oben sind
Filter. Details, Regeln und Fahrzeuge stehen im Werkzeugdialog.
