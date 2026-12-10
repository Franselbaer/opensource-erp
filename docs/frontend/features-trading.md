<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-trading

5 Dateien, 5 mit Beschreibung (100 %).

| Datei | Beschreibung |
|---|---|
| [`trading.bar-chart.vue`](#srcfeaturestradingcomponentstradingbar-chartvue) | Ergebnis je Strategie als liegende Balken ab der Nulllinie. Eine Reihe, |
| [`trading.dashboard-card.vue`](#srcfeaturestradingcomponentstradingdashboard-cardvue) | Kachel für die Startseite: wie sich das Kapital entwickelt, auf einen Blick. |
| [`trading.line-chart.vue`](#srcfeaturestradingcomponentstradingline-chartvue) | Liniendiagramm für Wertentwicklungen. Alle Reihen liegen auf EINER Achse: |
| [`trading.projection-chart.vue`](#srcfeaturestradingcomponentstradingprojection-chartvue) | Hochrechnung des Kapitals: bisheriger Verlauf (durchgezogen) und die |
| [`trading.hub.vue`](#srcfeaturestradingviewstradinghubvue) | KI-Trading: Übersicht, Strategien, Forschungslabor, Orders, Sicherheit, Protokoll. |

## src/features/trading/components/trading.bar-chart.vue

Ergebnis je Strategie als liegende Balken ab der Nulllinie. Eine Reihe,
eine Farbe: die Länge trägt den Wert, die Beschriftung den Namen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `items` | Array |  | `() =&gt; []` | [{ label, value }] — Wert in Prozent |
| `seriesLabel` | String |  | `''` |  |
| `emptyText` | String |  | `''` |  |

## src/features/trading/components/trading.dashboard-card.vue

Kachel für die Startseite: wie sich das Kapital entwickelt, auf einen Blick.
Zeigt ausschliesslich gespeicherte Werte; ohne Daten steht dort „noch keine
Daten“, keine Beispielzahlen.

## src/features/trading/components/trading.line-chart.vue

Liniendiagramm für Wertentwicklungen. Alle Reihen liegen auf EINER Achse:
mit `indexed` wird jede Reihe auf ihren ersten Wert bezogen (Veränderung
in %), damit Portfolio und Vergleichsmaßstab trotz verschiedener
Grössenordnung vergleichbar sind — keine zweite Achse.
Bis zu sechs farbige Reihen; `slot` legt die Farbe fest (sonst die Stelle),
damit eine Reihe ihre Farbe behält, wenn eine andere wegfällt. `reference`
zeichnet eine gestrichelte graue Bezugslinie (z. B. Festgeld).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `series` | Array |  | `() =&gt; []` | [{ label, points: [{ x, y }], slot?, reference? }] — feste Reihenfolge |
| `indexed` | Boolean |  | `false` |  |
| `currency` | String |  | `'EUR'` |  |
| `height` | Number |  | `280` |  |
| `emptyText` | String |  | `''` |  |

## src/features/trading/components/trading.projection-chart.vue

Hochrechnung des Kapitals: bisheriger Verlauf (durchgezogen) und die
Fortschreibung mit dem bisherigen Zuwachs (gestrichelt) auf EINER Zeitachse
in der Kontowährung. Die Zeitachse ist maßstäblich (Tage), die Striche
stehen an den Monatsanfängen. Die Zahlen kommen fertig vom Server
(TradingReport::projection) — hier wird nur gezeichnet.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `history` | Array |  | `() =&gt; []` | Beide: [{ x: 'JJJJ-MM-TT', y: Kontowert }] |
| `projection` | Array |  | `() =&gt; []` |  |
| `historyLabel` | String |  | `''` |  |
| `projectionLabel` | String |  | `''` |  |
| `currency` | String |  | `'EUR'` |  |
| `height` | Number |  | `300` |  |
| `emptyText` | String |  | `''` |  |

## src/features/trading/views/trading.hub.vue

KI-Trading: Übersicht, Strategien, Forschungslabor, Orders, Sicherheit, Protokoll.

Die Ansicht hält sich selbst aktuell: das Handelssystem meldet jede Änderung
über SSE (Ereignis `trading_change`), der offene Reiter lädt dann still nach.

Alle Zahlen kommen aus gespeicherten Kontoständen, Orders und Kursen
(backend/api/trading). Die Ansicht rechnet nichts hinzu — sie formatiert nur.
