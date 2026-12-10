<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-accounting

26 Dateien, 13 mit Beschreibung (50 %).

| Datei | Beschreibung |
|---|---|
| [`accounting.command-palette.vue`](#srcfeaturesaccountingcomponentsaccountingcommand-palettevue) | Befehlspalette der Buchhaltung (Strg+K). |
| [`accounting.concept-button.vue`](#srcfeaturesaccountingcomponentsaccountingconcept-buttonvue) | Weg ins Buchhaltungskonzept. |
| [`accounting.easymode-switch.vue`](#srcfeaturesaccountingcomponentsaccountingeasymode-switchvue) | Umschalter zwischen einfachem und fachlichem Modus. |
| [`accounting.page-header.vue`](#srcfeaturesaccountingcomponentsaccountingpage-headervue) | Kopfzeile jeder Buchhaltungsseite. |
| [`accounting.trend-chart.vue`](#srcfeaturesaccountingcomponentsaccountingtrend-chartvue) | – |
| [`dunning.group-card.vue`](#srcfeaturesaccountingcomponentsdunninggroup-cardvue) | Ein Mahnbrief im Vorschlag: ein Kunde, eine Stufe, seine überfälligen |
| [`dunning.levels-editor.vue`](#srcfeaturesaccountingcomponentsdunninglevels-editorvue) | Mahnstufen, Konten und Mindestbetrag — die Konfiguration des Mahnwesens. |
| [`accounting.account-ledger.vue`](#srcfeaturesaccountingviewsaccountingaccount-ledgervue) | – |
| [`accounting.ar-transaction.vue`](#srcfeaturesaccountingviewsaccountingar-transactionvue) | – |
| [`accounting.bookings.vue`](#srcfeaturesaccountingviewsaccountingbookingsvue) | – |
| [`accounting.chart-of-accounts.vue`](#srcfeaturesaccountingviewsaccountingchart-of-accountsvue) | – |
| [`accounting.cockpit.vue`](#srcfeaturesaccountingviewsaccountingcockpitvue) | Cockpit der Buchhaltung — der eine Bildschirm hinter dem einen Menuepunkt. |
| [`accounting.customers.vue`](#srcfeaturesaccountingviewsaccountingcustomersvue) | – |
| [`accounting.datev-export.vue`](#srcfeaturesaccountingviewsaccountingdatev-exportvue) | – |
| [`accounting.document-check.vue`](#srcfeaturesaccountingviewsaccountingdocument-checkvue) | Belegprüfung. |
| [`accounting.dunning.vue`](#srcfeaturesaccountingviewsaccountingdunningvue) | Mahnwesen. |
| [`accounting.invoice-manual.vue`](#srcfeaturesaccountingviewsaccountinginvoice-manualvue) | – |
| [`accounting.invoice-upload.vue`](#srcfeaturesaccountingviewsaccountinginvoice-uploadvue) | – |
| [`accounting.magic.vue`](#srcfeaturesaccountingviewsaccountingmagicvue) | Magisch Buchen: Belege, die die Belegsuche aus Postfach, WhatsApp und |
| [`accounting.open-items.vue`](#srcfeaturesaccountingviewsaccountingopen-itemsvue) | – |
| [`accounting.outgoing.vue`](#srcfeaturesaccountingviewsaccountingoutgoingvue) | – |
| [`accounting.overview.vue`](#srcfeaturesaccountingviewsaccountingoverviewvue) | – |
| [`accounting.reports.vue`](#srcfeaturesaccountingviewsaccountingreportsvue) | Berichte der Buchhaltung. |
| [`accounting.run.vue`](#srcfeaturesaccountingviewsaccountingrunvue) | Der Durchlauf — der zweite und letzte Bildschirm der Buchhaltung. |
| [`accounting.ustva.vue`](#srcfeaturesaccountingviewsaccountingustvavue) | UStVA-Cockpit. |
| [`accounting.vendors.vue`](#srcfeaturesaccountingviewsaccountingvendorsvue) | – |

## src/features/accounting/components/accounting.command-palette.vue

Befehlspalette der Buchhaltung (Strg+K).

Sie ersetzt das frühere Untermenü: statt dreizehn Eintraegen gibt es einen
Menuepunkt und diese Eingabe. Ohne Suchbegriff stehen die haeufigen Ziele
da; ab zwei Zeichen kommen Konten, Kunden, Lieferanten und Belegnummern aus
der Datenbank dazu. Fachliche Ziele (Kontenrahmen, DATEV, Journal) sind im
einfachen Modus nicht in der Vorschlagsliste, ueber die Suche aber jederzeit
erreichbar — verborgen ist nichts.

## src/features/accounting/components/accounting.concept-button.vue

Weg ins Buchhaltungskonzept.

Steht bewusst direkt neben dem Umschalter „Einfach/Fachlich": wer sich fragt,
was der Unterschied ist, fragt sich meist auch, wie das Ganze gedacht ist.
Das Ziel ist die Doku-Seite, nicht ein Hilfetext im Fenster — sie ist lang,
bebildert und soll sich lesen lassen wie ein Handbuch.

## src/features/accounting/components/accounting.easymode-switch.vue

Umschalter zwischen einfachem und fachlichem Modus.

Bewusst ein Segment-Umschalter und kein Haken: er zeigt beide Moeglichkeiten
gleichzeitig und macht damit sichtbar, dass es eine zweite Sicht gibt. Die
Auswahl wird sofort gespeichert (Benutzereinstellung), es gibt kein Speichern.

## src/features/accounting/components/accounting.page-header.vue

Kopfzeile jeder Buchhaltungsseite.

Seit die Buchhaltung nur noch einen Menuepunkt hat, ist das Menue nicht mehr
der Rueckweg — den muss die Seite selbst anbieten. Die Zeile traegt deshalb
den Weg zurueck ins Cockpit, den Titel, die Befehlspalette (Strg+K, damit sie
auf jeder Seite erreichbar ist) und den Umschalter zwischen einfachem und
fachlichem Modus.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `title` | String | ja |  |  |
| `hideEasymode` | Boolean |  | `false` |  |
| `backTo` | Object |  | `null` |  |
| `backLabel` | String |  | `''` |  |

**Slots:** `actions`, `after-title`

## src/features/accounting/components/accounting.trend-chart.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `series` | Array |  | `() =&gt; []` |  |

## src/features/accounting/components/dunning.group-card.vue

Ein Mahnbrief im Vorschlag: ein Kunde, eine Stufe, seine überfälligen
Rechnungen. Die Karte ist die Bedienoberfläche des Briefs — Stufe, Weg,
Empfänger und Rechnungsauswahl stehen direkt daran, nicht in einem Dialog.

Der Entwurf (draft) gehört der Elternansicht; die Karte schreibt hinein.
So kennt die Leiste am unteren Rand jederzeit die Summe über alle Karten.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `group` | Object | ja |  |  |
| `draft` | Object | ja |  |  |
| `levels` | Array |  | `() =&gt; []` |  |
| `emailConfigured` | Boolean |  | `false` |  |

**Events:** `preview`, `toggle-lock`, `open-customer`, `open-invoice`

## src/features/accounting/components/dunning.levels-editor.vue

Mahnstufen, Konten und Mindestbetrag — die Konfiguration des Mahnwesens.

Gibt es noch keine Stufen, steht ein Dreistufen-Vorschlag schon ausgefüllt
da (Zahlungserinnerung, 1. und 2. Mahnung); ein Klick auf Speichern reicht.
Brieftext und E-Mail-Text jeder Stufe werden hier gepflegt — niemand muss
dafür eine Druckvorlage anfassen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `config` | Object | ja |  |  |
| `saving` | Boolean |  | `false` |  |

**Events:** `save`

## src/features/accounting/views/accounting.account-ledger.vue

## src/features/accounting/views/accounting.ar-transaction.vue

## src/features/accounting/views/accounting.bookings.vue

## src/features/accounting/views/accounting.chart-of-accounts.vue

## src/features/accounting/views/accounting.cockpit.vue

Cockpit der Buchhaltung — der eine Bildschirm hinter dem einen Menuepunkt.

Drei Zonen in dieser Reihenfolge: Wie steht es (Puls), was ist zu tun
(Arbeitskacheln), wo im Jahr stehe ich (Zeitstrahl). Erledigte Bereiche
verschwinden aus den Kacheln in die ruhige Zeile darunter — an einem
sauberen Tag ist diese Seite fast leer, und genau das ist die Rueckmeldung.

Belege koennen ueberall auf der Seite fallengelassen werden; einen
Menuepunkt „hochladen" braucht es dafuer nicht mehr.

## src/features/accounting/views/accounting.customers.vue

## src/features/accounting/views/accounting.datev-export.vue

## src/features/accounting/views/accounting.document-check.vue

Belegprüfung.

Jeder Beleg trägt seit der Ablage einen SHA-256-Hash. Der beweist aber erst
dann etwas, wenn ihn jemand nachrechnet — bis hierher lag er ungenutzt in
der Datenbank. Diese Seite rechnet ihn nach und zeigt, was nicht stimmt:
veränderte Dateien, verschwundene Dateien, Belege ohne Bearbeiter und
Belege, die an keiner Buchung hängen.

## src/features/accounting/views/accounting.dunning.vue

Mahnwesen.

Drei Reiter, eine Frage je Reiter: Wen mahne ich jetzt (Mahnlauf), was
habe ich gemahnt (Verlauf), wie wird gemahnt (Mahnstufen). Der Vorschlag
kommt fertig gebündelt aus der Datenbank — je Kunde und Stufe ein Brief,
alles Mahnreife vorausgewählt, der Versandweg vorbelegt (E-Mail, wenn die
Stufe es erlaubt und eine Adresse da ist, sonst Druck). Ein Klick startet
den Lauf; die gedruckten Briefe kommen als ein PDF zurück.

## src/features/accounting/views/accounting.invoice-manual.vue

## src/features/accounting/views/accounting.invoice-upload.vue

## src/features/accounting/views/accounting.magic.vue

Magisch Buchen: Belege, die die Belegsuche aus Postfach, WhatsApp und
Ordnern geholt hat, liegen hier als Vorschlag. Alles, was sauber erkannt
wurde (Kreditor, Konto, Betrag, Rechnungsnummer), ist vorbelegt — ein Klick
bucht den ganzen Stapel. Unsicheres ist abgewählt und nennt den Grund.

## src/features/accounting/views/accounting.open-items.vue

## src/features/accounting/views/accounting.outgoing.vue

## src/features/accounting/views/accounting.overview.vue

## src/features/accounting/views/accounting.reports.vue

Berichte der Buchhaltung.

Die Summen- und Saldenliste ist der Bericht, nach dem tatsächlich gefragt
wird: alle Konten und das, was darauf gebucht wurde — in einer Zeile je
Konto, mit Anfangssaldo, Soll, Haben und Endsaldo. Ein Klick auf eine Zeile
führt ins Kontoblatt mit den einzelnen Buchungen.

Soll und Haben der Bewegungen müssen sich decken. Tun sie es nicht, steht
die Abweichung ganz oben — eine unausgeglichene Buchhaltung ist kein
Schönheitsfehler, den man unter einer Tabelle verstecken darf.

## src/features/accounting/views/accounting.run.vue

Der Durchlauf — der zweite und letzte Bildschirm der Buchhaltung.

Ein Layout fuer alle Stapel: links der Beleg oder der Bankumsatz, rechts der
fertige Vorschlag als lesbarer Satz. Die haeufigste Handlung ist eine Taste.
Was hier gebucht wird, geht ins echte Hauptbuch — deshalb gibt es ein
Rueckgaengig nur dort, wo es das auch wirklich sein kann (Bankzuordnung);
eine freigegebene Eingangsrechnung ist gebucht und wird nur noch storniert.

## src/features/accounting/views/accounting.ustva.vue

UStVA-Cockpit.

Kein Formularnachbau: Ausgangspunkt ist der Zeitstrahl des Jahres, in dem
jeder Zeitraum seinen Status und seine Zahllast zeigt. Darunter steht die
eine Zahl, die zaehlt, danach die Kennzahlen — und jede Kennzahl laesst sich
bis auf die einzelne Buchung aufklappen. Was sich nicht zuordnen laesst,
wird sichtbar gemacht statt weggelassen.

## src/features/accounting/views/accounting.vendors.vue
