# Continuous Integration (Grundgerüst)

Die Pipeline `.github/workflows/ci.yml` prüft bei jedem Push und Pull Request, dass
OSERP zusammengebaut werden kann, hochfährt und sich ein Administrator anmelden kann.
Sie läuft komplett auf GitHub-Runnern, lokal braucht es dafür weder Node, PHP,
PostgreSQL noch Docker.

## Reine Doku-Änderungen überspringen

Der Job `changes` prüft, welche Dateien sich gegenüber dem Stand vor dem Push oder PR geändert haben. Sind es
nur Markdown-Dateien, `docs/`, `promotion/`, `.claude/`, `.vscode/`, `_actest/`, `LICENSE` oder `.gitignore`,
werden Frontend, Backend, Rauchtest und Docker-Image übersprungen. Für den Branch-Schutz gelten übersprungene
Jobs als bestanden, die Pull Requests lassen sich also trotzdem mergen. Der Workflow selbst wird nicht per
Pfadfilter abgeschaltet, sonst blieben die Pflicht-Checks offen. Tags und manuelle Läufe bauen immer alles.

## Jobs

| Job | Was geprüft wird |
|---|---|
| `frontend` | `composer install` (das Vite-Plugin `api-health-check` braucht `backend/vendor`), `npm ci`, `npm run check:routes`, `npm run build`; `dist/` geht als Artefakt an den Rauchtest |
| `backend` | `composer install`, `php tools/check-api-health.php` (Syntax, fehlende Requires, Ausgabe vor `<?php`) |
| `smoke` | frische PostgreSQL 16, Einrichtung mit `tools/oserp-setup.php` (Auth-Datenbank, Administrator, erste Firma), PHP-Server mit gebautem Frontend, danach `ci/smoke.sh` |
| `docker-image` | baut `docker/web/Dockerfile`, startet das Image aber nicht; Layer-Cache im Actions-Cache und als Registry-Cache auf GHCR (`ghcr.io/<repo>-buildcache:web`, geschrieben nur vom Branch `local` und von Versions-Tags, gelesen von allen Läufen außer Pull Requests). Die Image-Version ist der Git-Tag: `v1.2.3` ergibt `ghcr.io/<repo>/web:1.2.3`, gepusht wird nur bei einem Tag `v*` |

## Rauchtest (`ci/smoke.sh`)

1. Die Startseite wird ausgeliefert (`div#app`), unbekannte Frontend-Pfade fallen auf `index.html` zurück.
2. Nach dem Login meldet `setup/status` `stage = ready` (vorher ist die Aktion nach der Einrichtung nicht mehr öffentlich).
3. `getClients` liefert mindestens einen Mandanten.
4. Login `admin`/`admin` am ersten Mandanten gelingt.
5. `restoreSession` erkennt die Sitzung über das Cookie.

`ci/router.php` bildet für den PHP-Server nach, was Apache im Container tut: `/api` geht an
`backend/api`, alles andere an `dist/`.

## Grenzen

- Der Rauchtest prüft das Grundgerüst, keine Fachlogik. Erweiterungen aus `backend/upstall/`
  (CRM, lxcars, immo) werden noch nicht eingespielt.
- Der SSE-Server (`backend/sse`) und die Hardware-Anbindungen (Scanner, Kamera, Telefon)
  laufen nicht mit.
- Die PostgreSQL-Instanz im Runner ist eine Wegwerf-Datenbank mit einem Kennwort, das nur
  in der Pipeline steht.

## Lokal ausführen

Nicht vorgesehen. Wer die Pipeline ohne Push testen will, kann sie mit
[act](https://github.com/nektos/act) starten (braucht Docker).

## Sicherheit

Alle Actions sind auf feste Commit-SHAs gepinnt (Version im Kommentar). Aktualisieren geht manuell oder mit Dependabot.
