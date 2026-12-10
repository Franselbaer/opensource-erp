<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul demo

Endpunkt: `POST /api/demo/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

1 Funktionen: 1 Aktionen (1 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`resetDemo`](#resetdemo) | Setzt die Demo-Datenbank auf den Ausgangszustand zurück |

## Einzelbeschreibungen

### resetDemo

Setzt die Demo-Datenbank auf den Ausgangszustand zurück

Stellt den pg_dump-Snapshot wieder her, den der Web-Container beim Start
anlegt und den ./scripts/docker.sh demo-reseed erneuert, und löscht alle
aktiven Sessions.

Alles läuft in einer einzigen Transaktion und bricht beim ersten Fehler ab:
Entweder ist die Datenbank danach vollständig auf dem Stand des Snapshots,
oder sie bleibt, wie sie war. Ohne das liefe psql nach einem Fehler weiter —
Tabellen, die sich nicht löschen ließen, bekämen ihre Zeilen ein zweites
Mal, und der Aufruf meldete trotzdem Erfolg.

Vor dem Snapshot wird das Schema public entfernt und leer neu angelegt. Der
Snapshot löscht nur, was er selbst kennt: Schaltet ein Besucher eine
Erweiterung ein, legt das Schema-Update Tabellen mit Fremdschlüsseln auf
bestehende Tabellen an, und an denen scheiterte das Löschen. Besitzer und
Rechte des Schemas entsprechen danach wieder dem PostgreSQL-Standard, damit
ein späterer pg_dump das Schema nicht als abweichend mitsichert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Eingabedaten (wird nicht verwendet) |

Beispiel (`POST /api/demo/`):

```json
{
  "action": "resetDemo"
}
```

<sub>Quelle: `backend/api/demo/demo.php`, Zeile 27</sub>
