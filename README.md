# OSERP (OpensourceERP)

> **Inoffizieller Fork** von [Ciatronical/opensource-erp](https://github.com/Ciatronical/opensource-erp) mit eigenen Änderungen. Lizenz unverändert AGPL-3.0 oder später. Herkunft, Änderungen und offene Punkte: [FORK.md](FORK.md). Arbeitsweise: [docs/arbeitsweise.md](docs/arbeitsweise.md).

**Das moderne Web-ERP** — gebaut mit dem Ziel, ERP endlich so bedienbar zu machen, wie man es von modernen Webanwendungen erwartet. Läuft eigenständig (Setup-Assistent legt Auth-Datenbank, Administrator und Firmen an — siehe `docs/features/benutzerverwaltung.md`) und bleibt 100% kompatibel mit bestehenden kivitendo-Datenbanken.

**Konzept: UX First**

[Live-Demo](https://demo.opensourceerp.dev/) · [GitHub](https://github.com/Ciatronical/opensource-erp)

### Tech-Stack

| Bereich | Technologie |
|---|---|
| Frontend | Vue 3, Vuetify 3, Vite 7, Pinia, Vue Router 4 |
| Backend | PHP 8, PostgreSQL 16 |
| Echtzeit | Node.js 26 SSE-Server |
| Kalender | FullCalendar v6 |
| Editor | Tiptap (Rich Text) |
| Charts | Chart.js |
| Dateimanager | VueFinder |
| Drag & Drop | Vuedraggable |
| Telefon | libphonenumber-js |
| Deployment | Lokal (Apache) oder Docker · Let's Encrypt SSL |

---

## Dokumentation

Einstieg: **[docs/README.md](docs/README.md)** mit allen Seiten, den Funktionen und dem Stand der Dokumentation.

| Thema | Seite |
|---|---|
| Aufbau und Ablauf eines API-Aufrufs | [docs/architektur.md](docs/architektur.md) |
| Alle Funktionen im Überblick | [docs/features/alle-features.md](docs/features/alle-features.md) |
| Installation auf einem Server | [install/README.md](install/README.md) |
| Betrieb mit Docker | [docker/README.md](docker/README.md), [docker/SETUP_DEMO.md](docker/SETUP_DEMO.md) |
| Konfiguration (`settings.ini`) | [docs/settings-ini.md](docs/settings-ini.md) |
| Entwicklungsumgebung und Richtlinien | [dev/DEVELOPER.md](dev/DEVELOPER.md), [CONTRIBUTING.md](CONTRIBUTING.md) |
| Pipeline, Rauchtest, Docker-Image | [docs/ci.md](docs/ci.md) |
| Arbeitsweise und Branch-Modell dieses Forks | [docs/arbeitsweise.md](docs/arbeitsweise.md) |
| Drittkomponenten und ihre Lizenzen | [docs/drittkomponenten.md](docs/drittkomponenten.md) |

Die Referenz zur Backend-API und zum Frontend wird aus den Kommentaren im Quelltext erzeugt. Sie entsteht bei jedem Versions-Tag in der Pipeline (Artefakt `docs-<Tag>` des Workflows "Dokumentation") und lokal mit `node tools/gen-docs.mjs --referenz`.

---

## Funktionen im Überblick

Jede Zeile führt zur ausführlichen Beschreibung.

| Bereich | Inhalt |
|---|---|
| [Kunden und Lieferanten (CRM)](docs/features/crm.md) | Stammdaten, Kontakte, mehrere Adressen, Dublettenprüfung, USt-IdNr.-Prüfung über VIES, Preisgruppen, Dateimanager, Kunden-Dashboard |
| [Faktura](docs/features/faktura.md) | Angebot, Auftrag, Rechnung, Lieferschein, Gutschrift, Bestellung; Konvertierung zwischen Belegarten, PDF, Versand per E-Mail oder WhatsApp, Entwürfe |
| [Wiederkehrende Rechnungen](docs/features/wiederkehrende-rechnungen.md) | Rechnungen nach Zeitplan erzeugen |
| [Lager und Inventur](docs/features/lager.md) | Bestand je Lager, Lagerplatz und Charge, ein Buchungsdialog, Scanner-Modus, Inventur mit Blindzählung, Bewegungsjournal |
| [Umsatzsteuer-Voranmeldung](docs/features/ustva.md) | Kennzahlen aus gebuchten Vorfällen, Soll- und Ist-Versteuerung, Nachweis je Kennzahl, Festschreiben, CSV-Export |
| [Buchhaltung](docs/features/buchhaltung.md) | Eingangsrechnungen, Buchungen, Offene Posten, Mahnwesen, Kontenrahmen, DATEV-Export |
| [Banking](docs/features/banking.md) | Bankanbindung per FinTS, Umsätze, SEPA-Überweisungen und Lastschriften, Abgleich |
| [E-Mail](docs/features/email.md) | IMAP-Posteingang, Versand über SMTP, Zuordnung zu Kunden, Journal, mehrere Konten |
| [WhatsApp Business](docs/features/whatsapp.md) | Nachrichten senden und empfangen, Vorlagen, Erinnerungen, Echtzeit-Status |
| [Telefonie](docs/features/telefonie-crmti.md) | Anrufliste, Zuordnung zu Kunden, Click-to-Call, Transkription und Zusammenfassung von Gesprächen |
| [Kalender](docs/features/kalender.md) | Monats-, Wochen- und Tagesansicht, Termine per Drag and Drop, Kategorien |
| [Wiki](docs/features/wiki.md) | Wissensdatenbank mit Rich-Text-Editor, Kategorien, Versionierung |
| [Benutzer und Rechte](docs/features/benutzerverwaltung.md) | Rollen, Rechte je Belegart, Gruppen, Benutzereinstellungen |
| [System und Konfiguration](docs/features/system.md) | Firmenkonfiguration, Mehrere Firmen mit getrennten Datenbanken, Nummernkreise, Feature-Schalter, Entwickler-Werkzeuge |

Weitere Bereiche (Shop, Kfz-Werkstatt, Kamera, Kennzeichenerkennung, Kleinanzeigen und mehr) stehen im [Funktionsindex](docs/features/index.md).

Querschnitt: 21 Sprachen über vue-i18n, Echtzeit-Benachrichtigungen über Server-Sent Events, Datenschutz-Funktionen (Datenschutzerklärung, Löschanträge).

## Architektur-Philosophie

| Prinzip | Umsetzung |
|---|---|
| UX First | Jede Designentscheidung priorisiert Bedienbarkeit |
| Logik in der Datenbank | SQL statt PHP — PHP ist nur Transport-Layer |
| Ein Request = Eine Query | Keine Daten-Assemblierung im Backend |
| Single Source of Truth | Pinia-Store verhindert doppelte API-Calls |
| Kein Hardcoding | Alles kommt aus der Datenbank — keine statischen Listen im Code |
| Prepared Statements | Konsequent parametrisierte Queries, keine String-Interpolation |
| Responsive Design | Desktop, Tablet, Mobil — eine Codebasis |
| 100% kivitendo-kompatibel | Funktioniert mit bestehenden kivitendo-Datenbanken |

---

## Integrationen

- **Meta WhatsApp Business API** — Messaging direkt im ERP
- **Brevo (Sendinblue)** — E-Mail-Marketing und Templates
- **OpenAI Whisper** — Anruftranskription (Speech-to-Text)
- **Anthropic Claude** — KI-Zusammenfassungen und Vorschläge
- **VIES** — EU-weite USt-IdNr.-Validierung
- **IMAP/SMTP** — Vollintegrierter E-Mail-Client
- **Telefonanlagen** — Click-to-Call
- **DATEV** — Buchhaltungsexport

---

## Schnellstart

Die vollständigen Anleitungen stehen in [install/README.md](install/README.md) (Server) und [docker/README.md](docker/README.md) (Docker).

**Frische Maschine:** `./install/install.sh` richtet den kompletten Stack ein (Pakete, PHP-FPM, Build, Apache, Dienste). Danach legt der Setup-Assistent im Browser Datenbank, Administrator und erste Firma an. Alle Schlüssel der erzeugten `settings.ini`: [docs/settings-ini.md](docs/settings-ini.md).

**Entwicklung:** `./scripts/dev.sh` startet den Entwicklungsserver auf http://localhost:5173 (Voraussetzungen: PHP 8, Composer, PostgreSQL 16, Node.js 26).

**Docker:**

```bash
cp docker/.env.example docker/.env     # mindestens POSTGRES_PASSWORD setzen
./scripts/docker.sh up-db              # Datenbank-Container; Datenbanken einrichten, siehe docker/SETUP_DEMO.md
./scripts/docker.sh up-web             # Web-Container, erreichbar unter http://localhost:8080
```

SSL mit Let's Encrypt: `DOMAIN` und `CERTBOT_EMAIL` in `docker/.env` setzen, der Web-Container holt die Zertifikate selbst (Einzelheiten in [docker/README.md](docker/README.md)).

**Docker-Image dieses Forks:** Zu jedem Versions-Tag `vX.Y.Z` baut die Pipeline ein Image `ghcr.io/franselbaer/opensource-erp/web:X.Y.Z` (siehe [docs/ci.md](docs/ci.md)).

---

## Troubleshooting

**Port belegt?** `sudo lsof -i :5173`

**Datenbank-Verbindung fehlgeschlagen?** Zugangsdaten in `backend/config/settings.ini` prüfen, läuft PostgreSQL? (`sudo systemctl status postgresql`)

**Docker-Logs:** `./scripts/docker.sh logs web` und `./scripts/docker.sh logs db`

Weitere Fälle (Zertifikate, Port-Konflikte, Neuanfang): Abschnitt "Troubleshooting" in [docker/README.md](docker/README.md).

---

## Lizenz

Copyright (C) 2026 Inter-Data (Ciatronical)

OSERP ist freie Software: Sie dürfen es unter den Bedingungen der **GNU Affero General Public License, Version 3** oder (nach Ihrer Wahl) jeder späteren Version weitergeben und verändern. Der vollständige Lizenztext liegt in der Datei [LICENSE](LICENSE).

Das Programm wird in der Hoffnung bereitgestellt, dass es nützlich ist, aber **ohne jede Gewährleistung**, auch ohne die stillschweigende Zusicherung der Marktgängigkeit oder der Eignung für einen bestimmten Zweck.

Wer eine veränderte Fassung von OSERP als Netzdienst betreibt, muss den Nutzern dieses Dienstes den Quelltext der veränderten Fassung anbieten (§ 13 AGPL).

Eine Übersicht der verwendeten Drittkomponenten und ihrer Lizenzen steht in [docs/drittkomponenten.md](docs/drittkomponenten.md), die vollständigen Lizenztexte in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).

Beiträge sind willkommen, siehe [CONTRIBUTING.md](CONTRIBUTING.md). Voraussetzung ist das [Contributor License Agreement](CLA.md).

**Kommerzielle Lizenz auf Anfrage.** Wer OSERP ohne die Bedingungen der AGPL einsetzen möchte, etwa ohne Offenlegung eigener Anpassungen, kann bei Inter-Data eine kommerzielle Lizenz anfragen.
