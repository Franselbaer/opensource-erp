<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul payment

Endpunkt: `POST /api/payment/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

14 Funktionen: 7 Aktionen (7 beschrieben) und 7 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`getSumupReaderInfo`](#getsumupreaderinfo) | Gibt den aktuellen Kopplungs-Status zurück (für die Konfigurations-UI). |
| [`pairSumupReader`](#pairsumupreader) | Koppelt einen SumUp-Reader mit dem Account. |
| [`sumupCheckout`](#sumupcheckout) | Sendet einen Betrag an den gekoppelten SumUp-Reader (Karten-Checkout). |
| [`sumupCheckoutStatus`](#sumupcheckoutstatus) | Fragt das Ergebnis eines laufenden Checkouts ab (Polling vom Faktura-Dialog). |
| [`sumupSyncCheckouts`](#sumupsynccheckouts) | Gleicht die offenen Checkouts einer Rechnung mit SumUp ab (Aufruf beim Öffnen |
| [`sumupTerminate`](#sumupterminate) | Bricht den laufenden Checkout am Terminal ab (nur möglich, solange der |
| [`unpairSumupReader`](#unpairsumupreader) | Entkoppelt den gespeicherten SumUp-Reader (lokal und bei SumUp). |

## Einzelbeschreibungen

### getSumupReaderInfo

Gibt den aktuellen Kopplungs-Status zurück (für die Konfigurations-UI).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | unbenutzt |

**Rückgabe:** void JSON

Beispiel (`POST /api/payment/`):

```json
{
  "action": "getSumupReaderInfo"
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 103</sub>

### pairSumupReader

Koppelt einen SumUp-Reader mit dem Account.

Am Reader (Solo) unter Einstellungen -&gt; Verbindungen -&gt; API einen
Kopplungscode erzeugen und hier eingeben. Die zurückgelieferte Reader-ID
wird in defaults_oserp gespeichert.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | ['pairing_code' =&gt; 'ABCDEFGH', 'name' =&gt; 'Terminal Kasse'] |

**Nicht beschriebene Parameter:** `name`, `pairing_code`

**Rückgabe:** void JSON

Beispiel (`POST /api/payment/`):

```json
{
  "action": "pairSumupReader",
  "pairing_code": "ABCDEFGH",
  "name": "Terminal"
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 127</sub>

### sumupCheckout

Sendet einen Betrag an den gekoppelten SumUp-Reader (Karten-Checkout).

Der Reader zeigt den Betrag an und wartet auf die Karte. Synchron kommt nur
die Bestätigung, dass der Checkout am Terminal gestartet wurde, samt
client_transaction_id. Das Ergebnis fragt das Frontend anschließend per
sumupCheckoutStatus() ab (Polling gegen die Transaktions-API — braucht
keine öffentlich erreichbare Webhook-URL).

Offene Checkouts derselben Rechnung werden vorher mit SumUp abgeglichen:
Ist einer davon inzwischen bezahlt, wird nichts gesendet (already_paid);
läuft noch einer, wird er am Terminal abgebrochen, damit ein abweichender
Betrag (Anzahlung, Selbstbeteiligung) nicht abgewiesen wird.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | ['amount' =&gt; 99.90, 'currency' =&gt; 'EUR', 'description' =&gt; 'RG 2026-001', 'fakturaID' =&gt; 123] |

**Nicht beschriebene Parameter:** `amount`, `client_transaction_id`, `currency`, `description`, `fakturaID`

**Rückgabe:** void JSON {sent, client_transaction_id, ...} oder {sent: false, already_paid: true, new_payments, card_payments}

Beispiel (`POST /api/payment/`):

```json
{
  "action": "sumupCheckout",
  "amount": 9.9,
  "currency": "EUR",
  "description": "Testrechnung",
  "fakturaID": 1
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 217</sub>

### sumupCheckoutStatus

Fragt das Ergebnis eines laufenden Checkouts ab (Polling vom Faktura-Dialog).

Solange die Zahlung läuft, kennt die Transaktions-API die
client_transaction_id noch nicht (404) — dann wird zusätzlich der
Reader-Status geholt, damit die Oberfläche "Karte vorlegen" / "PIN-Eingabe"
anzeigen kann. Ein abgeschlossenes Ergebnis wird in sumup_checkouts
festgehalten (Transaktionscode für den späteren Abgleich der Auszahlung).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `client_transaction_id` | string | Kennung aus sumupCheckout() |

**Rückgabe:** void JSON {status: pending|successful|failed|cancelled, reader_state, transaction_code, card_type, amount}

Beispiel (`POST /api/payment/`):

```json
{
  "action": "sumupCheckoutStatus",
  "client_transaction_id": "00000000-0000-0000-0000-000000000000"
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 347</sub>

### sumupSyncCheckouts

Gleicht die offenen Checkouts einer Rechnung mit SumUp ab (Aufruf beim Öffnen
der Rechnung, wenn getFakturaData card_unresolved &gt; 0 meldet). Liefert die
dabei neu erkannten Zahlungen und die vollständige Liste der Kartenzahlungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `fakturaID` | int | ar.id der Rechnung |

**Rückgabe:** void JSON {new_payments: [...], card_payments: [...]}

Beispiel (`POST /api/payment/`):

```json
{
  "action": "sumupSyncCheckouts",
  "fakturaID": 1
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 523</sub>

### sumupTerminate

Bricht den laufenden Checkout am Terminal ab (nur möglich, solange der
Reader auf Karte/PIN wartet). SumUp bestätigt den Abbruch nicht synchron.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `client_transaction_id` | string | Kennung aus sumupCheckout() |

**Rückgabe:** void JSON

Beispiel (`POST /api/payment/`):

```json
{
  "action": "sumupTerminate",
  "client_transaction_id": "00000000-0000-0000-0000-000000000000"
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 600</sub>

### unpairSumupReader

Entkoppelt den gespeicherten SumUp-Reader (lokal und bei SumUp).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | unbenutzt |

**Rückgabe:** void JSON

Beispiel (`POST /api/payment/`):

```json
{
  "action": "unpairSumupReader"
}
```

<sub>Quelle: `backend/api/payment/sumup.php`, Zeile 181</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `_sumupConfig` | Lädt die SumUp-Konfiguration aus defaults_oserp. |
| `_sumupErrorMessage` | Liest eine Fehlermeldung aus einer SumUp-Antwort. |
| `_sumupFetchReceipt` | Holt den Kundenbeleg einer Transaktion (GET /v1.1/receipts/{id}?mid=...) |
| `_sumupRequest` | Führt einen HTTPS-Request gegen die SumUp Cloud API aus. |
| `_sumupSyncCheckout` | Gleicht einen Checkout mit der SumUp-Transaktions-API ab und schreibt ein |
| `_sumupSyncInvoiceCheckouts` | Gleicht alle noch nicht abschließend geklärten Checkouts einer Rechnung mit |
| `_sumupTruthy` | Prüft, ob ein Checkbox-/Boolean-Wert aus defaults_oserp "wahr" ist. |
