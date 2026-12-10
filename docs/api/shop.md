<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul shop

Endpunkt: `POST /api/shop/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

502 Funktionen: 139 Aktionen (139 beschrieben) und 363 Hilfsfunktionen.

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`acceptEbayListingSuggestions`](#acceptebaylistingsuggestions) | Vorschläge der Angebotszuordnung übernehmen |
| [`acceptEbayOrderSuggestions`](#acceptebayordersuggestions) | Alle Vorschläge der Prüfung übernehmen: bester Kandidat, sonst neuer Kunde |
| [`addEbayParts`](#addebayparts) | Artikel in den eBay-Kanal aufnehmen — der Läufer stellt sie über die Inventory-API ein |
| [`addKleinanzeigenParts`](#addkleinanzeigenparts) | Nimmt Artikel in den Kleinanzeigen-Kanal auf (Vorschläge → Entwürfe) |
| [`applyShopSiteConfig`](#applyshopsiteconfig) | Lässt HugoCMS die Hugo-Konfiguration der Shop-Webseite ergänzen |
| [`assignShopChannelImages`](#assignshopchannelimages) | Ordnet einem Marktplatz-Kanal Bilder des Artikels aus der Medienbibliothek zu |
| [`assignShopShippingVendorParts`](#assignshopshippingvendorparts) | Ordnet eine Versandart allen Artikeln ihres Anbieters zu oder nimmt sie ihnen |
| [`checkShopPageName`](#checkshoppagename) | Prüft, ob ein anderer Artikel die Produktseite schon belegt |
| [`cleanupShopPublishJobs`](#cleanupshoppublishjobs) | Räumt erledigte Aufträge aus der Warteschlange |
| [`copyShopChannelImages`](#copyshopchannelimages) | Übernimmt die Bilder eines Artikels aus einem anderen Kanal (V12, V17) |
| [`createEbayListingParts`](#createebaylistingparts) | Artikel aus eBay-Angeboten anlegen — für Ware, die bisher nur bei eBay stand |
| [`createShopChannel`](#createshopchannel) | Legt einen Verkaufskanal an (dev/shop-mehrere-kanaele.md) |
| [`createShopDeliveryTerm`](#createshopdeliveryterm) | Legt eine Lieferbedingung an, auf Wunsch gleich mit Lieferzeit in Tagen |
| [`decideEbayOrder`](#decideebayorder) | Entscheidung in der Prüfung: dieser Kunde oder ein neuer — dann sofort die Rechnung |
| [`deleteKleinanzeigenAd`](#deletekleinanzeigenad) | Löscht die Anzeige eines Artikels bei Kleinanzeigen |
| [`deletePartShopData`](#deletepartshopdata) | Nimmt einen Artikel aus dem Shop |
| [`deleteShopCategory`](#deleteshopcategory) | Löscht eine Kategorie |
| [`deleteShopCategoryGroup`](#deleteshopcategorygroup) | Löscht eine Gruppe |
| [`deleteShopChannel`](#deleteshopchannel) | Löscht einen Verkaufskanal (M5) |
| [`deleteShopChannelImage`](#deleteshopchannelimage) | Entfernt ein Bild aus einem Marktplatz-Kanal |
| [`deleteShopPublishJobs`](#deleteshoppublishjobs) | Löscht ausgewählte Aufträge |
| [`deleteShopShippingMethod`](#deleteshopshippingmethod) | Löscht eine Versandart |
| [`deleteShopShippingZone`](#deleteshopshippingzone) | Löscht eine Versandzone |
| [`extendKleinanzeigenAd`](#extendkleinanzeigenad) | Frischt die Anzeige eines Artikels auf |
| [`finishEbayConnect`](#finishebayconnect) | Schließt „Mit eBay verbinden“ ab: Code gegen Token tauschen |
| [`generateEbayPage`](#generateebaypage) | Lässt Claude die Produktseite schreiben: Titel mit Suchbegriffen, Kopf, |
| [`generateKleinanzeigenText`](#generatekleinanzeigentext) | Lässt Claude Titel und Text einer Anzeige schreiben |
| [`getEbayBoard`](#getebayboard) | Board des eBay-Kanals: Kanal, Kennzahlen, Prüfung, Verkäufe, Artikel im |
| [`getEbayConnectUrl`](#getebayconnecturl) | Adresse für „Mit eBay verbinden“ — öffnet die Ansicht im Popup |
| [`getEbayListings`](#getebaylistings) | Übernommene Angebote des Kanals mit Zuordnung, Lager, Kanalpreis und Abweichungen |
| [`getEbayPage`](#getebaypage) | Produktseite eines Artikels für den Editor: Aufbau, Artikel, Angebot, Vorschau |
| [`getKleinanzeigenAd`](#getkleinanzeigenad) | Die fertige Anzeige eines Artikels, wie sie bei Kleinanzeigen einzugeben ist |
| [`getKleinanzeigenBoard`](#getkleinanzeigenboard) | Board des Kleinanzeigen-Kanals: Kennzahlen, Vorschläge, Entwürfe, Online, |
| [`getKleinanzeigenCategories`](#getkleinanzeigencategories) | Kategoriebaum von Kleinanzeigen für die Auswahl |
| [`getKleinanzeigenFeedUrl`](#getkleinanzeigenfeedurl) | Adresse des Anzeigen-Feeds dieses Kanals — für Sync-Werkzeuge |
| [`getKleinanzeigenImagesZip`](#getkleinanzeigenimageszip) | Alle Bilder einer Anzeige als ZIP — zum Hochladen bei Kleinanzeigen in einem Zug |
| [`getKleinanzeigenWorkerStatus`](#getkleinanzeigenworkerstatus) | Stand des Kleinanzeigen-Dienstes für einen Kanal |
| [`getPartShopData`](#getpartshopdata) | Shop-Angaben eines Artikels mit seinen Verkaufskanälen |
| [`getPendingPayments`](#getpendingpayments) | Rechnungen, deren Zahlung bei PayPal noch schwebt |
| [`getShopAssortment`](#getshopassortment) | Gruppen und Kategorien des Sortiments |
| [`getShopChannels`](#getshopchannels) | Verkaufskanäle mit ihren Vorgaben für die Firmenkonfiguration |
| [`getShopChannelSecrets`](#getshopchannelsecrets) | Geheimnisse der Verkaufskanäle (sales_channel_secret_shop) — nur für Systemadministratoren |
| [`getShopCountryMapping`](#getshopcountrymapping) | Länder der Adressen und ihre Zuordnung (dev/shop-versand.md, Schritt 3) |
| [`getShopDeliveryTimes`](#getshopdeliverytimes) | Lieferbedingungen mit ihrer Lieferzeit in Tagen |
| [`getShopEbayStatus`](#getshopebaystatus) | Stand eines eBay-Kanals: letzter Abruf, Konto und zuletzt importierte Bestellungen |
| [`getShopOrders`](#getshoporders) | Bestellungen des Shops |
| [`getShopOrderStatus`](#getshoporderstatus) | Bestell- und Lieferstatus einer einzelnen Rechnung |
| [`getShopPublishJobs`](#getshoppublishjobs) | Aufträge der Veröffentlichung, seitenweise |
| [`getShopPublishRunOutput`](#getshoppublishrunoutput) | Ausgabe des Laufs, in dem ein Auftrag erledigt wurde |
| [`getShopPublishStatus`](#getshoppublishstatus) | Stand der Veröffentlichung |
| [`getShopShipping`](#getshopshipping) | Versandarten, Zonen und Preise für die Ansicht „Versandarten“ |
| [`getShopSigningKey`](#getshopsigningkey) | Öffentlicher Signaturschlüssel dieser Installation (dev/shop-php-signatur.md) |
| [`getShopSoldParts`](#getshopsoldparts) | Verkaufte Artikel der Verkaufskanäle |
| [`getShopStatus`](#getshopstatus) | Prüft, ob die Shop-Erweiterung einsatzbereit eingerichtet ist |
| [`getShopTemplateSets`](#getshoptemplatesets) | Verfügbare Vorlagensätze für die Produktseiten |
| [`getShopWithdrawals`](#getshopwithdrawals) | Eingegangene Widerrufe |
| [`importKleinanzeigenLeads`](#importkleinanzeigenleads) | Holt die Anfragen aus dem Postfach — jetzt, auf Knopfdruck |
| [`installPortalUi`](#installportalui) | Installiert die Shop-Benutzerschnittstelle in der Webseite |
| [`linkEbayListing`](#linkebaylisting) | Angebot einem Artikel zuordnen |
| [`previewEbayPage`](#previewebaypage) | Vorschau einer Seite, ohne zu speichern |
| [`previewShopPage`](#previewshoppage) | Zeigt die Produktseite eines Artikels, ohne sie zu schreiben |
| [`publishKleinanzeigenAd`](#publishkleinanzeigenad) | Stellt die Anzeige eines Artikels jetzt bei Kleinanzeigen ein oder aktualisiert sie |
| [`publishShopAll`](#publishshopall) | Nimmt alle Artikel in die Veröffentlichung auf — eines HugoShops oder aller |
| [`publishShopPart`](#publishshoppart) | Nimmt einen Artikel in die Veröffentlichung auf |
| [`publishShopPartAll`](#publishshoppartall) | Veröffentlicht einen Artikel sofort in allen Verkaufskanälen |
| [`reconcileShopPayments`](#reconcileshoppayments) | Fragt die schwebenden Zahlungen bei PayPal nach und trägt das Ergebnis ein |
| [`replyKleinanzeigenLead`](#replykleinanzeigenlead) | Antwortet auf eine Anfrage direkt bei Kleinanzeigen |
| [`retryShopPublishJobs`](#retryshoppublishjobs) | Wiederholt fehlgeschlagene Aufträge |
| [`runShopPublishJobs`](#runshoppublishjobs) | Führt Aufträge sofort aus, statt auf den Cron zu warten |
| [`saveEbayPage`](#saveebaypage) | Seite speichern: Aufbau, eBay-Titel und gerenderte Beschreibung an die Kanalzeile |
| [`saveKleinanzeigenAd`](#savekleinanzeigenad) | Speichert die Anzeige eines Artikels im Kanal |
| [`saveKleinanzeigenSession`](#savekleinanzeigensession) | Übernimmt die Anmelde-IDs aus dem Browser des Benutzers |
| [`savePartShopData`](#savepartshopdata) | Speichert die Shop-Angaben eines Artikels und seine Verkaufskanäle |
| [`saveShopCategory`](#saveshopcategory) | Legt eine Kategorie an oder ändert sie |
| [`saveShopCategoryGroup`](#saveshopcategorygroup) | Legt eine Gruppe an oder benennt sie um |
| [`saveShopCategoryGroupOrder`](#saveshopcategorygrouporder) | Speichert die Reihenfolge der Gruppen |
| [`saveShopChannel`](#saveshopchannel) | Speichert die Vorgaben eines Verkaufskanals |
| [`saveShopChannelSettings`](#saveshopchannelsettings) | Speichert die Einstellungen einer Instanz (Kanalkarte, dev/shop-mehrere-kanaele.md) |
| [`saveShopCountryAlias`](#saveshopcountryalias) | Ordnet einen Freitext einem Land zu oder hebt die Zuordnung auf |
| [`saveShopDeliveryTime`](#saveshopdeliverytime) | Speichert die Lieferzeit einer Lieferbedingung in Tagen |
| [`saveShopShippingMethod`](#saveshopshippingmethod) | Legt eine Versandart an oder ändert sie, samt ihren Preisstufen |
| [`saveShopShippingZone`](#saveshopshippingzone) | Legt eine Versandzone an oder ändert sie, samt ihren Ländern |
| [`searchEbayCustomers`](#searchebaycustomers) | Kunden für „anderer Kunde“ in der Prüfung: Name, Nummer, Ort, E-Mail |
| [`searchEbayParts`](#searchebayparts) | Artikel für die Zuordnung eines Angebots: Nummer, EAN oder Bezeichnung |
| [`sellKleinanzeigenAd`](#sellkleinanzeigenad) | Verkauf über Kleinanzeigen: Rechnung, Lagerbuchung, Käufer, Vermerk |
| [`setEbayOrderState`](#setebayorderstate) | Bestellung zurückstellen oder wieder prüfen |
| [`setKleinanzeigenAdState`](#setkleinanzeigenadstate) | Rückmeldung zum Stand einer Anzeige |
| [`setKleinanzeigenLeadStatus`](#setkleinanzeigenleadstatus) | Stand einer Anfrage: beantwortet, gewonnen, verloren, offen — und die |
| [`setShopOrderStatus`](#setshoporderstatus) | Setzt den Bestell- oder Lieferstatus einer Bestellung von Hand |
| [`setShopWithdrawalProcessed`](#setshopwithdrawalprocessed) | Merkt einen Widerruf als bearbeitet vor |
| [`shipEbayOrder`](#shipebayorder) | Versand melden: Sendungsnummer und Versanddienst an eBay |
| [`shopAssortmentName`](#shopassortmentname) | Name aus der Eingabe: ohne Ränder, höchstens 120 Zeichen |
| [`shopBackendUrlSuggestion`](#shopbackendurlsuggestion) | Vorschlag für die Adresse des Shop-Zugangs (backend_url eines HugoShops) |
| [`shopChannelOfRequest`](#shopchannelofrequest) | Kanal einer Anfrage aus der Verwaltung |
| [`shopChannelOfWebsiteOrZero`](#shopchannelofwebsiteorzero) | Der HugoShop einer Webseite, 0 wenn keiner — für die Haken unten |
| [`shopEbayChannelOrNull`](#shopebaychannelornull) | eBay-Kanal einer Anfrage, null wenn der Mandant keinen hat |
| [`shopEbayFetchImage`](#shopebayfetchimage) | Bild von eBay laden — nur von eBays Bildservern, in voller Größe |
| [`shopEbayLogin`](#shopebaylogin) | Login des angemeldeten Benutzers, für decided_by |
| [`shopEbayPageData`](#shopebaypagedata) | Alles für Seite und Vorschau eines Artikels, eine Abfrage: gespeicherter |
| [`shopHugoshopOfRequest`](#shophugoshopofrequest) | HugoShop einer Anfrage, siehe shopChannelOfRequest() |
| [`shopHugoshopsOfRequest`](#shophugoshopsofrequest) | HugoShops einer Anfrage, die alle Webseiten betreffen kann |
| [`shopKleinanzeigenAdId`](#shopkleinanzeigenadid) | Anzeigennummer aus einer Adresse oder Eingabe |
| [`shopKleinanzeigenAdRow`](#shopkleinanzeigenadrow) | Die Anzeige eines Artikels, frisch gelesen (kleinanzeigen_ad) |
| [`shopKleinanzeigenChannel`](#shopkleinanzeigenchannel) | Kleinanzeigen-Kanal einer Anfrage: channel_id, sonst der erste der Art |
| [`shopKleinanzeigenEmployeeId`](#shopkleinanzeigenemployeeid) | Mitarbeiter für Kleinanzeigen-Rechnungen: employee_login des Kanals, sonst |
| [`shopKleinanzeigenWorkerFail`](#shopkleinanzeigenworkerfail) | Antwort mit Fehler des Dienstes, samt Bildschirmfoto für die Fehlersuche |
| [`shopMediaConvert`](#shopmediaconvert) | Dateimanager: Produktbild in ein anderes Format umwandeln (AVIF, WebP, JPEG, PNG) |
| [`shopMediaDelete`](#shopmediadelete) | Dateimanager: Dateien löschen — nur, wenn kein Artikel sie nennt |
| [`shopMediaDownload`](#shopmediadownload) | Liefert eine Datei der Bibliothek zum Herunterladen |
| [`shopMediaFormatList`](#shopmediaformatlist) | Bildformate zum Hochladen und Umwandeln, dazu das voreingestellte |
| [`shopMediaIndex`](#shopmediaindex) | Dateimanager: Inhalt eines Bereichs der Medienbibliothek |
| [`shopMediaItems`](#shopmediaitems) | Artikelkarte: Dateien eines Bereichs zu den Namen, die der Artikel nennt |
| [`shopMediaListing`](#shopmedialisting) | Antwort des Dateimanagers für einen Bereich |
| [`shopMediaPick`](#shopmediapick) | Auswahl für die Artikelkarte: Dateien eines Bereichs, mit Namensfilter |
| [`shopMediaPreview`](#shopmediapreview) | Streamt eine Datei der Bibliothek (Vorschau im Browser) |
| [`shopMediaRename`](#shopmediarename) | Dateimanager: Datei umbenennen — die Verweise der Artikel folgen |
| [`shopMediaReplacedList`](#shopmediareplacedlist) | Artikelkarte: alte Bilddateien zu den Bildern eines Artikels |
| [`shopMediaScan`](#shopmediascan) | Gleicht media_shop mit den Verzeichnissen ab (von Hand abgelegte Dateien, |
| [`shopMediaSearch`](#shopmediasearch) | Dateimanager: Suche in einem Bereich |
| [`shopMediaStream`](#shopmediastream) | Gemeinsamer Teil von shopMediaPreview und shopMediaDownload |
| [`shopMediaUpload`](#shopmediaupload) | Nimmt eine Datei in die Bibliothek auf (multipart/form-data, Feld file) |
| [`shopMediaUsage`](#shopmediausage) | Welche Artikel eine Datei nennen |
| [`shopOrderInvoiceIds`](#shoporderinvoiceids) | Rechnungen des Kunden, die Shop-Bestellungen sind |
| [`shopQueueRemovePage`](#shopqueueremovepage) | Legt den Auftrag an, die Produktseite eines Artikels zu entfernen |
| [`shopShippingPartSave`](#shopshippingpartsave) | Legt den Versandartikel einer Versandart an oder ändert ihn |
| [`shopShippingPartWithdraw`](#shopshippingpartwithdraw) | Nimmt einen Versandartikel aus allen Kanälen |
| [`sortShopChannelImages`](#sortshopchannelimages) | Setzt die Reihenfolge der Bilder eines Marktplatz-Kanals |
| [`suggestKleinanzeigenReply`](#suggestkleinanzeigenreply) | Lässt Claude eine Antwort auf eine Anfrage vorschlagen |
| [`syncEbay`](#syncebay) | Jetzt mit eBay abgleichen, statt auf den Cron zu warten |
| [`syncKleinanzeigenAds`](#synckleinanzeigenads) | Gleicht die Kanalzeilen jetzt mit „Meine Anzeigen“ bei Kleinanzeigen ab |
| [`syncKleinanzeigenCategories`](#synckleinanzeigencategories) | Liest den Kategoriebaum über den Dienst neu ein |
| [`syncShopEbayOrders`](#syncshopebayorders) | Ruft die eBay-Bestellungen jetzt ab, statt auf den Cron zu warten |
| [`testShopBackendUrl`](#testshopbackendurl) | Prüft „Adresse des Shop-Zugangs von OpensourceERP“ (backend_url) |
| [`testShopEbay`](#testshopebay) | Prüft die Verbindung zu eBay: Token holen und eine Bestellung abfragen |
| [`testShopHugoCms`](#testshophugocms) | Prüft die Verbindung zu HugoCMS |
| [`unlinkEbayListing`](#unlinkebaylisting) | Zuordnung lösen oder Vorschlag ablehnen |
| [`updateShopDeliveryTerm`](#updateshopdeliveryterm) | Ändert Bezeichnung und Text einer Lieferbedingung |
| [`uploadShopChannelImage`](#uploadshopchannelimage) | Lädt ein Bild für einen Marktplatz-Kanal hoch |
| [`writeShopPage`](#writeshoppage) | Schreibt die Produktseite eines Artikels in das eingestellte Verzeichnis |

## Einzelbeschreibungen

### acceptEbayListingSuggestions

Vorschläge der Angebotszuordnung übernehmen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `listing_ids` | array | Angebote (ebay_listing_shop.id); fehlt = alle mit Vorschlag |

**Nicht beschriebene Parameter:** `take_stock`

**Rückgabe:** void linked

Beispiel (`POST /api/shop/`):

```json
{
  "action": "acceptEbayListingSuggestions",
  "channel_id": 2,
  "listing_ids": [
    1,
    2
  ]
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 359</sub>

### acceptEbayOrderSuggestions

Alle Vorschläge der Prüfung übernehmen: bester Kandidat, sonst neuer Kunde

Eine Rechnung je Bestellung. Wo der Abgleich „umgezogen“ meint, bekommt
der Kunde die neue Anschrift. Einzelne Fehler halten die übrigen nicht auf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `order_ids` | array | Bestellungen (ebay_orders.id); fehlt = alle in der Prüfung |

**Nicht beschriebene Parameter:** `order_id`, `state`

**Rückgabe:** void invoiced, errors

Beispiel (`POST /api/shop/`):

```json
{
  "action": "acceptEbayOrderSuggestions",
  "channel_id": 2,
  "order_ids": [
    1,
    2
  ]
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 215</sub>

### addEbayParts

Artikel in den eBay-Kanal aufnehmen — der Läufer stellt sie über die Inventory-API ein

Fehlen dem Artikel eBay-Bilder, kommen die eines anderen Kanals dazu.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `parts_ids` | array | Artikel |

**Rückgabe:** void added, images_copied

Beispiel (`POST /api/shop/`):

```json
{
  "action": "addEbayParts",
  "channel_id": 2,
  "parts_ids": [
    1,
    2
  ]
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 530</sub>

### addKleinanzeigenParts

Nimmt Artikel in den Kleinanzeigen-Kanal auf (Vorschläge → Entwürfe)

Je Artikel eine aktive Kanalzeile als Entwurf; eine vorhandene wird
wieder eingeschaltet. Hat der Artikel im Kanal noch keine Bilder, werden
die eines anderen Kanals übernommen (erst eBay, dann HugoShop) — eine
Anzeige ohne Bild bringt nichts, und die Bilder liegen meist schon da.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_ids` | array | Artikel |
| `channel_id` | int | Kanal |

**Nicht beschriebene Parameter:** `parts_id`, `state`, `url`

**Rückgabe:** void added, images_copied

Beispiel (`POST /api/shop/`):

```json
{
  "action": "addKleinanzeigenParts",
  "parts_ids": [
    1,
    2
  ],
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 249</sub>

### applyShopSiteConfig

Lässt HugoCMS die Hugo-Konfiguration der Shop-Webseite ergänzen

Wie applyWebsiteSiteConfig des Kundenportals, für die Webseite eines
HugoShops: alle behebbaren Befunde der Konfigurationsprüfung (Mounts des
Pakets, Taxonomie und Adressen der Kategorien) gehen als benannte
Korrekturen an HugoCMS (portalSiteConfigApply). Danach prüft die
Oberfläche erneut (testShopHugoCms).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `url` | string | Adresse aus dem Formular (optional) |
| `key` | string | Schlüssel aus dem Formular (optional) |
| `channel_id` | array | HugoShop, leer = Standard-HugoShop |

**Nicht beschriebene Parameter:** `template_set`

**Rückgabe:** void applied (Zahl der Korrekturen), changed, file, backup

Beispiel (`POST /api/shop/`):

```json
{
  "action": "applyShopSiteConfig"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3484</sub>

### assignShopChannelImages

Ordnet einem Marktplatz-Kanal Bilder des Artikels aus der Medienbibliothek zu

Für die Auswahl in der Artikelkarte: die Bilder, die der Artikel im
HugoShop oder in einem anderen Kanal zeigt. Schon zugeordnete bleiben, wo
sie sind; neue kommen hinten an.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `channel` | array | Kennung des Kanals oder seine Art |
| `names` | array | Dateinamen der Medienbibliothek |

**Nicht beschriebene Parameter:** `image_id`, `keep`

**Rückgabe:** void Bilder des Kanals danach, added (Zahl der neu zugeordneten)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "assignShopChannelImages",
  "parts_id": 1,
  "channel": "ebay",
  "names": [
    "foto.jpg"
  ]
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1214</sub>

### assignShopShippingVendorParts

Ordnet eine Versandart allen Artikeln ihres Anbieters zu oder nimmt sie ihnen

Sammelzuweisung (dev/shop-versand.md, Postleitzahlgebiete 2026-12-10): Die
Versandart nennt einen Anbieter (Lieferant); seine Artikel sind die, die ihn
als Lieferanten führen (shop_shipping_vendor_parts). Zugeordnete Artikel
erlauben nur noch ihre zugeordneten Versandarten. Die Zuordnung einzelner
Artikel bleibt in der Artikelkarte.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Versandart |
| `assign` | bool | true = zuordnen, false = Zuordnung entfernen |

Beispiel (`POST /api/shop/`):

```json
{
  "action": "assignShopShippingVendorParts",
  "id": 1,
  "assign": true
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2058</sub>

### checkShopPageName

Prüft, ob ein anderer Artikel die Produktseite schon belegt

Für die Artikelmaske: nach der Eingabe im Feld „Produktseite“ und beim
Übernehmen des Vorschlags. Verglichen wird der Dateiname der Seite
(shopPageNameOwner), auch gegen Artikel ohne Kennung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel, der den Namen tragen soll (0 oder leer bei der Neuanlage) |
| `hyperlink` | string | gewünschte Produktseite |

**Nicht beschriebene Parameter:** `breadcrumbs`, `category_id`, `channels`, `content_qty`, `content_unit`, `downloads`, `images`, `properties`, `shipping`, `technical_data`, `template_parts_id`

**Rückgabe:** void owner: null oder id, partnumber, description des anderen Artikels

Beispiel (`POST /api/shop/`):

```json
{
  "action": "checkShopPageName",
  "parts_id": 1,
  "hyperlink": "bremsscheibe"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 767</sub>

### cleanupShopPublishJobs

Räumt erledigte Aufträge aus der Warteschlange

Löscht die erfolgreich ausgeführten, damit die Tabelle nicht vollläuft.
Fehlgeschlagene und offene bleiben stehen. Regelmäßig tut das auch der
Läufer, dort nach der eingestellten Aufbewahrungsfrist
(shop_job_retention_days); dieser Knopf räumt sofort und ohne Frist.

**Nicht beschriebene Parameter:** `function`, `page`, `per_page`, `state`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "cleanupShopPublishJobs"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3748</sub>

### copyShopChannelImages

Übernimmt die Bilder eines Artikels aus einem anderen Kanal (V12, V17)

Vom HugoShop in einen Marktplatz und zwischen Marktplätzen — beide zeigen
danach dieselben Bilder der Medienbibliothek, kopiert wird nichts. In einen
HugoShop nicht: seine Liste pflegt die Artikelkarte im Abschnitt Medien.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `from` | array | Quellkanal: Kennung oder Art |
| `to` | array | Zielkanal: Kennung oder Art |

**Rückgabe:** void Zahl der übernommenen Bilder

Beispiel (`POST /api/shop/`):

```json
{
  "action": "copyShopChannelImages",
  "parts_id": 1,
  "from": "hugoshop",
  "to": "ebay"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1277</sub>

### createEbayListingParts

Artikel aus eBay-Angeboten anlegen — für Ware, die bisher nur bei eBay stand

Je Angebot ein Artikel: Artikelnummer = SKU (wenn frei), sonst die nächste;
Bezeichnung = Titel, Preis aus dem eBay-Preis (netto, wenn die Stammdaten
netto rechnen), EAN, Buchungsgruppe wie die meisten Artikel; Hauptbild
als eBay-Bild. Danach zugeordnet. Mit take_stock wird die Menge bei eBay
als Bestand auf den Shop-Lagerplatz gebucht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `listing_ids` | array | Angebote (ebay_listing_shop.id) |
| `take_stock` | bool | Menge bei eBay als Lagerbestand übernehmen |

**Rückgabe:** void created, stocked, errors

Beispiel (`POST /api/shop/`):

```json
{
  "action": "createEbayListingParts",
  "channel_id": 2,
  "listing_ids": [
    1
  ],
  "take_stock": true
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 390</sub>

### createShopChannel

Legt einen Verkaufskanal an (dev/shop-mehrere-kanaele.md)

Eine weitere Instanz einer Art — ein HugoShop mit eigener Webseite, ein
eBay-Kanal mit eigenem Konto. Neue Kanäle sind abgeschaltet, nehmen keine
Artikel automatisch auf und bekommen die Vorgaben ihrer Art
(shop_channel_default_settings): eingeschaltet wird, wenn eingerichtet ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `type` | string | Art: hugoshop oder ebay |
| `name` | string | Name, eindeutig |

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** void channel_id

Beispiel (`POST /api/shop/`):

```json
{
  "action": "createShopChannel",
  "type": "hugoshop",
  "name": "Zweitshop"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2868</sub>

### createShopDeliveryTerm

Legt eine Lieferbedingung an, auf Wunsch gleich mit Lieferzeit in Tagen

Für das Hinzufügen direkt an den Auswahlfeldern des Shops (Artikelkarte,
Verkaufskanäle, Abschnitt „Lieferzeiten“). Die Lieferbedingung entsteht in
der kivitendo-Stammliste delivery_terms am Ende der Reihenfolge — wie in
der Firmenkonfiguration unter „Stammdaten-Listen“. Eine Bezeichnung, die es
schon gibt (ohne Groß-/Kleinschreibung), ergibt keine Zeile.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `description` | string | Bezeichnung in der Auswahl |
| `description_long` | string | Text für Produktseite, Warenkorb und Rechnung; leer = Bezeichnung |
| `days_min` | int\|null | Lieferzeit frühestens, in Tagen; leer = keine Angabe |
| `days_max` | int\|null | Lieferzeit spätestens, in Tagen; leer = keine Angabe |

**Nicht beschriebene Parameter:** `delivery_term_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "createShopDeliveryTerm",
  "description": "2–4 Werktage",
  "description_long": "Lieferzeit 2–4 Werktage",
  "days_min": 2,
  "days_max": 4
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2366</sub>

### decideEbayOrder

Entscheidung in der Prüfung: dieser Kunde oder ein neuer — dann sofort die Rechnung

| Parameter | Typ | Beschreibung |
|---|---|---|
| `order_id` | int | ebay_orders.id |
| `customer_id` | int | Kunde; 0 = aus den Käuferdaten neu anlegen |
| `update_address` | bool | Anschrift des Kunden auf die von eBay setzen (umgezogen) |

**Nicht beschriebene Parameter:** `channel_id`, `order_ids`

**Rückgabe:** void ar_id, invnumber, customer_id, posted

Beispiel (`POST /api/shop/`):

```json
{
  "action": "decideEbayOrder",
  "order_id": 1,
  "customer_id": 0,
  "update_address": false
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 175</sub>

### deleteKleinanzeigenAd

Löscht die Anzeige eines Artikels bei Kleinanzeigen

Der Artikel bleibt im Kanal (Entwurf), sofern er angeboten ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |

**Rückgabe:** void deleted, ad

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteKleinanzeigenAd",
  "parts_id": 1,
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1139</sub>

### deletePartShopData

Nimmt einen Artikel aus dem Shop

Schaltet alle seine Kanalzeilen ab; danach findet ihn die Shop-Suche nicht
mehr. Die Shop-Angaben in parts_ext, Titel, Beschreibung und Aufschläge
bleiben für ein späteres Wiedereinschalten erhalten (V5). Der Artikel
selbst, Warenkörbe und Rechnungen bleiben unberührt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deletePartShopData",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1119</sub>

### deleteShopCategory

Löscht eine Kategorie

Nur ohne Artikel: hängen noch welche daran, bleibt sie, und die Meldung
nennt die Zahl (parts_ext.hugoshop_category_id: ON DELETE RESTRICT).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Kategorie |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopCategory",
  "id": 1
}
```

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 258</sub>

### deleteShopCategoryGroup

Löscht eine Gruppe

Ihre Kategorien bleiben und stehen danach in der Restgruppe „Sonstiges“
(category_shop.group_id: ON DELETE SET NULL).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Gruppe |

**Nicht beschriebene Parameter:** `ids`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopCategoryGroup",
  "id": 1
}
```

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 136</sub>

### deleteShopChannel

Löscht einen Verkaufskanal (M5)

Nur abgeschaltet und ohne offene Aufträge — beim Abschalten entstehen die
Aufträge, die Seiten oder Angebote zurücknehmen; sie müssen gelaufen sein,
sonst blieben Seiten stehen und eBay-Angebote aktiv. Mit Belegen
(Rechnungslinks, Widerrufe, eBay-Bestellungen) verhindert die Datenbank das
Löschen; dann bleibt der Kanal abgeschaltet stehen. Mit dem Kanal gehen
seine Artikelzeilen, Bilder, Lieferländer, Preisstufen, Warenkörbe und
erledigten Aufträge.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopChannel",
  "channel_id": 0
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2928</sub>

### deleteShopChannelImage

Entfernt ein Bild aus einem Marktplatz-Kanal

Verwendet danach kein Artikel das Bild mehr, verschwindet es auch aus der
Medienbibliothek — außer die offene Artikelkarte führt es noch in ihrer
ungespeicherten Liste (keep).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `image_id` | array | Bild |
| `keep` | array | Dateinamen, die in der Bibliothek bleiben (Bilder der offenen Artikelkarte) |

**Nicht beschriebene Parameter:** `channel`, `ids`, `parts_id`

**Rückgabe:** void Bilder des Kanals danach

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopChannelImage",
  "image_id": 1,
  "keep": []
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1237</sub>

### deleteShopPublishJobs

Löscht ausgewählte Aufträge

Gedacht für fehlgeschlagene Aufträge: der Benutzer liest den Fehler und
nimmt die Zeile dann aus der Liste. Offene lassen sich ebenso löschen, wenn
sie niemand mehr ausgeführt haben will.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | array | Auftragsnummern |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopPublishJobs",
  "ids": []
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3730</sub>

### deleteShopShippingMethod

Löscht eine Versandart

Ihre Preisstufen gehen mit; Artikel, denen sie zugeordnet war, bekommen
wieder die günstigste passende (parts_shipping_shop, ON DELETE SET NULL).
Der Versandartikel bleibt — Rechnungen verweisen auf ihn —, wird aber
ausgemustert und ist damit kein Versandartikel mehr.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Versandart |

**Nicht beschriebene Parameter:** `countries`, `description`, `sortkey`, `zipcodes`

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopShippingMethod",
  "id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1901</sub>

### deleteShopShippingZone

Löscht eine Versandzone

Ihre Länder und die Preisstufen dieser Zone gehen mit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Zone |

Beispiel (`POST /api/shop/`):

```json
{
  "action": "deleteShopShippingZone",
  "id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2108</sub>

### extendKleinanzeigenAd

Frischt die Anzeige eines Artikels auf

Erst „Verlängern“ bei Kleinanzeigen (geht nur in den letzten Tagen vor
Ablauf); klappt das nicht, wird die Anzeige gelöscht und neu eingestellt —
so steht sie wieder oben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |

**Rückgabe:** void method (extended oder republished), id, url, ad

Beispiel (`POST /api/shop/`):

```json
{
  "action": "extendKleinanzeigenAd",
  "parts_id": 1,
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1166</sub>

### finishEbayConnect

Schließt „Mit eBay verbinden“ ab: Code gegen Token tauschen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `code` | string | Code aus dem Rücksprung von eBay |
| `state` | string | Zustand aus dem Rücksprung |

**Nicht beschriebene Parameter:** `customer_id`, `order_id`, `update_address`

**Rückgabe:** void account

Beispiel (`POST /api/shop/`):

```json
{
  "action": "finishEbayConnect",
  "channel_id": 2,
  "code": "v^1.1#i^1#…",
  "state": "eyJrIjoyfQ.abc"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 158</sub>

### generateEbayPage

Lässt Claude die Produktseite schreiben: Titel mit Suchbegriffen, Kopf,
Stichpunkte, Text, technische Daten, Artikelmerkmale, Lieferumfang

Aus Artikelstamm, Shop-Angaben, dem bestehenden Angebot bei eBay (Titel,
Merkmale) und dem bisherigen Entwurf. Nichts wird gespeichert — der
Benutzer prüft im Editor. Erfundenes ist verboten: was nicht in den Daten
steht, bleibt weg.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `page` | array | bisheriger Entwurf (Gestaltung und Angaben bleiben die Grundlage) |
| `hint` | string | Hinweis an die KI (Zustand, Zielgruppe, Besonderheiten) |
| `tone` | string | sachlich, werblich oder technisch |
| `ai_model` | string | Modellwahl für diese Sitzung |

**Nicht beschriebene Parameter:** `q`

**Rückgabe:** void page, titles (Alternativen)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "generateEbayPage",
  "parts_id": 1,
  "channel_id": 2,
  "hint": "Neuteil, Originalverpackung",
  "tone": "sachlich"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 782</sub>

### generateKleinanzeigenText

Lässt Claude Titel und Text einer Anzeige schreiben

Aus Artikelstamm, Shop-Angaben (technische Daten, Eigenschaften), Preis
und den Vorgaben des Kanals (Tonfall). Nichts wird gespeichert — der
Benutzer übernimmt den Vorschlag in der Anzeige oder nicht.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `hint` | string | Hinweis an die KI (Zustand, Besonderheiten, Zielgruppe) |
| `ai_model` | string | Modellwahl für diese Sitzung |

**Nicht beschriebene Parameter:** `lead_id`

**Rückgabe:** void title, text

Beispiel (`POST /api/shop/`):

```json
{
  "action": "generateKleinanzeigenText",
  "parts_id": 1,
  "channel_id": 3,
  "hint": "Neuteil, Originalverpackung"
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 701</sub>

### getEbayBoard

Board des eBay-Kanals: Kanal, Kennzahlen, Prüfung, Verkäufe, Artikel im
Kanal und Vorschläge zum Einstellen — eine Abfrage

Ohne eBay-Kanal kommt board = null: die Ansicht bietet dann an, einen
anzulegen. accept_url ist die Adresse, die bei eBay als Rücksprung der
Anmeldung einzutragen ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal; fehlt = der erste eBay-Kanal |

**Rückgabe:** void board, channels, suggestions, ai_ready, accept_url, carriers

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getEbayBoard",
  "channel_id": 2
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 63</sub>

### getEbayConnectUrl

Adresse für „Mit eBay verbinden“ — öffnet die Ansicht im Popup

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |

**Nicht beschriebene Parameter:** `code`, `state`

**Rückgabe:** void url

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getEbayConnectUrl",
  "channel_id": 2
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 143</sub>

### getEbayListings

Übernommene Angebote des Kanals mit Zuordnung, Lager, Kanalpreis und Abweichungen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |

**Nicht beschriebene Parameter:** `what`

**Rückgabe:** void listings

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getEbayListings",
  "channel_id": 2
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 100</sub>

### getEbayPage

Produktseite eines Artikels für den Editor: Aufbau, Artikel, Angebot, Vorschau

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |

**Nicht beschriebene Parameter:** `page`

**Rückgabe:** void page, saved, part, listing, context, html

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getEbayPage",
  "parts_id": 1,
  "channel_id": 2
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 668</sub>

### getKleinanzeigenAd

Die fertige Anzeige eines Artikels, wie sie bei Kleinanzeigen einzugeben ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal; fehlt = der erste Kleinanzeigen-Kanal |

**Nicht beschriebene Parameter:** `category`, `condition`, `price`, `price_type`, `shipping`, `text`, `title`

**Rückgabe:** void ad (kleinanzeigen_ad)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getKleinanzeigenAd",
  "parts_id": 1,
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 149</sub>

### getKleinanzeigenBoard

Board des Kleinanzeigen-Kanals: Kennzahlen, Vorschläge, Entwürfe, Online,
Verkauft, Anfragen

Eine Abfrage (kleinanzeigen_board, kleinanzeigen_suggestions). Dazu die
Kleinanzeigen-Kanäle des Mandanten für die Auswahl und ob KI und Postfach
eingerichtet sind — die Knöpfe dafür erscheinen nur dann.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal; fehlt = der erste Kleinanzeigen-Kanal |
| `suggestions` | int | Zahl der Vorschläge (Vorgabe 30) |

**Nicht beschriebene Parameter:** `parts_id`

**Rückgabe:** void board, suggestions, channels, ai_ready, mail_ready

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getKleinanzeigenBoard",
  "channel_id": 3,
  "suggestions": 30
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 106</sub>

### getKleinanzeigenCategories

Kategoriebaum von Kleinanzeigen für die Auswahl

Mandantenweit (kleinanzeigen_category_shop), vom Dienst gelesen
(syncKleinanzeigenCategories). Blätter sind einstellbar; Zwischenebenen
kommen mit, damit die Auswahl sie als Gruppen zeigen kann.

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** void categories [{path, parent, name, level, category_id, is_leaf}], count, mtime

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getKleinanzeigenCategories"
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1031</sub>

### getKleinanzeigenFeedUrl

Adresse des Anzeigen-Feeds dieses Kanals — für Sync-Werkzeuge

Der Feed (backend/webhook/kleinanzeigen-feed.php) liefert alle Entwürfe und
Online-Anzeigen des Kanals als CSV oder JSON, geschützt durch den
Feed-Schlüssel des Kanals. Nur für Benutzer, die die Kanaleinstellungen
pflegen dürfen — der Schlüssel steht in der Adresse.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |

**Rückgabe:** void url_csv, url_json — leer, wenn kein Schlüssel hinterlegt ist

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getKleinanzeigenFeedUrl",
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 897</sub>

### getKleinanzeigenImagesZip

Alle Bilder einer Anzeige als ZIP — zum Hochladen bei Kleinanzeigen in einem Zug

Reihenfolge wie im Kanal, Dateinamen nummeriert (01-, 02-, …), damit die
Auswahl im Datei-Dialog die Reihenfolge behält.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |

**Rückgabe:** void filename, mime, data (base64)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getKleinanzeigenImagesZip",
  "parts_id": 1,
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 846</sub>

### getKleinanzeigenWorkerStatus

Stand des Kleinanzeigen-Dienstes für einen Kanal

Ohne check nur, ob der Dienst eingeschaltet und erreichbar ist und ob
Konto und Anmelde-IDs hinterlegt sind. Mit check fragt der Browser die
Webseite: angemeldet, Captcha, gesperrt, abgemeldet — das dauert einige Sekunden.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `check` | bool | Anmeldung in der Webseite prüfen (spielt bei Bedarf die hinterlegten Anmelde-IDs ein) |

**Nicht beschriebene Parameter:** `cookies`

**Rückgabe:** void enabled, reachable, version, has_login, has_cookies, automatic, session {state, logged_in, ids}

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getKleinanzeigenWorkerStatus",
  "channel_id": 3,
  "check": false
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 943</sub>

### getPartShopData

Shop-Angaben eines Artikels mit seinen Verkaufskanälen

Eine Abfrage für die ganze Artikelkarte:

part       Artikel und Shop-Angaben aus parts_ext; null bei der Neuanlage
             oder wenn es den Artikel nicht gibt. listed = in mindestens
             einem Kanal aktiv
  channels   alle eingeschalteten Kanäle mit den Werten des Artikels
             (leer, wenn er dort keine Zeile hat) und den Vorgaben des Kanals
  tax_rates  Steuersatz der Standard-Steuerzone je Buchungsgruppe — für die
             Preisvorschau, die in der Oberfläche gerechnet wird, auch wenn
             in der Maske eine andere Buchungsgruppe gewählt wird
  shipping   Versandangaben des Artikels (parts_shipping_shop) und die
             Auswahllisten dafür: Versandarten, Lieferbedingungen,
             Gewichtseinheit (dev/shop-versand.md, Schritt 5)
  categories Auswahlliste der Kategorie aus dem Sortiment: id, name,
             group (dev/shop-sortiment.md)
  units      Einheiten des Mandanten (units.name) — Auswahlliste für die
             Einheit des Gebindeinhalts (part.content_qty, part.content_unit)

Je HugoShop steht in shipping_message, warum keine Versandart passt (leer =
passt) — ohne passende wird die Seite nicht veröffentlicht —, und in
shipping_prices je Zone die Versandart und ihr Preis für diesen Artikel
allein in seiner Mindestabnahme (shop_part_shipping_prices).

Die Shop-Angaben aus parts_ext bleiben auch nach dem Abwählen erhalten (V5).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel; leer oder 0 bei der Neuanlage |

**Nicht beschriebene Parameter:** `hyperlink`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getPartShopData",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 626</sub>

### getPendingPayments

Rechnungen, deren Zahlung bei PayPal noch schwebt

Solange niemand hinsieht, bleibt eine schwebende Zahlung offen stehen. Diese
Liste ist die Grundlage dafür, dass jemand hinsieht.

**Nicht beschriebene Parameter:** `limit`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getPendingPayments"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 443</sub>

### getShopAssortment

Gruppen und Kategorien des Sortiments

Je Kategorie die Zahl der Artikel, die sie tragen, und davon die in einem
eingeschalteten Kanal angebotenen — nur diese erscheinen in der
Kategorieübersicht der Webseite.

**Nicht beschriebene Parameter:** `id`, `name`

**Rückgabe:** void groups (id, name, sortkey), categories (id, name, group_id,              topseller, parts, offered)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopAssortment"
}
```

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 32</sub>

### getShopChannels

Verkaufskanäle mit ihren Vorgaben für die Firmenkonfiguration

Alle eingerichteten Kanäle, auch abgeschaltete, mit der Zahl der Artikel,
die dort angeboten werden. tax_included sagt der Oberfläche, ob ein fester
Aufschlag netto oder brutto gemeint ist. backend_url_suggestion belegt
ein leeres Feld „Adresse des Shop-Zugangs“ in der Kanalkarte vor.

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopChannels"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2189</sub>

### getShopChannelSecrets

Geheimnisse der Verkaufskanäle (sales_channel_secret_shop) — nur für Systemadministratoren

Eigener Aufruf neben getShopChannels, damit die Kanalkarte die Werte
(PayPal-Secrets, eBay-Zugang, Kleinanzeigen-Kennwort, Feed-Schlüssel) zum
Nachsehen in die Felder schreiben kann. Wer kein Systemadministrator ist,
bekommt NO_PERMISSION und sieht weiterhin nur, ob etwas hinterlegt ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Nur dieser Kanal (optional, 0 = alle) |

**Rückgabe:** void secrets (Kanal =&gt; (Schlüssel =&gt; Wert))

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopChannelSecrets",
  "channel_id": 0
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2158</sub>

### getShopCountryMapping

Länder der Adressen und ihre Zuordnung (dev/shop-versand.md, Schritt 3)

Jeder Freitext, der als Land in Kundenadressen, Lieferadressen oder
weiteren Rechnungsadressen vorkommt — bereinigt zusammengefasst, mit der
Zahl der Adressen und dem zugeordneten Land (leer = nicht zugeordnet).
Leere Freitexte stehen als eigene Zeile: sie meinen das Land des
Mandanten. Dazu die Länderliste für die Auswahl; die Namen übersetzt die
Oberfläche aus dem Code.

**Nicht beschriebene Parameter:** `alias`, `iso_code`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopCountryMapping"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1357</sub>

### getShopDeliveryTimes

Lieferbedingungen mit ihrer Lieferzeit in Tagen

Für den Abschnitt „Lieferzeiten“ der Ansicht „Versandarten“. Die Texte
gehören der kivitendo-Stammliste delivery_terms (Firmenkonfiguration →
Stammlisten); die Tage führt der Shop in delivery_term_shop. used: Artikel
mit dieser Lieferbedingung, dazu ob ein Kanal oder der Mandant sie vorgibt.

**Nicht beschriebene Parameter:** `days_max`, `days_min`, `delivery_term_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopDeliveryTimes"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2263</sub>

### getShopEbayStatus

Stand eines eBay-Kanals: letzter Abruf, Konto und zuletzt importierte Bestellungen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | array | eBay-Kanal, leer = Standard-eBay-Kanal |

**Rückgabe:** void channel_id, account, enabled, lastCheck, counts, recent

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopEbayStatus"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1337</sub>

### getShopOrders

Bestellungen des Shops

Nur Rechnungen, die über einen Verkaufskanal entstanden sind — erkennbar an
der Verknüpfung in ar_link_hugoshop (HugoShop) oder ebay_orders (eBay).
Rechnungen aus der Faktura bleiben aussen vor; für die gibt es die
Belegübersicht. Bestell- und Lieferstatus kommen aus shop_order_state()
(dev/shop-bestellstatus.md).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `open` | array | Optional true: nur unbezahlte |
| `open_delivery` | array | Optional true: nur noch nicht (ganz) versandte |
| `invnumber` | string | Optional: nur Rechnungen, deren Nummer diese Zeichenfolge enthält |
| `limit` | array | Optional Höchstzahl (Vorgabe 100) |

**Nicht beschriebene Parameter:** `ar_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopOrders",
  "limit": 20,
  "invnumber": ""
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 276</sub>

### getShopOrderStatus

Bestell- und Lieferstatus einer einzelnen Rechnung

Für die Karte der Shop-Erweiterung in der Rechnungsansicht. Ist die
Rechnung keine Shop-Bestellung (weder ar_link_hugoshop noch ebay_orders),
kommt null — die Karte bleibt dann weg.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ar_id` | int | Rechnung |

**Nicht beschriebene Parameter:** `kind`, `status`

**Rückgabe:** void results: Kanal, Status wie getShopOrders, zuletzt gemeldeter Lieferstatus — oder null

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopOrderStatus",
  "ar_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 346</sub>

### getShopPublishJobs

Aufträge der Veröffentlichung, seitenweise

Offene zuerst, darunter die erledigten, jeweils die jüngsten oben. Nur
Auftragsarten der Kanalmodule (shopChannelJobPairs), mit Kanal.

counts zählt über alle Seiten und unabhängig vom Filter: open, failed
(Ergebnis beginnt mit „Fehler“), done (alle übrigen erledigten) und ok —
das, was „Aufräumen“ löscht (shopCleanupJobs). total ist die Zahl der
Aufträge im gewählten Filter. Liegt die verlangte Seite hinter der letzten
(nach Löschen oder Aufräumen), kommt die letzte; page nennt sie.

Offene Aufträge eines HugoShops, dem etwas zum Veröffentlichen fehlt,
tragen in suspended die Gründe (shopChannelPublishBlockers) — der Läufer
setzt sie aus, bis die Einrichtung stimmt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `page` | int | Seite, ab 1 (optional) |
| `per_page` | int | Aufträge je Seite, 1 bis 200, Vorgabe 25 (optional) |
| `state` | string | nur Aufträge in diesem Zustand: open, done, failed oder todo (offen und fehlgeschlagen); leer = alle (optional) |
| `function` | string | nur diese Auftragsart, etwa publish_all; leer = alle (optional) |

**Nicht beschriebene Parameter:** `id`

**Rückgabe:** void jobs, total, page, per_page, counts (open, done, failed, ok)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopPublishJobs",
  "page": 1,
  "per_page": 25,
  "state": "",
  "function": ""
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3778</sub>

### getShopPublishRunOutput

Ausgabe des Laufs, in dem ein Auftrag erledigt wurde

Solange der Auftrag besteht; mit dem letzten Auftrag eines Laufs geht auch
seine Ausgabe (Trigger auf batchjob_hugoshop).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Auftragsnummer |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopPublishRunOutput",
  "id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3885</sub>

### getShopPublishStatus

Stand der Veröffentlichung

Ob ein Lauf arbeitet, die Meldungen des laufenden oder letzten Laufs, seine
Bilanz — gleich, ob ihn der Cron oder das Panel gestartet hat. Die
Oberfläche fragt das während eines Laufs regelmäßig ab.

**Nicht beschriebene Parameter:** `ids`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopPublishStatus"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3712</sub>

### getShopShipping

Versandarten, Zonen und Preise für die Ansicht „Versandarten“

dev/shop-versand.md, Schritt 4. Alles, was die Karte „Versandarten" braucht,
in einer Abfrage: Versandarten mit ihren Preisstufen und ihrem
Versandartikel, Zonen mit ihren Ländern, die Kanäle, die Lieferanten als
mögliche Anbieter, die Länderliste, die Gewichtseinheit der Artikel, ob die
Preise brutto gelten, die Buchungsgruppen und die nächste freie
Dienstleistungsnummer als Vorschlag für einen neuen Versandartikel.

part_used: der Versandartikel steht auf einer Rechnung — seine Nummer
lässt sich dann nicht mehr ändern.

**Nicht beschriebene Parameter:** `active`, `customer_note`, `description`, `ebay_fulfillment_policy_id`, `free_shipping_applies`, `id`, `max_girth`, `max_height`, `max_length`, `max_size`, `max_weight`, `max_width`, `part`, `rank`, `rates`, `selectable`, `vendor_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopShipping"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1467</sub>

### getShopSigningKey

Öffentlicher Signaturschlüssel dieser Installation (dev/shop-php-signatur.md)

Zum Eintragen in HugoCMS: erst damit nimmt HugoCMS Weiterleiter und
404-Seite signiert an. Kein Geheimnis — der private Schlüssel verlässt den
Server nicht. Leer, solange keiner erzeugt ist
(php tools/shop-signing-key.php --create).

**Rückgabe:** void public_key

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopSigningKey"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3696</sub>

### getShopSoldParts

Verkaufte Artikel der Verkaufskanäle

Je Artikel: in wie vielen Bestellungen und in welcher Menge er verkauft
wurde, wann zuletzt, über welche Kanäle — und was er heute kostet. Gezählt
werden die Positionen der Rechnungen aus den Verkaufskanälen (wie
getShopOrders) und die Verkäufe über Kleinanzeigen ohne Rechnung.
Stornierte Bestellungen (shop_order_state) und Versandartikel zählen nicht.

Der aktuelle Preis ist der Bruttopreis in den Kanälen, in denen der Artikel
heute angeboten wird (price_min bis price_max; mit channel_id nur dieser
Kanal). Wird er nirgends mehr angeboten, steht dort der Bruttopreis der
Stammdaten und offered ist false.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Optional: nur dieser Verkaufskanal (0 = alle) |
| `days` | int | Optional: nur Verkäufe der letzten n Tage (0 = alle) |

**Nicht beschriebene Parameter:** `open`

**Rückgabe:** void results: parts_id, partnumber, description, unit, onhand, obsolete,              orders, qty, last_sold, channels (JSON), price_min, price_max, offered, currency

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopSoldParts",
  "channel_id": 0,
  "days": 90
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 486</sub>

### getShopStatus

Prüft, ob die Shop-Erweiterung einsatzbereit eingerichtet ist

Die Einstellungen lassen sich einzeln speichern, ohne dass jemand merkt,
dass eine fehlt — der Shop meldet sich dann erst im Betrieb. Diese Auskunft
sammelt die Punkte, die den Betrieb verhindern oder einschraenken, damit das
Admin-Panel sie an einer Stelle zeigen kann.

Zugangsdaten werden nur auf Vorhandensein geprüft und nie zurückgegeben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Eingabedaten (wird nicht verwendet) |

**Nicht beschriebene Parameter:** `invnumber`, `limit`, `open`, `open_delivery`

**Rückgabe:** void Gibt JSON mit der Einrichtungsprüfung aus

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopStatus"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 24</sub>

### getShopTemplateSets

Verfügbare Vorlagensätze für die Produktseiten

Für die Auswahl im Einstellungen-Tab. Kundenkopien unter &lt;templates_dir&gt;/shop/
verdecken gleichnamige mitgelieferte Sätze.

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopTemplateSets"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2969</sub>

### getShopWithdrawals

Eingegangene Widerrufe

| Parameter | Typ | Beschreibung |
|---|---|---|
| `open` | array | Optional true: nur unbearbeitete |

**Nicht beschriebene Parameter:** `id`, `limit`, `processed`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "getShopWithdrawals"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 569</sub>

### importKleinanzeigenLeads

Holt die Anfragen aus dem Postfach — jetzt, auf Knopfdruck

Der regelmäßige Abruf läuft über den Läufer (tools/shop-publish.php
--reconcile-payments legt den Auftrag import_leads an).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |

**Nicht beschriebene Parameter:** `ai_model`, `hint`, `parts_id`

**Rückgabe:** void fetched, imported, matched

Beispiel (`POST /api/shop/`):

```json
{
  "action": "importKleinanzeigenLeads",
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 681</sub>

### installPortalUi

Installiert die Shop-Benutzerschnittstelle in der Webseite

Übernimmt aus dem Panel, was sonst tools/shop-publish.php im Cron erledigt:
das Paket des Vorlagensatzes (Widget-Bündel, Shortcodes, Einstiegspunkte,
config.json) nach oserp-portal/ der Bereitstellung spiegeln, an HugoCMS
übertragen und die Webseite dort bauen lassen. Gebaut wird auch, wenn das
Paket schon aktuell war (SHOP_KIT_INSTALL).

Dazu wird ein Auftrag sync_kit angelegt und allein ausgeführt. Ist schon
einer offen, wird er dafür übernommen: shop_queue_job legt keinen zweiten
an. Arbeitet gerade ein Lauf, wird nichts gestartet — der Auftrag bleibt
offen und wird beim nächsten Lauf erledigt. Mit start = false wird nur der
Auftrag angelegt; der Cron erledigt ihn beim nächsten Lauf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | array | HugoShop, leer = alle eingeschalteten |
| `channel_ids` | array | Auswahl mehrerer HugoShops (optional) |
| `start` | bool | sofort ausführen (Vorgabe) oder nur planen |

**Nicht beschriebene Parameter:** `key`, `url`

**Rückgabe:** void job_id, job_ids, started, running, queued

Beispiel (`POST /api/shop/`):

```json
{
  "action": "installPortalUi",
  "start": false
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3421</sub>

### linkEbayListing

Angebot einem Artikel zuordnen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `listing_id` | int | ebay_listing_shop.id |
| `parts_id` | int | Artikel |

**Nicht beschriebene Parameter:** `dismiss`

**Rückgabe:** void linked

Beispiel (`POST /api/shop/`):

```json
{
  "action": "linkEbayListing",
  "listing_id": 1,
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 320</sub>

### previewEbayPage

Vorschau einer Seite, ohne zu speichern

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `page` | array | Aufbau |

**Nicht beschriebene Parameter:** `publish`

**Rückgabe:** void html

Beispiel (`POST /api/shop/`):

```json
{
  "action": "previewEbayPage",
  "parts_id": 1,
  "channel_id": 2,
  "page": {
    "template": "modern",
    "title": "Bremsscheiben VW Golf 7 vorne",
    "highlights": [
      "Neu",
      "312 mm"
    ],
    "description": "Original verpackt."
  }
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 693</sub>

### previewShopPage

Zeigt die Produktseite eines Artikels, ohne sie zu schreiben

Zum Prüfen eines Vorlagensatzes, auch ohne Schreibrecht im Webseiten-Verzeichnis.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `channel_id` | array | HugoShop, leer = Standard-HugoShop |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "previewShopPage",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3047</sub>

### publishKleinanzeigenAd

Stellt die Anzeige eines Artikels jetzt bei Kleinanzeigen ein oder aktualisiert sie

Über den Dienst, sofort — der Knopf im Board. Die Aufträge der
Warteschlange tun dasselbe im Hintergrund.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |

**Rückgabe:** void id, url, updated, ad

Beispiel (`POST /api/shop/`):

```json
{
  "action": "publishKleinanzeigenAd",
  "parts_id": 1,
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1109</sub>

### publishShopAll

Nimmt alle Artikel in die Veröffentlichung auf — eines HugoShops oder aller

job_ids nennt die neu angelegten Aufträge, job_id den ersten davon (für
Aufrufer, die nur einen erwarten).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | array | HugoShop, leer = alle eingeschalteten |
| `channel_ids` | array | mehrere HugoShops (Auswahl), leer = alle eingeschalteten |

**Nicht beschriebene Parameter:** `ids`

**Rückgabe:** void job_id, job_ids, queued

Beispiel (`POST /api/shop/`):

```json
{
  "action": "publishShopAll",
  "channel_ids": []
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3263</sub>

### publishShopPart

Nimmt einen Artikel in die Veröffentlichung auf

Schreibt nur den Auftrag; die Seite entsteht beim nächsten Lauf von
tools/shop-publish.php. Passt keine Versandart oder fehlt einem
Dropshipping-Artikel die Lieferzeit, entsteht kein Auftrag:
SHIPPING_UNFIT mit dem Grund.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `channel_id` | array | HugoShop, leer = Standard-HugoShop |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "publishShopPart",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3088</sub>

### publishShopPartAll

Veröffentlicht einen Artikel sofort in allen Verkaufskanälen

Für den Knopf am Ende der Artikelmaske. Je eingeschaltetem Kanal, in dem
der Artikel angeboten wird (parts_channel_shop.active), entsteht der Auftrag
publish_part — gleich, ob HugoShop, eBay oder Kleinanzeigen; das Modul des
Kanals arbeitet ihn ab. Steht derselbe Auftrag schon offen, wird er
mitgenommen statt verdoppelt. Ein HugoShop ohne passende Versandart wird
übersprungen und mit dem Grund gemeldet, die übrigen Kanäle laufen trotzdem.
Ebenso eine Kleinanzeigen-Anzeige, die der Dienst einstellen würde, der
aber noch Pflichtangaben fehlen (kleinanzeigen_ad().missing: Titel, Text,
Bild, Standort) — sie gäbe sonst nur einen fehlgeschlagenen Auftrag.

Anschließend startet der Läufer im Hintergrund nur für diese Aufträge, wie
„Jetzt ausführen“ in der Shop-Übersicht (runShopPublishJobs). Arbeitet
gerade ein Lauf, nimmt der die Aufträge mit — started ist dann false.
Lässt sich der Läufer nicht starten, bleiben die Aufträge für den Cron
stehen; start_error nennt den Grund.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |

**Nicht beschriebene Parameter:** `channel_id`, `channel_ids`

**Rückgabe:** void channels (channel_id, type, name, job_id, queued, skipped, message,              missing), job_ids, started, running, start_error

Beispiel (`POST /api/shop/`):

```json
{
  "action": "publishShopPartAll",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3143</sub>

### reconcileShopPayments

Fragt die schwebenden Zahlungen bei PayPal nach und trägt das Ergebnis ein

Gebucht wird nichts: bestätigte Zahlungen sind danach als bezahlt vermerkt
und im ERP von Hand zu buchen — wie Überweisungen auch.

**Nicht beschriebene Parameter:** `channel_id`, `days`, `limit`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "reconcileShopPayments"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 459</sub>

### replyKleinanzeigenLead

Antwortet auf eine Anfrage direkt bei Kleinanzeigen

Nur für Anfragen, die der Dienst aus den Unterhaltungen geholt hat
(mail_uid conv:&lt;id&gt;). Danach gilt die Anfrage als beantwortet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `lead_id` | int | Anfrage |
| `text` | string | Antworttext |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "replyKleinanzeigenLead",
  "lead_id": 1,
  "text": "Hallo, ja das Teil ist noch da."
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1239</sub>

### retryShopPublishJobs

Wiederholt fehlgeschlagene Aufträge

Öffnet die gewählten Aufträge wieder (Ergebnis und Lauf geleert, Zeitpunkt
neu) und führt genau sie sofort aus, wie „Jetzt ausführen“. Mit run=false
werden sie nur wieder geöffnet — dann nimmt sie der nächste Lauf des Cron mit. Erledigte oder
offene unter den gewählten bleiben unberührt. Steht derselbe Auftrag schon
offen in der Warteschlange (gleicher Kanal, gleiche Art, gleicher Artikel,
gleicher Parameter), wird statt des alten der offene ausgeführt — sonst
liefe er doppelt.

Arbeitet gerade ein Lauf, sind die Aufträge wieder offen, und der laufende
oder der nächste Lauf nimmt sie mit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | array | Auftragsnummern |
| `run` | bool | sofort ausführen (Vorgabe); false = nur wieder öffnen |

**Nicht beschriebene Parameter:** `channel_id`, `channel_ids`, `start`

**Rückgabe:** void retried (wieder geöffnet), started, running

Beispiel (`POST /api/shop/`):

```json
{
  "action": "retryShopPublishJobs",
  "ids": [
    1
  ],
  "run": true
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3335</sub>

### runShopPublishJobs

Führt Aufträge sofort aus, statt auf den Cron zu warten

Startet den Läufer (tools/shop-publish.php) als eigenen Prozess und
antwortet sofort — die Oberfläche fragt den Stand danach über
getShopPublishStatus ab. Früher lief der ganze Lauf in dieser Anfrage; ein
Vollbau hielt sie dann minutenlang fest, und ein Proxy brach sie ab.

Arbeitet gerade ein Lauf — der Cron oder ein zweiter Mitarbeiter —, wird
nichts gestartet: der laufende nimmt die offenen Aufträge ohnehin mit.

Voraussetzung ist, dass der Webserver-Benutzer im Verzeichnis der Webseite
schreiben und den Bau-Befehl ausführen darf.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | array | Auftragsnummern; leer bedeutet alle offenen |

**Nicht beschriebene Parameter:** `run`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "runShopPublishJobs",
  "ids": []
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3296</sub>

### saveEbayPage

Seite speichern: Aufbau, eBay-Titel und gerenderte Beschreibung an die Kanalzeile

Ist der Artikel im Kanal angeboten, stellt der Trigger einen Auftrag ein,
der das Angebot bei eBay ändert (eingestellt: Inventory-API, übernommen:
ReviseFixedPriceItem). Ist er es noch nicht, legt publish = true die
Kanalzeile an — der Artikel wird eingestellt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `page` | array | Aufbau |
| `publish` | bool | in den Kanal aufnehmen, wenn er es noch nicht ist |

**Nicht beschriebene Parameter:** `ai_model`, `hint`, `tone`

**Rückgabe:** void saved, queued

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveEbayPage",
  "parts_id": 1,
  "channel_id": 2,
  "page": {
    "template": "klar",
    "title": "Bremsscheiben VW Golf 7 vorne",
    "description": "Original verpackt."
  },
  "publish": false
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 721</sub>

### saveKleinanzeigenAd

Speichert die Anzeige eines Artikels im Kanal

Titel und Text in der Kanalzeile (leer = Stammdaten), Preis und Vorgaben
in settings (leer = Vorgabe des Kanals bzw. Kanalpreis). Der Preis ist
brutto in ganzen Euro — mehr kennt Kleinanzeigen nicht. Ein Vorgang; die
Antwort ist die neue Anzeige. Der Trigger auf der Kanalzeile legt den
Auftrag an, der Stand des Boards folgt von selbst (hash).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `title` | string | Titel, höchstens 65 Zeichen; leer = Bezeichnung des Artikels |
| `text` | string | Text, höchstens 4000 Zeichen; leer = Langbeschreibung des Artikels |
| `price` | int\|null | Preis in ganzen Euro; leer = Kanalpreis |
| `price_type` | string | fixed, negotiable oder giveaway; leer = Vorgabe des Kanals |
| `shipping` | string | pickup, shipping oder both; leer = Vorgabe |
| `condition` | string | Zustand; leer = Vorgabe |
| `category` | string | Kategorie bei Kleinanzeigen; leer = Vorgabe |

**Nicht beschriebene Parameter:** `parts_ids`

**Rückgabe:** void ad

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveKleinanzeigenAd",
  "parts_id": 1,
  "channel_id": 3,
  "title": "Bremsscheiben VW Golf 7 vorne, neu",
  "text": "Originalverpackt …",
  "price": 89,
  "price_type": "negotiable",
  "shipping": "both",
  "condition": "new",
  "category": ""
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 183</sub>

### saveKleinanzeigenSession

Übernimmt die Anmelde-IDs aus dem Browser des Benutzers

Der Dienst meldet sich nie selbst an. Der Benutzer meldet sich in seinem
eigenen Browser bei Kleinanzeigen an und kopiert die Cookies der Seite
(mindestens refresh_token; die Kanalkarte nimmt JSON-Export, cookies.txt,
„name=wert“-Zeilen oder die Tabelle der Entwicklerwerkzeuge). Die IDs
gehen an den Dienst, der sie in sein Browserprofil setzt und die Sitzung
prüft. Angemeldet, werden alle Cookies der Sitzung als Geheimnis
login_cookies im Kanal aufgehoben — so spielt OSERP sie nach einem
Profilverlust von selbst wieder ein (shopKleinanzeigenRestoreSession).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `cookies` | array | Liste {name, value, domain?, path?, expires?, httpOnly?, secure?, sameSite?} |

**Rückgabe:** void state, logged_in, ids [{name, domain, expires}], set

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveKleinanzeigenSession",
  "channel_id": 3,
  "cookies": [
    {
      "name": "refresh_token",
      "value": "…",
      "domain": ".kleinanzeigen.de"
    }
  ]
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 986</sub>

### savePartShopData

Speichert die Shop-Angaben eines Artikels und seine Verkaufskanäle

Ein Vorgang: Shop-Angaben in parts_ext anlegen oder ändern und die
übergebenen Kanalzeilen schreiben. Kanäle, die nicht übergeben werden,
bleiben unberührt.

Ohne channels wird nur der HugoShop eingeschaltet, Aufschlag und Texte
bleiben — so wie vor den Verkaufskanälen.

Wird der HugoShop dabei abgewählt, entsteht der Auftrag zum Entfernen der
Produktseite, wie beim Herausnehmen aus dem Shop.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `category_id` | array | Kategorie aus dem Sortiment (category_shop), leer = keine |
| `hyperlink` | array | Zielseite im Shop |
| `breadcrumbs` | array | JSON-Array |
| `images` | array | JSON-Array |
| `technical_data` | array | JSON-Objekt: Bezeichnung =&gt; Wert |
| `properties` | array | JSON-Objekt: Bezeichnung =&gt; Wert |
| `downloads` | array | JSON-Objekt: Anzeigename =&gt; Dateiname |
| `channels` | array | Liste aus channel_id, active, markup_type<br>             (null = Vorgabe des Kanals, none, percent, amount), markup_value,<br>             title, description, unavailable (vorübergehend nicht<br>             verfügbar), settings (kanaleigene Angaben, etwa<br>             category_id und condition bei eBay) |
| `shipping` | array | Versandangaben (dev/shop-versand.md, Schritt 5):<br>             shipping_method_ids (erlaubte Versandarten, leer = alle), together_only_ids<br>             (davon nur zusammen mit anderen Artikeln wählbar), length,<br>             width, height (cm), min_qty (Mindestabnahme, bei eBay die<br>             Losgröße), delivery_term_id (Lieferbedingung), dropshipping<br>             (Dropshipping-Artikel: der Lieferant versendet). Fehlt das Feld,<br>             bleiben die Angaben unverändert |
| `content_qty` | float | Gebindeware: Inhalt eines Stücks (Rolle mit 9 m = 9), null = kein<br>             Gebinde. Fehlt das Feld, bleiben Inhalt und Einheit unverändert |
| `content_unit` | string | Einheit des Inhalts (units.name); nur zusammen mit content_qty |
| `template_parts_id` | int | „Als neu verwenden“: Vorlage, deren Kanalbilder übernommen werden (optional) |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "savePartShopData",
  "parts_id": 1,
  "category_id": 1,
  "content_qty": null,
  "content_unit": null,
  "hyperlink": "bremsscheibe",
  "channels": [
    {
      "channel_id": 1,
      "active": true,
      "markup_type": "percent",
      "markup_value": 10,
      "title": "",
      "description": "",
      "unavailable": false
    }
  ],
  "shipping": {
    "shipping_method_ids": [],
    "together_only_ids": [],
    "length": 40,
    "width": 30,
    "height": 20,
    "min_qty": null,
    "delivery_term_id": null,
    "dropshipping": false
  }
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 815</sub>

### saveShopCategory

Legt eine Kategorie an oder ändert sie

Ein neuer Name ändert die Adresse der Kategorieseite: die Produktseiten
ihrer Artikel werden neu geschrieben (Trigger category_shop_rename_publish).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Kategorie; leer oder 0 = neu |
| `name` | string | Name — Begriff der Taxonomie auf der Webseite |
| `group_id` | int | Gruppe; leer = Restgruppe |
| `topseller` | bool | hervorgehoben oben in der Übersicht |

**Rückgabe:** void category (id, name, group_id, topseller)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopCategory",
  "id": 0,
  "name": "Verbandskästen",
  "group_id": 1,
  "topseller": false
}
```

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 182</sub>

### saveShopCategoryGroup

Legt eine Gruppe an oder benennt sie um

Neue Gruppen kommen ans Ende der Reihenfolge.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Gruppe; leer oder 0 = neu |
| `name` | string | Name, wie er auf der Webseite steht |

**Rückgabe:** void group (id, name, sortkey)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopCategoryGroup",
  "id": 0,
  "name": "Werkstattbedarf"
}
```

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 79</sub>

### saveShopCategoryGroupOrder

Speichert die Reihenfolge der Gruppen

Die Gruppen stehen in der Kategorieübersicht der Webseite in dieser
Reihenfolge; nicht genannte behalten ihren Platz.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ids` | array | Gruppen in der gewünschten Reihenfolge |

**Nicht beschriebene Parameter:** `group_id`, `id`, `name`, `topseller`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopCategoryGroupOrder",
  "ids": [
    2,
    1,
    3
  ]
}
```

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 154</sub>

### saveShopChannel

Speichert die Vorgaben eines Verkaufskanals

Aufschlag und Rundung gelten für alle Artikel des Kanals ohne eigenen
Aufschlag. Mindestens ein Kanal bleibt eingeschaltet (V8): der letzte
eingeschaltete lässt sich nicht abschalten — solange es nur den HugoShop
gibt, ist das er. Die Antwort nennt den Stand, der tatsächlich gilt.

Ändert sich beim HugoShop, was den Preis bestimmt, entsteht der Auftrag,
alle Produktseiten neu zu schreiben (V9) — sonst zeigten die Seiten den
alten Preis, während Warenkorb und Rechnung schon den neuen rechnen. Das
lässt sich mit shop_auto_publish abschalten (V22).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | array | Kanal |
| `active` | array | Kanal eingeschaltet (beim letzten eingeschalteten ohne Wirkung) |
| `markup_type` | array | none, percent oder amount |
| `markup_value` | array | Prozent oder Betrag (netto/brutto wie parts.sellprice) |
| `round_99` | array | Bruttopreis auf ,99 aufrunden |
| `free_shipping_from` | float\|null | Versandfrei ab diesem Bruttowarenwert, leer = keine Freigrenze, fehlt = unverändert |
| `countries` | array | Lieferländer (ISO-Codes), leer = alle; fehlt = unverändert (Schritt 7) |
| `excluded_delivery_terms` | array | eBay: Lieferbedingungen, bei denen nicht angeboten<br>             wird (W11); fehlt = unverändert |
| `delivery_term_stock_id` | int\|null | Vorgabe der Lieferbedingung für Lagerware<br>             (gilt bei eigenem Bestand), 0 oder leer = keine; fehlt = unverändert |
| `delivery_term_dropshipping_id` | int\|null | Vorgabe der Lieferbedingung für<br>             Dropshipping-Artikel, 0 oder leer = keine; fehlt = unverändert.<br>             Beide gelten für Artikel ohne eigene Lieferbedingung (shop_part_delivery) |
| `name` | string | Name des Kanals, eindeutig; fehlt = unverändert |
| `auto_add_parts` | bool | neue Shop-Artikel automatisch aufnehmen (M3); fehlt = unverändert |
| `website_id` | int\|null | HugoShop: Webseite des Kundenportals, auf der er läuft<br>            (website_oserp); 0 oder leer = keine; fehlt = unverändert |

**Nicht beschriebene Parameter:** `secrets`, `settings`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopChannel",
  "channel_id": 1,
  "active": true,
  "markup_type": "percent",
  "markup_value": 10,
  "round_99": true,
  "free_shipping_from": 150,
  "name": "HugoShop"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2534</sub>

### saveShopChannelSettings

Speichert die Einstellungen einer Instanz (Kanalkarte, dev/shop-mehrere-kanaele.md)

Angenommen werden nur die Schlüssel, die shop_channel_setting_keys() für die
Art des Kanals nennt — nicht geheime nach settings, geheime nach
sales_channel_secret_shop. Ein leer geschicktes Geheimnis bleibt, wie es
ist: die Oberfläche bekommt Geheimnisse nie zu sehen und schickt nur, was
neu eingegeben wurde. Ein Vorgang; die Antwort nennt, welche Geheimnisse
danach hinterlegt sind.

Schlüssel, die shop_channel_setting_keys() nicht kennt, werden nicht
gespeichert — die Antwort nennt sie unter rejected_keys, und die Kanalkarte
warnt. Häufigste Ursache: ein neues Feld in der Oberfläche, für das das
Upstall der Shop-Erweiterung noch nicht gelaufen ist. Ohne diese Rückmeldung
meldete die Karte „gespeichert“, obwohl der Wert verloren ging.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `settings` | array | Schlüssel ohne Präfix =&gt; Wert, etwa base_url |
| `secrets` | array | Geheimnisse =&gt; neuer Wert, etwa public_key |

**Nicht beschriebene Parameter:** `name`, `type`

**Rückgabe:** void secrets_set (Schlüssel =&gt; true), rejected_keys (Liste)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopChannelSettings",
  "channel_id": 1,
  "settings": {
    "base_url": "https://shop.example"
  },
  "secrets": {}
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2766</sub>

### saveShopCountryAlias

Ordnet einen Freitext einem Land zu oder hebt die Zuordnung auf

Die Zuordnung gilt für jede Schreibweise mit demselben bereinigten Text
(shop_country_key). Sie wird als „von Hand" vermerkt; ohne Land wird sie
entfernt — auch eine aus der Länderliste, dann ist der Text nicht mehr
zugeordnet.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `alias` | string | Freitext (wird bereinigt) |
| `iso_code` | string | Land, leer = Zuordnung entfernen |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopCountryAlias",
  "alias": "Brandenburg",
  "iso_code": "DE"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1411</sub>

### saveShopDeliveryTime

Speichert die Lieferzeit einer Lieferbedingung in Tagen

Die Tage stehen in den Suchmaschinendaten der Produktseiten. Ändern sie
sich, entsteht für jeden eingeschalteten HugoShop mit automatischer
Veröffentlichung der Auftrag, alle Produktseiten neu zu schreiben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `delivery_term_id` | int | Lieferbedingung (delivery_terms) |
| `days_min` | int\|null | Lieferzeit frühestens, in Tagen; leer = keine Angabe |
| `days_max` | int\|null | Lieferzeit spätestens, in Tagen; leer = keine Angabe |

**Nicht beschriebene Parameter:** `description`, `description_long`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopDeliveryTime",
  "delivery_term_id": 1,
  "days_min": 2,
  "days_max": 4
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2296</sub>

### saveShopShippingMethod

Legt eine Versandart an oder ändert sie, samt ihren Preisstufen

Die Versandart verwaltet ihren Versandartikel (2026-10-02): eine
Dienstleistung — nie im Lager, nie im Shop angeboten — mit Nummer,
Bezeichnung und Buchungsgruppe aus der Maske. Die Bezeichnung steht auf der
Rechnung, die Buchungsgruppe bestimmt Erlöskonto und Steuer. Je Versandart
ein eigener Artikel (Index shipping_method_shop_parts_id_key).

neu        Nummer vorgeschlagen (part.suggested) oder leer: die nächste
             freie aus dem Nummernkreis servicenumber — ist der Vorschlag
             inzwischen vergeben, die danach. Sonst die eingegebene, wenn
             sie frei ist. Einheit Stck, Verkaufspreis 0 (der Preis kommt
             aus den Preisstufen).
  vorhanden  Bezeichnung und Buchungsgruppe ändern sich; die Nummer nur,
             solange der Artikel auf keiner Rechnung steht. Ist er noch
             keine Dienstleistung, wird er umgestellt — nicht bei
             Lagerbuchungen oder in einer Stückliste.

Danach wird der Artikel in keinem Kanal mehr angeboten: Kanalzeilen aus,
Produktseite im HugoShop entfernt, Marktplätze beenden ihr Angebot
(Trigger).

Eine Transaktion: Artikel, Versandart mit Preisstufen, Kanalzeilen. Die
Preisstufen werden ersetzt: gleiche Stufen (Kanal, Zone, ab Gewicht, ab
Stückzahl) bekommen den neuen Preis, neue kommen hinzu, nicht mehr genannte
entfallen. Löschen und Neuanlegen derselben Stufe in einer Anweisung lehnt
PostgreSQL ab (eindeutiger Schlüssel), deshalb dieser Weg.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Versandart, 0 = neu |
| `description` | string | Bezeichnung |
| `vendor_id` | int\|null | Anbieter (Lieferant), leer = allgemein |
| `part` | array | Versandartikel: partnumber, description,<br>             buchungsgruppen_id, suggested (Nummer ist der Vorschlag) |
| `rank` | int | Rang (höher gewinnt) |
| `max_weight` | float\|null | Höchstgewicht, leer = ohne |
| `max_length` | float\|null | längste Kante in cm, leer = ohne |
| `max_girth` | float\|null | Gurtmaß in cm, leer = ohne |
| `max_width` | float\|null | Breite (mittlere Seite) in cm, leer = ohne |
| `max_height` | float\|null | Höhe (kürzeste Seite) in cm, leer = ohne |
| `max_size` | float\|null | Größe nach Hermes (längste + kürzeste Seite) in cm, leer = ohne |
| `free_shipping_applies` | bool | Freigrenze gilt |
| `ebay_fulfillment_policy_id` | string | eBay-Versandrichtlinie, leer = die allgemeine |
| `customer_note` | string | Hinweis für Kunden in der Kasse (Lieferzeit, Abholort), leer = keiner |
| `selectable` | bool | Für Kunden wählbar (Vorgabe true); false = nur über die Zuordnung eines Artikels |
| `active` | bool | aktiv |
| `rates` | array | Liste aus channel_id, zone_id (leer = alle), weight_from, qty_from, price<br>             und cost (Kosten des Versanddienstleisters, netto, leer = nicht gepflegt) |

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopShippingMethod",
  "id": 0,
  "description": "DHL Paket",
  "vendor_id": null,
  "part": {
    "partnumber": "",
    "description": "Versand",
    "buchungsgruppen_id": 1,
    "suggested": true
  },
  "rank": 10,
  "max_weight": 31.5,
  "max_length": 120,
  "max_girth": 300,
  "max_width": null,
  "max_height": null,
  "max_size": null,
  "free_shipping_applies": true,
  "ebay_fulfillment_policy_id": "",
  "customer_note": "Lieferung in 2–3 Werktagen",
  "selectable": true,
  "active": true,
  "rates": [
    {
      "channel_id": null,
      "zone_id": null,
      "weight_from": 0,
      "qty_from": 0,
      "price": 5.99,
      "cost": 4.49
    }
  ]
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1605</sub>

### saveShopShippingZone

Legt eine Versandzone an oder ändert sie, samt ihren Ländern

Ein Land kann in mehreren Zonen stehen (überlappende Zonen, 2026-11-13):
andere Zonen bleiben unberührt, bei der Preisermittlung gilt die engere
Zone (shop_country_zones). Länder, die nicht mehr genannt sind, verlassen
die Zone.

Postleitzahlgebiete (2026-12-10): zipcodes begrenzt ein Land der Zone auf
Postleitzahlen, je Eintrag ein Anfangsstück („15378“ oder „153“ für alle,
die so beginnen). Ohne Eintrag gilt das ganze Land. Die Liste ersetzt die
bisherige; Einträge werden in die Vergleichsform gebracht
(shop_zipcode_clean), und ein Eintrag, den ein kürzerer derselben Liste
schon abdeckt, entfällt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | int | Zone, 0 = neu |
| `description` | string | Bezeichnung |
| `sortkey` | int | Reihenfolge |
| `countries` | array | ISO-Codes |
| `zipcodes` | array | je ISO-Code die Liste der Anfangsstücke |

**Nicht beschriebene Parameter:** `assign`

Beispiel (`POST /api/shop/`):

```json
{
  "action": "saveShopShippingZone",
  "id": 0,
  "description": "Liefergebiet",
  "sortkey": 1,
  "countries": [
    "DE"
  ],
  "zipcodes": {
    "DE": [
      "15",
      "16",
      "10115"
    ]
  }
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1946</sub>

### searchEbayCustomers

Kunden für „anderer Kunde“ in der Prüfung: Name, Nummer, Ort, E-Mail

| Parameter | Typ | Beschreibung |
|---|---|---|
| `q` | string | Suchbegriff |

**Rückgabe:** void results

Beispiel (`POST /api/shop/`):

```json
{
  "action": "searchEbayCustomers",
  "q": "Speichert"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 901</sub>

### searchEbayParts

Artikel für die Zuordnung eines Angebots: Nummer, EAN oder Bezeichnung

Gleiche Nummer zuerst, dann Nummer beginnt mit, dann ähnliche Bezeichnung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `q` | string | Suchbegriff |

**Rückgabe:** void results

Beispiel (`POST /api/shop/`):

```json
{
  "action": "searchEbayParts",
  "q": "Xenon"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 873</sub>

### sellKleinanzeigenAd

Verkauf über Kleinanzeigen: Rechnung, Lagerbuchung, Käufer, Vermerk

Käufer: ein bestehender Kunde (customer_id), ein neuer aus Name und
Kontakt (wie beim eBay-Import, ohne Dubletten über die E-Mail), sonst der
Barverkaufskunde des Kanals (default_customer_id). Die Rechnung ist brutto
zum erzielten Preis; gebucht wird ins Hauptbuch und, mit Lagerplatz
(shop_stock_bin_id), vom Lager. Die Zahlung bucht Kasse oder Bank wie bei
jeder anderen Rechnung — das Board merkt sich nur die Zahlart.

Ohne Rechnung (with_invoice false) wird nur der Verkauf festgehalten.

Danach: Anzeige bleibt online, solange Bestand da ist; sonst zeigt das
Board „Anzeige löschen“ (sold_out). Eine Anfrage (lead_id) gilt als
gewonnen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `qty` | float | Menge (Vorgabe 1) |
| `price` | float | erzielter Bruttopreis je Einheit |
| `payment` | string | cash, transfer, paypal oder secure |
| `with_invoice` | bool | Rechnung anlegen (Vorgabe true) |
| `buyer` | array | customer_id oder name, email, phone, street, zipcode, city |
| `lead_id` | int | Anfrage, aus der der Verkauf entstand |
| `note` | string | Vermerk |

**Nicht beschriebene Parameter:** `status`

**Rückgabe:** void sale_id, ar_id, invnumber, customer_id, posted, ad

Beispiel (`POST /api/shop/`):

```json
{
  "action": "sellKleinanzeigenAd",
  "parts_id": 1,
  "channel_id": 3,
  "qty": 1,
  "price": 85,
  "payment": "cash",
  "with_invoice": true,
  "buyer": {
    "name": "Max Mustermann",
    "email": "max@example.de"
  }
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 427</sub>

### setEbayOrderState

Bestellung zurückstellen oder wieder prüfen

ignored: kein Beleg (etwa schon von Hand abgerechnet); review: zurück in die Prüfung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `order_id` | int | ebay_orders.id |
| `state` | string | ignored oder review |

**Nicht beschriebene Parameter:** `carrier`, `tracking_number`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "setEbayOrderState",
  "order_id": 1,
  "state": "ignored"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 259</sub>

### setKleinanzeigenAdState

Rückmeldung zum Stand einer Anzeige

online      eingestellt — Adresse oder Nummer der Anzeige; merkt den Stand
              (posted_hash), ab jetzt wacht das Board
  updated     Anzeige bei Kleinanzeigen auf den aktuellen Stand gebracht
  refreshed   Anzeige aufgefrischt (gelöscht und neu eingestellt, oder
              „nach oben“) — neue Nummer, wenn angegeben
  reserved    reserviert / unreserved: wieder frei
  ended       Anzeige bei Kleinanzeigen gelöscht; ein abgewählter Artikel
              bleibt beendet, ein angebotener wird wieder Entwurf
  draft       zurück auf Entwurf
  removed     aus dem Kanal nehmen (Entwurf verwerfen): Kanalzeile aus,
              beendet — wie das Abwählen in der Artikelkarte

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | int | Artikel |
| `channel_id` | int | Kanal |
| `state` | string | online, updated, refreshed, reserved, unreserved, ended, draft oder removed |
| `url` | string | Adresse oder Nummer der Anzeige (online, refreshed) |

**Nicht beschriebene Parameter:** `buyer`, `lead_id`, `note`, `payment`, `price`, `qty`, `with_invoice`

**Rückgabe:** void ad

Beispiel (`POST /api/shop/`):

```json
{
  "action": "setKleinanzeigenAdState",
  "parts_id": 1,
  "channel_id": 3,
  "state": "online",
  "url": "https://www.kleinanzeigen.de/s-anzeige/bremsscheiben/2345678901-223-1234"
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 318</sub>

### setKleinanzeigenLeadStatus

Stand einer Anfrage: beantwortet, gewonnen, verloren, offen — und die
Zuordnung zu einem Artikel, wenn die Mail sie nicht hergab

| Parameter | Typ | Beschreibung |
|---|---|---|
| `lead_id` | int | Anfrage |
| `status` | string | open, answered, won oder lost; fehlt = unverändert |
| `parts_id` | int\|null | Artikel zuordnen; fehlt = unverändert |
| `note` | string | Vermerk; fehlt = unverändert |

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "setKleinanzeigenLeadStatus",
  "lead_id": 1,
  "status": "answered"
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 637</sub>

### setShopOrderStatus

Setzt den Bestell- oder Lieferstatus einer Bestellung von Hand

Ein leerer Status nimmt die Angabe von Hand zurück: dann gilt wieder, was
shop_order_state() ableitet. Ändert sich dabei der Lieferstatus einer
HugoShop-Bestellung, geht die Mail an den Kunden sofort hinaus — sofern
shop_delivery_status_mail eingeschaltet ist (dev/shop-bestellstatus.md).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `ar_id` | int | Rechnung der Bestellung |
| `kind` | string | 'order' (Bestellstatus) oder 'delivery' (Lieferstatus) |
| `status` | string | neuer Status, leer = automatisch |

**Rückgabe:** void Status der Bestellung (wie getShopOrders) und mail: off, skipped, sent, failed

Beispiel (`POST /api/shop/`):

```json
{
  "action": "setShopOrderStatus",
  "ar_id": 1,
  "kind": "delivery",
  "status": "shipped"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 390</sub>

### setShopWithdrawalProcessed

Merkt einen Widerruf als bearbeitet vor

| Parameter | Typ | Beschreibung |
|---|---|---|
| `id` | array | Widerruf |
| `processed` | array | true = bearbeitet, false = wieder offen |

**Nicht beschriebene Parameter:** `parts_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "setShopWithdrawalProcessed",
  "id": 1,
  "processed": true
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 586</sub>

### shipEbayOrder

Versand melden: Sendungsnummer und Versanddienst an eBay

| Parameter | Typ | Beschreibung |
|---|---|---|
| `order_id` | int | ebay_orders.id |
| `tracking_number` | string | Sendungsnummer |
| `carrier` | string | Versanddienst (SHOP_EBAY_CARRIERS) |

**Nicht beschriebene Parameter:** `listing_id`, `parts_id`

**Rückgabe:** void shipped, error

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shipEbayOrder",
  "order_id": 1,
  "tracking_number": "00340434161094042557",
  "carrier": "DHL"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 287</sub>

### shopAssortmentName

Name aus der Eingabe: ohne Ränder, höchstens 120 Zeichen

<sub>Quelle: `backend/api/shop/assortment.php`, Zeile 17</sub>

### shopBackendUrlSuggestion

Vorschlag für die Adresse des Shop-Zugangs (backend_url eines HugoShops)

Die Adresse, unter der OpensourceERP gerade aufgerufen wird, mit dem
Shop-Zugang backend/shop/ (Webserver: Alias /shop). Hinter einem
vorgeschalteten Proxy zählen dessen Kopfzeilen; lokal mit dem PHP-Server
aus scripts/dev.sh ist es http://localhost:8000/shop/. Leer ohne
HTTP-Aufruf (Kommandozeile).

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** string

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2134</sub>

### shopChannelOfRequest

Kanal einer Anfrage aus der Verwaltung

channel_id nennt ihn; ohne Angabe gilt der Standardkanal der Art — so
arbeitet die Oberfläche bis zur Kanalauswahl (Schritt 5,
dev/shop-mehrere-kanaele.md) unverändert weiter.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$data` | array | Eingabedaten |
| `$art` | string | verlangte Art: hugoshop oder ebay |

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** int Kennung des Kanals

**Fehler:** ApiError SHOP_CHANNEL_UNKNOWN

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2991</sub>

### shopChannelOfWebsiteOrZero

Der HugoShop einer Webseite, 0 wenn keiner — für die Haken unten

<sub>Quelle: `backend/api/shop/lib/portal_hooks.php`, Zeile 58</sub>

### shopEbayChannelOrNull

eBay-Kanal einer Anfrage, null wenn der Mandant keinen hat

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$data` | array | Eingabedaten |

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** int|null

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 44</sub>

### shopEbayFetchImage

Bild von eBay laden — nur von eBays Bildservern, in voller Größe

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$adresse` | string | Bildadresse aus dem Angebot |

**Nicht beschriebene Parameter:** `channel_id`, `parts_ids`

**Rückgabe:** string Bilddaten, leer wenn nicht ladbar

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 505</sub>

### shopEbayLogin

Login des angemeldeten Benutzers, für decided_by

**Rückgabe:** string

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 27</sub>

### shopEbayPageData

Alles für Seite und Vorschau eines Artikels, eine Abfrage: gespeicherter
Aufbau oder ein Entwurf aus den Stammdaten, Artikel, Angebot bei eBay,
Texte des Kanals für den Fuß

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$kanal` | int | eBay-Kanal |
| `$partsId` | int | Artikel |

**Nicht beschriebene Parameter:** `channel_id`, `parts_id`

**Rückgabe:** array|null page, part, listing, context

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 581</sub>

### shopHugoshopOfRequest

HugoShop einer Anfrage, siehe shopChannelOfRequest()

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3001</sub>

### shopHugoshopsOfRequest

HugoShops einer Anfrage, die alle Webseiten betreffen kann

Mit channel_id dieser eine, sonst alle eingeschalteten — für „Alle
veröffentlichen" und „Shop-Benutzerschnittstelle installieren" in der
Shop-Übersicht, die keinen einzelnen Shop auswählt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$data` | array | Eingabedaten |

**Nicht beschriebene Parameter:** `channel_id`, `channel_ids`, `parts_id`

**Rückgabe:** int[] Kennungen

**Fehler:** ApiError SHOP_CHANNEL_UNKNOWN

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3017</sub>

### shopKleinanzeigenAdId

Anzeigennummer aus einer Adresse oder Eingabe

Kleinanzeigen-Adressen: …/s-anzeige/&lt;titel&gt;/&lt;nummer&gt;-&lt;kategorie&gt;-&lt;ort&gt;.
Eine reine Zahl gilt als Nummer.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$eingabe` | string | Adresse oder Nummer |

**Nicht beschriebene Parameter:** `channel_id`, `suggestions`

**Rückgabe:** string Nummer, leer wenn nicht erkennbar

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 82</sub>

### shopKleinanzeigenAdRow

Die Anzeige eines Artikels, frisch gelesen (kleinanzeigen_ad)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$partsId` | int | Artikel |
| `$kanal` | int | Kleinanzeigen-Kanal |

**Rückgabe:** array|null

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 65</sub>

### shopKleinanzeigenChannel

Kleinanzeigen-Kanal einer Anfrage: channel_id, sonst der erste der Art

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$data` | array | Eingabedaten |

**Rückgabe:** int Kennung des Kanals

**Fehler:** ApiError SHOP_CHANNEL_UNKNOWN

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 24</sub>

### shopKleinanzeigenEmployeeId

Mitarbeiter für Kleinanzeigen-Rechnungen: employee_login des Kanals, sonst
der angemeldete, sonst der erste

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$kanal` | int | Kleinanzeigen-Kanal |

**Rückgabe:** int|null

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 36</sub>

### shopKleinanzeigenWorkerFail

Antwort mit Fehler des Dienstes, samt Bildschirmfoto für die Fehlersuche

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$e` | ApiError | Fehler aus shopKleinanzeigenWorkerCall() |

**Nicht beschriebene Parameter:** `channel_id`, `check`

**Rückgabe:** void

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 927</sub>

### shopMediaConvert

Dateimanager: Produktbild in ein anderes Format umwandeln (AVIF, WebP, JPEG, PNG)

Die neue Datei ersetzt die alte, die Verweise der Artikel folgen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Pfad des Bilds (images://foto.jpg) |
| `format` | string | avif, webp, jpg oder png |

**Rückgabe:** void name (neuer Name), parts (geänderte Artikel), size_before, size_after, storages, dirname, files

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaConvert",
  "path": "images://foto.jpg",
  "format": "webp"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 244</sub>

### shopMediaDelete

Dateimanager: Dateien löschen — nur, wenn kein Artikel sie nennt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Bereich |
| `items` | array | Pfade (images://name) oder Einträge mit path |
| `parts_id` | int | Artikel, dessen Verweis vorher mitgeht (Artikelkarte), 0 = keiner |

**Nicht beschriebene Parameter:** `kind`, `names`

**Rückgabe:** void storages, dirname, files

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaDelete",
  "path": "images://",
  "items": [
    "images://alt.jpg"
  ]
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 153</sub>

### shopMediaDownload

Liefert eine Datei der Bibliothek zum Herunterladen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Pfad der Datei |

**Rückgabe:** void Dateiinhalt als Anhang

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaDownload",
  "path": "downloads://datenblatt.pdf"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 305</sub>

### shopMediaFormatList

Bildformate zum Hochladen und Umwandeln, dazu das voreingestellte

available sagt, ob dieser Server das Format schreiben kann (AVIF braucht
GD mit AVIF oder ffmpeg mit libaom-av1). default ist shop_image_format aus
der Firmenkonfiguration — original = Format der Datei beibehalten.
channels: je Marktplatz-Kanalart die Formate, die sie annimmt
(channel_image_format_shop) — das Ersatzformat der Art zuerst. Welches
Format ein Kanal bekommt, steht in seiner Kanalkarte (image_format).

**Nicht beschriebene Parameter:** `format`, `name`, `path`

**Rückgabe:** void formats (value, title, available), default, channels (type =&gt; accepted)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaFormatList"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 83</sub>

### shopMediaIndex

Dateimanager: Inhalt eines Bereichs der Medienbibliothek

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Bereich, etwa images:// (leer = Produktbilder) |

**Nicht beschriebene Parameter:** `filter`

**Rückgabe:** void storages, dirname, files (VueFinder)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaIndex",
  "path": "images://"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 29</sub>

### shopMediaItems

Artikelkarte: Dateien eines Bereichs zu den Namen, die der Artikel nennt

| Parameter | Typ | Beschreibung |
|---|---|---|
| `kind` | string | image oder download |
| `names` | array | Dateinamen (Verzeichnisanteile werden abgestreift) |

**Rückgabe:** void files (wie shopMediaIndex, dazu missing)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaItems",
  "kind": "image",
  "names": [
    "foto.jpg"
  ]
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 185</sub>

### shopMediaListing

Antwort des Dateimanagers für einen Bereich

**Nicht beschriebene Parameter:** `path`

<sub>Quelle: `backend/api/shop/media.php`, Zeile 14</sub>

### shopMediaPick

Auswahl für die Artikelkarte: Dateien eines Bereichs, mit Namensfilter

| Parameter | Typ | Beschreibung |
|---|---|---|
| `kind` | string | image oder download |
| `filter` | string | Namensteil, leer = alle |
| `limit` | int | Höchstzahl, Vorgabe 60 |

**Rückgabe:** void files (basename, path, file_size, mime_type, last_modified), total

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaPick",
  "kind": "image",
  "filter": "",
  "limit": 60
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 61</sub>

### shopMediaPreview

Streamt eine Datei der Bibliothek (Vorschau im Browser)

Für Bilder in der Artikelkarte und die Vorschau des Dateimanagers. Ein
fehlendes Vorschaubild fällt auf das Produktbild zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Pfad der Datei (thumbnails://name, images://name, downloads://name) |

**Rückgabe:** void Dateiinhalt mit Content-Type

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaPreview",
  "path": "thumbnails://foto.jpg"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 294</sub>

### shopMediaRename

Dateimanager: Datei umbenennen — die Verweise der Artikel folgen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Bereich |
| `item` | string | bisheriger Pfad (images://alt.jpg) |
| `name` | string | neuer Name |

**Nicht beschriebene Parameter:** `format`

**Rückgabe:** void parts (geänderte Artikel), name, storages, dirname, files

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaRename",
  "path": "images://",
  "item": "images://alt.jpg",
  "name": "neu.jpg"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 220</sub>

### shopMediaReplacedList

Artikelkarte: alte Bilddateien zu den Bildern eines Artikels

Beim Umwandeln in ein anderes Format bleibt die alte Datei liegen, damit
Adressen von außen gültig bleiben. Hier die Liste dieser Dateien; gelöscht
werden sie einzeln oder gesammelt über shopMediaDelete.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `names` | array | Dateinamen der Bilder, die der Artikel nennt |

**Nicht beschriebene Parameter:** `item`, `name`, `path`

**Rückgabe:** void files (wie shopMediaItems, dazu successor)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaReplacedList",
  "names": [
    "foto.avif"
  ]
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 204</sub>

### shopMediaScan

Gleicht media_shop mit den Verzeichnissen ab (von Hand abgelegte Dateien,
fehlende Vorschaubilder, geänderte Größe der Vorschaubilder)

**Nicht beschriebene Parameter:** `path`

**Rückgabe:** void neu, geaendert, entfernt, vorschau, unbrauchbar

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaScan"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 278</sub>

### shopMediaSearch

Dateimanager: Suche in einem Bereich

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Bereich, etwa images:// |
| `filter` | string | Namensteil |

**Nicht beschriebene Parameter:** `kind`, `limit`

**Rückgabe:** void files

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaSearch",
  "path": "images://",
  "filter": "hammer"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 44</sub>

### shopMediaStream

Gemeinsamer Teil von shopMediaPreview und shopMediaDownload

**Nicht beschriebene Parameter:** `path`

<sub>Quelle: `backend/api/shop/media.php`, Zeile 310</sub>

### shopMediaUpload

Nimmt eine Datei in die Bibliothek auf (multipart/form-data, Feld file)

Jeden Namen gibt es nur einmal: Nennt ein Artikel die vorhandene Datei,
antwortet MEDIA_EXISTS, nichts wird ersetzt; eine Datei, die kein Artikel
nennt, wird ersetzt. Die Antwort nennt den Namen, unter dem
die Datei liegt — bei Bildern mit der Endung, die zum Inhalt oder zum
Zielformat passt —, und den Inhalt des Bereichs.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Bereich, etwa images:// oder downloads:// |
| `name` | string | gewünschter Name; leer = Name der hochgeladenen Datei |
| `format` | string | Zielformat für Bilder (avif, webp, jpg, png); leer oder original = Format beibehalten |

**Nicht beschriebene Parameter:** `items`, `parts_id`

**Rückgabe:** void filename, replaced, thumbnail_error (Grund, wenn kein Vorschaubild entstand, sonst leer),              media (Zeile aus media_shop), storages, dirname, files

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaUpload",
  "path": "images://",
  "name": "",
  "format": ""
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 106</sub>

### shopMediaUsage

Welche Artikel eine Datei nennen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `path` | string | Pfad der Datei (images://name) |

**Rückgabe:** void parts (parts_id, partnumber, description)

Beispiel (`POST /api/shop/`):

```json
{
  "action": "shopMediaUsage",
  "path": "images://foto.jpg"
}
```

<sub>Quelle: `backend/api/shop/media.php`, Zeile 263</sub>

### shopOrderInvoiceIds

Rechnungen des Kunden, die Shop-Bestellungen sind

**Rückgabe:** int[] ar.id

<sub>Quelle: `backend/api/shop/lib/portal_hooks.php`, Zeile 174</sub>

### shopQueueRemovePage

Legt den Auftrag an, die Produktseite eines Artikels zu entfernen

Der Dateiname folgt der Zielseite, ohne Zielseite der Artikelnummer — wie
beim Schreiben der Seite.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$kanal` | int | HugoShop, aus dessen Webseite die Seite verschwindet |
| `$partnumber` | string | Artikelnummer |
| `$hyperlink` | string | Zielseite aus parts_ext, leer = Artikelnummer |

**Nicht beschriebene Parameter:** `channel`, `data`, `filename`, `parts_id`

**Rückgabe:** void

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1162</sub>

### shopShippingPartSave

Legt den Versandartikel einer Versandart an oder ändert ihn

Teil von saveShopShippingMethod, in dessen Transaktion. Regeln dort.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$methodeId` | int | Versandart, 0 = neu |
| `$artikel` | array | partnumber, description, buchungsgruppen_id, suggested |

**Rückgabe:** array id, partnumber, seiten (HugoShop-Seiten zum Entfernen, aus               shopShippingPartWithdraw)

**Fehler:** ApiError SHIPPING_METHOD_NOT_FOUND, VALIDATION_ERROR

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1788</sub>

### shopShippingPartWithdraw

Nimmt einen Versandartikel aus allen Kanälen

Kanalzeilen aus; bei Marktplätzen beendet der Trigger das Angebot. Für den
HugoShop kommen die Seiten zurück, die der Aufrufer entfernen lässt
(shopQueueRemovePage) — nach der Transaktion.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$partsId` | int | Versandartikel |

**Nicht beschriebene Parameter:** `id`

**Rückgabe:** array channel_id, partnumber, hugoshop_hyperlink je HugoShop

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1873</sub>

### sortShopChannelImages

Setzt die Reihenfolge der Bilder eines Marktplatz-Kanals

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `channel` | array | Kennung des Kanals oder seine Art |
| `ids` | array | Bildkennungen in der neuen Reihenfolge, das erste ist das Hauptbild |

**Nicht beschriebene Parameter:** `from`, `to`

**Rückgabe:** void Bilder des Kanals danach

Beispiel (`POST /api/shop/`):

```json
{
  "action": "sortShopChannelImages",
  "parts_id": 1,
  "channel": "ebay",
  "ids": [
    2,
    1
  ]
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1254</sub>

### suggestKleinanzeigenReply

Lässt Claude eine Antwort auf eine Anfrage vorschlagen

Die Antwort wird bei Kleinanzeigen selbst geschickt; hier nur der
Vorschlag zum Kopieren — mit Anzeige, Preis, Verfügbarkeit und der
Nachricht des Interessenten. Ziel: schnell, freundlich, zum Abschluss.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `lead_id` | int | Anfrage |
| `ai_model` | string | Modellwahl für diese Sitzung |

**Nicht beschriebene Parameter:** `channel_id`, `parts_id`

**Rückgabe:** void reply

Beispiel (`POST /api/shop/`):

```json
{
  "action": "suggestKleinanzeigenReply",
  "lead_id": 1
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 798</sub>

### syncEbay

Jetzt mit eBay abgleichen, statt auf den Cron zu warten

orders: geänderte Bestellungen holen, eindeutige abrechnen, Versand
melden. listings: alle Angebote des Kontos lesen und zuordnen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |
| `what` | string | orders, listings oder all (Vorgabe all) |

**Rückgabe:** void orders, listings — Bilanz je Teil

Beispiel (`POST /api/shop/`):

```json
{
  "action": "syncEbay",
  "channel_id": 2,
  "what": "orders"
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 119</sub>

### syncKleinanzeigenAds

Gleicht die Kanalzeilen jetzt mit „Meine Anzeigen“ bei Kleinanzeigen ab

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal |

**Nicht beschriebene Parameter:** `lead_id`, `text`

**Rückgabe:** void fetched, ended, reserved, active

Beispiel (`POST /api/shop/`):

```json
{
  "action": "syncKleinanzeigenAds",
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1216</sub>

### syncKleinanzeigenCategories

Liest den Kategoriebaum über den Dienst neu ein

Der Dienst läuft den Kategorie-Dialog des Anzeigenformulars ab (einige
Minuten) und ergänzt die Nummern der Übersichtsseite; der Baum ersetzt
den gespeicherten in einem Vorgang.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | Kanal mit angemeldetem Dienst |

**Nicht beschriebene Parameter:** `parts_id`

**Rückgabe:** void count, leaves

Beispiel (`POST /api/shop/`):

```json
{
  "action": "syncKleinanzeigenCategories",
  "channel_id": 3
}
```

<sub>Quelle: `backend/api/shop/kleinanzeigen.php`, Zeile 1061</sub>

### syncShopEbayOrders

Ruft die eBay-Bestellungen jetzt ab, statt auf den Cron zu warten

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | array | eBay-Kanal, leer = Standard-eBay-Kanal |

**Rückgabe:** void imported, skipped, fetched, errors

Beispiel (`POST /api/shop/`):

```json
{
  "action": "syncShopEbayOrders"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1323</sub>

### testShopBackendUrl

Prüft „Adresse des Shop-Zugangs von OpensourceERP“ (backend_url)

Drei Schritte, jeder mit eigenem Ergebnis:
 1. plausibel — gesetzt, http(s), nicht die Adresse von HugoCMS
 2. direkt — Aufruf der Adresse von diesem Server mit dem Shop-Schlüssel
    des Kanals (shopPing): antwortet der Shop-Zugang von OpensourceERP, und
    gehört der Schlüssel zu diesem Kanal?
 3. über die Webseite — &lt;Basisadresse&gt;/portal-api/, also Weiterleiter,
    oserp-portal/config.json und Shop-Zugang zusammen, wie der Browser

Adressen und Schlüssel dürfen aus dem Formular kommen (noch nicht
gespeichert); leer heißt: der gespeicherte Wert gilt. Schritt 3 prüft, was
auf der Webseite liegt — eine geänderte Adresse kommt erst mit dem
nächsten Lauf dorthin.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `channel_id` | int | HugoShop |
| `backend_url` | string | Adresse aus dem Formular (optional) |
| `base_url` | string | Basisadresse der Webseite aus dem Formular (optional) |
| `hugocms_url` | string | Adresse von HugoCMS aus dem Formular (optional) |
| `key` | string | Shop-Schlüssel aus dem Formular (optional) |

**Rückgabe:** void schritte: Liste aus schritt (plausibel, direkt, webseite), art              (success, warning, error, info), code, params

Beispiel (`POST /api/shop/`):

```json
{
  "action": "testShopBackendUrl",
  "channel_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3605</sub>

### testShopEbay

Prüft die Verbindung zu eBay: Token holen und eine Bestellung abfragen

Erzwingt ein frisches Token — so zeigt der Test auch ein abgelaufenes
Refresh-Token.

**Nicht beschriebene Parameter:** `channel_id`

**Rückgabe:** void Umgebung und Zahl der Bestellungen bei eBay

Beispiel (`POST /api/shop/`):

```json
{
  "action": "testShopEbay"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1294</sub>

### testShopHugoCms

Prüft die Verbindung zu HugoCMS

Fragt dort den Baustand der Webseite ab. Gelingt das, stimmen Adresse,
Schlüssel und Zuordnung zur Webseite; die Antwort zeigt zugleich, ob HugoCMS
bauen kann und wie der letzte Lauf ausging.

Adresse und Schlüssel dürfen aus dem Formular kommen: Die Firmenkonfiguration
speichert verzögert, und ein Test direkt nach der Eingabe prüfte sonst noch
die alten Werte. Leere Angaben fallen auf das Gespeicherte zurück — das
Schlüsselfeld ist nach dem Laden immer leer.

Die Antwort trägt auch die Freigaben (grants), die ein Administrator in
HugoCMS festgelegt hat (dev/shop-hugocms-verzeichnisse.md) — die Kanalkarte
zeigt sie nur an — und wo der Vorlagensatz die Kategorieübersicht erwartet.

Dazu die Konfigurationsprüfung der Webseite (site_checks, seit 2026-10-30):
Befunde aus portalSiteChecks() — Mounts des Pakets, Hugos Warnungen,
Taxonomie und Adressen der Kategorien (shopSiteChecks). null mit
site_checks_error, wenn HugoCMS die Konfiguration nicht liefert;
site_checks_outdated, wenn es den Befehl noch nicht kennt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `url` | string | Adresse aus dem Formular (optional) |
| `key` | string | Schlüssel aus dem Formular (optional) |
| `template_set` | string | Vorlagensatz aus dem Formular (optional) |
| `channel_id` | array | HugoShop, leer = Standard-HugoShop |

**Nicht beschriebene Parameter:** `backend_url`, `base_url`, `hugocms_url`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "testShopHugoCms"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3535</sub>

### unlinkEbayListing

Zuordnung lösen oder Vorschlag ablehnen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `listing_id` | int | ebay_listing_shop.id |
| `dismiss` | bool | den Artikel für dieses Angebot nicht wieder vorschlagen |

**Nicht beschriebene Parameter:** `channel_id`, `listing_ids`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "unlinkEbayListing",
  "listing_id": 1,
  "dismiss": true
}
```

<sub>Quelle: `backend/api/shop/ebay.php`, Zeile 343</sub>

### updateShopDeliveryTerm

Ändert Bezeichnung und Text einer Lieferbedingung

Für das Bearbeiten direkt im Abschnitt „Lieferzeiten“. Der Text steht auf
Produktseite, Warenkorb und Rechnung: ändert er sich, entsteht für jeden
eingeschalteten HugoShop mit automatischer Veröffentlichung der Auftrag,
alle Produktseiten neu zu schreiben. Eine Bezeichnung, die eine andere
Lieferbedingung schon trägt (ohne Groß-/Kleinschreibung), wird abgelehnt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `delivery_term_id` | int | Lieferbedingung (delivery_terms) |
| `description` | string | Bezeichnung in der Auswahl |
| `description_long` | string | Text für Produktseite, Warenkorb und Rechnung; leer = Bezeichnung |

**Nicht beschriebene Parameter:** `active`, `auto_add_parts`, `channel_id`, `countries`, `delivery_term_dropshipping_id`, `delivery_term_stock_id`, `excluded_delivery_terms`, `free_shipping_from`, `markup_type`, `markup_value`, `name`, `round_99`, `website_id`

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "updateShopDeliveryTerm",
  "delivery_term_id": 1,
  "description": "2–4 Werktage",
  "description_long": "Lieferzeit 2–4 Werktage"
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 2437</sub>

### uploadShopChannelImage

Lädt ein Bild für einen Marktplatz-Kanal hoch

Das Bild kommt in die Medienbibliothek (dasselbe Bild nur einmal, der Name
nach der hochgeladenen Datei) und wird dem Kanal zugeordnet; das Format des
Kanals entsteht als Fassung daneben.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `channel` | array | Kennung des Kanals; die Art (etwa ebay) meint den Standardkanal der Art |
| `filename` | array | ursprünglicher Dateiname |
| `data` | array | Bilddaten Base64, auch als data:-Adresse |

**Nicht beschriebene Parameter:** `names`

**Rückgabe:** void Bilder des Kanals nach dem Hochladen

Beispiel (`POST /api/shop/`):

```json
{
  "action": "uploadShopChannelImage",
  "parts_id": 1,
  "channel": "ebay",
  "filename": "foto.jpg",
  "data": "data:image/png;base64,..."
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 1181</sub>

### writeShopPage

Schreibt die Produktseite eines Artikels in das eingestellte Verzeichnis

| Parameter | Typ | Beschreibung |
|---|---|---|
| `parts_id` | array | Artikel |
| `channel_id` | array | HugoShop, leer = Standard-HugoShop |

**Rückgabe:** void

Beispiel (`POST /api/shop/`):

```json
{
  "action": "writeShopPage",
  "parts_id": 1
}
```

<sub>Quelle: `backend/api/shop/admin.php`, Zeile 3068</sub>

## Hilfsfunktionen

Nicht für den direkten Aufruf gedacht: Namen mit `_` oder Dateien, die nicht in der `index.php` des Moduls stehen. Der Dispatcher ruft allerdings jede im Projekt definierte Funktion auf, die im Request geladen ist; sie sind also technisch erreichbar.

| Funktion | Beschreibung |
|---|---|
| `analyticsProduct` | Angaben zu einem Artikel |
| `analyticsPurchase` | Angaben zu einem Kauf |
| `analyticsPurchaseItems` | Gekaufte Artikel und Kaufangaben |
| `beginPayment` | Beginnt die Bezahlung und schickt den Kunden zu PayPal (Express) |
| `billingAndShipping` | Anschriften für die Kasse |
| `cartAdd` | Legt einen Artikel in den Warenkorb |
| `cartChooseCountry` | Merkt das vom Kunden gewaehlte Lieferland am Warenkorb |
| `cartChooseShipping` | Merkt die in der Kasse gewaehlte Versandart am Warenkorb |
| `cartClear` | Leert den Warenkorb |
| `cartMergeIntoCustomerCart` | Fuehrt den Gastkorb mit dem Warenkorb des Kunden zusammen |
| `cartOfContext` | Warenkorb-Kennung des Kontextes, notfalls neu angelegt |
| `cartPositionShape` | Bringt eine Warenkorbzeile in die Form, die der Aufrufer erwartet |
| `cartRead` | Inhalt des Warenkorbs |
| `cartRemovePos` | Entfernt eine Position aus dem Warenkorb |
| `cartRequireOffered` | Lehnt einen Warenkorb mit Artikeln ab, die der Shop nicht mehr anbietet |
| `cartRequireShipping` | Bricht ab, wenn der Versand nicht moeglich ist |
| `cartSetQuantity` | Setzt die Menge einer Position |
| `cartShippingCountry` | Lieferland, mit dem der Warenkorb rechnet, solange die Kasse keine Adresse nennt |
| `cartShippingDestination` | Lieferziel, mit dem der Warenkorb rechnet, solange die Kasse keine Adresse nennt |
| `cartShippingShape` | Versandangaben fuer die Oberflaeche |
| `cartSummary` | Summen und Positionszahl eines Warenkorbs |
| `cartTotals` | Summen des Warenkorbs, mit Versand |
| `changeQuantity` | Setzt die Menge einer Position |
| `checkout` | Kasse: Warenkorb mit Versandkosten |
| `checkoutAddresses` | Anschriften für die Kasse |
| `chooseShipping` | Kasse: Versandart wählen (dev/shop-versand.md, Versandwahl 2026-10-30) |
| `chooseShippingCountry` | Warenkorb und Kasse: Lieferland wählen (dev/shop-versand.md, 2026-11-13) |
| `confirmPayment` | Kasse: der Kunde bestätigt den geänderten Betrag — anpassen, einziehen, Rechnung |
| `createShopInvoice` | Wandelt den Warenkorb der Sitzung in eine Rechnung |
| `deleteCartPos` | Entfernt eine Position |
| `endPayment` | Rückweg von PayPal: Kunde und Lieferadresse übernehmen, einziehen, Rechnung |
| `expressPayment` | Kasse: Anschrift und Beträge einer bei PayPal freigegebenen Bestellung, |
| `fastSearch` | Sofortsuche während der Eingabe |
| `findSpecialTools` | Werkzeugsuche: Spezialwerkzeuge zum Fahrzeug des Besuchers (HSN/TSN oder FIN) |
| `fullSearch` | Vollständige Trefferliste |
| `getCart` | Inhalt des Warenkorbs |
| `getInvoiceSummary` | Zusammenfassung zum Rechnungslink — auch für Gäste ohne Anmeldung |
| `gtmGetProductInfo` | Angaben zu einem Artikel für die Reichweitenmessung |
| `gtmGetPurchased` | Angaben zu einem Kauf |
| `gtmGetPurchasedProducts` | Gekaufte Artikel und Kaufangaben |
| `inCart` | Legt einen Artikel in den Warenkorb |
| `invoiceSummaryByLink` | Zusammenfassung zum Rechnungslink |
| `invoicing` | Wandelt den Warenkorb in eine Rechnung — Zahlung auf Rechnung |
| `moreSearchResults` | Weitere Treffer zur laufenden Suche |
| `paymentAddressComplete` | Ist die Anschrift vollständig genug, um sie PayPal vorzuschlagen? |
| `paymentApplyState` | Trägt einen nachgeschlagenen Zahlungsstand nach |
| `paymentBegin` | Legt bei PayPal eine Bestellung an und liefert die Adresse zur Freigabe |
| `paymentBrandName` | Der Name, den PayPal dem Kunden als Empfänger zeigt |
| `paymentCanceled` | Der Kunde hat bei PayPal abgebrochen |
| `paymentCartAmount` | Der Betrag, den der Kunde für diesen Warenkorb zahlt |
| `paymentCountryName` | Name eines Landes für die Anschrift |
| `paymentDeliveryAddress` | Lieferadresse fuer PayPal und den Versand |
| `paymentEnd` | Zieht die Zahlung ein und legt die Rechnung an |
| `paymentExpressAccount` | Kundenkonto zur E-Mail-Adresse des PayPal-Kontos |
| `paymentExpressAddress` | Kunde und Lieferadresse, wie PayPal sie zur Bestellung nennt |
| `paymentExpressCustomer` | Übernimmt Kunde und Lieferadresse aus der PayPal-Bestellung |
| `paymentExpressInfo` | Was die Kasse braucht, um einen geänderten Betrag bestätigen zu lassen |
| `paymentExpressSession` | Prüft, dass die Bestellung zur Sitzung gehört und freigegeben ist |
| `paymentExpressTotals` | Rechnet den Warenkorb für die Lieferadresse der PayPal-Bestellung |
| `paymentLogError` | Schreibt einen Fehler im Zahlungsverkehr ins Protokoll |
| `paymentsPending` | Rechnungen, deren Zahlung bei PayPal noch schwebt |
| `paymentsReconcile` | Fragt alle schwebenden Zahlungen bei PayPal nach und trägt das Ergebnis ein |
| `paypalAccessToken` | Holt ein Zugangsmerkmal bei PayPal |
| `paypalBaseUrl` | Adresse der PayPal-Schnittstelle |
| `paypalMockHeader` | Kopfzeile, mit der PayPal einen Fehler erzwingt statt den Aufruf auszuführen |
| `paypalOrderRead` | Liest eine Bestellung bei PayPal |
| `paypalPaymentState` | Bewertet den Zahlungsstand einer PayPal-Bestellung |
| `paypalRequest` | Ruft die PayPal-Schnittstelle auf |
| `resolveRedirect` | Umleitung für eine entfallene Seite — gefragt von der 404-Seite der Webseite |
| `shopAiAsk` | Ruft Claude für einen KI-Assistenten des Shops auf und liefert den Antworttext |
| `shopAutoRun` | Startet den Läufer, wenn diese Anfrage Aufträge angelegt hat |
| `shopBasePriceText` | Grundpreis eines Gebindeartikels für die Anzeige („9,98 EUR / m“), leer, |
| `shopBookStock` | Bucht die Waren einer Verkaufsrechnung aus dem Lager (O14, V28) |
| `shopCartAndCustomer` | Warenkorb und Kunde der laufenden Sitzung |
| `shopCategoryCounts` | Kategorien der Artikel im Shop mit Zahl der Artikel |
| `shopCategoryEntry` | Eintrag einer Kategorie in der Übersicht |
| `shopCategoryFold` | Klein geschrieben, Umlaute und polnische Zeichen aufgelöst — für |
| `shopCategoryGroupEntry` | Eine Gruppe der Übersicht, Kategorien nach Namen sortiert |
| `shopCategoryGroups` | Gruppiert Kategorien nach den Regeln |
| `shopCategoryGroupsFile` | Zieldatei der Kategorieübersicht |
| `shopCategoryGroupsFromAssortment` | Übersicht aus dem Sortiment |
| `shopCategoryGroupsTemplatePath` | Wo der Vorlagensatz eines HugoShops die Kategorieübersicht erwartet |
| `shopCategoryMatch` | Bester Wortteil in einem Wort: der früheste, bei gleicher Stelle der längste |
| `shopCategoryPath` | Adressteil einer Kategorie |
| `shopCategoryRules` | Regeln der Gruppierung eines Vorlagensatzes |
| `shopCategoryWords` | Wörter eines Kategorienamens: aufgelöst, ohne Stoppwörter, jedes einmal |
| `shopChannelBool` | Ein Einstellungswert eines Kanals als Wahrheitswert |
| `shopChannelCategoryPaths` | Kategorien der Shop-Webseite: Taxonomie und Adressen aus der Kanalkarte |
| `shopChannelCategoryUrl` | Adresse einer Kategorieseite |
| `shopChannelConfig` | Alle Einstellungen eines Kanals, Geheimnisse eingeschlossen |
| `shopChannelEbayJobFunctions` | Auftragsarten des eBay-Kanals |
| `shopChannelEbayRunJob` | Arbeitet einen Auftrag des eBay-Kanals ab |
| `shopChannelEbaySwitched` | Reagiert auf Ein- und Ausschalten des eBay-Kanals (V26) |
| `shopChannelFunction` | Name einer Modulfunktion |
| `shopChannelHugoshopActive` | Ist der HugoShop eingeschaltet? |
| `shopChannelHugoshopJobFunctions` | Auftragsarten des HugoShops |
| `shopChannelHugoshopPages` | Dateinamen der Seiten aller Artikel, die im HugoShop angeboten werden |
| `shopChannelHugoshopRemoveOrphans` | Entfernt Produktseiten, die zu keinem angebotenen Artikel mehr gehören |
| `shopChannelHugoshopRunJob` | Arbeitet einen Auftrag des HugoShops ab |
| `shopChannelHugoshopSwitched` | Reagiert auf Ein- und Ausschalten des HugoShops (V16) |
| `shopChannelImageConvert` | Wandelt Bilddaten in ein anderes Format (jpg, png, gif, webp, avif) |
| `shopChannelImageCopy` | Übernimmt die Bilder eines Artikels von einem Kanal in einen anderen |
| `shopChannelImageDelete` | Entfernt ein Bild aus einem Kanal |
| `shopChannelImageDir` | Artikelordner der Kanalbilder von früher (data/&lt;db&gt;/parts/&lt;id&gt;/) |
| `shopChannelImageFiles` | Dateien der Bilder eines Kanals, in seiner Reihenfolge und seinem Format |
| `shopChannelImageFormats` | Bildformate, die die Kanalarten annehmen (channel_image_format_shop) |
| `shopChannelImageMedia` | Bild der Bibliothek zu einem Dateinamen — notfalls von der Webseite geholt |
| `shopChannelImageMediaStore` | Legt Bilddaten in der Medienbibliothek ab — dasselbe Bild nur einmal |
| `shopChannelImages` | Bilder eines Artikels in einem Marktplatz-Kanal |
| `shopChannelImagesAdopt` | Übernimmt Kanalbilder von früher in die Medienbibliothek |
| `shopChannelImagesAssign` | Ordnet einem Marktplatz-Kanal Bilder der Bibliothek nach ihren Namen zu |
| `shopChannelImagesAttach` | Hängt Bilder der Bibliothek an einen Marktplatz-Kanal, hinten an |
| `shopChannelImagesCopyFromPart` | Übernimmt die Kanalbilder eines Artikels für einen anderen („Als neu verwenden“) |
| `shopChannelImagesFill` | Gibt einem Marktplatz-Kanal ohne eigene Bilder die Bilder des Artikels |
| `shopChannelImageSort` | Setzt die Reihenfolge der Bilder eines Kanals |
| `shopChannelImagesPrepare` | Stellt die Bilder der Marktplatz-Kanäle im Format ihres Kanals bereit |
| `shopChannelImageStore` | Legt ein hochgeladenes Bild in die Bibliothek und zeigt es in einem Marktplatz-Kanal |
| `shopChannelJobPairs` | Alle Paare aus Kanal und Auftragsart, als Liste für die Abfragen |
| `shopChannelKleinanzeigenJobFunctions` | Auftragsarten des Kleinanzeigen-Kanals |
| `shopChannelKleinanzeigenRunJob` | Arbeitet einen Auftrag des Kleinanzeigen-Kanals ab |
| `shopChannelKleinanzeigenSwitched` | Reagiert auf Ein- und Ausschalten des Kanals |
| `shopChannelLink` | Adresse auf der Shop-Webseite aus einem Adressmuster des Kanals |
| `shopChannelOfWebsite` | Der HugoShop einer Webseite des Kundenportals (dev/kundenportal.md) |
| `shopChannelParam` | Kanal aus einer Angabe der Oberfläche: Kennung oder Art |
| `shopChannelPublishBlockers` | Was das Veröffentlichen in einem HugoShop verhindert |
| `shopChannelRequire` | Ein Einstellungswert eines Kanals, der gesetzt sein muss |
| `shopChannelRunJob` | Übergibt einen Auftrag dem Modul seines Kanals |
| `shopChannelSwitched` | Meldet dem Modul, dass sein Kanal ein- oder ausgeschaltet wurde |
| `shopChannelValue` | Ein Einstellungswert eines Kanals als Zeichenkette |
| `shopCheckoutUrl` | Adresse der Kasse mit einem Hinweis für &lt;shop-checkout&gt; |
| `shopCleanupJobs` | Löscht erledigte Aufträge |
| `shopClosedActions` | Aktionen, die ein abgeschalteter HugoShop ablehnt (V16) |
| `shopConfig` | Liest alle Einstellungen der Shop-Erweiterung |
| `shopConfigBool` | Ein Einstellungswert als Wahrheitswert |
| `shopConfigFloat` | Ein Einstellungswert als Kommazahl |
| `shopConfigInt` | Ein Einstellungswert als Ganzzahl |
| `shopConfigLabel` | Die Beschriftung eines Einstellungsfeldes, wie sie im Einstellungen-Tab steht |
| `shopConfigRequire` | Ein Einstellungswert, der gesetzt sein muss |
| `shopConfigValue` | Ein einzelner Einstellungswert als Zeichenkette |
| `shopContentDir` | Verzeichnis der Produktseiten eines HugoShops in seiner Bereitstellung |
| `shopDeleteJobs` | Löscht einzelne Aufträge |
| `shopDeliveryAddress` | Lieferadresse aus der Kasse, vereinheitlicht |
| `shopDeliveryCheckText` | Meldung zur Lieferzeit eines Dropshipping-Artikels |
| `shopDeliveryStatusMailsPending` | Verschickt die ausstehenden Mails zum Lieferstatus (Läufer) |
| `shopDeliveryStatusText` | Lieferstatus in der Sprache der Mail |
| `shopEbayAccountCheck` | Bestimmt das eBay-Konto des Kanals und lässt es nur einmal zu (M4) |
| `shopEbayAccountLookup` | Fragt eBay nach dem Konto hinter einem Token |
| `shopEbayActive` | Ist der eBay-Kanal eingeschaltet? |
| `shopEbayActiveChannels` | Eingeschaltete eBay-Kanäle — für den Bestellabruf im Cron |
| `shopEbayApi` | Aufruf der eBay-REST-API |
| `shopEbayApiBase` | Basisadresse der REST-API je nach Umgebung |
| `shopEbayAspects` | Artikelmerkmale für eBay: {Name: [Wert]} aus der Liste der Produktseite |
| `shopEbayConfig` | Einstellungen eines eBay-Kanals, Zugang und Token eingeschlossen |
| `shopEbayConsentUrl` | Adresse für die Zustimmung bei eBay |
| `shopEbayCreateCustomer` | Legt den Kunden aus den Käuferdaten einer Bestellung an |
| `shopEbayEmployeeId` | Mitarbeiter für eBay-Rechnungen: employee_login des Kanals, sonst der erste |
| `shopEbayEndPart` | Beendet das eBay-Angebot eines Artikels (withdraw) |
| `shopEbayEndPartNow` | Beenden ohne Fehlerbuchführung — siehe shopEbayEndPart() |
| `shopEbayErrorMessage` | Lesbare Meldung aus einer eBay-Fehlerantwort |
| `shopEbayExchangeCode` | Tauscht den Code aus der Zustimmung gegen Token und merkt sie im Kanal |
| `shopEbayFail` | Fehler festhalten und werfen |
| `shopEbayImageUrls` | Öffentliche Adressen der eBay-Bilder eines Artikels |
| `shopEbayImportOrder` | Schreibt eine Bestellung von eBay fest und rechnet sie ab, wenn klar |
| `shopEbayImportOrders` | Holt die geänderten Bestellungen seit dem letzten Abruf |
| `shopEbayInvoiceOrder` | Rechnet eine geklärte Bestellung ab |
| `shopEbayListingRows` | Zeilen für ebay_listing_shop aus einem Item von GetSellerList — eine je Variante |
| `shopEbayOauthState` | Zustand des OAuth-Aufrufs: Kanal und Zeit, signiert mit dem Client-Secret |
| `shopEbayPageClean` | Aufbau einer Seite bereinigen: nur bekannte Felder, Texte gekürzt |
| `shopEbayPageColor` | Farbe aus der Eingabe, sonst die Vorgabe |
| `shopEbayPageEsc` | Maskierter Text |
| `shopEbayPageList` | Aufzählung mit farbigen Haken |
| `shopEbayPageTable` | Tabelle aus Name/Wert-Paaren |
| `shopEbayPageText` | Fließtext in Absätze und Aufzählungen |
| `shopEbayPublishPart` | Stellt einen Artikel bei eBay ein oder aktualisiert sein Angebot |
| `shopEbayPublishPartNow` | Einstellen ohne Fehlerbuchführung — siehe shopEbayPublishPart() |
| `shopEbayPushTracking` | Meldet versandte Bestellungen an eBay: Sendungsnummer und Versanddienst |
| `shopEbayRecord` | Hält den Stand des Abgleichs an der Kanalzeile fest |
| `shopEbayRecordErrors` | Führt einen Abgleich aus und hält jeden Fehler am Artikel fest |
| `shopEbayRefreshTokenCheck` | Derselbe Zugang in zwei eBay-Kanälen? (M4) |
| `shopEbayRenderPage` | Rendert die Produktseite |
| `shopEbayReviseLegacy` | Gleicht ein übernommenes Angebot mit dem Artikel ab |
| `shopEbaySetConfig` | Schreibt einen Laufzeitwert in den Kanal (Token-Cache, letzter Abruf, Konto) |
| `shopEbayStatus` | Stand eines eBay-Kanals für die Einstellungen: letzter Abruf, Konto, Zahlen, |
| `shopEbayStoreListings` | Schreibt gelesene Angebote fest — eine Abfrage je Seite |
| `shopEbaySyncListings` | Liest alle laufenden Angebote des Kontos nach ebay_listing_shop |
| `shopEbayToken` | Gültiges Zugriffstoken, notfalls über das Refresh-Token neu geholt |
| `shopEbayTrading` | Aufruf der Trading-API (XML) |
| `shopEbayTradingErrors` | Lesbare Fehler einer Trading-Antwort, nur Fehler (keine Warnungen) |
| `shopEbayUnitAspects` | Ergänzt die Artikelmerkmale um die Angaben für den Grundpreis |
| `shopEbayXml` | Text für XML |
| `shopExternalActions` | Aktionen, die der Browser von PayPal aus ruft |
| `shopFindSpecialTools` | Spezialwerkzeuge zum Fahrzeug des Besuchers |
| `shopFirstChannelId` | Der erste Kanal einer Art (shop_first_channel_id) |
| `shopHtmlImageSizes` | Trägt width und height in &lt;img&gt;-Tags eines HTML-Textes nach |
| `shopHugoCmsCall` | Ruft einen Befehl von HugoCMS auf — über die Webseite des HugoShops |
| `shopHugoCmsErrorText` | Übersetzt eine Fehlerantwort von HugoCMS — Kern |
| `shopHugoCmsGrants` | Freigaben eines HugoShops, je Prozess gemerkt |
| `shopHugoCmsGrantsFrom` | Liest die Freigaben aus einer Antwort von shopbuildstatus |
| `shopHugoCmsGrantsRequired` | Freigaben eines HugoShops oder ein Fehler |
| `shopHugoCmsManifest` | Verzeichnis der Bereitstellung mit Prüfsummen |
| `shopHugoCmsMediaCheck` | Kann die Lieferung dieses HugoShops hinausgehen, was die Medien angeht? |
| `shopHugoCmsMediaList` | Medien der Bibliothek als Einträge der Lieferung |
| `shopHugoCmsMediaNone` | Medienliste einer Lieferung ohne Medien (Übertragung abgeschaltet) |
| `shopHugoCmsMediaOffCheck` | Darf die Lieferung dieses HugoShops ohne Medien hinausgehen? |
| `shopHugoCmsMediaPathWarnings` | Warnungen zu Medienfreigaben, deren Dateien die Webseite nicht ausliefert |
| `shopHugoCmsMediaReport` | Meldungen zu den Medien nach einer Übertragung |
| `shopHugoCmsMediaUpload` | Überträgt eine Mediendatei in Stücken an HugoCMS |
| `shopHugoCmsPublish` | Überträgt an HugoCMS und lässt dort bauen — der Teil des Laufs, der die |
| `shopHugoCmsStateFile` | Stand der letzten Übertragung eines HugoShops: Fingerabdruck und Zeitpunkt |
| `shopHugoCmsSync` | Überträgt die Bereitstellung an HugoCMS |
| `shopHugoCmsUrl` | Prüft die eingestellte Adresse von HugoCMS — seit dem Kundenportal im Kern |
| `shopHugoPath` | Adresse, unter der Hugo einen Begriff der Taxonomie ablegt |
| `shopInvoiceDecorate` | Was der Shop zum Kopf einer Rechnung weiß (Haken invoice) |
| `shopInvoiceDeliveryTerms` | Positionen einer Rechnung mit ihrer Lieferbedingung |
| `shopInvoiceListDecorate` | Was der Shop zu den Rechnungen eines Kunden weiß (Haken invoice_list) |
| `shopInvoicePositionsDecorate` | Produktseite, Vorschaubild und Lieferbedingung der Positionen (Haken invoice_positions) |
| `shopInvoicePostToLedger` | Setzt Betraege und schreibt die Buchungssaetze |
| `shopInvoiceShiptoId` | Bestimmt die Lieferadresse der Rechnung |
| `shopIsOpen` | Verkauft der HugoShop gerade? |
| `shopJobResult` | Haelt das Ergebnis eines Auftrags fest |
| `shopJobRetentionDays` | Aufbewahrungsfrist erledigter Aufträge in Tagen |
| `shopKitChanges` | Zahl der Aenderungen eines Abgleichs |
| `shopKitDir` | Verzeichnis des Pakets in der Bereitstellung eines HugoShops |
| `shopKitFiles` | Dateien des Pakets eines HugoShops, relativer Pfad =&gt; Quelle |
| `shopKleinanzeigenAccount` | Kontokennung des Kanals beim Dienst: Datenbank und Kanalnummer |
| `shopKleinanzeigenActiveChannels` | Eingeschaltete Kleinanzeigen-Kanäle — für den Abruf im Cron |
| `shopKleinanzeigenAdPayload` | Die Anzeige eines Artikels als Nutzdaten für /ads/publish |
| `shopKleinanzeigenAutomatic` | Läuft dieser Kanal automatisch über den Dienst? |
| `shopKleinanzeigenDeleteViaWorker` | Löscht die Anzeige eines Artikels über den Dienst und beendet die Kanalzeile |
| `shopKleinanzeigenImportLeads` | Liest die Benachrichtigungen von Kleinanzeigen aus dem Postfach und legt Anfragen an |
| `shopKleinanzeigenLeadsViaWorker` | Holt die Unterhaltungen von Kleinanzeigen über den Dienst und legt Anfragen an |
| `shopKleinanzeigenParseNotification` | Liest Anzeige, Absender und Nachricht aus einer Benachrichtigung von Kleinanzeigen |
| `shopKleinanzeigenPublishViaWorker` | Stellt die Anzeige eines Artikels über den Dienst ein oder aktualisiert sie |
| `shopKleinanzeigenRestoreSession` | Spielt die im Kanal hinterlegten Anmelde-IDs in den Browser des Dienstes ein |
| `shopKleinanzeigenSyncViaWorker` | Gleicht die Kanalzeilen mit „Meine Anzeigen“ bei Kleinanzeigen ab |
| `shopKleinanzeigenWorkerCall` | Ruft den Dienst auf |
| `shopKleinanzeigenWorkerCallLoggedIn` | Ruft den Dienst auf und spielt bei Bedarf vorher die Anmelde-IDs ein |
| `shopKleinanzeigenWorkerConfig` | Adresse und Token des Dienstes |
| `shopKleinanzeigenWorkerDetail` | Einzelheiten des letzten Fehlers des Dienstes (Bildschirmfoto, Adresse) |
| `shopKleinanzeigenWorkerEnabled` | Ist der Dienst für diesen Mandanten eingeschaltet? |
| `shopKleinanzeigenWorkerHealth` | Lebenszeichen des Dienstes, ohne Kanal |
| `shopLink` | Setzt einen Dateinamen in ein Adressmuster mit %s |
| `shopListedParts` | Artikel, die in einem HugoShop stehen |
| `shopMediaCanRead` | Kann dieser Server ein Bild dieses Formats lesen? (jpg, png, gif, webp, avif) |
| `shopMediaCanWrite` | Kann dieser Server ein Bild in diesem Format schreiben? |
| `shopMediaConvertFile` | Wandelt ein Produktbild in ein anderes Format um |
| `shopMediaConvertImage` | Wandelt ein Bild in ein anderes Format um — in eine Zwischendatei |
| `shopMediaDir` | Verzeichnis eines Bereichs der Bibliothek |
| `shopMediaDirConfigured` | Eigenes Verzeichnis eines Bereichs aus der Firmenkonfiguration |
| `shopMediaEntries` | Einträge eines Bereichs für den Dateimanager (VueFinder) |
| `shopMediaEntriesFor` | Einträge eines Bereichs zu gegebenen Dateinamen — für die Artikelkarte |
| `shopMediaExistingName` | Name einer vorhandenen Datei der Bibliothek, so wie er ist |
| `shopMediaExternal` | Liegt ein Bereich der Bibliothek in einem eigenen Verzeichnis? |
| `shopMediaFfmpeg` | ffmpeg mit AV1-Encoder (libaom) — schreibt und liest AVIF, wenn GD es nicht kann |
| `shopMediaFfmpegRun` | Führt ffmpeg mit einer Eingabedatei aus |
| `shopMediaFileDelete` | Löscht eine Datei aus der Bibliothek — nur, wenn kein Artikel sie |
| `shopMediaFileRename` | Benennt eine Datei um — Datei, Vorschaubild, Zeile und die Verweise der Artikel |
| `shopMediaFormats` | Zielformate für Hochladen und Umwandeln, mit dem, was dieser Server kann |
| `shopMediaImageSizes` | Maße von Bildern der Medienbibliothek (media_shop) |
| `shopMediaImagesPointer` | Hält den Zeiger auf ein eigenes Verzeichnis der Produktbilder aktuell |
| `shopMediaImport` | Nimmt eine hochgeladene Datei unter einem gewünschten Namen in die |
| `shopMediaInspect` | Prüft eine Datei für die Bibliothek: Art, Größe, Inhalt |
| `shopMediaLoad` | Lädt ein Bild als GD-Bild — AVIF ohne GD-Unterstützung über ffmpeg |
| `shopMediaMissingInLibrary` | Dateien, die Artikel im Shop nennen, aber in der Bibliothek fehlen |
| `shopMediaName` | Bereinigt einen Dateinamen für die Bibliothek |
| `shopMediaPath` | Bereich und Dateiname aus einem Pfad des Dateimanagers (images://name) |
| `shopMediaRegister` | Trägt eine Datei der Bibliothek in media_shop ein (neu oder geändert) |
| `shopMediaReplaced` | Alte Bilddateien zu den Bildern eines Artikels |
| `shopMediaSave` | Schreibt ein GD-Bild in einem Format |
| `shopMediaStore` | Nimmt eine Datei in die Bibliothek auf |
| `shopMediaSync` | Gleicht media_shop mit den Verzeichnissen ab |
| `shopMediaThumbnail` | Erzeugt das Vorschaubild eines Produktbilds |
| `shopMediaThumbnailsRefresh` | Erneuert Vorschaubilder, die fehlen oder nicht die eingestellte Größe haben |
| `shopMediaTransfer` | Überträgt dieser HugoShop die Medien der Bibliothek an HugoCMS? |
| `shopMediaUnlinkFromPart` | Nimmt den Verweis auf eine Datei aus einem Artikel — vor dem Löschen aus |
| `shopMediaUsedBy` | Artikel, die eine Datei verwenden |
| `shopMediaVariantFilesRemove` | Löscht die Dateien aller Fassungen eines Bilds |
| `shopMediaVariantPath` | Pfad der Fassung eines Bilds in einem anderen Format |
| `shopMoney` | Geldbetrag fuer die Anzeige: deutsches Zahlenformat |
| `shopNumber` | Zahl mit Punkt als Dezimaltrenner — Front Matter ist keine Anzeige |
| `shopOpenJobs` | Offene Auftraege, aelteste zuerst |
| `shopPageAsDraft` | Macht aus einer gerenderten Seite einen Entwurf |
| `shopPageData` | Alles, was eine Produktseite braucht |
| `shopPageFileName` | Dateiname der Seite |
| `shopPageNameOwner` | Belegt ein anderer Artikel diese Produktseite? |
| `shopPageSlug` | Name der Produktseite eines Artikels, ohne Endung |
| `shopPathUnder` | Ein Verzeichnis unterhalb einer Wurzel, aus einem eingestellten Pfad |
| `shopPhpCli` | Das Kommandozeilen-PHP für den Läufer |
| `shopPing` | Antwortet mit dem Kanal, der zur Webseite des Schlüssels gehört |
| `shopPublicActions` | Die Aktionen, die der Shop dem öffentlichen Zugang hinzufügt |
| `shopPublicClosed` | Lehnt der Shop die Aktion gerade ab? — gefragt vom Unterbau des Portals |
| `shopPublishLock` | Nimmt die Sperre für die Veröffentlichung |
| `shopPublishReadState` | Liest den gespeicherten Stand |
| `shopPublishRun` | Ein vollständiger Lauf: Aufträge, Paket, Kategorieübersicht, Bau |
| `shopPublishRunning` | Arbeitet gerade ein Lauf — egal, wer ihn gestartet hat? |
| `shopPublishSite` | Der Teil eines Laufs, der eine Webseite betrifft: Paket, Kategorieübersicht, |
| `shopPublishStartBackground` | Startet den Läufer als eigenen Prozess und kehrt sofort zurück |
| `shopPublishStateFiles` | Dateien, in denen der Stand der Veröffentlichung liegt |
| `shopPublishStatus` | Stand der Veröffentlichung für die Oberfläche |
| `shopPublishUnlock` | Gibt die Sperre frei |
| `shopPublishWriteState` | Schreibt den Stand, indem die neuen Werte über die alten gelegt werden |
| `shopQuantity` | Menge für die Anzeige: deutsches Zahlenformat, ohne überflüssige Nullen (10, 2,5) |
| `shopQueueJob` | Nimmt einen Auftrag an, wenn er nicht schon offen ist |
| `shopRemovePage` | Loescht die Seite eines Artikels |
| `shopRenderPage` | Rendert eine Seite mit dem eingestellten Vorlagensatz |
| `shopResolveRedirect` | Sucht die Umleitung zu einer angefragten Adresse |
| `shopRunJobs` | Arbeitet die offenen Auftraege ab |
| `shopRunOutputLines` | Setzt die nach Kanal gesammelte Ausgabe eines Laufs zusammen |
| `shopSaveRun` | Speichert die Ausgabe eines Laufs bei seinen Aufträgen |
| `shopSearch` | Artikelsuche im Shop |
| `shopSearchQuery` | Baut aus der Sucheingabe einen tsquery mit Praefix-Treffern |
| `shopSendDeliveryStatusMail` | Meldet dem Kunden einen geänderten Lieferstatus (dev/shop-bestellstatus.md) |
| `shopSendInvoiceMail` | Verschickt die Rechnung an den Kunden |
| `shopSendInvoiceMailOrFail` | Der Versand selbst — meldet Fehler, damit der Aufrufer sie protokollieren kann |
| `shopSendOrderMail` | Meldet dem Betreiber eine neue Bestellung |
| `shopSendVoucherMail` | Schickt die Gutscheine einer bezahlten Rechnung an den Käufer |
| `shopSendWithdrawalMails` | Verschickt die beiden Widerrufsmails |
| `shopSessionlessActions` | Aktionen ohne Besuchersitzung |
| `shopShippingCheckText` | Meldung zur Prüfung der Versandart eines Artikels |
| `shopShippingCountry` | Land der Lieferadresse als Freitext (shopShippingDestination) |
| `shopShippingDestination` | Lieferziel einer Lieferadresse: Land als Freitext und Postleitzahl |
| `shopShopApiClassify` | Wer hat auf einen Aufruf von shopPing geantwortet? (testShopBackendUrl) |
| `shopSiteChecks` | Prüfungen des Shops an der Hugo-Konfiguration einer Webseite |
| `shopSiteJobResults` | Ergänzt das Ergebnis der Aufträge einer Webseite um deren Veröffentlichung |
| `shopSitePathKey` | Adresse zum Vergleich: klein, ohne Schrägstriche an den Enden, :title wie :slug |
| `shopSitePathOnly` | Adresse ohne Anker und Abfrage — ein Permalink hat beides nicht |
| `shopSitePermalinks` | Adressen, die Hugo einer Taxonomie gibt: Übersicht und Begriffsseite |
| `shopSiteStateFile` | Grundname der Dateien, die eine Webseite unter backend/tmp/ hat |
| `shopSiteTally` | Zählt in der Bilanz eines Laufs — gesamt und je Webseite |
| `shopSiteValue` | Eine Einstellung der Webseite eines HugoShops |
| `shopStagingDir` | Bereitstellung eines HugoShops |
| `shopStagingFollowGrants` | Zieht die Bereitstellung den Freigaben nach |
| `shopSyncKit` | Spiegelt das Paket in die Bereitstellung — Kern (portalSyncKit) |
| `shopTemplateDir` | Verzeichnis eines Vorlagensatzes |
| `shopTemplateInfo` | Beschreibung eines Satzes aus theme.json |
| `shopTemplateMasterDir` | Mitgelieferte Vorlagensaetze |
| `shopTemplateSets` | Alle verfuegbaren Vorlagensaetze |
| `shopTemplateUserDir` | Vorlagensaetze des Kunden (eigenes Repository, Pfad aus der settings.ini) |
| `shopUcfirst` | Erster Buchstabe groß, auch bei Umlauten |
| `shopUnitPricing` | Gebindeinhalt in den Maßeinheiten der Abnehmer außerhalb des ERP |
| `shopUnitPricingYaml` | Gebindeinhalt als Block für das Front Matter der Produktseite |
| `shopVoucherDir` | Verzeichnis der Gutscheinvorlagen des Mandanten |
| `shopVoucherList` | Gutscheine einer Rechnung: je gekauftem Stück eine Zeile |
| `shopVoucherPdf` | Druckt Nummer und Datum in die Vorlage |
| `shopWebsiteManualFilesCheck` | Prüft die von Hand abgelegten PHP-Dateien auf der Webseite (E9) |
| `shopWebsiteOfChannel` | Die Webseite eines HugoShops, 0 wenn keine zugeordnet ist |
| `shopWebsiteProbe` | Ruft eine Adresse auf, ohne Umleitungen zu folgen — Kern |
| `shopWriteCategoryGroups` | Schreibt die Kategorieübersicht in die Webseite |
| `shopWriteProductPage` | Schreibt die Produktseite eines Artikels |
| `shopYaml` | Text als YAML-Zeichenkette, mit Anfuehrungszeichen |
| `shopYamlList` | Liste als einzeilige YAML-Folge |
| `submitWiderruf` | Widerruf entgegennehmen |
| `submitWithdrawal` | Nimmt einen Widerruf entgegen |
| `withdrawalSetProcessed` | Merkt einen Widerruf als bearbeitet vor oder nimmt das zurück |
| `withdrawalsList` | Eingegangene Widerrufe für das Admin-Panel |

Ohne Beschreibung: `shopJobFunctions`, `shopSigningCreate`, `shopSigningKeyFile`, `shopSigningPublicKey`, `shopSigningSecretKey`, `shopSigningSign`, `shopSigningStatus`, `shopSigningUnreadableText`
