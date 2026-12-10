<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul wiki

Endpunkt: `POST /api/wiki/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

12 Funktionen: 12 Aktionen (12 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`deleteWikiCategory`](#deletewikicategory) | Loescht eine Wiki-Kategorie |
| [`deleteWikiPage`](#deletewikipage) | Loescht eine Wiki-Seite (inkl. Revisionen via CASCADE) |
| [`generateSlug`](#generateslug) | Hilfsfunktion: Slug aus Titel erzeugen |
| [`getWikiCategories`](#getwikicategories) | Laedt alle Wiki-Kategorien |
| [`getWikiPage`](#getwikipage) | Laedt eine einzelne Wiki-Seite |
| [`getWikiPages`](#getwikipages) | Laedt alle Wiki-Seiten (Uebersicht) |
| [`getWikiPagesByKba`](#getwikipagesbykba) | Laedt Wiki-Artikel fuer eine bestimmte KBA (HSN+TSN) |
| [`getWikiRevisions`](#getwikirevisions) | Laedt Revisionen einer Wiki-Seite |
| [`restoreWikiRevision`](#restorewikirevision) | Stellt eine Revision wieder her (wird zum aktuellen Stand) |
| [`saveWikiCategory`](#savewikicategory) | Erstellt oder aktualisiert eine Wiki-Kategorie |
| [`saveWikiPage`](#savewikipage) | Erstellt oder aktualisiert eine Wiki-Seite |
| [`updateCategorySortOrder`](#updatecategorysortorder) | Aktualisiert die Sortierung mehrerer Kategorien (Batch) |

## Einzelbeschreibungen

### deleteWikiCategory

Loescht eine Wiki-Kategorie

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "deleteWikiCategory",
  "id": 1
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 339</sub>

### deleteWikiPage

Loescht eine Wiki-Seite (inkl. Revisionen via CASCADE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "deleteWikiPage",
  "id": 1
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 226</sub>

### generateSlug

Hilfsfunktion: Slug aus Titel erzeugen

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 8</sub>

### getWikiCategories

Laedt alle Wiki-Kategorien

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Keine Parameter |

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "getWikiCategories"
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 249</sub>

### getWikiPage

Laedt eine einzelne Wiki-Seite

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "getWikiPage",
  "id": 1
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 94</sub>

### getWikiPages

Laedt alle Wiki-Seiten (Uebersicht)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Optionale Filter: category_id, search |

**Nicht beschriebene Parameter:** `category_id`, `search`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "getWikiPages"
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 35</sub>

### getWikiPagesByKba

Laedt Wiki-Artikel fuer eine bestimmte KBA (HSN+TSN)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'hsn' und 'tsn' |

**Nicht beschriebene Parameter:** `hsn`, `tsn`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "getWikiPagesByKba",
  "hsn": "0005",
  "tsn": "ABL"
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 458</sub>

### getWikiRevisions

Laedt Revisionen einer Wiki-Seite

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'page_id' |

**Nicht beschriebene Parameter:** `page_id`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "getWikiRevisions",
  "page_id": 1
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 362</sub>

### restoreWikiRevision

Stellt eine Revision wieder her (wird zum aktuellen Stand)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'id' (revision_id) |

**Nicht beschriebene Parameter:** `employee_id`, `id`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "restoreWikiRevision",
  "id": 1
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 397</sub>

### saveWikiCategory

Erstellt oder aktualisiert eine Wiki-Kategorie

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit name, sortkey; optional: id (fuer Update) |

**Nicht beschriebene Parameter:** `id`, `name`, `sortkey`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "saveWikiCategory",
  "name": "Allgemein"
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 276</sub>

### saveWikiPage

Erstellt oder aktualisiert eine Wiki-Seite
Beim Update wird der alte Stand automatisch als Revision gespeichert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit title, content, category_id, kba_hsn, kba_tsn; optional: id (fuer Update) |

**Nicht beschriebene Parameter:** `category_id`, `content`, `employee_id`, `id`, `kba_hsn`, `kba_tsn`, `title`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "saveWikiPage",
  "title": "Testseite",
  "content": "<p>Inhalt</p>"
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 143</sub>

### updateCategorySortOrder

Aktualisiert die Sortierung mehrerer Kategorien (Batch)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Mit 'categories' als Array von {id, sortkey} |

**Nicht beschriebene Parameter:** `categories`

Beispiel (`POST /api/wiki/`):

```json
{
  "action": "updateCategorySortOrder",
  "categories": [
    {
      "id": 1,
      "sortkey": 10
    },
    {
      "id": 2,
      "sortkey": 20
    }
  ]
}
```

<sub>Quelle: `backend/api/wiki/wiki.php`, Zeile 307</sub>
