# Arbeitsweise in diesem Fork

Kurzfassung: Neue Arbeit entsteht in einem eigenen Branch, kommt per Pull Request nach `dev`, wird dort getestet und geht nach ein paar Runden per Pull Request nach `main`. Versionen sind Tags auf `main`.

```mermaid
flowchart LR
  F["feature/… oder bug/…<br/>von dev"] -->|"Pull Request<br/>Pipeline grün"| D["dev<br/>geschützt, Integration"]
  D -->|"Pull Request<br/>Pipeline grün"| M["main<br/>geschützt, stabil"]
  M -->|"Tag vX.Y.Z von Hand"| R["Image (GHCR)<br/>Doku-Artefakt"]
```

## Branches

| Branch | Zweck | Schutz |
|---|---|---|
| `main` | stabiler Stand, nur Versionen werden hier getaggt | geschützt |
| `dev` | Integration; hier laufen die Tests, bevor etwas nach `main` geht | geschützt |
| `feature/<thema>` | neue Funktion, Zweig von `dev` | – |
| `bug/<thema>` | Fehlerbehebung, Zweig von `dev` | – |
| `sync/upstream-<datum>` | Übernahme neuer Änderungen aus dem Original, Zweig von `dev` | – |

`main` und `dev` sind geschützt: Änderungen gehen nur per Pull Request, Force-Push und Löschen sind verboten, und die Regeln gelten auch für Administratoren.

**Bis Version 0.1.0 sind die Pflicht-Prüfungen abgeschaltet.** Während der ersten großen Aufräumarbeiten darf ein Pull Request auch ohne grüne Pipeline gemergt werden (und `[skip ci]` in der Commit-Nachricht ist nutzbar). Die Pipeline läuft trotzdem bei jedem Push und Pull Request; das Ergebnis ist maßgeblich, nur nicht erzwungen. Nach `v0.1.0` werden `Backend prüfen`, `Frontend bauen`, `Hochfahren und Rauchtest` und `Docker-Image bauen` wieder als Pflicht gesetzt.

Reine Änderungen an Dokumentation (Markdown, `docs/`, `LICENSE`, `.gitignore`, Editor-Ordner) überspringen die schweren Jobs der Pipeline von selbst, siehe [ci.md](ci.md).

## Ablauf einer Änderung

1. Branch von `dev` anlegen: `feature/<thema>` oder `bug/<thema>`, ein Thema pro Branch.
2. Kleine, in sich abgeschlossene Commits mit aussagekräftiger Nachricht. Vor dem Push `git diff --check` (keine Leerzeichen am Zeilenende).
3. Branch pushen und einen Pull Request nach `dev` öffnen. Die Pipeline läuft automatisch.
4. Ist die Pipeline grün, wird gemergt (Merge-Commit). Bis `v0.1.0` ist das Pflicht nur dem Anspruch nach, danach wieder erzwungen.
5. Nach ein paar Runden auf `dev` geht ein Pull Request von `dev` nach `main`; auch dort soll die Pipeline grün sein.
6. Eine neue Version wird von Hand als Tag auf `main` gesetzt.

Änderungen aus dem Original kommen über einen Branch `sync/upstream-<datum>`: Stand des Originals holen (`git fetch upstream`), nach `dev` mergen, Konflikte lösen, Pull Request nach `dev`.

## Versionen

Versionen folgen [SemVer](https://semver.org/lang/de/) und stehen als Tag `vX.Y.Z` auf `main`. Solange die Hauptversion 0 ist, kann sich noch alles ändern: Patch (`0.0.x`) für Fehlerbehebungen und Aufräumarbeiten, Minor (`0.x.0`) für neue Funktionen, `v1.0.0` erst bei einem als stabil eingestuften Stand.

Ein Tag `v*` löst aus:

- **CI** (`.github/workflows/ci.yml`): Bauen, Hochfahren, Rauchtest, dazu das Docker-Image; das Image wird nur bei einem Tag nach GHCR gepusht und trägt die Version als Tag (`v1.2.3` ergibt `1.2.3` und `1.2`).
- **Dokumentation** (`.github/workflows/docs.yml`): baut die Referenz aus dem Quelltext (`node tools/gen-docs.mjs`) und legt sie als Artefakt ab.

## Pipeline

Alles läuft auf GitHub-Runnern; lokal ist weder Node noch PHP, PostgreSQL oder Docker nötig. Was die Jobs prüfen, steht in [ci.md](ci.md).

## Geplant

- Schwerere Tests bei Pull Requests nach `dev`.
- Automatischer Rollout bei Pull Requests nach `main` und eine Update-Strategie.
- Eine Testberichtsseite je Version.
