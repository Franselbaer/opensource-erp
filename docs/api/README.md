<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Backend-API

Jedes Modul ist ein Ordner unter `backend/api/` und ein Endpunkt `POST /api/<modul>/`. Der Körper ist JSON mit dem Feld `action` (Name der PHP-Funktion) und den Parametern. Der zentrale Dispatcher (`backend/api/api.call.php`) ruft nur im Projekt definierte Funktionen auf und verlangt für jede Aktion außer den öffentlichen eine gültige Sitzung.

Ablauf eines Aufrufs: siehe [Architektur](../architektur.md).

Insgesamt 2470 Funktionen in 43 Modulen, davon 2377 (96 %) mit Beschreibung. 377 von 1156 Funktionen, die Werte aus `$data` lesen, beschreiben alle diese Parameter; 1019 Funktionen haben ein Beispiel (`@testdata`).

| Modul | Aktionen | Funktionen | mit Beschreibung | Parameter vollständig | mit Beispiel |
|---|--:|--:|--:|--:|--:|
| [/api/ (root)](root.md) | 37 | 54 | 100 % | 38 % | 15 % |
| [accounting](accounting.md) | 98 | 151 | 93 % | 37 % | 51 % |
| [admin](admin.md) | 21 | 21 | 100 % | 38 % | 67 % |
| [banking](banking.md) | 152 | 194 | 95 % | 36 % | 62 % |
| [brevo](brevo.md) | 2 | 2 | 0 % | 0 % | 0 % |
| [calendar](calendar.md) | 29 | 31 | 87 % | 18 % | 48 % |
| [camera](camera.md) | 27 | 50 | 70 % | 35 % | 54 % |
| [chat](chat.md) | 5 | 5 | 100 % | 40 % | 100 % |
| [company](company.md) | 2 | 2 | 100 % | 50 % | 50 % |
| [customer_vendor](customer_vendor.md) | 80 | 83 | 100 % | 33 % | 57 % |
| [demo](demo.md) | 1 | 1 | 100 % | – | 100 % |
| [developer-tools](developer-tools.md) | 48 | 56 | 93 % | 25 % | 38 % |
| [dhl](dhl.md) | 4 | 7 | 100 % | 25 % | 57 % |
| [docs](docs.md) | 14 | 14 | 100 % | 50 % | 36 % |
| [email](email.md) | 22 | 56 | 98 % | 32 % | 29 % |
| [faktura](faktura.md) | 63 | 84 | 99 % | 41 % | 40 % |
| [followup](followup.md) | 12 | 12 | 100 % | 0 % | 92 % |
| [hr](hr.md) | 53 | 58 | 100 % | 28 % | 67 % |
| [immo](immo.md) | 12 | 12 | 100 % | 40 % | 92 % |
| [letters](letters.md) | 32 | 43 | 100 % | 40 % | 37 % |
| [lib](lib.md) | – | 83 | 95 % | 0 % | 2 % |
| [lxcars](lxcars.md) | 196 | 278 | 97 % | 37 % | 59 % |
| [mailings](mailings.md) | 37 | 37 | 100 % | 38 % | 38 % |
| [oserp_config](oserp_config.md) | 39 | 39 | 67 % | 30 % | 56 % |
| [parts](parts.md) | 21 | 21 | 100 % | 35 % | 76 % |
| [payment](payment.md) | 7 | 14 | 100 % | 43 % | 50 % |
| [portal](portal.md) | 18 | 229 | 100 % | 40 % | 7 % |
| [print](print.md) | 49 | 49 | 96 % | 28 % | 37 % |
| [project_management](project_management.md) | 24 | 24 | 100 % | 25 % | 88 % |
| [search](search.md) | 1 | 1 | 100 % | 100 % | 100 % |
| [setup](setup.md) | 17 | 20 | 100 % | 13 % | 15 % |
| [shop](shop.md) | 139 | 502 | 98 % | 30 % | 24 % |
| [sms](sms.md) | 22 | 23 | 100 % | 13 % | 39 % |
| [tasks](tasks.md) | 10 | 10 | 100 % | 0 % | 90 % |
| [telegram](telegram.md) | 13 | 13 | 100 % | 25 % | 62 % |
| [trading](trading.md) | 31 | 31 | 100 % | 34 % | 100 % |
| [update](update.md) | 24 | 27 | 100 % | 17 % | 11 % |
| [voice](voice.md) | 3 | 4 | 100 % | 50 % | 75 % |
| [voicenotes](voicenotes.md) | 6 | 6 | 100 % | 50 % | 100 % |
| [warehouse](warehouse.md) | 23 | 27 | 100 % | 33 % | 85 % |
| [weroni](weroni.md) | 11 | 26 | 65 % | 36 % | 42 % |
| [whatsapp](whatsapp.md) | 31 | 58 | 100 % | 23 % | 52 % |
| [wiki](wiki.md) | 12 | 12 | 100 % | 0 % | 92 % |
