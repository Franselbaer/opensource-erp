<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul docs

Endpunkt: `POST /api/docs/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

14 Funktionen: 14 Aktionen (14 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`docsAbout`](#docsabout) | Über-Seite für die Website: Aufbau, Namen und Links aus about.data.json, |
| [`docsAll`](#docsall) | Alle Dokumente mit Metadaten, sortiert nach Gruppe, Rubrik, Reihenfolge, Titel |
| [`docsCatalog`](#docscatalog) | Der Feature-Katalog: maschinenlesbare Fassung der gesamten Dokumentation |
| [`docsDir`](#docsdir) | Verzeichnis der Feature-Dokumentation |
| [`docsExtensions`](#docsextensions) | Erweiterungen mit Titel und Beschreibung aus backend/upstall/&lt;name&gt;/extension.json |
| [`docsParseFrontMatter`](#docsparsefrontmatter) | Trennt Front Matter und Inhalt einer Markdown-Datei |
| [`docsPlainText`](#docsplaintext) | Markdown-Auszeichnung aus einer Zeile entfernen (für Kurztexte im Katalog) |
| [`docsReadMeta`](#docsreadmeta) | Metadaten einer Datei: Front Matter, ergänzt um Titel aus der ersten |
| [`docsSections`](#docssections) | Zerlegt einen Markdown-Text in Abschnitte (Überschriften mit erstem Absatz) |
| [`getDoc`](#getdoc) | Gibt den Inhalt einer Doku-Seite zurück (Markdown ohne Front Matter) samt Metadaten |
| [`getDocsCatalog`](#getdocscatalog) | Liefert den Feature-Katalog als JSON (Vorschau und Export) |
| [`getDocsList`](#getdocslist) | Gibt die Liste aller Doku-Seiten mit Metadaten zurück, dazu die bekannten |
| [`getDocsPublishSettings`](#getdocspublishsettings) | Einstellungen der Website-Veröffentlichung lesen (Adresse, ob ein Schlüssel |
| [`publishDocsToWebsite`](#publishdocstowebsite) | Feature-Katalog auf der Website veröffentlichen |

## Einzelbeschreibungen

### docsAbout

Über-Seite für die Website: Aufbau, Namen und Links aus about.data.json,
dazu die Texte aller Sprachen aus den Sprachdateien der Seite

Dieselben Dateien, aus denen OSERP die Seite „Über OSERP“ baut — die
Website zeigt damit immer denselben Stand. Sie ist die einzige Fassung, die
Suchmaschinen sehen sollen; OSERP selbst trägt noindex (index.html).

**Rückgabe:** array|null null, wenn die Dateien fehlen

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 271</sub>

### docsAll

Alle Dokumente mit Metadaten, sortiert nach Gruppe, Rubrik, Reihenfolge, Titel

**Rückgabe:** array [['meta' =&gt; ..., 'body' =&gt; ...], ...]

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 86</sub>

### docsCatalog

Der Feature-Katalog: maschinenlesbare Fassung der gesamten Dokumentation

Für die Website und für den Export. Enthält je Seite die Metadaten, die
Abschnitte (Überschrift, Kurztext, Einzelpunkte, Kennzeichnungen) und den
vollständigen Markdown-Text, dazu die Erweiterungen und die Version.

**Rückgabe:** array

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 226</sub>

### docsDir

Verzeichnis der Feature-Dokumentation

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 17</sub>

### docsExtensions

Erweiterungen mit Titel und Beschreibung aus backend/upstall/&lt;name&gt;/extension.json

**Rückgabe:** array name =&gt; ['name', 'title', 'icon', 'description']

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 109</sub>

### docsParseFrontMatter

Trennt Front Matter und Inhalt einer Markdown-Datei

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$raw` | string | Dateiinhalt |

**Rückgabe:** array ['meta' =&gt; array, 'body' =&gt; string]

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 27</sub>

### docsPlainText

Markdown-Auszeichnung aus einer Zeile entfernen (für Kurztexte im Katalog)

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 211</sub>

### docsReadMeta

Metadaten einer Datei: Front Matter, ergänzt um Titel aus der ersten
Überschrift und Vorgaben für Dateien ohne Front Matter

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$file` | string | Pfad |

**Rückgabe:** array

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 57</sub>

### docsSections

Zerlegt einen Markdown-Text in Abschnitte (Überschriften mit erstem Absatz)

Grundlage der maschinenlesbaren Feature-Liste: jede Überschrift ist ein
Feature bzw. eine Funktionsgruppe, der erste Absatz die Kurzbeschreibung,
die Aufzählungspunkte die Einzelfunktionen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$body` | string | Markdown ohne Front Matter |

**Rückgabe:** array [['level', 'title', 'anchor', 'text', 'items', 'tags']]

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 167</sub>

### getDoc

Gibt den Inhalt einer Doku-Seite zurück (Markdown ohne Front Matter) samt Metadaten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `slug` | string | Dateiname ohne .md |

Beispiel (`POST /api/docs/`):

```json
{
  "action": "getDoc",
  "slug": "lxcars"
}
```

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 142</sub>

### getDocsCatalog

Liefert den Feature-Katalog als JSON (Vorschau und Export)

Beispiel (`POST /api/docs/`):

```json
{
  "action": "getDocsCatalog"
}
```

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 292</sub>

### getDocsList

Gibt die Liste aller Doku-Seiten mit Metadaten zurück, dazu die bekannten
Erweiterungen — die Oberfläche gliedert daraus Kernsystem, Erweiterungen
und Rubriken.

**Nicht beschriebene Parameter:** `slug`

Beispiel (`POST /api/docs/`):

```json
{
  "action": "getDocsList"
}
```

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 131</sub>

### getDocsPublishSettings

Einstellungen der Website-Veröffentlichung lesen (Adresse, ob ein Schlüssel
hinterlegt ist, letzte Veröffentlichung) — nur Systemadministratoren

**Nicht beschriebene Parameter:** `token`, `url`

Beispiel (`POST /api/docs/`):

```json
{
  "action": "getDocsPublishSettings"
}
```

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 302</sub>

### publishDocsToWebsite

Feature-Katalog auf der Website veröffentlichen

Schickt den Katalog als JSON per POST an die eingestellte Adresse
(Kopf `Authorization: Bearer &lt;Schlüssel&gt;`); die Website antwortet mit
JSON `{"success": true, ...}`. Adresse und Schlüssel werden mitgegeben
und gespeichert (ein leerer Schlüssel behält den gespeicherten). Das
Ergebnis bleibt als letzte Veröffentlichung stehen. Schnittstelle:
docs/website-schnittstelle.md. Nur Systemadministratoren.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `url` | string | Adresse der Website-Schnittstelle (optional, sonst gespeichert) |
| `token` | string | Zugangsschlüssel (optional, leer = gespeicherten behalten) |

Beispiel (`POST /api/docs/`):

```json
{
  "action": "publishDocsToWebsite",
  "url": "https://opensourceerp.dev/api/features",
  "token": ""
}
```

<sub>Quelle: `backend/api/docs/docs.php`, Zeile 331</sub>
