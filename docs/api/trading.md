<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul trading

Endpunkt: `POST /api/trading/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

31 Funktionen: 31 Aktionen (31 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`adoptTradingStrategy`](#adopttradingstrategy) | Übernimmt die Strategie eines anderen Mitarbeiters in das eigene Handelssystem |
| [`clearTradingLock`](#cleartradinglock) | Hebt eine eigene Handelssperre auf |
| [`deleteTradingNewsSource`](#deletetradingnewssource) | Löscht eine Nachrichtenquelle samt ihren gespeicherten Schlagzeilen — firmenweit, nur Administratoren |
| [`depositTradingVirtual`](#deposittradingvirtual) | Zahlt virtuelles Geld in das virtuelle Gesamtportfolio des Mitarbeiters ein |
| [`disableLiveTrading`](#disablelivetrading) | Deaktiviert den Echtgeldhandel |
| [`enableLiveTrading`](#enablelivetrading) | Aktiviert den Echtgeldhandel des eigenen Handelssystems dauerhaft |
| [`getTradingAiInfo`](#gettradingaiinfo) | Auskunft über die KI des Handelssystems: Verfahren, Sprachmodell, letzte Läufe, Nachrichtenquellen |
| [`getTradingAudit`](#gettradingaudit) | Audit-Protokoll |
| [`getTradingComparison`](#gettradingcomparison) | Vergleich in der Grafik „Portfolioentwicklung“: Strategien der Firma und Festgeld |
| [`getTradingControl`](#gettradingcontrol) | Sicherheit und Einstellungen: Grenzen, Sperren, Freigabeprotokoll, Broker, Konten, Instrumente |
| [`getTradingDashboard`](#gettradingdashboard) | Dashboard: Kennzahlen, Kapitalkurve, Hochrechnung, Strategien, Verteilung, Meldungen |
| [`getTradingExperiments`](#gettradingexperiments) | Forschungsprotokoll: Experimente der KI |
| [`getTradingOrders`](#gettradingorders) | Orders aller Konten mit Ergebnis der Risikoprüfung |
| [`getTradingReports`](#gettradingreports) | Tägliche Zusammenfassungen |
| [`getTradingStrategies`](#gettradingstrategies) | Strategien mit Backtest-Kennzahlen je Datenabschnitt |
| [`getTradingStrategy`](#gettradingstrategy) | Einzelne Strategie: Versionen, Backtests samt Kapitalkurve, Vorwärtstest, Orders |
| [`getTradingSummary`](#gettradingsummary) | Kennzahlen für die Kachel auf der Startseite (klein und schnell) |
| [`getTradingVirtualAccount`](#gettradingvirtualaccount) | Stand des virtuellen Gesamtportfolios für Ein- und Auszahlungen |
| [`runTradingEngine`](#runtradingengine) | Stösst einen Lauf der Engine für das eigene Handelssystem sofort an |
| [`saveTradingBrokerConnection`](#savetradingbrokerconnection) | Legt eine eigene Broker-Verbindung an oder ändert sie |
| [`saveTradingComparison`](#savetradingcomparison) | Speichert den Vergleich der Grafik: gewählte Strategien und Zinssatz des Festgelds |
| [`saveTradingInstrument`](#savetradinginstrument) | Schaltet ein Instrument für Forschung und Handel ein oder aus — firmenweit, nur Administratoren |
| [`saveTradingNewsSource`](#savetradingnewssource) | Legt eine Nachrichtenquelle (RSS/Atom) an oder ändert sie — firmenweit, nur Administratoren |
| [`saveTradingRiskLimits`](#savetradingrisklimits) | Speichert die eigenen Risikogrenzen |
| [`saveTradingSettings`](#savetradingsettings) | Speichert die eigenen Einstellungen |
| [`startTradingTrial`](#starttradingtrial) | Startet den Probelauf einer verworfenen Strategie mit virtuellem Geld |
| [`stopTradingTrial`](#stoptradingtrial) | Beendet den Probelauf einer Strategie; ihre virtuellen Bestände werden beim nächsten Lauf verkauft |
| [`testTradingBrokerConnection`](#testtradingbrokerconnection) | Prüft eine eigene Broker-Verbindung: Anmeldung und Guthaben |
| [`testTradingNewsSource`](#testtradingnewssource) | Ruft einen Feed zur Probe ab und meldet, wie viele Schlagzeilen lesbar sind — speichert nichts, nur Administratoren |
| [`triggerTradingKillSwitch`](#triggertradingkillswitch) | Not-Aus: setzt eine Handelssperre und storniert alle offenen Orders |
| [`withdrawTradingVirtual`](#withdrawtradingvirtual) | Zahlt virtuelles Geld aus dem virtuellen Gesamtportfolio des Mitarbeiters aus |

## Einzelbeschreibungen

### adoptTradingStrategy

Übernimmt die Strategie eines anderen Mitarbeiters in das eigene Handelssystem

Legt eine eigene Kopie an (Regeln, Parameter, Instrumente, Backtests der aktuellen Version) und
lässt sie auf Wunsch sofort auf Probe laufen. Die Kopie gilt als ungeprüft: sie handelt nur mit
virtuellem Geld und führt nie zu Echtgeld. Wer dieselbe Strategie schon hat, bekommt die vorhandene.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Strategie (eines beliebigen Mitarbeiters der Firma) |
| `trial` | bool | sofort auf Probe laufen lassen (optional) |

**Nicht beschriebene Parameter:** `limit`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "adoptTradingStrategy",
  "id": 74,
  "trial": true
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 494</sub>

### clearTradingLock

Hebt eine eigene Handelssperre auf

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Sperre |

**Nicht beschriebene Parameter:** `confirmation`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "clearTradingLock",
  "id": 1
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 665</sub>

### deleteTradingNewsSource

Löscht eine Nachrichtenquelle samt ihren gespeicherten Schlagzeilen — firmenweit, nur Administratoren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Quelle |

**Nicht beschriebene Parameter:** `url`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "deleteTradingNewsSource",
  "id": 8
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1115</sub>

### depositTradingVirtual

Zahlt virtuelles Geld in das virtuelle Gesamtportfolio des Mitarbeiters ein

Das Geld gilt als von Anfang an eingezahlt: Startkapital, Guthaben, Höchststand und der
bisherige Verlauf steigen um denselben Betrag. So bleibt das Ergebnis in Geld unverändert und
die Kapitalkurve bekommt keinen Sprung, der wie ein Gewinn aussähe. Echtgeld- und
Broker-Konten sind nicht betroffen (dort gilt der Höchstbetrag der Verbindung).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `amount` | float | Betrag in Kontowährung, grösser als 0 |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "depositTradingVirtual",
  "amount": 5000
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1185</sub>

### disableLiveTrading

Deaktiviert den Echtgeldhandel

Stoppt die Übermittlung neuer Echtgeldorders. Bestände werden nicht
geschlossen; Schutzstopps beim Broker bleiben bestehen, alle übrigen offenen
Echtgeldorders werden storniert. Betrifft nur das eigene Handelssystem.

**Nicht beschriebene Parameter:** `limits`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "disableLiveTrading"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 717</sub>

### enableLiveTrading

Aktiviert den Echtgeldhandel des eigenen Handelssystems dauerhaft

Die Freigabe gilt nur für den angemeldeten Mitarbeiter und bleibt über Neustarts und Sitzungen hinweg bestehen, bis sie
widerrufen wird. Voraussetzungen: ausdrückliche Bestätigung durch Eintippen
des Bestätigungsworts, eine aktive Live-Verbindung zu einem Broker und keine
aktive Handelssperre.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `confirmation` | string | Bestätigungswort, genau "ECHTGELD" |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "enableLiveTrading",
  "confirmation": "ECHTGELD"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 689</sub>

### getTradingAiInfo

Auskunft über die KI des Handelssystems: Verfahren, Sprachmodell, letzte Läufe, Nachrichtenquellen

**Nicht beschriebene Parameter:** `family`, `limit`, `owner`, `q`, `status`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingAiInfo"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 325</sub>

### getTradingAudit

Audit-Protokoll

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl (optional, Standard 200) |
| `severity` | string | info, warning, critical (optional) |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingAudit",
  "limit": 50,
  "severity": "warning"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 619</sub>

### getTradingComparison

Vergleich in der Grafik „Portfolioentwicklung“: Strategien der Firma und Festgeld

Zur Auswahl stehen alle Strategien der Firma, die mit virtuellem Geld gelaufen sind (eigenes
Testkonto mit Verlauf). Von fremden Strategien verlässt nur die Wertentwicklung als Index
(Start des Testkontos = 100) die Datenbank — keine Beträge, Bestände oder Orders.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `days` | int | Länge der Kurven in Tagen (optional, Standard 180) |

**Nicht beschriebene Parameter:** `ids`, `rate`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingComparison",
  "days": 180
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 794</sub>

### getTradingControl

Sicherheit und Einstellungen: Grenzen, Sperren, Freigabeprotokoll, Broker, Konten, Instrumente

**Nicht beschriebene Parameter:** `limit`, `severity`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingControl"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 570</sub>

### getTradingDashboard

Dashboard: Kennzahlen, Kapitalkurve, Hochrechnung, Strategien, Verteilung, Meldungen

Der erste Aufruf richtet das Handelssystem des Mitarbeiters ein (virtuell).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `days` | int | Länge der Kapitalkurve in Tagen (optional, Standard 180) |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingDashboard",
  "days": 180
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 245</sub>

### getTradingExperiments

Forschungsprotokoll: Experimente der KI

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl (optional, Standard 50) |

**Nicht beschriebene Parameter:** `status`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingExperiments",
  "limit": 20
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 516</sub>

### getTradingOrders

Orders aller Konten mit Ergebnis der Risikoprüfung

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl (optional, Standard 100) |
| `status` | string | nur dieser Status (optional) |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingOrders",
  "limit": 50
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 548</sub>

### getTradingReports

Tägliche Zusammenfassungen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limit` | int | Höchstzahl (optional, Standard 30) |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingReports",
  "limit": 14
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 635</sub>

### getTradingStrategies

Strategien mit Backtest-Kennzahlen je Datenabschnitt

Strategien sind für alle Mitarbeiter der Firma sichtbar (owner = all): Regeln, Parameter und
Backtests. Konten, Orders und Ergebnisse des Vorwärtstests bleiben beim Besitzer. Eine fremde
Strategie benutzt man über adoptTradingStrategy (eigene Kopie mit derselben Kennung); own_copy nennt die vorhandene Kopie.
Mit owner = all steht jede Kennung nur einmal in der Liste: die eigene Fassung, sonst die Vorlage.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `owner` | string | mine (eigene, Standard) oder all (alle Mitarbeiter) |
| `status` | string | running (laufende und wartende), all oder ein Zustand — optional;<br>                              ohne Angabe gilt scope (running \| all, Standard running) |
| `family` | string | Strategiefamilie (optional) |
| `q` | string | Suchtext: Kennung, Name, Hypothese, Besitzer (optional) |
| `limit` | int | Höchstzahl (optional, Standard 200) |

**Nicht beschriebene Parameter:** `id`, `scope`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingStrategies",
  "owner": "all",
  "status": "all",
  "q": "S-0074",
  "limit": 50
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 376</sub>

### getTradingStrategy

Einzelne Strategie: Versionen, Backtests samt Kapitalkurve, Vorwärtstest, Orders

Auch Strategien anderer Mitarbeiter sind abrufbar (Regeln, Versionen, Backtests); Vorwärtstest,
Orders und Abkömmlinge gibt es nur für eigene.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Strategie |

**Nicht beschriebene Parameter:** `trial`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingStrategy",
  "id": 1
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 433</sub>

### getTradingSummary

Kennzahlen für die Kachel auf der Startseite (klein und schnell)

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingSummary"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 314</sub>

### getTradingVirtualAccount

Stand des virtuellen Gesamtportfolios für Ein- und Auszahlungen

**Nicht beschriebene Parameter:** `research`

**Rückgabe:** array start_capital, cash, withdrawable (höchster Betrag einer Auszahlung), currency

Beispiel (`POST /api/trading/`):

```json
{
  "action": "getTradingVirtualAccount"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1214</sub>

### runTradingEngine

Stösst einen Lauf der Engine für das eigene Handelssystem sofort an

Derselbe Lauf wie per Cron, aber nur für den angemeldeten Mitarbeiter. Mit research = true wird zusätzlich ein
Forschungszyklus erzwungen (kann einige Minuten dauern).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `research` | bool | Forschungszyklus erzwingen (optional) |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "runTradingEngine",
  "research": false
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1233</sub>

### saveTradingBrokerConnection

Legt eine eigene Broker-Verbindung an oder ändert sie

Die Verbindung gehört dem angemeldeten Mitarbeiter; nur sein Handelssystem benutzt sie.
Schlüssel werden verschlüsselt gespeichert und nie zurückgegeben. Leere
Schlüsselfelder lassen die gespeicherten Werte unverändert. Zu jeder
Verbindung gehört ein Konto: 'live' bei echtem Geld, sonst 'broker_paper'.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID (leer = neu) |
| `name` | string | Bezeichnung |
| `adapter` | string | kraken \| kraken_futures \| alpaca |
| `environment` | string | sandbox \| live |
| `api_key` | string | API-Schlüssel (optional bei Änderung) |
| `api_secret` | string | API-Secret (optional bei Änderung) |
| `capital_limit` | float | Höchstbetrag, den die KI einsetzen darf |
| `active` | bool | Verbindung aktiv |
| `margin_enabled` | bool | Leerverkauf beim Broker: kraken = mit geliehenen Stücken (Margin), kraken_futures = über<br>                                      Dauerkontrakte; Vorgabe aus.<br>                                      Schaltet nur der Besitzer hier ein — die Engine kann es nicht. |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "saveTradingBrokerConnection",
  "name": "Alpaca Papierkonto",
  "adapter": "alpaca",
  "environment": "sandbox",
  "api_key": "PK...",
  "api_secret": "...",
  "capital_limit": 1000,
  "active": true
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 933</sub>

### saveTradingComparison

Speichert den Vergleich der Grafik: gewählte Strategien und Zinssatz des Festgelds

Gilt nur für den angemeldeten Mitarbeiter. Reine Anzeige — ohne Einfluss auf den Handel,
deshalb ohne Meldung im Protokoll.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | int[] | Strategien zum Vergleich (höchstens vier; optional) |
| `rate` | string | Zinssatz des Festgelds in % pro Jahr, 0 bis 100; leer = kein Festgeld (optional) |

**Nicht beschriebene Parameter:** `settings`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "saveTradingComparison",
  "ids": [
    74
  ],
  "rate": "2.5"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 840</sub>

### saveTradingInstrument

Schaltet ein Instrument für Forschung und Handel ein oder aus — firmenweit, nur Administratoren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID des Instruments |
| `active` | bool | aktiv |

**Nicht beschriebene Parameter:** `language`, `name`, `topic`, `url`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "saveTradingInstrument",
  "id": 1,
  "active": true
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1051</sub>

### saveTradingNewsSource

Legt eine Nachrichtenquelle (RSS/Atom) an oder ändert sie — firmenweit, nur Administratoren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID (leer = neu) |
| `name` | string | Bezeichnung |
| `url` | string | Adresse des Feeds (http/https, öffentlich erreichbar) |
| `topic` | string | world \| economy \| crypto \| central_bank |
| `language` | string | Sprache der Quelle, zwei Buchstaben (der Stimmungsdienst bewertet nur en) |
| `active` | bool | Quelle wird abgerufen |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "saveTradingNewsSource",
  "name": "BBC Technology",
  "url": "https://feeds.bbci.co.uk/news/technology/rss.xml",
  "topic": "economy",
  "language": "en",
  "active": true
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1071</sub>

### saveTradingRiskLimits

Speichert die eigenen Risikogrenzen

Gilt nur für das Handelssystem des angemeldeten Mitarbeiters; die Vorgaben
der Firma und die Grenzen anderer Mitarbeiter bleiben unberührt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `limits` | array | Schlüssel =&gt; Wert, nur vorhandene Schlüssel |

**Nicht beschriebene Parameter:** `days`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "saveTradingRiskLimits",
  "limits": {
    "max_order_value": 500,
    "max_daily_loss_pct": 3
  }
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 759</sub>

### saveTradingSettings

Speichert die eigenen Einstellungen

Firmenweite Einstellungen (Datenquelle der Kurse) ändern nur
Systemadministratoren; alles Übrige gilt nur für den angemeldeten Mitarbeiter.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `settings` | array | Schlüssel =&gt; Wert, nur vorhandene Schlüssel |

**Nicht beschriebene Parameter:** `active`, `adapter`, `api_key`, `api_secret`, `capital_limit`, `environment`, `id`, `margin_enabled`, `name`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "saveTradingSettings",
  "settings": {
    "research_population": 30,
    "research_llm_enabled": "1"
  }
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 882</sub>

### startTradingTrial

Startet den Probelauf einer verworfenen Strategie mit virtuellem Geld

Für Strategien, die die Prüfungen NICHT bestanden haben. Der Probelauf handelt nur
auf virtuellen Konten, zählt nicht als Vorwärtstest und führt nie zu Echtgeld.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der eigenen Strategie (Zustand rejected oder retired) |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "startTradingTrial",
  "id": 32
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1152</sub>

### stopTradingTrial

Beendet den Probelauf einer Strategie; ihre virtuellen Bestände werden beim nächsten Lauf verkauft

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der eigenen Strategie (Zustand trial) |

**Nicht beschriebene Parameter:** `amount`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "stopTradingTrial",
  "id": 32
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1166</sub>

### testTradingBrokerConnection

Prüft eine eigene Broker-Verbindung: Anmeldung und Guthaben

Reiner Lesezugriff beim Broker, es wird keine Order aufgegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | ID der Verbindung |

**Nicht beschriebene Parameter:** `active`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "testTradingBrokerConnection",
  "id": 1
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1015</sub>

### testTradingNewsSource

Ruft einen Feed zur Probe ab und meldet, wie viele Schlagzeilen lesbar sind — speichert nichts, nur Administratoren

| Parameter | Typ | Beschreibung |
|---|---|---|
| `url` | string | Adresse des Feeds |

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "testTradingNewsSource",
  "url": "https://feeds.bbci.co.uk/news/business/rss.xml"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1130</sub>

### triggerTradingKillSwitch

Not-Aus: setzt eine Handelssperre und storniert alle offenen Orders

Betrifft nur das eigene Handelssystem. Bestände bleiben unangetastet. Die
Sperre hebt nur der Mitarbeiter selbst wieder auf (clearTradingLock), nie die Engine.

**Nicht beschriebene Parameter:** `id`

Beispiel (`POST /api/trading/`):

```json
{
  "action": "triggerTradingKillSwitch"
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 653</sub>

### withdrawTradingVirtual

Zahlt virtuelles Geld aus dem virtuellen Gesamtportfolio des Mitarbeiters aus

Spiegelbild der Einzahlung: Startkapital, Guthaben, Höchststand und der bisherige Verlauf sinken
um denselben Betrag, das Ergebnis in Geld bleibt. Ausgezahlt wird nur freies Guthaben — Bestände
verkauft die Auszahlung nicht — und nur so viel, dass Startkapital und Verlauf über null bleiben
(Höchstbetrag: getTradingVirtualAccount).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `amount` | float | Betrag in Kontowährung, grösser als 0 |

Beispiel (`POST /api/trading/`):

```json
{
  "action": "withdrawTradingVirtual",
  "amount": 1000
}
```

<sub>Quelle: `backend/api/trading/trading.php`, Zeile 1202</sub>
