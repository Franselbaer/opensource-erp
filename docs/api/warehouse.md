<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul warehouse

Endpunkt: `POST /api/warehouse/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

27 Funktionen: 23 Aktionen (23 beschrieben) und 4 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`bookStock`](#bookstock) | Lagerbuchung ausfuehren — Einlagern, Auslagern oder Umlagern. |
| [`cancelStocktakingSession`](#cancelstocktakingsession) | Eine Inventur verwerfen: Zaehlzeilen loeschen, Sitzung als abgebrochen markieren. |
| [`createDefaultWarehouse`](#createdefaultwarehouse) | Erstes Lager samt Standard-Lagerplatz in einem Schritt anlegen. |
| [`createStocktakingSession`](#createstocktakingsession) | Neue Inventur anlegen. |
| [`deleteBin`](#deletebin) | Lagerplatz loeschen — nur wenn dort nie etwas gelagert wurde. |
| [`deleteStocktakingCount`](#deletestocktakingcount) | Eine erfasste Zaehlung wieder entfernen (nur solange nicht gebucht). |
| [`getPartStock`](#getpartstock) | Ein Artikel im Detail: Bestand je Lagerplatz plus die letzten Bewegungen. |
| [`getStock`](#getstock) | Bestandsliste mit Sofortsuche. |
| [`getStockJournal`](#getstockjournal) | Lagerbewegungen mit Filtern laden. |
| [`getStocktakingList`](#getstocktakinglist) | Zaehlliste einer Inventur. |
| [`getStocktakingSessions`](#getstocktakingsessions) | Alle Inventuren mit Fortschritt laden. |
| [`getStocktakingSummary`](#getstocktakingsummary) | Zusammenfassung einer Inventur: alle Differenzen mit Mengen- und Wertwirkung. |
| [`getWarehouseOptions`](#getwarehouseoptions) | Auswahllisten fuer die Buchungsdialoge: Lager mit Plaetzen und Bewegungsarten. |
| [`getWarehouseOverview`](#getwarehouseoverview) | Lager-Cockpit: Kennzahlen, Lager mit Plaetzen und die letzten Bewegungen. |
| [`lookupPartByCode`](#lookuppartbycode) | Artikel fuer den Scanner-Modus aufloesen. |
| [`postStocktaking`](#poststocktaking) | Inventurdifferenzen buchen und die Inventur abschliessen. |
| [`recalcPartsOnhand`](#recalcpartsonhand) | Schnellfeld parts.onhand aus den Lagerbewegungen neu berechnen. |
| [`saveBin`](#savebin) | Lagerplatz anlegen oder aendern (Upsert ueber die ID) |
| [`saveStocktakingCount`](#savestocktakingcount) | Eine gezaehlte Menge erfassen oder korrigieren. |
| [`saveWarehouse`](#savewarehouse) | Lager anlegen oder aendern (Upsert ueber die ID) |
| [`setPartRop`](#setpartrop) | Meldebestand (Mindestbestand) eines Artikels setzen. |
| [`setPartStockable`](#setpartstockable) | Artikel als lagerfaehig markieren bzw. die Markierung entfernen. |
| [`undoStockTransfer`](#undostocktransfer) | Eine manuelle Lagerbuchung zuruecknehmen. |

## Einzelbeschreibungen

### bookStock

Lagerbuchung ausfuehren — Einlagern, Auslagern oder Umlagern.

Beim Umlagern entstehen zwei inventory-Zeilen mit derselben trans_id
(Abgang am Quellplatz, Zugang am Zielplatz), damit die Bewegung als ein
Vorgang erkennbar bleibt und sich am Stueck zuruecknehmen laesst.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `direction` | string | in \| out \| transfer |
| `parts_id` | int | Artikel |
| `qty` | float | Menge (immer positiv) |
| `warehouse_id` | int | Quelllager (bei "in" das Ziellager) |
| `bin_id` | int | Quellplatz (bei "in" der Zielplatz) |
| `target_warehouse_id` | int | Ziellager (nur bei "transfer") |
| `target_bin_id` | int | Zielplatz (nur bei "transfer") |
| `transfer_type_id` | int | Bewegungsart (optional, sonst Vorgabe der Richtung) |
| `chargenumber` | string | Charge (optional) |
| `bestbefore` | string | Mindesthaltbarkeitsdatum (optional) |
| `comment` | string | Bemerkung (optional) |
| `shippingdate` | string | Buchungsdatum (Standard heute) |
| `allow_negative` | bool | Buchung trotz fehlenden Bestands zulassen |
| `employee_id` | int | Mitarbeiter aus dem Frontend-Store |

**Nicht beschriebene Parameter:** `trans_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "bookStock",
  "direction": "in",
  "parts_id": 1,
  "qty": 5,
  "warehouse_id": 1,
  "bin_id": 1,
  "comment": "Wareneingang"
}
```

<sub>Quelle: `backend/api/warehouse/transfer.php`, Zeile 83</sub>

### cancelStocktakingSession

Eine Inventur verwerfen: Zaehlzeilen loeschen, Sitzung als abgebrochen markieren.

Bereits gebuchte Differenzen bleiben bestehen — sie sind echte
Lagerbewegungen und werden nicht stillschweigend entfernt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | int | Inventur-ID |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "cancelStocktakingSession",
  "session_id": 1
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 492</sub>

### createDefaultWarehouse

Erstes Lager samt Standard-Lagerplatz in einem Schritt anlegen.

Einstiegshilfe fuer Betriebe ohne eingerichtetes Lager: statt zwei Masken
genuegt ein Klick. Setzt das neue Lager gleich als Vorgabe in defaults,
damit Lieferscheine und Inventur sofort funktionieren.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `warehouse` | string | Name des Lagers (Standard "Hauptlager") |
| `bin` | string | Name des Lagerplatzes (Standard "Standard") |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "createDefaultWarehouse",
  "warehouse": "Hauptlager",
  "bin": "Standard"
}
```

<sub>Quelle: `backend/api/warehouse/warehouse.php`, Zeile 223</sub>

### createStocktakingSession

Neue Inventur anlegen.

Je Lager und Stichtag gibt es genau eine Inventur — ein zweiter Aufruf mit
denselben Werten liefert die bestehende zurueck, statt eine Dublette zu
erzeugen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `name` | string | Bezeichnung, z. B. "Jahresinventur 2026" |
| `warehouse_id` | int | Zu zaehlendes Lager |
| `cutoff_date` | string | Stichtag (YYYY-MM-DD) |
| `employee_id` | int | Mitarbeiter aus dem Frontend-Store |

**Nicht beschriebene Parameter:** `blind`, `search`, `session_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "createStocktakingSession",
  "name": "Jahresinventur",
  "warehouse_id": 1,
  "cutoff_date": "2026-12-31"
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 82</sub>

### deleteBin

Lagerplatz loeschen — nur wenn dort nie etwas gelagert wurde.

Ein Platz mit Bewegungshistorie bleibt bestehen, sonst waere die Historie
nicht mehr nachvollziehbar.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Lagerplatz-ID |

**Nicht beschriebene Parameter:** `bin`, `warehouse`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "deleteBin",
  "id": 1
}
```

<sub>Quelle: `backend/api/warehouse/warehouse.php`, Zeile 185</sub>

### deleteStocktakingCount

Eine erfasste Zaehlung wieder entfernen (nur solange nicht gebucht).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `count_id` | int | ID der Zaehlzeile |

**Nicht beschriebene Parameter:** `session_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "deleteStocktakingCount",
  "count_id": 1
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 302</sub>

### getPartStock

Ein Artikel im Detail: Bestand je Lagerplatz plus die letzten Bewegungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel-ID |
| `limit` | int | Anzahl der Bewegungen (Standard 30) |

**Nicht beschriebene Parameter:** `code`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getPartStock",
  "parts_id": 1,
  "limit": 30
}
```

<sub>Quelle: `backend/api/warehouse/stock.php`, Zeile 138</sub>

### getStock

Bestandsliste mit Sofortsuche.

Liefert je Artikel den Gesamtbestand und — direkt mitgeliefert — die
Verteilung auf Lager, Lagerplatz und Charge. Dadurch kann die Oberflaeche
eine Zeile aufklappen, ohne nachzuladen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `search` | string | Suchbegriff (Artikelnummer, Bezeichnung oder EAN) |
| `warehouse_id` | int | Nur dieses Lager (0 = alle) |
| `filter` | string | all \| below_rop \| dead \| zero |
| `dead_days` | int | Schwelle fuer Ladenhueter in Tagen (Standard 180) |
| `limit` | int | Maximale Trefferzahl (Standard 100) |
| `offset` | int | Versatz fuer das Nachladen |

**Nicht beschriebene Parameter:** `parts_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getStock",
  "search": "",
  "warehouse_id": 0,
  "filter": "all",
  "limit": 50,
  "offset": 0
}
```

<sub>Quelle: `backend/api/warehouse/stock.php`, Zeile 23</sub>

### getStockJournal

Lagerbewegungen mit Filtern laden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `date_from` | string | Von-Datum (YYYY-MM-DD, optional) |
| `date_to` | string | Bis-Datum (YYYY-MM-DD, optional) |
| `warehouse_id` | int | Nur dieses Lager (0 = alle) |
| `parts_id` | int | Nur dieser Artikel (0 = alle) |
| `direction` | string | in \| out \| transfer (leer = alle) |
| `search` | string | Suche in Artikelnummer, Bezeichnung und Bemerkung |
| `limit` | int | Maximale Trefferzahl (Standard 200) |
| `offset` | int | Versatz |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getStockJournal",
  "date_from": "2026-01-01",
  "date_to": "2026-12-31",
  "limit": 100,
  "offset": 0
}
```

<sub>Quelle: `backend/api/warehouse/journal.php`, Zeile 21</sub>

### getStocktakingList

Zaehlliste einer Inventur.

Enthaelt jeden Lagerplatz mit Buchbestand plus alle bereits erfassten
Zaehlungen. Bei `blind` = true wird der Buchbestand bewusst NICHT
mitgeschickt: Wer die Sollmenge sieht, zaehlt sie erfahrungsgemaess ab.
Nach dem Erfassen zeigt die Zusammenfassung die Differenzen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | int | Inventur-ID |
| `blind` | bool | true = Buchbestand nicht mitliefern (Standard true) |
| `search` | string | Suche in Artikelnummer und Bezeichnung |

**Nicht beschriebene Parameter:** `bin_id`, `chargenumber`, `comment`, `employee_id`, `parts_id`, `qty`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getStocktakingList",
  "session_id": 1,
  "blind": true,
  "search": ""
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 117</sub>

### getStocktakingSessions

Alle Inventuren mit Fortschritt laden.

**Nicht beschriebene Parameter:** `cutoff_date`, `employee_id`, `name`, `warehouse_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getStocktakingSessions"
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 31</sub>

### getStocktakingSummary

Zusammenfassung einer Inventur: alle Differenzen mit Mengen- und Wertwirkung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | int | Inventur-ID |

**Nicht beschriebene Parameter:** `employee_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getStocktakingSummary",
  "session_id": 1
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 322</sub>

### getWarehouseOptions

Auswahllisten fuer die Buchungsdialoge: Lager mit Plaetzen und Bewegungsarten.

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getWarehouseOptions"
}
```

<sub>Quelle: `backend/api/warehouse/warehouse.php`, Zeile 269</sub>

### getWarehouseOverview

Lager-Cockpit: Kennzahlen, Lager mit Plaetzen und die letzten Bewegungen.

Ein Aufruf, eine Abfrage — alles wird in der Datenbank zusammengesetzt und
als fertiges JSON zurueckgegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `dead_days` | int | Ab wie vielen Tagen ohne Bewegung ein Artikel als Ladenhueter gilt (Standard 180) |

**Nicht beschriebene Parameter:** `description`, `id`, `invalid`, `sortkey`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "getWarehouseOverview",
  "dead_days": 180
}
```

<sub>Quelle: `backend/api/warehouse/warehouse.php`, Zeile 18</sub>

### lookupPartByCode

Artikel fuer den Scanner-Modus aufloesen.

Trifft der Code genau einen Artikel (EAN oder Artikelnummer), wird dieser
samt Bestand direkt zurueckgegeben — der Scanner kann dann ohne weiteren
Klick zur Mengeneingabe springen. Sonst kommt eine Trefferliste.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `code` | string | Gescannter oder getippter Code |

**Nicht beschriebene Parameter:** `parts_id`, `stockable`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "lookupPartByCode",
  "code": "4001"
}
```

<sub>Quelle: `backend/api/warehouse/stock.php`, Zeile 216</sub>

### postStocktaking

Inventurdifferenzen buchen und die Inventur abschliessen.

Fuer jede Abweichung entsteht eine Lagerbuchung mit der Bewegungsart
"stocktaking"; die Zaehlzeile wird ueber inventory_id mit ihr verknuepft und
ist danach gesperrt. Zeilen ohne Abweichung erzeugen keine Buchung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | int | Inventur-ID |
| `employee_id` | int | Mitarbeiter aus dem Frontend-Store |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "postStocktaking",
  "session_id": 1
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 395</sub>

### recalcPartsOnhand

Schnellfeld parts.onhand aus den Lagerbewegungen neu berechnen.

kivitendo fuehrt parts.onhand ueber einen Trigger mit. Nach Datenimporten
oder direkten Eingriffen in die Datenbank kann das Feld von der Summe der
inventory-Zeilen abweichen — dann zeigen kivitendo-Masken einen anderen
Bestand als das Lagermodul. Diese Funktion gleicht beides wieder an.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Nur diesen Artikel abgleichen (0 = alle abweichenden) |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "recalcPartsOnhand",
  "parts_id": 0
}
```

<sub>Quelle: `backend/api/warehouse/stock.php`, Zeile 318</sub>

### saveBin

Lagerplatz anlegen oder aendern (Upsert ueber die ID)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Lagerplatz-ID (0/leer = neu anlegen) |
| `warehouse_id` | int | Lager, zu dem der Platz gehoert |
| `description` | string | Bezeichnung des Platzes |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "saveBin",
  "warehouse_id": 1,
  "description": "Regal A1"
}
```

<sub>Quelle: `backend/api/warehouse/warehouse.php`, Zeile 150</sub>

### saveStocktakingCount

Eine gezaehlte Menge erfassen oder korrigieren.

Bereits gebuchte Zaehlungen sind gesperrt — eine Korrektur danach ist eine
normale Lagerbuchung, keine Inventurzeile.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `session_id` | int | Inventur-ID |
| `parts_id` | int | Artikel |
| `bin_id` | int | Lagerplatz |
| `chargenumber` | string | Charge (optional) |
| `qty` | float | Gezaehlte Menge |
| `comment` | string | Bemerkung (optional) |
| `employee_id` | int | Mitarbeiter aus dem Frontend-Store |

**Nicht beschriebene Parameter:** `count_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "saveStocktakingCount",
  "session_id": 1,
  "parts_id": 1,
  "bin_id": 1,
  "chargenumber": "",
  "qty": 12
}
```

<sub>Quelle: `backend/api/warehouse/stocktaking.php`, Zeile 226</sub>

### saveWarehouse

Lager anlegen oder aendern (Upsert ueber die ID)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Lager-ID (0/leer = neu anlegen) |
| `description` | string | Bezeichnung des Lagers |
| `sortkey` | int | Sortierung (optional) |
| `invalid` | bool | true = ausser Betrieb |

**Nicht beschriebene Parameter:** `warehouse_id`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "saveWarehouse",
  "description": "Hauptlager",
  "sortkey": 1
}
```

<sub>Quelle: `backend/api/warehouse/warehouse.php`, Zeile 110</sub>

### setPartRop

Meldebestand (Mindestbestand) eines Artikels setzen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel-ID |
| `rop` | float | Meldebestand (0 = keine Ueberwachung) |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "setPartRop",
  "parts_id": 1,
  "rop": 5
}
```

<sub>Quelle: `backend/api/warehouse/stock.php`, Zeile 291</sub>

### setPartStockable

Artikel als lagerfaehig markieren bzw. die Markierung entfernen.

kivitendo fuehrt Bestand nur fuer Artikel mit gesetztem `stockable`. Damit
niemand deswegen im Lager haengen bleibt, laesst sich das Kennzeichen direkt
aus der Bestandsansicht setzen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel-ID |
| `stockable` | bool | true = lagerfaehig |

**Nicht beschriebene Parameter:** `rop`

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "setPartStockable",
  "parts_id": 1,
  "stockable": true
}
```

<sub>Quelle: `backend/api/warehouse/stock.php`, Zeile 268</sub>

### undoStockTransfer

Eine manuelle Lagerbuchung zuruecknehmen.

Nur moeglich, solange die in der Firmenkonfiguration eingestellte Frist
("Rückgängig-Intervall") nicht abgelaufen ist und die Buchung nicht an einem
Beleg haengt — Belegbuchungen gehoeren zum Beleg und werden dort geaendert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `trans_id` | int | Vorgangsnummer der Buchung |

Beispiel (`POST /api/warehouse/`):

```json
{
  "action": "undoStockTransfer",
  "trans_id": 1
}
```

<sub>Quelle: `backend/api/warehouse/transfer.php`, Zeile 203</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_st_bookStockSql` | Buchbestand eines Lagers zum Stichtag, aufgeschluesselt nach Platz und Charge. |
| `_wh_available` | Verfuegbare Menge an einem Lagerplatz (inkl. Charge). |
| `_wh_defaultTransferType` | Bewegungsart fuer eine Richtung ermitteln (Vorgabe, wenn der Anwender keine waehlt). |
| `_wh_employeeId` | Mitarbeiter-ID ermitteln. |
