<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul portal

Endpunkt: `POST /api/portal/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

229 Funktionen: 18 Aktionen (18 beschrieben) und 211 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`applyWebsiteSiteConfig`](#applywebsitesiteconfig) | Lässt HugoCMS die Hugo-Konfiguration der Webseite ergänzen |
| [`createWebsite`](#createwebsite) | Legt eine Webseite an |
| [`deleteWebsite`](#deletewebsite) | Löscht eine Webseite |
| [`getPortalActivationStatus`](#getportalactivationstatus) | Stand des Kundenkontos im Portal und die Webseiten zur Auswahl |
| [`getPortalSigningKey`](#getportalsigningkey) | Öffentlicher Signaturschlüssel dieser Installation (dev/shop-php-signatur.md) |
| [`getPortalTemplateSets`](#getportaltemplatesets) | Vorlagensätze für das Paket einer Webseite |
| [`getWebsites`](#getwebsites) | Webseiten des Kundenportals mit Einstellungen und Kennzahlen |
| [`getWebsiteSecrets`](#getwebsitesecrets) | Geheimnisse der Webseiten: Schlüssel des Zugangs und für HugoCMS |
| [`installWebsitePackage`](#installwebsitepackage) | Überträgt das Paket einer Webseite an HugoCMS und lässt bauen |
| [`portalAdminDb`](#portaladmindb) | Firmen-Datenbank samt Haken der aktiven Erweiterungen |
| [`portalExtensionsLoad`](#portalextensionsload) | Lädt die Haken der aktiven Erweiterungen |
| [`resetPortalAccount`](#resetportalaccount) | Setzt den Zugang eines Kunden zurück: das Kennwort wird gelöscht |
| [`saveWebsite`](#savewebsite) | Speichert Name und Schalter einer Webseite |
| [`saveWebsiteSettings`](#savewebsitesettings) | Speichert die Einstellungen einer Webseite |
| [`sendPortalActivation`](#sendportalactivation) | Schickt einem Bestandskunden den Link zur Einrichtung seines Kontos |
| [`setPortalAccountLock`](#setportalaccountlock) | Sperrt den Zugang eines Kunden zum Kundenkonto oder hebt die Sperre auf |
| [`testWebsiteBackendUrl`](#testwebsitebackendurl) | Prüft „Adresse des Portal-Zugangs von OpensourceERP“ (backend_url) einer Webseite |
| [`testWebsiteHugoCms`](#testwebsitehugocms) | Prüft die Verbindung einer Webseite zu HugoCMS |

## Einzelbeschreibungen

### applyWebsiteSiteConfig

Lässt HugoCMS die Hugo-Konfiguration der Webseite ergänzen

Schreibt alle behebbaren Befunde der Konfigurationsprüfung (Mounts des
Pakets, dazu die der Erweiterungen) über shopsiteconfigapply in die
hugo.json oder config.json der Webseite. Die Korrekturen ermittelt der
Server aus einer frischen Prüfung (portalSiteConfigApply); HugoCMS legt
vorher eine Sicherungskopie an und prüft jede Korrektur selbst. Danach
prüft die Oberfläche erneut (testWebsiteHugoCms).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |
| `url` | string | Adresse aus dem Formular (optional) |
| `key` | string | Schlüssel aus dem Formular (optional) |

**Rückgabe:** void applied (Zahl der Korrekturen), changed, file, backup

Beispiel (`POST /api/portal/`):

```json
{
  "action": "applyWebsiteSiteConfig",
  "website_id": 1
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 366</sub>

### createWebsite

Legt eine Webseite an

Abgeschaltet, mit den Vorgaben (website_default_settings) und einem fertig
erzeugten Schlüssel der Webseite (public_key): eingeschaltet
wird, wenn Zugang und HugoCMS eingerichtet sind.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `name` | string | Name, eindeutig |

**Nicht beschriebene Parameter:** `active`, `website_id`

**Rückgabe:** void website_id

Beispiel (`POST /api/portal/`):

```json
{
  "action": "createWebsite",
  "name": "Werkstatt-Webseite"
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 93</sub>

### deleteWebsite

Löscht eine Webseite

Nur abgeschaltet und ohne Verkaufskanal: ein HugoShop verlöre sonst seine
Webseite. Sitzungen und Freischaltungen gehen mit, Rechnungslinks bleiben
ohne Webseite stehen (die Rechnung bleibt über das Konto erreichbar).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |

**Nicht beschriebene Parameter:** `key`, `url`

**Rückgabe:** void

Beispiel (`POST /api/portal/`):

```json
{
  "action": "deleteWebsite",
  "website_id": 0
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 322</sub>

### getPortalActivationStatus

Stand des Kundenkontos im Portal und die Webseiten zur Auswahl

Für den Knopf „Zugang zum Kundenkonto senden“ in der Kundenakte: hat der
Kunde ein Konto, läuft eine Freischaltung, welche Nummern und Webseiten
gibt es. Zur Auswahl stehen nur eingeschaltete Webseiten, die die
Freischaltung anbieten (Einstellung activation_enabled).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde |

**Nicht beschriebene Parameter:** `phone`, `via`, `website_id`

**Rückgabe:** void status (activationStatus), websites, whatsapp (eingerichtet)

Beispiel (`POST /api/portal/`):

```json
{
  "action": "getPortalActivationStatus",
  "customer_id": 1
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 545</sub>

### getPortalSigningKey

Öffentlicher Signaturschlüssel dieser Installation (dev/shop-php-signatur.md)

Zum Eintragen in HugoCMS: erst damit nimmt HugoCMS Weiterleiter und
404-Seite signiert an. Kein Geheimnis. Leer, solange keiner erzeugt ist.

**Rückgabe:** void public_key

Beispiel (`POST /api/portal/`):

```json
{
  "action": "getPortalSigningKey"
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 464</sub>

### getPortalTemplateSets

Vorlagensätze für das Paket einer Webseite

**Nicht beschriebene Parameter:** `website_id`

**Rückgabe:** void sets

Beispiel (`POST /api/portal/`):

```json
{
  "action": "getPortalTemplateSets"
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 476</sub>

### getWebsites

Webseiten des Kundenportals mit Einstellungen und Kennzahlen

Geheimnisse kommen hier nicht mit — nur, ob sie hinterlegt sind
(secrets_set); ihre Werte holt getWebsiteSecrets in einem eigenen Aufruf.
Dazu die Schlüssel der Einstellungen (website_setting_keys), die
Vorlagensätze, der Vorschlag für die Adresse des Zugangs, der
Signaturschlüssel und — bei aktiver Shop-Erweiterung — die Kanäle je
Webseite.

**Nicht beschriebene Parameter:** `name`

**Rückgabe:** void

Beispiel (`POST /api/portal/`):

```json
{
  "action": "getWebsites"
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 40</sub>

### getWebsiteSecrets

Geheimnisse der Webseiten: Schlüssel des Zugangs und für HugoCMS

Eigener Aufruf neben getWebsites, damit die Werte zum Vergleichen in der
Ansicht stehen — lehnt HugoCMS den Schlüssel ab, sieht man hier, welcher
geschickt wurde. Nur für edit_shop_config; der öffentliche Zugang bekommt
sie nie.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Nur diese Webseite (optional, 0 = alle) |

**Nicht beschriebene Parameter:** `secrets`, `settings`

**Rückgabe:** void secrets (Webseite =&gt; (Schlüssel =&gt; Wert))

Beispiel (`POST /api/portal/`):

```json
{
  "action": "getWebsiteSecrets",
  "website_id": 0
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 191</sub>

### installWebsitePackage

Überträgt das Paket einer Webseite an HugoCMS und lässt bauen

Gleich hier (portalPublishWebsite), mit oder ohne Shop-Erweiterung; die
Meldungen kommen mit der Antwort. Läuft gerade eine Veröffentlichung (Lauf
der Shop-Erweiterung oder ein zweites „Paket installieren“), lehnt die
Sperre ab: PORTAL_PUBLISH_BUSY.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |

**Nicht beschriebene Parameter:** `customer_id`

**Rückgabe:** void ok, messages (art: info/error, text); bei Fehler text = PORTAL_PUBLISH_BUSY

Beispiel (`POST /api/portal/`):

```json
{
  "action": "installWebsitePackage",
  "website_id": 1
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 495</sub>

### portalAdminDb

Firmen-Datenbank samt Haken der aktiven Erweiterungen

Die Erweiterungen hängen sich an die Veröffentlichung (Paket, Merkmale,
Vorlagensätze); sie müssen geladen sein, bevor eine Fachfunktion läuft.

**Rückgabe:** object

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 21</sub>

### portalExtensionsLoad

Lädt die Haken der aktiven Erweiterungen

Eine Erweiterung, die am Kundenportal teilnimmt, liefert
backend/api/&lt;name&gt;/lib/portal_hooks.php; die Datei bringt ihre eigenen
Abhängigkeiten mit und meldet ihre Haken an (portalHookAdd). Geladen wird
je Request einmal, sobald die Firmen-Datenbank bekannt ist — der
öffentliche Zugang und die Admin-API rufen das vor der ersten Fachfunktion.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |

**Rückgabe:** string[] geladene Erweiterungen

<sub>Quelle: `backend/api/portal/lib/portal.php`, Zeile 39</sub>

### resetPortalAccount

Setzt den Zugang eines Kunden zurück: das Kennwort wird gelöscht

Aus der Kundenakte. Danach ist der Kunde wieder ein Kunde ohne Konto: die
Konto-Freischaltung findet ihn, und der Link lässt sich erneut senden.
Kundendaten und E-Mail-Adresse bleiben, Sitzungen enden, offene Kennungen
verfallen. Eine Sperre bleibt bestehen (setPortalAccountLock).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde |

**Rückgabe:** void status (activationStatus)

Beispiel (`POST /api/portal/`):

```json
{
  "action": "resetPortalAccount",
  "customer_id": 1
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 663</sub>

### saveWebsite

Speichert Name und Schalter einer Webseite

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |
| `name` | string | Name; fehlt = unverändert |
| `active` | bool | eingeschaltet; fehlt = unverändert |

**Rückgabe:** void

Beispiel (`POST /api/portal/`):

```json
{
  "action": "saveWebsite",
  "website_id": 1,
  "name": "Werkstatt-Webseite",
  "active": true
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 137</sub>

### saveWebsiteSettings

Speichert die Einstellungen einer Webseite

Angenommen werden nur die Schlüssel aus website_setting_keys() — nicht
geheime nach settings, geheime nach website_secret_oserp. Ein leer
geschicktes Geheimnis bleibt, wie es ist: ein geleertes Feld löscht keinen
Schlüssel. Die Antwort nennt, welche Geheimnisse danach hinterlegt sind,
und die abgelehnten Schlüssel.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |
| `settings` | array | Schlüssel =&gt; Wert, etwa base_url |
| `secrets` | array | Geheimnisse =&gt; neuer Wert, etwa public_key |

**Rückgabe:** void secrets_set (Schlüssel =&gt; true), rejected_keys (Liste)

Beispiel (`POST /api/portal/`):

```json
{
  "action": "saveWebsiteSettings",
  "website_id": 1,
  "settings": {
    "base_url": "https://www.example.de"
  },
  "secrets": {}
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 225</sub>

### sendPortalActivation

Schickt einem Bestandskunden den Link zur Einrichtung seines Kontos

Aus der Kundenakte (F3): per WhatsApp an die gewählte Nummer oder per Mail
an die hinterlegte Adresse. Eine offene Kennung des Kunden wird ersetzt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde |
| `website_id` | int | Webseite, deren Seite der Link öffnet |
| `via` | string | whatsapp (Vorgabe) oder email |
| `phone` | string | Nummer für WhatsApp; leer = Nummer des Kundenstamms |

**Nicht beschriebene Parameter:** `locked`

**Rückgabe:** void via, status; bei Fehler text = Fehlercode (ACTIVATION_HAS_ACCOUNT, ACCOUNT_LOCKED, ACTIVATION_DISABLED,              ACTIVATION_NO_EMAIL, ACTIVATION_NO_PHONE, WEBSITE_CONFIG_MISSING, EMAIL_NOT_CONFIGURED,              WHATSAPP_NOT_CONFIGURED, TEMPLATE_NOT_FOUND, ACTIVATION_NOT_SENT)

Beispiel (`POST /api/portal/`):

```json
{
  "action": "sendPortalActivation",
  "customer_id": 1,
  "website_id": 1,
  "via": "whatsapp"
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 584</sub>

### setPortalAccountLock

Sperrt den Zugang eines Kunden zum Kundenkonto oder hebt die Sperre auf

Aus der Kundenakte. Gesperrt kann sich der Kunde nicht anmelden und kein
Konto freischalten; laufende Sitzungen enden. Kennwort und E-Mail-Adresse
bleiben — nach dem Aufheben meldet er sich an wie zuvor. Getrennt von
„veraltet“ (customer.obsolete): der Kunde bleibt ein gültiger Kunde.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `customer_id` | int | Kunde |
| `locked` | bool | true sperrt, false hebt die Sperre auf |

**Rückgabe:** void status (activationStatus)

Beispiel (`POST /api/portal/`):

```json
{
  "action": "setPortalAccountLock",
  "customer_id": 1,
  "locked": true
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 636</sub>

### testWebsiteBackendUrl

Prüft „Adresse des Portal-Zugangs von OpensourceERP“ (backend_url) einer Webseite

Drei Schritte (portalBackendUrlCheck): plausibel, direkt von diesem Server,
über die Webseite. Adressen und Schlüssel dürfen aus dem Formular kommen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |
| `backend_url` | string | Adresse aus dem Formular (optional) |
| `base_url` | string | Adresse der Webseite aus dem Formular (optional) |
| `hugocms_url` | string | Adresse von HugoCMS aus dem Formular (optional) |
| `key` | string | Schlüssel aus dem Formular (optional) |

**Rückgabe:** void schritte

Beispiel (`POST /api/portal/`):

```json
{
  "action": "testWebsiteBackendUrl",
  "website_id": 1
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 443</sub>

### testWebsiteHugoCms

Prüft die Verbindung einer Webseite zu HugoCMS

Fragt dort den Baustand ab. Gelingt das, stimmen Adresse, Schlüssel und
Zuordnung; die Antwort zeigt zugleich, ob HugoCMS bauen kann, die
Freigaben und ob es signiertes PHP und Medien annimmt. Adresse und Schlüssel
dürfen aus dem Formular kommen (noch nicht gespeichert); leer heißt: der
gespeicherte Wert gilt.

Dazu die Konfigurationsprüfung der Webseite (site_checks, seit 2026-10-30,
portalSiteChecks): Mounts des Pakets, Hugos Warnungen beim Laden und die
Prüfungen der Erweiterungen; null mit site_checks_error, wenn HugoCMS die
Konfiguration nicht liefert, site_checks_outdated bei altem HugoCMS.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `website_id` | int | Webseite |
| `url` | string | Adresse aus dem Formular (optional) |
| `key` | string | Schlüssel aus dem Formular (optional) |

**Nicht beschriebene Parameter:** `backend_url`, `base_url`, `hugocms_url`

**Rückgabe:** void

Beispiel (`POST /api/portal/`):

```json
{
  "action": "testWebsiteHugoCms",
  "website_id": 1
}
```

<sub>Quelle: `backend/api/portal/admin.php`, Zeile 401</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `accountAddresses` | Rechnungsadresse und Lieferadressen |
| `activationComplete` | Richtet das Konto ein: E-Mail-Adresse und Kennwort, dann angemeldet |
| `activationCreate` | Legt die Kennung an; eine offene Kennung des Kunden wird ersetzt |
| `activationCustomer` | Anrede des Kunden für die Nachricht — Vorname reicht, mehr verrät die Nachricht nicht |
| `activationFindCustomer` | Sucht den Kunden zur Nummer — genau einen |
| `activationInfo` | Was der Kunde zur Kennung sieht |
| `activationInfoByToken` | Was der Kunde zur Kennung sieht, bevor er das Formular ausfüllt |
| `activationMaskName` | Maskiert einen Namen: alle Wörter bis auf das letzte auf den Anfangsbuchstaben |
| `activationMaskWord` | Maskiert ein Wort auf den Anfangsbuchstaben |
| `activationRequest` | Anfrage eines Kunden von der Webseite |
| `activationRequireEnabled` | Bricht ab, wenn die Webseite die Konto-Freischaltung nicht anbietet |
| `activationRow` | Die Kennung mit ihrem Kunden, geprüft |
| `activationSend` | Legt die Kennung an und schickt den Link |
| `activationSendMail` | Schickt den Link per Mail |
| `activationSendWhatsApp` | Schickt den Link per WhatsApp |
| `activationStatus` | Stand der Freischaltung eines Kunden — für die Kundenakte |
| `activationThrottlePhone` | Drossel je Nummer: eine Nachricht in zehn Minuten, drei am Tag |
| `activationThrottleSession` | Drossel je Sitzung: höchstens fünf Anfragen am Tag |
| `changePaymentMethod` | Wählt die Zahlungsart |
| `completeActivation` | Richtet das Konto ein und meldet an |
| `contactFormDefaults` | Vorbelegung des Kontaktformulars |
| `contactInit` | Vorbelegung des Kontaktformulars |
| `customerAddresses` | Rechnungsadresse und alle Lieferadressen des Kunden |
| `customerDocument` | Ein Beleg des Kunden mit Positionen und Lieferanschrift |
| `customerDocuments` | Belege einer Art für den Kunden |
| `customerEmailTaken` | Gibt es schon ein Konto mit dieser Adresse? |
| `customerInvoice` | Eine Rechnung des Kunden mit Positionen, Steuern und Lieferanschrift |
| `customerInvoices` | Rechnungen des Kunden |
| `customerInvoicingData` | Stammdaten für Preisberechnung und Rechnungsstellung |
| `customerOverview` | Übersicht des Kundenkontos: Anschriften und Zahlungsart |
| `customerPaymentTerms` | Zahlungsarten zur Auswahl, samt der aktuell gewählten |
| `customerProfile` | Persönliche Angaben des Kunden |
| `customerRegister` | Legt ein Kundenkonto oder eine Gastbestellung an |
| `customerSetPassword` | Setzt das Kennwort ohne Prüfung des alten — Freischaltung, Kennwort vergessen |
| `customerSetPaymentTerm` | Wählt die Zahlungsart des Kunden |
| `customerUpdateBillingAddress` | Ändert die Rechnungsadresse des Kunden |
| `customerUpdateEmail` | Ändert die E-Mail-Adresse |
| `customerUpdatePassword` | Ändert das Kennwort |
| `customerUpdateProfile` | Ändert die persönlichen Angaben |
| `customerVerifyPassword` | Prüft das Kennwort des Kunden |
| `documentHead` | Kopf eines Belegs (ohne Rechnungen), geprüft auf den Kunden |
| `documentInvoiceDetail` | Ansicht einer Rechnung (customerInvoice) in der Form der Belegansicht |
| `documentInvoiceRows` | Rechnungszeilen (customerInvoices) in die Form der Belegliste |
| `documentInvoiceStatus` | Status einer Rechnung: storno, paid, partly_paid oder unpaid |
| `documentOeTypesSql` | Belegarten in oe.record_type je Reiter: Aufträge auch der Auftragseingang |
| `documentOfCustomer` | Prüft, ob der Beleg dem Kunden gehört |
| `documentPdf` | Das PDF eines Belegs über die Druckaufbereitung |
| `documentPositions` | Positionen eines Belegs (ohne Rechnungen) |
| `documentReclamationsAvailable` | Gibt es die Tabelle der Reklamationen? Ältere kivitendo-Schemata haben sie nicht |
| `documentShippingAddress` | Lieferanschrift eines Belegs (ohne Rechnungen), sonst die Rechnungsanschrift |
| `documentStatus` | Status eines Belegs aus closed/delivered: delivered, closed oder open |
| `documentTypeHasPdf` | Gibt es zur Belegart ein PDF? |
| `documentTypeRequire` | Prüft die Belegart einer Anfrage gegen die Einstellungen der Webseite |
| `downloadDocument` | PDF eines eigenen Belegs |
| `downloadInvoice` | Rechnungs-PDF einer eigenen Rechnung |
| `downloadInvoiceLink` | Rechnungs-PDF über den Rechnungslink — auch für Gäste ohne Anmeldung |
| `getAccountSelections` | Anreden zur Auswahl |
| `getContext` | Status der Sitzung; legt sie an, wenn es sie noch nicht gibt |
| `getDeliveryAddress` | Liest eine Lieferadresse |
| `invoiceIdByLink` | Rechnung zu einem Link, geprüft |
| `invoiceLinkCreate` | Legt den Rechnungslink an oder liefert den vorhandenen |
| `invoiceOfCustomer` | Prüft, ob die Rechnung dem Kunden gehört |
| `invoicePdf` | Erzeugt das Rechnungs-PDF über die Druckaufbereitung von OpensourceERP |
| `invoicePositions` | Positionen einer Rechnung |
| `invoiceShippingAddress` | Lieferanschrift einer Rechnung, sonst die Rechnungsanschrift |
| `invoiceTaxes` | Steueranteile einer Rechnung |
| `newDeliveryAddress` | Legt eine Lieferadresse an |
| `personalDocument` | Ein Beleg des Kunden mit Positionen |
| `personalDocuments` | Belege einer Art — ohne type die erste eingeschaltete Belegart |
| `personalOrder` | Eine Rechnung des Kunden |
| `personalOrders` | Rechnungen des Kunden |
| `personalOverview` | Übersicht des Kontos |
| `personalPayment` | Zahlungsarten zur Auswahl |
| `personalProfil` | Persönliche Angaben |
| `portalAccountEndSessions` | Beendet alle Sitzungen des Kunden und entwertet offene Freischaltungs-Kennungen |
| `portalAccountLock` | Sperrt den Zugang oder hebt die Sperre auf |
| `portalAccountLocked` | Ist der Zugang des Kunden gesperrt? |
| `portalAccountLockedByEmail` | Gehört die Adresse einem gesperrten Kunden? |
| `portalAccountReset` | Setzt den Zugang zurück: das Kennwort wird gelöscht |
| `portalApiClassify` | Wer hat auf einen Aufruf von portalPing geantwortet? (testWebsiteBackendUrl) |
| `portalBackendUrlCheck` | Prüft die Adresse des Portal-Zugangs einer Webseite (backend_url) |
| `portalBackendUrlSuggestion` | Vorschlag für die Adresse des Portal-Zugangs (backend_url einer Webseite) |
| `portalContext` | Liest den Sitzungskontext |
| `portalContextCookie` | Setzt das Kontext-Cookie |
| `portalContextCustomer` | Liest den Kontext und besteht auf einem angemeldeten Kunden |
| `portalContextRequire` | Liest den Sitzungskontext und besteht darauf, dass es ihn gibt |
| `portalContextSetCustomer` | Setzt den Kunden der Sitzung |
| `portalContextStatus` | Status der Sitzung: Anmeldezustand, dazu was die Erweiterungen anhängen |
| `portalCountryCode` | Landesvorwahl ohne Plus, für Nummern, die mit 0 beginnen |
| `portalCustomerDefaults` | Steuerzone und Währung für neue Kunden und Besucher ohne Konto |
| `portalCustomerId` | Kunde der Sitzung — wirft, wenn niemand angemeldet ist |
| `portalCustomerLink` | Persönlicher Link ins Kundenportal |
| `portalDocumentTypes` | Alle Belegarten samt Erweiterungen (Haken document_types) |
| `portalExternalActions` | Aktionen, die der Browser von einer fremden Seite aus ruft |
| `portalHookAdd` | Hängt eine Funktion an einen Haken |
| `portalHookFilter` | Reicht einen Wert durch alle Funktionen eines Hakens |
| `portalHookRun` | Ruft alle Funktionen eines Hakens |
| `portalHooks` | Das Register, je Request |
| `portalHugoBuildKey` | Schlüssel der Bauoptionen im Vorspann einer Seite: build oder _build |
| `portalHugoCmsBuild` | Lässt HugoCMS die Webseite bauen |
| `portalHugoCmsCall` | Ruft einen Befehl von HugoCMS auf |
| `portalHugoCmsErrorText` | Übersetzt eine Fehlerantwort von HugoCMS |
| `portalHugoCmsGrantsFrom` | Liest die Freigaben aus einer Antwort von shopbuildstatus |
| `portalHugoCmsTransfer` | Überträgt eine Lieferung an HugoCMS |
| `portalHugoCmsUrl` | Prüft die eingestellte Adresse von HugoCMS |
| `portalHugoVersion` | Hugo-Version der Webseite, wie HugoCMS sie im Baustand nennt (hugo) |
| `portalKitConfig` | Inhalt von config.json im Paket |
| `portalKitFeatures` | Was auf dieser Webseite läuft — für features.json im Paket |
| `portalKitFeaturesJson` | Inhalt von assets/portal-ui/features.json — liest der Partial der Webseite |
| `portalKitFiles` | Dateien des Pakets einer Webseite, relativer Pfad =&gt; Quelle |
| `portalKitLayer` | Legt die Dateien eines Verzeichnisses über die Sammlung |
| `portalKitPageRender` | Eine Seitenvorlage des Pakets (oserp-portal/content/…) für diese Webseite |
| `portalKitPages` | Pfade der Portalseiten einer Webseite, Schlüssel wie in portal-ui/src/core/paths.js |
| `portalKitPagesJson` | Inhalt von assets/portal-ui/pages.json — liest der Partial der Webseite |
| `portalKitPageWanted` | Gehört eine Seitenvorlage ins Paket dieser Webseite? |
| `portalKitPhpFiles` | PHP-Einstiegspunkte des Pakets: Weiterleiter und 404-Seite |
| `portalKitRegisterAlias` | Alte Adresse der Registrierseite, wenn sie in der Seite „Freischalten“ aufgeht |
| `portalLinkCustomerByEmail` | Kunde zu einer E-Mail-Adresse — genau einer |
| `portalLinkFill` | Ersetzt den Platzhalter im Text |
| `portalLinkToken` | Kennung für den Link eines Kunden ohne Konto |
| `portalLinkWanted` | Steht der Platzhalter im Text? |
| `portalLinkWebsite` | Die Webseite, auf die der Link führt |
| `portalLogin` | Meldet einen Kunden an |
| `portalLoginCustomer` | Meldet einen Kunden an |
| `portalLogout` | Meldet den Kunden ab und vergibt eine neue Sitzungskennung |
| `portalLogoutCustomer` | Meldet den Kunden ab |
| `portalMailer` | Baut den SMTP-Client aus den Firmeneinstellungen |
| `portalMailTemplate` | Füllt eine Mailvorlage |
| `portalMailTemplateDirAdd` | Meldet ein Vorlagenverzeichnis einer Erweiterung an |
| `portalMailTemplateDirs` | Verzeichnisse mit Mailvorlagen — zuletzt angemeldete zuerst |
| `portalNewUuid` | Erzeugt eine neue Kennung — für Sitzungen, Warenkörbe, Rechnungslinks |
| `portalPackageDir` | Verzeichnis des Pakets in der Bereitstellung |
| `portalPhoneDigits` | Ziffern einer Telefonnummer, international ohne Plus — wie portal_phone_digits() in SQL |
| `portalPing` | Antwortet mit der Webseite, zu der der Schlüssel gehört |
| `portalProbeFailure` | Warum war eine Adresse nicht erreichbar? Code für eine Meldung in Alltagssprache |
| `portalPublicActions` | Die Aktionen, die der Kern zulässt |
| `portalPublicAuthPdo` | Verbindung zur Auth-Datenbank |
| `portalPublicContextUuid` | Liefert die Kennung der Besuchersitzung und setzt notfalls das Cookie |
| `portalPublicContextUuidVorhanden` | Die Sitzungskennung aus dem Cookie, sofern sie zu dieser Webseite gehört |
| `portalPublicCors` | Setzt die Kopfzeilen für den Zugriff von der Webseite |
| `portalPublicDispatch` | Führt die angeforderte Aktion aus |
| `portalPublicFindCompany` | Sucht Firmen-Datenbank und Webseite zum Schlüssel |
| `portalPublicInput` | Nimmt die Eingabedaten der Anfrage entgegen |
| `portalPublicRegistry` | Lädt die öffentlichen Aktionen der aktiven Erweiterungen |
| `portalPublishLock` | Sperre der Veröffentlichung — je Mandant, über alle Wege |
| `portalPublishUnlock` | Gibt die Sperre der Veröffentlichung frei |
| `portalPublishWebsite` | Veröffentlicht das Paket einer Webseite: abgleichen, an HugoCMS übertragen, bauen |
| `portalRedirect` | Schickt den Browser weiter |
| `portalSendContactMail` | Verschickt eine Anfrage aus dem Kontaktformular an den Betreiber |
| `portalSendPdf` | Liefert ein Rechnungs-PDF aus und räumt die Datei weg |
| `portalSendPdfFile` | Liefert eine erzeugte PDF-Datei aus und räumt sie weg |
| `portalSessionlessActions` | Aktionen ohne Besuchersitzung |
| `portalSigningCreate` | Erzeugt das Schlüsselpaar dieser Installation |
| `portalSigningKeyFile` | Datei mit dem privaten Signaturschlüssel (Base64, 64 Bytes) |
| `portalSigningPublicKey` | Öffentlicher Schlüssel dieser Installation, Base64 — zum Eintragen in HugoCMS; leer ohne Schlüssel |
| `portalSigningSecretKey` | Privater Signaturschlüssel dieser Installation |
| `portalSigningSign` | Signatur einer PHP-Datei des Pakets: über Zweck, Pfad und Prüfsumme |
| `portalSigningStatus` | Stand des Signaturschlüssels — für die Systemeinstellungen |
| `portalSigningUnreadableText` | Warum dieser Prozess nicht signieren kann — für die Meldung im Lauf |
| `portalSiteApplyState` | Darf und kann HugoCMS die Konfiguration dieser Webseite ergänzen? |
| `portalSiteChecks` | Prüft die Hugo-Konfiguration einer Webseite |
| `portalSiteConfigApply` | Lässt HugoCMS alle behebbaren Befunde in die Hugo-Konfiguration schreiben |
| `portalSiteConfigFetch` | Holt die Hugo-Konfiguration der Webseite von HugoCMS (shopsiteconfig) |
| `portalSiteFinding` | Ein Befund der Konfigurationsprüfung |
| `portalSiteMounted` | Liegt ein Verzeichnis oder eine Datei der Hugo-Quelle in einem Mount mit |
| `portalSiteMounts` | Die Mounts der Webseite aus der Antwort von shopsiteconfig, bereinigt |
| `portalStagingDir` | Bereitstellung einer Webseite |
| `portalStalePackagesRemove` | Räumt frühere Pakete aus der Bereitstellung |
| `portalStateBase` | Grundname der Dateien unter backend/tmp/, je Mandant |
| `portalSyncKit` | Spiegelt das Paket der Webseite in die Bereitstellung |
| `portalTemplateInfo` | Beschreibung eines Satzes aus theme.json |
| `portalTemplateMasterDir` | Mitgelieferte Vorlagensätze des Kundenportals |
| `portalTemplateSetName` | Prüft den Namen eines Vorlagensatzes |
| `portalTemplateSets` | Alle wählbaren Vorlagensätze |
| `portalTemplateUserDir` | Vorlagensätze des Kunden (eigenes Repository, Pfad aus der settings.ini) |
| `portalVar` | Wert aus den Eingabedaten |
| `portalVarInt` | Ganzzahl aus den Eingabedaten |
| `portalVarLang` | Sprachkürzel der Anfrage |
| `portalWebsiteProbe` | Ruft eine Adresse auf, ohne Umleitungen zu folgen |
| `registerAccount` | Legt ein Kundenkonto oder eine Gastbestellung an |
| `removeDeliveryAddress` | Löscht eine Lieferadresse |
| `requestActivation` | Bestandskunde bittet um den Link — Antwort immer gleich |
| `salutations` | Anreden in der gewünschten Sprache |
| `sendContactMail` | Anfrage aus dem Kontaktformular |
| `shiptoClearDefault` | Nimmt die Standard-Lieferadresse zurück — geliefert wird an die Rechnungsadresse |
| `shiptoCreate` | Legt eine Lieferadresse an |
| `shiptoDelete` | Löscht eine Lieferadresse des Kunden |
| `shiptoRead` | Liest eine Lieferadresse des Kunden |
| `shiptoSetDefault` | Wählt die Standard-Lieferadresse |
| `shiptoUpdate` | Ändert eine Lieferadresse des Kunden |
| `shopLogin` | Meldet einen Kunden an — Name aus dem HugoShop |
| `shopLogout` | Meldet den Kunden ab — Name aus dem HugoShop |
| `standardDeliveryAddress` | Wählt die Standard-Lieferadresse |
| `takeBillAddress` | Liefert künftig an die Rechnungsadresse |
| `updateAddress` | Ändert die Rechnungsadresse |
| `updateDeliveryAddress` | Ändert eine Lieferadresse |
| `updateEmail` | Ändert die E-Mail-Adresse |
| `updatePassword` | Ändert das Kennwort |
| `updatePersonalProfil` | Ändert die persönlichen Angaben |
| `websiteActivatePageUrl` | Adresse der Seite „Konto freischalten“ mit Kennung |
| `websiteActivationEnabled` | Bietet die Webseite die Konto-Freischaltung für Bestandskunden an? |
| `websiteBool` | Ein Einstellungswert einer Webseite als Wahrheitswert |
| `websiteConfig` | Alle Einstellungen einer Webseite, Geheimnisse eingeschlossen |
| `websiteDocumentTypes` | Belegarten, die die Webseite im Kundenkonto zeigt |
| `websiteInvoicePageUrl` | Adresse der Rechnungsseite einer Bestellung, für Links in Mails |
| `websiteIsActive` | Ist die Webseite eingeschaltet? |
| `websitePagePath` | Pfad einer Portalseite ab der Wurzel der Webseite |
| `websiteRequire` | Ein Einstellungswert, der da sein muss |
| `websiteSettingKeys` | Die Schlüssel der Webseiten-Einstellungen aus der Datenbank |
| `websiteValue` | Ein Einstellungswert einer Webseite als Zeichenkette |

Ohne Beschreibung: `websitePageUrl`
