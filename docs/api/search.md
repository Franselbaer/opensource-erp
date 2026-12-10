<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul search

Endpunkt: `POST /api/search/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

1 Funktionen: 1 Aktionen (1 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`globalSearch`](#globalsearch) | Globale Schnellsuche über alle Entitätstypen |

## Einzelbeschreibungen

### globalSearch

Globale Schnellsuche über alle Entitätstypen

Durchsucht Kunden, Lieferanten, Rechnungen, Aufträge, Angebote, Artikel
und optional Fahrzeuge (wenn die Erweiterung lxcars aktiv ist).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `query` | string | Suchbegriff (min 2 Zeichen) |

Beispiel (`POST /api/search/`):

```json
{
  "action": "globalSearch",
  "query": "Test"
}
```

<sub>Quelle: `backend/api/search/global_search.php`, Zeile 13</sub>
