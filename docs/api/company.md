<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul company

Endpunkt: `POST /api/company/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

2 Funktionen: 2 Aktionen (2 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`createCompany`](#createcompany) | Legt eine neue Firmendatenbank an und registriert sie als Mandant |
| [`quoteIdentifier`](#quoteidentifier) | Quoted einen PostgreSQL-Bezeichner (Tabelle, DB, User) |

## Einzelbeschreibungen

### createCompany

Legt eine neue Firmendatenbank an und registriert sie als Mandant

Nur für Systemadministratoren. Die eigentliche Arbeit macht tenantCreateCompany()
(backend/api/lib/tenant.php): Datenbank anlegen, Kontenrahmen einspielen,
OSERP-Schema, DATEV-Kontenrahmen, Mandant registrieren, Benutzer/Gruppen zuordnen,
Mitarbeiter anlegen.

Ohne userIds/groupIds bekommt der anlegende Benutzer Zugang und die Gruppen,
die er in der aktuellen Firma hat, gelten auch in der neuen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `companyName` | string | Firmenname |
| `dbName` | string | Datenbankname |
| `skr` | string | Kontenrahmen: "skr03" oder "skr04" |
| `isDefault` | bool | Als Standard-Mandant in der Anmeldemaske vorauswählen (optional) |
| `userIds` | array | Benutzer-IDs mit Zugang (optional) |
| `groupIds` | array | Gruppen-IDs, die im Mandanten gelten (optional) |

Beispiel (`POST /api/company/`):

```json
{
  "action": "createCompany",
  "companyName": "Testfirma",
  "dbName": "oserp_testfirma",
  "skr": "skr03"
}
```

<sub>Quelle: `backend/api/company/company.php`, Zeile 33</sub>

### quoteIdentifier

Quoted einen PostgreSQL-Bezeichner (Tabelle, DB, User)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | string | Bezeichner |

**Nicht beschriebene Parameter:** `companyName`, `dbName`, `groupIds`, `isDefault`, `skr`, `userIds`

**Rückgabe:** string Gequoteter Bezeichner

<sub>Quelle: `backend/api/company/company.php`, Zeile 10</sub>
