<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# OSERP – Dokumentation

OSERP (OpensourceERP) ist ein Web-ERP mit Vue-3-Frontend, PHP-8-Backend und PostgreSQL 16. Diese Seite ist der Einstieg in die Dokumentation. Die Referenzseiten für API und Frontend entstehen aus den Kommentaren im Quelltext (`node tools/gen-docs.mjs --referenz`), die Feature-Beschreibungen sind von Hand geschrieben.

## Überblick

```mermaid
flowchart LR
  B[Browser<br/>Vue 3 + Vuetify] -->|statische Dateien| W[Apache<br/>dist/]
  B -->|POST /api/modul/| A[PHP-FPM<br/>backend/api]
  B -.->|Echtzeit /sse/| S[Node.js<br/>SSE-Server]
  A --> D[(PostgreSQL 16<br/>Auth- und Firmen-Datenbank)]
  S --> D
```

Aufbau und Ablauf eines API-Aufrufs: [Architektur](architektur.md).

## Erste Schritte

| Thema | Seite |
|---|---|
| Installation auf einem Server | [install/README.md](../install/README.md) |
| Betrieb mit Docker | [docker/README.md](../docker/README.md), [docker/SETUP_DEMO.md](../docker/SETUP_DEMO.md) |
| Entwicklungsumgebung | [dev/DEVELOPER.md](../dev/DEVELOPER.md) |
| Mitwirken, Richtlinien, CLA | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| Pipeline und Rauchtest | [docs/ci.md](ci.md) |
| Arbeitsweise und Branch-Modell | [docs/arbeitsweise.md](arbeitsweise.md) |
| Hinweis zum Fork, Lizenz und Herkunft | [FORK.md](../FORK.md) |

## Anleitungen und Konfiguration

| Seite | Titel |
|---|---|
| [arbeitsweise.md](arbeitsweise.md) | Arbeitsweise in diesem Fork |
| [architektur.md](architektur.md) | Architektur |
| [belegsuche.md](belegsuche.md) | Belegsuche und „Magisch Buchen" |
| [ci.md](ci.md) | Continuous Integration (Grundgerüst) |
| [dhl-setup.md](dhl-setup.md) | DHL Versand - Einrichtung |
| [drittkomponenten.md](drittkomponenten.md) | Drittkomponenten und Lizenzen |
| [settings-ini.md](settings-ini.md) | settings.ini — Konfiguration der Installation |
| [website-schnittstelle.md](website-schnittstelle.md) | Website-Schnittstelle: Feature-Katalog nach opensourceerp.dev |
| [whatsapp-setup.md](whatsapp-setup.md) | WhatsApp Business API einrichten (Meta Cloud API) |

## Referenz

Die Referenz zu API und Frontend wird beim Taggen einer Version in der Pipeline erzeugt (Artefakt `docs-<Tag>` des Workflows „Dokumentation“) und steht nicht im Repository. Lokal entsteht sie mit `node tools/gen-docs.mjs --referenz`.

| Bereich | Umfang | mit Beschreibung |
|---|---|--:|
| Backend-API | 43 Module, 2470 Funktionen | 96 % |
| Frontend | 11 Bereiche, 583 Komponenten und Ansichten | 68 % |

```mermaid
pie showData title Backend-Funktionen: Beschreibung vorhanden
  "mit Beschreibung" : 2377
  "ohne Beschreibung" : 93
```

## Funktionen von OSERP

### core

| Funktion | Kurzbeschreibung | Status |
|---|---|---|
| [Gesamtübersicht aller Features](features/alle-features.md) | Vollständige Aufstellung von Kernsystem und Erweiterungen in einem Dokument — die maschinenlesbare Feature-Liste | stable |
| [CRM](features/crm.md) | Kunden- und Lieferantenverwaltung, Kontakte, Kontakthistorie, Kommunikation | stable |
| [Faktura](features/faktura.md) | Angebote, Aufträge, Rechnungen, Lieferscheine, Gutschriften, E-Rechnung | stable |
| [Wiederkehrende Rechnungen](features/wiederkehrende-rechnungen.md) | Abos, Mieten und Wartungsverträge automatisch abrechnen — mit Vorschau, Kündigungsfristen und Preisanpassung | stable |
| [Banking](features/banking.md) | Bankanbindung per FinTS, Kontoumsätze, SEPA-Überweisungen, Zuordnung, Sammelbuchung, Belege je Umsatz, Kartenabrechnungen | stable |
| [Buchhaltung](features/buchhaltung.md) | Belege, Buchungen, offene Posten, Mahnwesen, Belegquellen und „Magisch Buchen“, DATEV-Export | stable |
| [UStVA](features/ustva.md) | Umsatzsteuer-Voranmeldung aus den echten Buchungen, mit Nachweis je Kennzahl | stable |
| [GoBD: Belege](features/gobd-belege.md) | Wie Belege revisionssicher abgelegt und mit Buchungen verknüpft werden | stable |
| [GoBD: Maßnahmen](features/gobd-massnahmen.md) | Verfahrensdokumentation der GoBD-Maßnahmen in OpensourceERP | stable |
| [Lager](features/lager.md) | Bestandsführung auf kivitendo-Tabellen, Scanner-Modus und geführte Inventur | stable |
| [Briefe und Postversand](features/briefe.md) | Briefe an Kunden und Lieferanten schreiben und mit Belegen elektronisch per Post versenden – Hybridbrief über PIN AG oder LetterXpress | stable |
| [Rundschreiben](features/rundschreiben.md) | Eine Nachricht an bis zu 300 Kunden und Lieferanten – per Telegram, WhatsApp oder E-Mail, kostenbewusst und in Etappen, mit gespeicherten Verteilern | stable |
| [E-Mail](features/email.md) | IMAP/SMTP-Integration mit automatischer Kundenzuordnung | stable |
| [WhatsApp](features/whatsapp.md) | Business-Messaging über die WhatsApp Business API | stable |
| [SMS](features/sms.md) | Kurznachrichten an Kunden und Lieferanten über seven.io – Gespräche, Belege als Link, Antworten und automatische Ausweich-SMS, wenn eine WhatsApp nicht ankommt | stable |
| [Telegram](features/telegram.md) | Kundenchat über den Firmen-Bot (Antworten auf SMS, Fotos, Dokumente), Sprachnotizen und Anschlagtafel | stable |
| [Telefonie (CRMTI)](features/telefonie-crmti.md) | CTI-Anbindung über Asterisk: Anruferkennung in Echtzeit, Mitschnitt, Transkription | stable |
| [DHL](features/dhl.md) | Versandintegration mit Label-Druck | stable |
| [Personalakten und Personalschreiben](features/personal.md) | Mitarbeiter in einer Minute einstellen, Abmahnung, Kündigung, Vertrag und Zeugnis aus Vorlagen mit Eingabefeldern, Personalstammblatt und Personalakte | stable |
| [Kalender](features/kalender.md) | Terminplanung mit Echtzeit-Updates und Wall-Display | stable |
| [Wiki](features/wiki.md) | Internes Wissenssystem mit Kategorien und Versionierung | stable |
| [Weroni](features/weroni.md) | KI-Assistentin für Datenanalyse, Belegerkennung und Aufgaben | stable |
| [Videoüberwachung](features/camera.md) | IP-Kameras, Objekterkennung, Ereignisse und Regeln — ohne Fremdsoftware | stable |
| [Benutzer und Firmen](features/benutzerverwaltung.md) | Benutzer, Berechtigungsgruppen und Firmen (Mandanten) verwalten — Setup-Assistent ohne kivitendo | stable |
| [System und Werkzeuge](features/system.md) | Firmen- und Systemeinstellungen, Einstellungssuche, Update, Developer-Tools (SQL-Tool abgesichert und protokolliert), Log-Viewer, KI-Modellwahl, Schalter für externe KI | stable |
| [Vorlageneditor](features/vorlageneditor.md) | Druckvorlagen für Rechnung, Angebot, Auftrag und Lieferschein per Drag & Drop gestalten — mit Firmendaten, echten Belegwerten und PDF-Vorschau | stable |

### extension

| Funktion | Kurzbeschreibung | Status |
|---|---|---|
| [LxCars](features/lxcars.md) | Werkstattverwaltung: Fahrzeuge, Werkstattaufträge, Mechaniker-Modus, KI-Chat, Etiketten | stable |
| [Spezialwerkzeug](features/spezialwerkzeug.md) | Spezialwerkzeuge einlagern, per KI den passenden Fahrzeugen zuordnen, im Shop verleihen und verkaufen | stable |
| [ANPR](features/anpr.md) | Automatische Kennzeichenerkennung an der Werkstattzufahrt | stable |
| [Gutmann-Diagnose](features/gutmann.md) | Hella Gutmann mega macs als Seite in LxCars — in den Farben von OSERP, in jedem Browser | beta |
| [Shop](features/shop.md) | Webshop-Anbindung: HugoShop-Webseite, Verkaufskanäle, Versand, PayPal, Widerruf, eBay, Kleinanzeigen | stable |
| [eBay](features/ebay.md) | Verkaufskanal eBay — bestehende Angebote übernehmen, Käufer ohne Dubletten erkennen, unklare kurz prüfen, Rechnungen automatisch, Versand melden, Produktseiten mit KI | beta |
| [Kleinanzeigen](features/kleinanzeigen.md) | Verkaufskanal Kleinanzeigen.de — Ladenhüter finden, Anzeigen fertig vorbereiten, mit wenigen Klicks einstellen, Anfragen und Verkäufe im Griff | stable |
| [KI-Trading](features/trading.md) | Eigenes automatisches Handelssystem je Mitarbeiter: Forschungslabor, Papierhandel, Echtgeld erst nach Freigabe | beta |

## Offene Punkte der Dokumentation

Wird bei jedem Lauf aus dem Bestand berechnet.

- Features, die nicht als stabil gelten: [eBay](features/ebay.md) (beta), [Gutmann-Diagnose](features/gutmann.md) (beta), [KI-Trading](features/trading.md) (beta)
- Frontend-Bereiche mit weniger als 60 % beschriebenen Dateien: core-components (57 %), core-views (45 %), features-accounting (50 %), features-banking (18 %), features-lxcars (59 %)
