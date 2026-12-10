<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul parts

Endpunkt: `POST /api/parts/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

21 Funktionen: 21 Aktionen (21 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`cancelVendorPartSync`](#cancelvendorpartsync) | Laufenden Artikelabgleich abbrechen. Der Läufer bemerkt den Wunsch beim |
| [`createPart`](#createpart) | Neuen Artikel anlegen |
| [`deleteVendorPartSyncCurve`](#deletevendorpartsynccurve) | Preiskurve löschen. Solange ein wartender oder laufender Abgleich sie |
| [`findParts`](#findparts) | Artikel für die Positionssuche in der Faktura suchen — klug sortiert |
| [`getPart`](#getpart) | Einzelnen Artikel laden |
| [`getVendorPartSync`](#getvendorpartsync) | Stand des Artikelabgleichs eines Lieferanten: letzter Lauf mit Bilanz und |
| [`getVendorPartSyncCurvePreview`](#getvendorpartsynccurvepreview) | Rechenbeispiele für die Stützpunkte einer Preiskurve, ohne sie zu speichern |
| [`getVendorPartSyncLog`](#getvendorpartsynclog) | Protokoll eines Artikelabgleichs: der Lauf mit Zustand und Zählern, die |
| [`getVendorPartSyncOverview`](#getvendorpartsyncoverview) | Artikelabgleiche über alle Lieferanten: was gerade läuft oder wartet; |
| [`peekNextPartnumber`](#peeknextpartnumber) | Liefert die nächste freie Artikelnummer aus dem Nummernkreis, OHNE den Zähler |
| [`rebuildPartsUsage`](#rebuildpartsusage) | Verwendungsstatistik der Artikel neu aufbauen (parts_usage_oserp) |
| [`saveVendorPartSyncCurve`](#savevendorpartsynccurve) | Preiskurve anlegen oder ändern. Die Stützpunkte bereinigt die Datenbank |
| [`searchParts`](#searchparts) | Artikelsuche mit Pagination, Sortierung und Filtern |
| [`startVendorPartSync`](#startvendorpartsync) | Artikelabgleich für einen Lieferanten starten. Der Läufer arbeitet als |
| [`suggestPartType`](#suggestparttype) | Intelligente Artikelvorschläge - lernt dynamisch aus der Datenbank |
| [`updatePart`](#updatepart) | Artikel (Stammdaten) aktualisieren |
| [`vendorPartSyncBool`](#vendorpartsyncbool) | Wahrheitswert aus dem Request lesen — per JSON kommt true/false, per |
| [`vendorPartSyncConfigured`](#vendorpartsyncconfigured) | Ist das Abrufprogramm eingerichtet und ausführbar? |
| [`vendorPartSyncFiles`](#vendorpartsyncfiles) | Arbeitsdateien eines Laufs in backend/tmp |
| [`vendorPartSyncPercent`](#vendorpartsyncpercent) | Prozentangabe aus dem Request: leer = keine Angabe, Komma erlaubt |
| [`vendorPartSyncSettings`](#vendorpartsyncsettings) | Einstellungen des Abrufs aus dem Request als JSON-Text — per JSON kommt ein |

## Einzelbeschreibungen

### cancelVendorPartSync

Laufenden Artikelabgleich abbrechen. Der Läufer bemerkt den Wunsch beim
nächsten Lebenszeichen, beendet das Abrufprogramm und schließt den Lauf ab;
bereits übernommene Artikel bleiben übernommen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `sync_id` | int | Nummer des Laufs |

**Nicht beschriebene Parameter:** `points`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "cancelVendorPartSync",
  "sync_id": 1
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 527</sub>

### createPart

Neuen Artikel anlegen

Legt einen neuen Artikel in der parts Tabelle an.
Artikelnummer wird automatisch als nächste freie Nummer generiert.

Mit template_parts_id („Als neu verwenden“ in der Artikelmaske) kommt alles
mit, was die Maske nicht zeigt: Listenpreis, Einkaufspreis, Warengruppe,
Preisfaktor, Lager und Lagerplatz, Zolltarifnummer, Übersetzungen,
benutzerdefinierte Variablen, Herstellerangaben und Preisgruppenpreise.
Nicht mit: Artikelnummer, Bestand, Veraltet und die EAN — ein Strichcode
gehört zu genau einem Artikel, eine Kopie fände der Scanner doppelt.
Die Shop-Angaben der Vorlage übernimmt die Shop-Karte (savePartShopData).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Artikel-Daten |
| `description` | string | Beschreibung (Pflicht) |
| `partnumber` | string | Artikelnummer (optional, wird generiert) |
| `part_type` | string | 'part' oder 'service' (Pflicht) |
| `buchungsgruppen_id` | int | Buchungsgruppen-ID (Pflicht) |
| `sellprice` | float | Verkaufspreis |
| `unit` | string | Einheit |
| `notes` | string | Langbeschreibung |
| `weight` | float | Gewicht in der Gewichtseinheit des Mandanten (optional) |
| `template_parts_id` | int | Vorlage: Artikel, dessen übrige Angaben übernommen werden (optional) |
| `taxzone_id` | int | Steuerzone des Belegs, aus dem heraus angelegt wird (optional, Standard 0) |
| `transdate` | string | Belegdatum (optional, Standard heute) — bestimmt den gültigen Steuerschlüssel |

**Nicht beschriebene Parameter:** `limit`, `offset`, `sortBy`, `sortOrder`, `where`

**Rückgabe:** void JSON {parts_id, partnumber, part_type, buchungsziel}; Fehler PARTNUMBER_EXISTS, wenn eine vorgegebene Artikelnummer vergeben ist

Beispiel (`POST /api/parts/`):

```json
{
  "action": "createPart",
  "description": "Test Artikel",
  "part_type": "service",
  "buchungsgruppen_id": 1,
  "sellprice": 100,
  "unit": "Stck",
  "taxzone_id": 0
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 602</sub>

### deleteVendorPartSyncCurve

Preiskurve löschen. Solange ein wartender oder laufender Abgleich sie
verwendet, bleibt sie; frühere Läufe verlieren nur den Verweis auf sie.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Preiskurve |

Beispiel (`POST /api/parts/`):

```json
{
  "action": "deleteVendorPartSyncCurve",
  "id": 0
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 633</sub>

### findParts

Artikel für die Positionssuche in der Faktura suchen — klug sortiert

Rangstufen (match_tier): 3000 Beschreibung beginnt mit dem Begriff,
2000 Artikelnummer beginnt mit dem Begriff, 1000 ein Wort der Beschreibung
beginnt mit dem Begriff, 0 Begriff irgendwo enthalten. Darauf kommt eine
logarithmische Gewichtung der Verwendungshäufigkeit aus parts_usage_oserp
(gesamt und in den letzten recent_months Monaten). Bei den Standardgewichten
bleibt die Rangstufe maßgeblich; wer die Häufigkeit stärker will, dreht die
Gewichte in der Firmenkonfiguration hoch — das Frontend schickt sie mit.
Je Artikelart (Ware/Dienstleistung) sind mindestens drei Treffer dabei,
damit z. B. zu „Batte" auch „Batterie prüfen" erscheint.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `term` | string | Suchbegriff |
| `taxzone` | int | Steuerzone des Belegs (für das Buchungsziel) |
| `limit` | int | Anzahl Vorschläge (Standard 12) |
| `usage_weight` | number | Gewicht Verwendungen gesamt (Standard 40) |
| `recent_weight` | number | Gewicht Verwendungen zuletzt (Standard 60) |
| `recent_months` | int | Zeitraum „zuletzt" in Monaten (Standard 12) |

Beispiel (`POST /api/parts/`):

```json
{
  "action": "findParts",
  "term": "batte",
  "taxzone": 4
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 25</sub>

### getPart

Einzelnen Artikel laden

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | ID des Artikels |

**Nicht beschriebene Parameter:** `bin_id`, `buchungsgruppen_id`, `description`, `notes`, `obsolete`, `part_type`, `partnumber`, `rop`, `sellprice`, `stockable`, `unit`, `warehouse_id`, `weight`

**Rückgabe:** void

Beispiel (`POST /api/parts/`):

```json
{
  "action": "getPart",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 169</sub>

### getVendorPartSync

Stand des Artikelabgleichs eines Lieferanten: letzter Lauf mit Bilanz und
Protokoll, dessen geänderte/unbekannte/fehlerhafte Artikel (seitenweise)
und die vorherigen Läufe

curves nennt die Preiskurven zur Auswahl, je Kurve mit Stützpunkten
(points: cost, percent) und Rechenbeispielen (examples: cost, percent,
price) aus vendor_part_sync_curve_percent().

Die Artikelliste und das Protokoll eines Laufs liefert getVendorPartSyncLog
(Protokolldialog in Shop-Übersicht und Lieferantenansicht).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | Lieferant |

**Nicht beschriebene Parameter:** `items_page`, `items_per_page`, `items_result`, `sync_id`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "getVendorPartSync",
  "vendor_id": 1
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 97</sub>

### getVendorPartSyncCurvePreview

Rechenbeispiele für die Stützpunkte einer Preiskurve, ohne sie zu speichern
(Vorschau beim Bearbeiten). Gerechnet wird wie beim Abgleich mit
vendor_part_sync_curve_percent().

| Parameter | Typ | Beschreibung |
|---|---|---|
| `points` | array | Stützpunkte: Einkaufspreis (cost, größer 0) und Aufschlag in Prozent (percent) |

**Nicht beschriebene Parameter:** `description`, `id`, `name`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "getVendorPartSyncCurvePreview",
  "points": [
    {
      "cost": 10,
      "percent": 50
    },
    {
      "cost": 1000,
      "percent": 15
    }
  ]
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 547</sub>

### getVendorPartSyncLog

Protokoll eines Artikelabgleichs: der Lauf mit Zustand und Zählern, die
Liste seiner Artikel (seitenweise, nach Ergebnis gefiltert; Fehler zuerst)
und das Protokoll des Läufers. Geöffnet aus der Shop-Übersicht mit einem
Klick auf den Lauf und am Lieferanten über „Protokoll anzeigen“, dort auch
für frühere Läufe.

items_counts zählt je Ergebnis aus der Liste selbst (Läufe von früher haben
unveränderte Artikel nur gezählt, nicht festgehalten), items_total die
Artikel zum gewählten Filter.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `sync_id` | int | Lauf (vendor_part_syncs.id) |
| `items_page` | int | Seite der Artikelliste, ab 1 (optional) |
| `items_per_page` | int | Artikel je Seite, 1 bis 200, Vorgabe 25 (optional) |
| `items_result` | string | nur Artikel mit diesem Ergebnis: updated, unchanged, unknown, error; leer = alle (optional) |

Beispiel (`POST /api/parts/`):

```json
{
  "action": "getVendorPartSyncLog",
  "sync_id": 1,
  "items_page": 1,
  "items_per_page": 25,
  "items_result": ""
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 229</sub>

### getVendorPartSyncOverview

Artikelabgleiche über alle Lieferanten: was gerade läuft oder wartet;
läuft nichts, der zuletzt beendete Lauf (Shop-Übersicht).

Je Lauf Lieferant, Zustand (stalled statt queued/running, wenn das
Lebenszeichen des Läufers ausbleibt; resting mit resting_until, solange das
Abrufprogramm außerhalb seines Zeitfensters ruht), Zähler, letzte Meldung und
Preiskurve. active sagt, ob der Lauf noch arbeitet oder wartet.

**Nicht beschriebene Parameter:** `debug`, `dry_run`, `fetch_settings`, `limit`, `markup_curve_id`, `markup_percent`, `markup_random_percent`, `psychological_prices`, `vendor_id`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "getVendorPartSyncOverview"
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 334</sub>

### peekNextPartnumber

Liefert die nächste freie Artikelnummer aus dem Nummernkreis, OHNE den Zähler
hochzuzählen (Vorbelegung im Dialog). Bereits vergebene Nummern werden übersprungen,
genau wie in nextFreeNumber(). Verbraucht wird die Nummer erst beim Anlegen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `part_type` | string | 'part' (articlenumber) oder 'service' (servicenumber) |

**Rückgabe:** void JSON {partnumber, weightunit}

Beispiel (`POST /api/parts/`):

```json
{
  "action": "peekNextPartnumber",
  "part_type": "part"
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 891</sub>

### rebuildPartsUsage

Verwendungsstatistik der Artikel neu aufbauen (parts_usage_oserp)

Zählt alle Positionen aus orderitems und invoice je Artikel und Belegmonat
neu. Normalerweise pflegen Trigger die Tabelle; der Neuaufbau ist für
Importe oder Zweifel an den Zählern gedacht.

**Nicht beschriebene Parameter:** `parts_id`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "rebuildPartsUsage"
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 156</sub>

### saveVendorPartSyncCurve

Preiskurve anlegen oder ändern. Die Stützpunkte bereinigt die Datenbank
(vendor_part_sync_curve_points): nur Zahlen, Einkaufspreis größer 0,
Aufschlag ab 0, je Einkaufspreis ein Punkt, aufsteigend sortiert.

Eine geänderte Kurve gilt sofort, auch für einen laufenden Abgleich —
vendor_part_sync_apply() liest sie bei jedem Stapel.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Preiskurve; 0 oder leer legt eine neue an (optional) |
| `name` | string | Name, eindeutig |
| `description` | string | kaufmännische Absicht, steht in der Auswahl (optional) |
| `points` | array | Stützpunkte: Einkaufspreis (cost) und Aufschlag in Prozent (percent), mindestens einer |

Beispiel (`POST /api/parts/`):

```json
{
  "action": "saveVendorPartSyncCurve",
  "id": 0,
  "name": "Testkurve",
  "description": "Nur zum Ausprobieren",
  "points": [
    {
      "cost": 10,
      "percent": 50
    },
    {
      "cost": 1000,
      "percent": 15
    }
  ]
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 579</sub>

### searchParts

Artikelsuche mit Pagination, Sortierung und Filtern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `where.partnumber` | string | Artikelnummer (ILIKE, optional) |
| `where.description` | string | Beschreibung (ILIKE, optional) |
| `where.part_type` | string | Artikeltyp: part oder service (optional) |
| `where.obsolete` | string | Obsolet-Status (optional) |
| `limit` | int | Einträge pro Seite (optional, default 10, -1 = alle) |
| `offset` | int | Offset (optional, default 0) |
| `sortBy` | string | Sortierspalte (optional, default 'id') |
| `sortOrder` | string | Sortierrichtung (optional, default 'desc') |

**Nicht beschriebene Parameter:** `part_type`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "searchParts",
  "where": {
    "description": "Test"
  }
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 778</sub>

### startVendorPartSync

Artikelabgleich für einen Lieferanten starten. Der Läufer arbeitet als
eigener Prozess weiter; den Stand liefert getVendorPartSync.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `vendor_id` | int | Lieferant |
| `dry_run` | bool | Probelauf: Änderungen nur ermitteln, nichts schreiben (optional) |
| `debug` | bool | ausführliches Protokoll (optional) |
| `limit` | int | nur so viele Artikel abrufen, 0 oder leer = alle (optional) |
| `markup_percent` | number | Aufschlag in Prozent auf den Einkaufspreis; leer = Verkaufspreis nicht daraus bilden (optional) |
| `markup_curve_id` | int | Preiskurve (vendor_part_sync_curves): Aufschlag je nach Einkaufspreis, geht vor markup_percent; leer = fester Aufschlag (optional) |
| `markup_random_percent` | number | Streuung des Aufschlags in Prozentpunkten (±), leer = keine (optional) |
| `psychological_prices` | bool | Verkaufspreis auf eine Endung mit 8 legen (optional) |
| `fetch_settings` | object | Einstellungen für das Abrufprogramm: active_hours, active_days (1 = Montag), active_from, active_to, delay_min_s, delay_max_s, price_field, available_when, update_description; was fehlt, bestimmt dessen Konfiguration (optional) |
| `$_FILES['file']` | file | Preisdatei des Lieferanten (Excel, CSV); der Aufruf kommt dann als Formular (optional) |

**Nicht beschriebene Parameter:** `sync_id`

Beispiel (`POST /api/parts/`):

```json
{
  "action": "startVendorPartSync",
  "vendor_id": 1,
  "dry_run": true,
  "debug": true,
  "limit": 10,
  "markup_percent": 20,
  "markup_curve_id": null,
  "markup_random_percent": 1,
  "psychological_prices": true,
  "fetch_settings": {
    "active_hours": true,
    "active_days": [
      1,
      2,
      3,
      4,
      5
    ],
    "active_from": "07:00",
    "active_to": "18:00",
    "delay_min_s": 5,
    "delay_max_s": 15
  }
}
```

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 404</sub>

### suggestPartType

Intelligente Artikelvorschläge - lernt dynamisch aus der Datenbank

Analysiert vorhandene Artikel und ermittelt:
1. Artikeltyp (part/service) basierend auf ähnlichen Artikeln
2. Einheit basierend auf ähnlichen Artikeln
3. Preis (Median) ähnlicher Artikel

KEINE hardgecodeten Keywords - alles wird aus den Daten gelernt!

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array |  |
| `description` | string | Beschreibung des neuen Artikels |
| `buchungsgruppen_id` | int | Optional: Buchungsgruppen-ID |

**Nicht beschriebene Parameter:** `notes`, `part_type`, `partnumber`, `sellprice`, `taxzone_id`, `template_parts_id`, `transdate`, `unit`, `weight`

**Rückgabe:** void

Beispiel (`POST /api/parts/`):

```json
{
  "action": "suggestPartType",
  "description": "Montage Klimaanlage"
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 417</sub>

### updatePart

Artikel (Stammdaten) aktualisieren

Aktualisiert die Stammdaten eines Artikels in der parts Tabelle.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Artikel-Daten |
| `parts_id` | int | ID des Artikels |
| `partnumber` | string | Artikelnummer, eindeutig; Fehler PARTNUMBER_EXISTS, wenn vergeben.<br>                                  Offene Aufträge der Shop-Erweiterung folgen der neuen Nummer |
| `description` | string | Beschreibung |
| `notes` | string | Langbeschreibung |
| `sellprice` | float | Verkaufspreis |
| `unit` | string | Einheit |
| `part_type` | string | Artikeltyp (part/service) |
| `buchungsgruppen_id` | int | Buchungsgruppen-ID |
| `obsolete` | bool | Veraltet-Flag |
| `weight` | float | Gewicht in defaults.weightunit, null = nicht gepflegt |
| `stockable` | bool | Lagerfähig (kivitendo führt Bestand nur für solche Artikel) |
| `rop` | float | Meldebestand (0 = keine Überwachung) |
| `warehouse_id` | int | Standardlager, null = keines |
| `bin_id` | int | Standardlagerplatz, null = keiner; muss zum Standardlager gehören |

**Rückgabe:** void

Beispiel (`POST /api/parts/`):

```json
{
  "action": "updatePart",
  "parts_id": 1,
  "description": "Test",
  "notes": "Langtext",
  "sellprice": 100,
  "unit": "Stk"
}
```

<sub>Quelle: `backend/api/parts/parts.php`, Zeile 225</sub>

### vendorPartSyncBool

Wahrheitswert aus dem Request lesen — per JSON kommt true/false, per
Formular (Aufruf mit Preisdatei) die Zeichenkette

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$wert` | mixed |  |

**Rückgabe:** bool

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 30</sub>

### vendorPartSyncConfigured

Ist das Abrufprogramm eingerichtet und ausführbar?

**Rückgabe:** bool

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 64</sub>

### vendorPartSyncFiles

Arbeitsdateien eines Laufs in backend/tmp

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$datenbank` | string | Name der Firmen-Datenbank |
| `$syncId` | int | Nummer des Laufs |

**Nicht beschriebene Parameter:** `vendor_id`

**Rückgabe:** array out (Ausgabe des Läufers), parts (Artikelliste für das Abrufprogramm),               input (hochgeladene Preisdatei, ohne Endung)

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 77</sub>

### vendorPartSyncPercent

Prozentangabe aus dem Request: leer = keine Angabe, Komma erlaubt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$wert` | mixed |  |

**Rückgabe:** string|null Zahl als Zeichenkette oder null

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 40</sub>

### vendorPartSyncSettings

Einstellungen des Abrufs aus dem Request als JSON-Text — per JSON kommt ein
Objekt, per Formular (Aufruf mit Preisdatei) dessen Text

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$wert` | mixed |  |

**Rückgabe:** string|null JSON-Objekt als Text oder null

<sub>Quelle: `backend/api/parts/vendor_part_sync.php`, Zeile 52</sub>
