# Hinweis zu diesem Fork

Dieses Repository ist ein **inoffizieller Fork** von
[Ciatronical/opensource-erp](https://github.com/Ciatronical/opensource-erp) (OSERP, OpensourceERP) von Inter-Data.
Er ist nicht das Original, wird nicht von Inter-Data betreut und steht in keiner Verbindung zu dessen Diensten.

## Herkunft und Änderungen

Ausgangspunkt ist der Stand `36fe8a8c` des Originals vom 10.12.2026, im Fork als Tag `v0.0.1` markiert.
Seitdem wurden in diesem Fork unter anderem geändert (Einzelheiten stehen in der Git-Historie):

- Pipeline für Bauen, Hochfahren, Rauchtest und Docker-Image (`.github/workflows/ci.yml`, `ci/`)
- `docker/web/Dockerfile` nach Änderungshäufigkeit der Schichten geordnet, `.dockerignore` angepasst
- Repository aufgeräumt: Datensicherung unter `log/`, Backup-Datei der Compose-Datei, `.claude/projects/`, `_actest/`, `.vscode/` entfernt, `.gitignore` ergänzt
- Dokumentations-Generator `tools/gen-docs.mjs` (die erzeugten Seiten entstehen in der Pipeline), `docs/architektur.md`, `docs/ci.md`
- CLA-Job der Pipeline läuft nur im Original-Repository
- Dieser Hinweis und `docs/arbeitsweise.md`

Jede weitere Änderung steht in der Historie des Forks; Versionen sind als Tags `vX.Y.Z` markiert.

## Lizenz

Wie das Original steht dieser Fork unter der **GNU Affero General Public License, Version 3 oder (nach Wahl) jeder späteren Version** (`LICENSE`).
Die Urheberrechtshinweise des Originals (Copyright (C) 2026 Inter-Data (Ciatronical)) bleiben unverändert erhalten. Die Änderungen dieses Forks stehen ebenfalls unter AGPL-3.0 oder später;
das Urheberrecht daran liegt bei den Beitragenden des Forks (siehe Git-Historie).

Das Contributor License Agreement (`CLA.md`) gilt für Beiträge zum Original-Repository, nicht für diesen Fork.
Wer eine Änderung an das Original schicken will, muss dort das CLA unterschreiben.

## Quelltext (§ 13 AGPL)

Wer eine Fassung aus diesem Fork als Netzdienst betreibt, muss den Nutzern den Quelltext der betriebenen Fassung anbieten.
Der vollständige Quelltext jeder Version liegt in diesem Repository; die Docker-Images tragen als Label den Verweis auf ihn (`org.opencontainers.image.source`)
und sind nach dem Git-Tag der Version benannt.

## Namen und Logos

Name und Logos von OSERP stammen vom Original. Die AGPL überträgt daran keine Rechte. Dieser Fork nutzt sie nur zur Benennung der Herkunft und führt keine eigene Marke ein.

## Offene Punkte zu Dateien Dritter

Einige Dateien stammen aus dem Original und sind dort nicht in `docs/drittkomponenten.md` aufgeführt. Ihre Herkunft und die Rechte zur Weitergabe sind **nicht geklärt**:

- `dev/Datev/*.pdf` (DATEV-Kontenrahmen SKR03 und SKR04)
- `backend/upstall/lxcars/company_data/kba_lxcars.csv` (Daten des Kraftfahrt-Bundesamts)
- `backend/upstall/crm/company_data/zipcode_location_oserp.csv`
- `docs/features/FinTS-Produktregistrierung_V1.0.4.pdf` und `promotion/FinTS-Produktregistrierung_V1.0.4.pdf`
- Briefköpfe und Logos unter `backend/templates-default/` und `promotion/`

Wer Rechte an einer dieser Dateien hat und ihre Weitergabe nicht wünscht, meldet sich bitte über ein Issue in diesem Repository; die Datei wird dann entfernt.
