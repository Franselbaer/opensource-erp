# Architektur

OSERP besteht aus einem Vue-3-Frontend, einer PHP-Backend-API und PostgreSQL. Dieser Überblick
beschreibt, wie die Teile zusammenspielen. Die Einzelheiten stehen in der
[API-Referenz](api/README.md) und der [Frontend-Referenz](frontend/README.md).

## Bestandteile im Betrieb

Im Docker-Betrieb gibt es zwei unabhängige Container (siehe `docker/README.md`): den Web-Container
mit Apache, PHP-FPM und dem Node.js-SSE-Server sowie den Datenbank-Container mit PostgreSQL 16.

```mermaid
flowchart LR
  subgraph Web["Web-Container"]
    AP[Apache]
    PHP[PHP-FPM 127.0.0.1:9000]
    SSE[Node.js SSE-Server 127.0.0.1:3001]
  end
  DB[(PostgreSQL 16<br/>Auth-DB + Firmen-DB je Mandant)]
  BR[Browser]

  BR -->|"/ (gebautes Frontend dist/)"| AP
  BR -->|"/api/modul/"| AP
  BR -.->|"/sse/ (Echtzeit)"| AP
  AP -->|"Alias /api → backend/api"| PHP
  AP -->|"ProxyPass /sse/"| SSE
  PHP --> DB
  SSE --> DB
```

Apache liefert `dist/` aus (unbekannte Pfade fallen auf `index.html` zurück, das Routing macht Vue Router)
und gibt `backend/config/` nicht frei.

## Ablauf eines API-Aufrufs

Jedes Modul ist ein Ordner unter `backend/api/`. Seine `index.php` bindet die Dateien des Moduls ein und
zuletzt `inc.php`; dort liest `api.call.php` den JSON-Körper und ruft die Funktion auf, die im Feld `action` steht.

```mermaid
sequenceDiagram
  participant V as Vue (axios)
  participant A as Apache
  participant I as modul/index.php
  participant G as api.call.php
  participant D as Auth- und Firmen-DB

  V->>A: POST /api/modul/ {"action": "getCV", …}
  A->>I: PHP-FPM
  I->>G: Dateien des Moduls geladen
  G->>G: Ist action eine im Projekt definierte Funktion?
  alt Aktion ist öffentlich (login, restoreSession, getClients, logout)
    G->>G: weiter ohne Sitzung
  else alle anderen Aktionen
    G->>D: Sitzung prüfen (DbhAuth::fetchSessionData)
  end
  G->>D: action($data) → Abfrage (DbhCompany)
  D-->>G: Ergebnis
  G-->>V: {"success": true, "payload": …}
```

Fehler kommen in derselben Form zurück: `success: false` mit einem Code wie `API_ACTION_NOT_ALLOWED`,
`API_DATABASE_ERROR` oder dem Code des geworfenen `ApiError`. Solange die Installation unvollständig ist
(keine `settings.ini`, keine Auth-Tabellen, kein Benutzer oder keine Firma), sind zusätzlich die
Setup-Aktionen ohne Anmeldung erreichbar (`backend/api/setup/index.php`).

## Anmeldung

```mermaid
sequenceDiagram
  participant V as Anmeldemaske
  participant API as /api/
  V->>API: getClients
  API-->>V: Mandanten (code, name, is_default)
  V->>API: login (username, password, client)
  API-->>V: Sitzung als Cookie + Benutzer, Mandant, Rechte
  V->>API: restoreSession (beim Neuladen)
  API-->>V: Sitzung gültig
```

## Daten

Es gibt eine Auth-Datenbank (Benutzer, Gruppen, Mandanten, Sitzungen) und je Mandant eine Firmen-Datenbank.
Im PHP-Code liefert `DbhAuth::begin()` den Zugriff auf die erste, `DbhCompany::begin()` auf die zweite.
Die Logik liegt nach den Projektrichtlinien in der Datenbank (SQL-Funktionen); ein API-Aufruf entspricht einer Abfrage.
Schemas und Erweiterungen liegen unter `backend/upstall/`.
