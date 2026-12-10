<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-warehouse

5 Dateien, 5 mit Beschreibung (100 %).

| Datei | Beschreibung |
|---|---|
| [`part-stock.panel.vue`](#srcfeatureswarehousecomponentspart-stockpanelvue) | Bestand eines Artikels für die Artikelmaske: Gesamtbestand, Verteilung |
| [`stock-booking.dialog.vue`](#srcfeatureswarehousecomponentsstock-bookingdialogvue) | Ein Dialog fuer alle drei Lagerbuchungen. Statt den Anwender vorab |
| [`warehouse.hub.vue`](#srcfeatureswarehouseviewswarehousehubvue) | Lager-Cockpit. Bewusst kein Nachbau der klassischen Lagermasken: |
| [`warehouse.scanner.vue`](#srcfeatureswarehouseviewswarehousescannervue) | Scanner-Modus fuer Lager und Werkstatt. |
| [`warehouse.stocktaking.vue`](#srcfeatureswarehouseviewswarehousestocktakingvue) | Inventur als gefuehrter Zaehlvorgang. |

## src/features/warehouse/components/part-stock.panel.vue

Bestand eines Artikels für die Artikelmaske: Gesamtbestand, Verteilung
auf Lager, Platz und Charge, dazu der Buchungsdialog.

Der Bestand ist keine Eigenschaft des Artikels, sondern die Summe der
Lagerbewegungen (inventory). Deshalb gibt es hier kein Mengenfeld —
eine Menge wird eingelagert, ausgelagert oder umgelagert.

Lager, Bewegungsarten und die Vorgabe zur Mindesthaltbarkeit kommen von
der Elternansicht (getWarehouseOptions), die sie auch für ihre eigenen
Auswahlfelder braucht — kein zweiter Abruf.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `part` | Object | ja |  | Artikel: { id, partnumber, description, unit } |
| `warehouses` | Array |  | `() =&gt; []` |  |
| `transferTypes` | Array |  | `() =&gt; []` |  |
| `showBestbefore` | Boolean |  | `false` |  |

**Events:** `booked`

## src/features/warehouse/components/stock-booking.dialog.vue

Ein Dialog fuer alle drei Lagerbuchungen. Statt den Anwender vorab
entscheiden zu lassen, welche Maske er braucht, schaltet er hier oben um —
das Formular passt sich an. Zielfelder erscheinen nur beim Umlagern.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `warehouses` | Array |  | `() =&gt; []` |  |
| `transferTypes` | Array |  | `() =&gt; []` |  |
| `showBestbefore` | Boolean |  | `false` |  |
| `presetPart` | Object |  | `null` | Vorbelegung, wenn aus der Bestandsliste heraus gebucht wird |
| `presetDirection` | String |  | `'in'` |  |

**Events:** `update:modelValue`, `booked`

## src/features/warehouse/views/warehouse.hub.vue

Lager-Cockpit. Bewusst kein Nachbau der klassischen Lagermasken:
- Es gibt keine getrennten Masken fuer Ein-, Aus- und Umlagern, sondern
  einen Buchungsdialog und einen Scanner-Modus.
- Der Bestand ist eine Suchtrefferliste statt eines Filterformulars; jede
  Zeile laesst sich zur Platz- und Chargenverteilung aufklappen.
- Die Kennzahlen oben sind Filter: ein Klick zeigt genau die Artikel, die
  dahinterstehen.

## src/features/warehouse/views/warehouse.scanner.vue

Scanner-Modus fuer Lager und Werkstatt.

Gedacht fuer Tablet oder Handscanner: grosse Ziele, keine Maus noetig, das
Eingabefeld hat immer den Fokus. Ein Handscanner tippt den Code und sendet
Enter — dadurch laeuft der ganze Vorgang ohne Beruehrung des Bildschirms:
scannen → Menge → Enter → naechster Artikel.

## src/features/warehouse/views/warehouse.stocktaking.vue

Inventur als gefuehrter Zaehlvorgang.

Kernidee: BLIND zaehlen. Der Buchbestand wird erst eingeblendet, nachdem
eine Menge eingetragen wurde — vorher ist er nicht einmal im Datenstrom
enthalten. Wer die Sollmenge sieht, schreibt sie erfahrungsgemaess ab; genau
das macht eine Inventur wertlos. Direkt nach der Eingabe zeigt die Zeile die
Differenz, sodass ein Zaehlfehler sofort auffaellt und nachgezaehlt werden
kann.
