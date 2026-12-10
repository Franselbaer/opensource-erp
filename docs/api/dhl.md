<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul dhl

Endpunkt: `POST /api/dhl/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

7 Funktionen: 4 Aktionen (4 beschrieben) und 3 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`createDhlLabel`](#createdhllabel) | DHL-Versandetikett erstellen |
| [`deleteDhlLabel`](#deletedhllabel) | DHL-Sendung stornieren |
| [`getDhlLabelPdf`](#getdhllabelpdf) | Label-PDF einer bestehenden Sendung abrufen |
| [`getDhlShipments`](#getdhlshipments) | DHL-Sendungen zu einem Beleg abrufen |

## Einzelbeschreibungen

### createDhlLabel

DHL-Versandetikett erstellen

Laedt die Empfaengeradresse aus dem Beleg (shipto oder Kundenadresse)
und erstellt ueber die DHL API ein Versandlabel.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `record_id` | array | ID des Belegs |
| `record_type` | array | Belegtyp (invoice, order, delivery_order) |
| `weight` | array | Gewicht in kg |
| `product` | array | DHL-Produkt (V01PAK, V53WPAK, V62WP) |
| `length` | array | Laenge in cm (optional) |
| `width` | array | Breite in cm (optional) |
| `height` | array | Hoehe in cm (optional) |

**Nicht beschriebene Parameter:** `shipment_no`

Beispiel (`POST /api/dhl/`):

```json
{
  "action": "createDhlLabel",
  "record_id": 1,
  "record_type": "invoice",
  "weight": 2.5,
  "product": "V01PAK"
}
```

<sub>Quelle: `backend/api/dhl/shipping.php`, Zeile 18</sub>

### deleteDhlLabel

DHL-Sendung stornieren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `shipment_no` | array | DHL Sendungsnummer |

**Nicht beschriebene Parameter:** `record_id`, `record_type`

Beispiel (`POST /api/dhl/`):

```json
{
  "action": "deleteDhlLabel",
  "shipment_no": "00340434161094042557"
}
```

<sub>Quelle: `backend/api/dhl/shipping.php`, Zeile 101</sub>

### getDhlLabelPdf

Label-PDF einer bestehenden Sendung abrufen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `shipment_no` | array | DHL Sendungsnummer |

Beispiel (`POST /api/dhl/`):

```json
{
  "action": "getDhlLabelPdf",
  "shipment_no": "00340434161094042557"
}
```

<sub>Quelle: `backend/api/dhl/shipping.php`, Zeile 171</sub>

### getDhlShipments

DHL-Sendungen zu einem Beleg abrufen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `record_id` | array | ID des Belegs |
| `record_type` | array | Belegtyp |

**Nicht beschriebene Parameter:** `shipment_no`

Beispiel (`POST /api/dhl/`):

```json
{
  "action": "getDhlShipments",
  "record_id": 1,
  "record_type": "invoice"
}
```

<sub>Quelle: `backend/api/dhl/shipping.php`, Zeile 135</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_getDhlRecipientAddress` | Empfaengeradresse aus dem Beleg ermitteln |
| `_mapCountryToISO3` | Laendername oder ISO-2-Code in ISO-3166-1 Alpha-3 umwandeln |
| `_parseStreetHouse` | Strasse und Hausnummer trennen |
