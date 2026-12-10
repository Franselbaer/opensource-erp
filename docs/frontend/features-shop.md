<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-shop

29 Dateien, 28 mit Beschreibung (97 %).

| Datei | Beschreibung |
|---|---|
| [`ebay-listings.section.vue`](#srcfeaturesshopcomponentsebay-listingssectionvue) | Angebote bei eBay (dev/shop-ebay.md, Teil Angebote): alles, was im Konto |
| [`ebay-page.dialog.vue`](#srcfeaturesshopcomponentsebay-pagedialogvue) | Produktseite für eBay gestalten (dev/shop-ebay.md, Teil Seiten). |
| [`ebay-review.card.vue`](#srcfeaturesshopcomponentsebay-reviewcardvue) | Ein eBay-Verkauf in der Prüfung (dev/shop-ebay.md): links der Käufer, wie |
| [`invoice-shop-status.card.vue`](#srcfeaturesshopcomponentsinvoice-shop-statuscardvue) | Bestell- und Lieferstatus einer Shop-Bestellung in der Rechnungsansicht |
| [`kleinanzeigen-ad.dialog.vue`](#srcfeaturesshopcomponentskleinanzeigen-addialogvue) | Die Anzeige eines Artikels für Kleinanzeigen (dev/shop-kleinanzeigen.md): |
| [`kleinanzeigen-sell.dialog.vue`](#srcfeaturesshopcomponentskleinanzeigen-selldialogvue) | Verkauf über Kleinanzeigen festhalten (dev/shop-kleinanzeigen.md): Menge, |
| [`part-shop.card.vue`](#srcfeaturesshopcomponentspart-shopcardvue) | Shop-Angaben eines Artikels (parts_ext) und seine Verkaufskanäle |
| [`shop-channel-settings.vue`](#srcfeaturesshopcomponentsshop-channel-settingsvue) | Einstellungen einer Instanz in der Kanalkarte (dev/shop-mehrere-kanaele.md, |
| [`shop-channels.config.vue`](#srcfeaturesshopcomponentsshop-channelsconfigvue) | Verkaufskanäle — eigene Ansicht im Shop-Menü (views/shop.channels.vue), |
| [`shop-countries.config.vue`](#srcfeaturesshopcomponentsshop-countriesconfigvue) | Länder in der Firmenkonfiguration (Reiter Shop) — dev/shop-versand.md, |
| [`shop-delivery-term.dialog.vue`](#srcfeaturesshopcomponentsshop-delivery-termdialogvue) | Lieferbedingung direkt anlegen (2026-11-13). |
| [`shop-delivery-times.config.vue`](#srcfeaturesshopcomponentsshop-delivery-timesconfigvue) | Lieferzeiten: Tage je Lieferbedingung (Dropshipping und Lieferzeiten, |
| [`shop-ebay-status.vue`](#srcfeaturesshopcomponentsshop-ebay-statusvue) | Stand des eBay-Kanals in den Einstellungen (Reiter Shop, Gruppe „eBay“): |
| [`shop-key-value.editor.vue`](#srcfeaturesshopcomponentsshop-key-valueeditorvue) | Tabelle aus Bezeichnung und Wert für die JSON-Objekte der Shop-Angaben |
| [`shop-kleinanzeigen-status.vue`](#srcfeaturesshopcomponentsshop-kleinanzeigen-statusvue) | Stand des Kleinanzeigen-Kanals in der Kanalkarte (dev/shop-kleinanzeigen.md): |
| [`shop-nav-layout.vue`](#srcfeaturesshopcomponentsshop-nav-layoutvue) | – |
| [`shop-order-status.chip.vue`](#srcfeaturesshopcomponentsshop-order-statuschipvue) | Bestell- oder Lieferstatus einer Shop-Bestellung als Chip mit Auswahl |
| [`shop-part-media.vue`](#srcfeaturesshopcomponentsshop-part-mediavue) | Medien eines Artikels (dev/shop-medienbibliothek.md): die Produktbilder und |
| [`shop-setup.dialog.vue`](#srcfeaturesshopcomponentsshop-setupdialogvue) | Einrichtung des Shops Schritt für Schritt (dev/shop-betrieb.md, |
| [`shop-shipping.config.vue`](#srcfeaturesshopcomponentsshop-shippingconfigvue) | Versandarten, Länderzonen und Preise — dev/shop-versand.md, Schritt 4. |
| [`shop.assortment.vue`](#srcfeaturesshopviewsshopassortmentvue) | Sortiment: Gruppen und Kategorien des Shops (dev/shop-sortiment.md). |
| [`shop.channels.vue`](#srcfeaturesshopviewsshopchannelsvue) | Verkaufskanäle: eigene Ansicht im Shop-Menü (dev/shop-mehrere-kanaele.md). |
| [`shop.ebay.vue`](#srcfeaturesshopviewsshopebayvue) | eBay-Board (dev/shop-ebay.md): der Arbeitsplatz des Verkaufskanals eBay. |
| [`shop.hub.vue`](#srcfeaturesshopviewsshophubvue) | Übersicht der Shop-Erweiterung: was noch einzurichten ist, ein paar |
| [`shop.kleinanzeigen.vue`](#srcfeaturesshopviewsshopkleinanzeigenvue) | Kleinanzeigen-Board (dev/shop-kleinanzeigen.md): der Arbeitsplatz des |
| [`shop.orders.vue`](#srcfeaturesshopviewsshopordersvue) | Bestellungen aus den Verkaufskanälen (HugoShop und eBay), mit Zahlungsstand, |
| [`shop.sales.vue`](#srcfeaturesshopviewsshopsalesvue) | Verkaufte Artikel: welche Artikel über die Verkaufskanäle wie oft verkauft |
| [`shop.shipping.vue`](#srcfeaturesshopviewsshopshippingvue) | Versandarten: eigene Ansicht im Shop-Menü (dev/shop-versand.md). |
| [`shop.withdrawals.vue`](#srcfeaturesshopviewsshopwithdrawalsvue) | Eingegangene Widerrufe (§ 356a BGB). |

## src/features/shop/components/ebay-listings.section.vue

Angebote bei eBay (dev/shop-ebay.md, Teil Angebote): alles, was im Konto
läuft — auch im Seller Hub eingestellt —, mit der Zuordnung zum Artikel.

Filter-Chips führen zu dem, was zu tun ist: ohne Zuordnung, mit Vorschlag,
mehr bei eBay als im Lager (Überverkauf), Menge oder Preis weichen ab.
Zuordnen per Vorschlag (✓/✗) oder Artikelsuche in der Zeile; was es im
ERP noch nicht gibt, wird „Als Artikel angelegt“ — mit Bild und auf
Wunsch mit der eBay-Menge als Bestand.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `channelId` | Number | ja |  |  |
| `darfBearbeiten` | Boolean |  | `false` |  |
| `lastSync` | String |  | `''` | Letzter Abgleich (board.channel.listings_last_sync) |
| `startFilter` | String |  | `''` | Filter von außen (Kennzahl angeklickt): unlinked, suggested, oversell … |
| `startSuche` | String |  | `''` | Suche von außen: eBay-Artikelnummer aus der Prüfung |

**Events:** `geaendert`, `seite`

## src/features/shop/components/ebay-page.dialog.vue

Produktseite für eBay gestalten (dev/shop-ebay.md, Teil Seiten).

Links der Aufbau — Vorlage, Farbe, eBay-Titel, Kopf, Stichpunkte, Text,
technische Daten, Artikelmerkmale, Passform, Lieferumfang, Hinweise —,
rechts die Vorschau, so wie eBay sie zeigt (Rechner oder Telefon). Gerendert
wird im Backend (lib/ebay_page.php), dieselbe Stelle für Vorschau und
Speichern; die Vorschau folgt jeder Eingabe mit kurzer Verzögerung.

„Mit KI entwerfen“ füllt alle Inhalte aus Artikel, Shop-Angaben und dem
bestehenden eBay-Angebot; die Gestaltung bleibt. Der Benutzer prüft und
speichert — vorher geht nichts zu eBay. Zwei weitere Titelvorschläge
stehen als Chips unter dem Titel.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `partsId` | Number |  | `0` |  |
| `channelId` | Number |  | `0` |  |
| `aiReady` | Boolean |  | `false` |  |

**Events:** `update:modelValue`, `gespeichert`

## src/features/shop/components/ebay-review.card.vue

Ein eBay-Verkauf in der Prüfung (dev/shop-ebay.md): links der Käufer, wie
eBay ihn meldet, rechts die Kunden des Stamms, die es sein könnten — mit
Punkten und den Gründen (eBay-Name bekannt, E-Mail, Telefon, Name,
Straße, PLZ). Vorgewählt ist der Vorschlag des Abgleichs, sonst „neuer
Kunde“. Eine Entscheidung legt sofort die Rechnung an.

Tastatur, solange die Karte den Fokus hat: 1–5 Kandidat, N neuer Kunde,
Enter Rechnung erstellen, I zurückstellen. Die Ansicht springt danach
zur nächsten Karte.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `order` | Object | ja |  | Eintrag aus board.review: id, ebay_order_id, buyer, match, items, error |
| `busy` | Boolean |  | `false` |  |

**Events:** `entscheiden`, `zurueckstellen`, `zuordnen`

## src/features/shop/components/invoice-shop-status.card.vue

Bestell- und Lieferstatus einer Shop-Bestellung in der Rechnungsansicht
(dev/shop-bestellstatus.md). Komponente der Shop-Erweiterung: die
Faktura lädt sie nur, wenn die Erweiterung aktiv ist, und die Karte
erscheint nur, wenn die Rechnung aus einem Verkaufskanal stammt
(getShopOrderStatus liefert sonst null).

Recht: shop_order oder edit_shop_config — wie die Liste der Bestellungen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `arId` | [Number,String] |  | `null` | Rechnung (ar.id) |

## src/features/shop/components/kleinanzeigen-ad.dialog.vue

Die Anzeige eines Artikels für Kleinanzeigen (dev/shop-kleinanzeigen.md):
links der Inhalt (Titel, Text, Preis, Vorgaben, Bilder), rechts der Weg
zum Einstellen — Kleinanzeigen hat keine Schnittstelle, also Kopieren und
Einfügen mit so wenig Klicks wie möglich, dazu die Rückmeldung „ist online“.

Nach dem Einstellen zeigt der Dialog den Stand (online seit, Aufgaben) und
nimmt die Rückmeldungen entgegen: aktualisiert, aufgefrischt, reserviert,
gelöscht.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `partsId` | Number |  | `0` |  |
| `channelId` | Number |  | `0` |  |
| `aiReady` | Boolean |  | `false` | Anthropic-Schlüssel hinterlegt — sonst kein KI-Knopf |
| `automatic` | Boolean |  | `false` | Kleinanzeigen-Dienst stellt selbst ein (dev/shop-kleinanzeigen.md, Teil 2) |

**Events:** `update:modelValue`, `geaendert`, `verkaufen`

## src/features/shop/components/kleinanzeigen-sell.dialog.vue

Verkauf über Kleinanzeigen festhalten (dev/shop-kleinanzeigen.md): Menge,
erzielter Preis, Zahlart, Käufer (bestehender Kunde, neuer Kunde aus Name
und Kontakt, oder der Barverkaufskunde des Kanals) — mit Rechnung und
Lagerbuchung oder nur als Vermerk. Aus einer Anfrage heraus geöffnet,
ist der Absender als Käufer vorbelegt und die Anfrage gilt als gewonnen.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `channelId` | Number |  | `0` |  |
| `ad` | Object |  | `null` | Anzeige aus dem Board (parts_id, partnumber, title, price, onhand, unit) |
| `leadId` | Number |  | `0` | Anfrage, aus der der Verkauf entsteht |
| `buyerName` | String |  | `''` | Vorbelegter Käufername (Absender der Anfrage) |

**Events:** `update:modelValue`, `verkauft`

## src/features/shop/components/part-shop.card.vue

Shop-Angaben eines Artikels (parts_ext) und seine Verkaufskanäle
(parts_channel_shop) in der Artikelmaske — dev/shop-verkaufskanaele.md.

Die Artikelmaske des Kerns lädt diese Karte nur bei aktiver Shop-Erweiterung.
„Im Shop anbieten" heißt: in mindestens einem Kanal aktiv. Darunter werden
die Kanäle gewählt — solange es nur den HugoShop gibt, entfällt die Auswahl
— und je Kanal Aufschlag, Beschreibung und Langbeschreibung gepflegt.
Ausschalten schaltet alle Kanäle ab; Angaben und Aufschläge bleiben
erhalten (V5).

Der Kanalpreis wird hier nur als Vorschau gerechnet, mit Verkaufspreis und
Buchungsgruppe aus der Maske. Maßgeblich ist shop_channel_price() in der
Datenbank; die Rechnung hier folgt ihr Schritt für Schritt.

Bearbeiten (partsId gesetzt): lädt selbst und speichert Änderungen verzögert.
Neuanlage (partsId leer): „Im Shop anbieten" ist vorbelegt; die Karte
sammelt nur, die Maske ruft nach createPart saveFor(neueId) auf.
Als neu verwenden (templatePartsId): die Neuanlage zeigt die Shop-Angaben
der Vorlage; die Kanalbilder der Vorlage kopiert savePartShopData beim
Anlegen, weil sie je Artikel abgelegt sind.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `partsId` | [String,Number] |  | `null` | Artikel; leer bei der Neuanlage |
| `templatePartsId` | [String,Number] |  | `null` | Neuanlage aus einer Vorlage („Als neu verwenden“): deren Shop-Angaben vorbelegen |
| `suggestedLink` | String |  | `''` | Vorschlag für die Produktseite, solange keine eingetragen ist |
| `partnumber` | String |  | `''` | Artikelnummer bzw. die nächste freie — als Name der Produktseite nicht erlaubt |
| `sellprice` | [Number,String] |  | `0` | Verkaufspreis aus der Maske — Grundpreis der Preisvorschau |
| `buchungsgruppenId` | [Number,String] |  | `null` | Buchungsgruppe aus der Maske — bestimmt den Steuersatz der Vorschau |
| `description` | String |  | `''` | Beschreibung aus der Maske — Platzhalter für die Beschreibung im Kanal |
| `notes` | String |  | `''` | Langbeschreibung aus der Maske — Platzhalter für den Kanal |
| `partType` | String |  | `''` | Artikeltyp aus der Maske — Dienstleistungen gehen nicht an Marktplätze (V19) |
| `obsolete` | Boolean |  | `false` | „Veraltet“ aus der Maske — dann ist der Artikel in keinem Kanal verfügbar |

## src/features/shop/components/shop-channel-settings.vue

Einstellungen einer Instanz in der Kanalkarte (dev/shop-mehrere-kanaele.md,
Schritt 5): Adressen, Shop-Schlüssel, HugoCMS (samt seiner Freigaben, nur
lesend), PayPal und Mails eines HugoShops; Zugang, Richtlinien und
Bestellabruf eines eBay-Kanals. Die Felder stehen in
shopChannelSettingsConfig.js und werden wie im Reiter „Shop" über
shop-config-field dargestellt.

Gespeichert wird verzögert nach jeder Änderung (saveShopChannelSettings).
Geheimnisse: Systemadministratoren bekommen sie über getShopChannelSecrets
verdeckt in die Felder (Auge-Symbol zum Anzeigen). Für alle anderen bleibt
das Feld leer, der Platzhalter sagt, ob etwas hinterlegt ist, und nur ein
neu eingegebener Wert geht hinaus. Ein geleertes Feld behält den
gespeicherten Wert.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `channelId` | Number | ja |  |  |
| `type` | String | ja |  | Art: hugoshop, ebay oder kleinanzeigen |
| `settings` | Object |  | `() =&gt; ({` | settings des Kanals, wie getShopChannels sie liefert |
| `secretsSet` | Object |  | `() =&gt; ({` | Geheimnisse: Schlüssel -&gt; hinterlegt |
| `secrets` | Object |  | `() =&gt; ({` | Geheimnisse: Schlüssel -&gt; Wert (getShopChannelSecrets), nur für Systemadministratoren gefüllt |
| `secretsVisible` | Boolean |  | `false` | Systemadministrator: Geheimnisse stehen in den Feldern und bleiben nach dem Speichern stehen |
| `quellen` | Object |  | `() =&gt; ({` | Auswahllisten (Vorlagensätze) |
| `backendUrlVorschlag` | String |  | `''` | Adresse, unter der OpensourceERP gerade läuft, mit Shop-Zugang — für ein leeres backend_url |

**Events:** `kleinanzeigen-categories`

## src/features/shop/components/shop-channels.config.vue

Verkaufskanäle — eigene Ansicht im Shop-Menü (views/shop.channels.vue),
früher Teil der Firmenkonfiguration (Reiter Shop);
dev/shop-verkaufskanaele.md, Schritt 3.

Je Kanal die Vorgaben für alle Artikel ohne eigenen Aufschlag: Aufschlag
in Prozent oder als fester Betrag, Rundung des Bruttopreises auf ,99.

Die Kanäle liegen in sales_channel_shop, nicht in defaults_oserp. Die
Karte lädt und speichert deshalb selbst über die Shop-API, verzögert nach
jeder Änderung.

Mindestens ein Kanal bleibt eingeschaltet (V8) — solange es nur den
HugoShop gibt, ist er gesperrt. Ändert sich sein Preis, legt das Backend
den Auftrag an, alle Produktseiten neu zu schreiben (V9).

Mehrere Kanäle je Art (dev/shop-mehrere-kanaele.md, Schritt 5): Jede Karte
ist eine Instanz mit eigenem Namen und eigenen Einstellungen (Webseite,
Shop-Schlüssel, PayPal, eBay-Zugang …) im aufklappbaren Bereich
darunter (shop-channel-settings.vue). Unter den Karten lassen sich Kanäle
anlegen; löschen lässt sich ein abgeschalteter Kanal ohne Belege (M5).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `taxIncluded` | [Boolean,String,Number] |  | `null` | shop_tax_included aus einem Formular — gilt sofort, auch vor dem Speichern; null = der gespeicherte Wert aus getShopChannels |
| `mitUeberschrift` | Boolean |  | `true` | Überschrift „Verkaufskanäle" zeigen — in der eigenen Ansicht trägt sie die Seite |
| `fokus` | Number |  | `0` | Kanal, der nach dem Laden geöffnet und angesprungen wird (Kennzahlen der Übersicht) |

## src/features/shop/components/shop-countries.config.vue

Länder in der Firmenkonfiguration (Reiter Shop) — dev/shop-versand.md,
Schritt 3.

Länder stehen in den Adressen als Freitext („Deutschland", „DE",
„Brandenburg"). Versandkosten und Lieferländer brauchen ein eindeutiges
Land: Die Karte zeigt jeden vorkommenden Freitext mit der Zahl der
Adressen und dem zugeordneten Land. Was nicht zugeordnet ist, steht oben
und wird hier von Hand zugeordnet; gespeichert wird sofort.

Die Ländernamen kommen aus dem ISO-Code (Intl.DisplayNames) in der Sprache
des Benutzers, nicht aus der Datenbank.

## src/features/shop/components/shop-delivery-term.dialog.vue

Lieferbedingung direkt anlegen (2026-11-13).

Der Dialog steht an jeder Stelle des Shops, an der eine Lieferbedingung
gewählt wird: Shop-Karte des Artikels, Vorgaben der Verkaufskanäle und
Abschnitt „Lieferzeiten“. Er legt den Eintrag in der Stammliste
delivery_terms an, auf Wunsch gleich mit der Lieferzeit in Tagen
(createShopDeliveryTerm), und meldet ihn mit „created“ zurück — die
aufrufende Stelle nimmt ihn in ihre Auswahl auf und wählt ihn.

Mit der Eigenschaft „eintrag“ ändert er Bezeichnung und Text einer
vorhandenen Lieferbedingung (updateShopDeliveryTerm, Abschnitt
„Lieferzeiten“) und meldet sie mit „updated“ zurück; die Tage pflegt dort
die Liste. Auf ungültig setzen und Löschen bleiben in der
Firmenkonfiguration unter „Stammdaten-Listen“.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `eintrag` | Object |  | `null` | Vorhandene Lieferbedingung (id, description, description_long) = ändern; null = anlegen |

**Events:** `update:modelValue`, `created`, `updated`

## src/features/shop/components/shop-delivery-times.config.vue

Lieferzeiten: Tage je Lieferbedingung (Dropshipping und Lieferzeiten,
2026-11-13).

Die Lieferbedingungen sind die kivitendo-Stammliste delivery_terms — ihr
Text steht auf Produktseite, Warenkorb und Rechnung und wird in der
Firmenkonfiguration unter „Stammdaten-Listen“ gepflegt. Hier kommt je
Lieferbedingung die Lieferzeit in Tagen ab Bestellung dazu
(delivery_term_shop): sie steht in den Suchmaschinendaten der
Produktseiten.

Gespeichert wird je Zeile beim Verlassen eines Feldes
(saveShopDeliveryTime). Neue Lieferbedingungen legt der Dialog
shop-delivery-term.dialog.vue an. Recht: edit_shop_config.

## src/features/shop/components/shop-ebay-status.vue

Stand des eBay-Kanals in den Einstellungen (Reiter Shop, Gruppe „eBay“):
Verbindungstest, Bestellungen jetzt abrufen, letzter Abruf und die zuletzt
importierten Bestellungen. Früher src/core/views/config/tabs/
ebay-status.config.vue gegen /api/ebay/; jetzt der eBay-Kanal der
Shop-Erweiterung (dev/shop-verkaufskanaele.md, V15).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `channelId` | Number |  | `0` | eBay-Kanal (dev/shop-mehrere-kanaele.md); 0 = Standard-eBay-Kanal |

## src/features/shop/components/shop-key-value.editor.vue

Tabelle aus Bezeichnung und Wert für die JSON-Objekte der Shop-Angaben
(technische Daten, Eigenschaften, Downloads).

Arbeitet auf einer Liste von Paaren statt auf dem Objekt: so sind leere und
gleichnamige Zeilen während der Eingabe möglich. Zum Objekt wird die Liste
erst beim Speichern (part-shop.card.vue).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Array | ja |  | Liste aus { key, value } |
| `title` | String |  | `''` |  |
| `keyLabel` | String |  | `''` |  |
| `valueLabel` | String |  | `''` |  |
| `readonly` | Boolean |  | `false` |  |

**Events:** `update:modelValue`

## src/features/shop/components/shop-kleinanzeigen-status.vue

Stand des Kleinanzeigen-Kanals in der Kanalkarte (dev/shop-kleinanzeigen.md):
der Kleinanzeigen-Dienst (Headless-Browser) mit Sitzung und Abgleich,
der Weg zum Board, Anfragen holen, Feed-Adressen für Sync-Werkzeuge.

Anmeldung: Der Dienst meldet sich nie selbst an. Der Benutzer meldet
sich in seinem eigenen Browser bei Kleinanzeigen an und übergibt hier
die Anmelde-IDs (die Cookies der Seite, mindestens refresh_token). Die
Karte nimmt jede gängige Form an — JSON-Export einer Cookie-Erweiterung,
cookies.txt, „name=wert“-Zeilen oder die kopierte Tabelle der
Entwicklerwerkzeuge — und baut daraus die Liste für den Dienst.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `channelId` | Number | ja |  |  |

**Events:** `categories`

## src/features/shop/components/shop-nav-layout.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `ziele` | Array |  | `() =&gt; []` | Sprungziele in der Reihenfolge der Seite |

**Slots:** `default`, `kopf`

## src/features/shop/components/shop-order-status.chip.vue

Bestell- oder Lieferstatus einer Shop-Bestellung als Chip mit Auswahl
(dev/shop-bestellstatus.md). Ein Klick öffnet die Liste: „Automatisch“
mit dem abgeleiteten Wert oder einer der Werte von Hand. Gespeichert wird
beim Aufrufer — die Komponente meldet nur die Wahl (set, '' = automatisch).

item ist eine Zeile wie aus getShopOrders: &lt;kind&gt;_status, &lt;kind&gt;_auto,
&lt;kind&gt;_manual.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `kind` | String | ja |  | 'order' (Bestellstatus) oder 'delivery' (Lieferstatus) |
| `item` | Object | ja |  |  |
| `loading` | Boolean |  | `false` |  |
| `disabled` | Boolean |  | `false` |  |

**Events:** `set`

## src/features/shop/components/shop-part-media.vue

Medien eines Artikels (dev/shop-medienbibliothek.md): die Produktbilder und
Downloads, die der Artikel nennt — als Kacheln oder Liste mit Kontextmenü,
Hochladen (auch durch Ablegen) und Auswahl aus der Bibliothek. Die Dateien
liegen in der zentralen Medienbibliothek; hier erscheinen nur die des
Artikels. Die Namen hält die Artikelkarte (v-model: images als Liste,
downloads als Paare aus Anzeigename und Datei); gespeichert wird mit der
Karte.

    &lt;ShopPartMedia v-model:images="daten.images" v-model:downloads="daten.downloads"
                   :parts-id="partsId" :readonly="!darfBearbeiten" /&gt;

Umbenennen, Umwandeln und Löschen aus der Bibliothek wirken auf die
Bibliothek selbst (edit_shop_config); die Verweise aller Artikel folgen,
die eigene Liste wird sofort nachgezogen. Das erste Bild ist das
Vorschaubild in Suche, Warenkorb und Rechnung. Die Reihenfolge des
Artikels — so stehen Bilder und Downloads auf der Produktseite — ändern die
Pfeile an den Kacheln und das Kontextmenü.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `partsId` | [String,Number] |  | `null` | Artikel; null bei der Neuanlage (dann kein Löschen aus der Bibliothek mit Verweis) |
| `readonly` | Boolean |  | `false` | Nur ansehen |

## src/features/shop/components/shop-setup.dialog.vue

Einrichtung des Shops Schritt für Schritt (dev/shop-betrieb.md,
„Einrichtungsdialoge“): Webseite des Kundenportals wählen — ohne eine
eingeschaltete Webseite läuft zuerst die Einrichtung des Kundenportals —,
Verkaufskanal (HugoShop) wählen oder anlegen, Rechnungsstellung, Zahlung,
Versand, Adressen der Shopseiten mit Prüfung der Hugo-Konfiguration, Paket
installieren und Einrichtungsprüfung, Kanal einschalten.

Dieselben Felder wie in der Firmenkonfiguration (shopDefaultsConfig.js)
und der Kanalkarte (shopChannelSettingsConfig.js), dargestellt über
shop-config-field — dieselben Hilfetexte und dieselben Aktionen
(saveCrmDefaults, saveShopChannel, saveShopChannelSettings,
testShopHugoCms, installPortalUi, getShopStatus). Zum Neukonfigurieren mit
channel-id öffnen: die gespeicherten Werte sind vorbelegt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `channelId` | Number |  | `0` | Kanal zum Neukonfigurieren, 0 = wählen oder anlegen |

**Events:** `update:modelValue`, `done`, `cancel`

## src/features/shop/components/shop-shipping.config.vue

Versandarten, Länderzonen und Preise — dev/shop-versand.md, Schritt 4.
Eigene Ansicht im Shop-Menü (src/features/shop/views/shop.shipping.vue);
bis dahin stand die Karte in der Firmenkonfiguration (Reiter Shop).

Eine Versandart hat einen Anbieter (Lieferant, oder allgemein), einen
eigenen Versandartikel, den sie verwaltet (Nummer, Bezeichnung auf der
Rechnung, Buchungsgruppe für Erlöskonto und Steuer; immer eine
Dienstleistung, nie im Shop angeboten),
einen Rang (bei verschiedenen zugeordneten Versandarten gilt die
ranghöchste), Grenzen für Gewicht und Abmessungen und Preisstufen je
Kanal, Zone, Gewicht und Stückzahl.

Postleitzahlgebiete (dev/shop-versand.md, 2026-12-10): Eine Zone kann ein
Land auf Postleitzahlen begrenzen — je Land eine Liste von Anfangsstücken;
eingegebene Bereiche zerlegt die Maske (utils/zipcode-prefixes.js). Eine
Versandart mit Anbieter lässt sich allen seinen Artikeln auf einmal
zuordnen (Sammelzuweisung).

Gespeichert wird verzögert nach jeder Änderung, wie in den übrigen Karten.
Versandarten und Zonen liegen in eigenen Tabellen; die Karte lädt und
speichert deshalb selbst über die Shop-API.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `taxIncluded` | [Boolean,String,Number] |  | `null` | shop_tax_included aus einem Formular — Preise netto oder brutto wie parts.sellprice. null = der gespeicherte Wert aus getShopShipping. |
| `mitUeberschrift` | Boolean |  | `true` | Eigene Überschrift — in der eigenen Ansicht steht sie schon oben |

**Slots:** `nach-zonen`

## src/features/shop/views/shop.assortment.vue

Sortiment: Gruppen und Kategorien des Shops (dev/shop-sortiment.md).

Ein Artikel wählt seine Kategorie in der Artikelkarte aus dieser Liste, die
Gruppe gehört der Kategorie. Beim Vorlagensatz standard entsteht daraus die
Kategorieübersicht der Webseite: Gruppen in der Reihenfolge hier,
Kategorien ohne Gruppe unter „Sonstiges“, Topseller oben.

Lesen: shop_part_edit oder edit_shop_config; ändern nur mit
edit_shop_config, wie die API (backend/api/shop/assortment.php). Was sich
auf der Webseite ändert, stoßen Trigger an — die Ansicht muss nichts
veröffentlichen.

Jede Aktion ist ein Aufruf; die Antwort trägt die geschriebene Zeile, die
Liste wird lokal nachgeführt statt neu geladen.

## src/features/shop/views/shop.channels.vue

Verkaufskanäle: eigene Ansicht im Shop-Menü (dev/shop-mehrere-kanaele.md).

Je Kanal Preisvorgaben, Freigrenze, Lieferländer und — aufklappbar — die
Einstellungen der Instanz: Webseite, Shop-Schlüssel, PayPal, HugoCMS beim
HugoShop, Zugang und Richtlinien beim eBay-Kanal. Dazu Kanäle anlegen und
löschen. Die Karte selbst ist shop-channels.config.vue; bis hierher stand
sie in der Firmenkonfiguration (Reiter Shop).

Recht: edit_shop_config — wie die Kanal-API (getShopChannels und Co.).

## src/features/shop/views/shop.ebay.vue

eBay-Board (dev/shop-ebay.md): der Arbeitsplatz des Verkaufskanals eBay.

Prüfen     Verkäufe, deren Käufer nicht eindeutig ist — Kandidaten mit
           Gründen, eine Entscheidung legt die Rechnung an. Eindeutige
           rechnet der Abruf selbst ab.
Verkäufe   alle Bestellungen mit Zahlung, Rechnung und Versand; Versand
           melden schickt die Sendungsnummer an eBay.
Angebote   alles, was im eBay-Konto läuft, mit Zuordnung zum Artikel.
Im Kanal   von OSERP eingestellte und übernommene Artikel, Produktseiten,
           Vorschläge, was sich zu verkaufen lohnt.

„Mit eBay verbinden“ öffnet die Zustimmung bei eBay im Popup; der
Rücksprung (backend/webhook/ebay-oauth.php) meldet sich per postMessage.

Rechte: lesen mit shop_order, shop_part_edit oder edit_shop_config;
abrechnen mit shop_order oder edit_shop_config; Angebote und Seiten mit
shop_part_edit oder edit_shop_config; verbinden mit edit_shop_config.

## src/features/shop/views/shop.hub.vue

Übersicht der Shop-Erweiterung: was noch einzurichten ist, ein paar
Kennzahlen und die Wege zu den Einzelansichten.

Die Einrichtungsprüfung steht bewusst oben und nicht in den Einstellungen:
dort sieht man die einzelnen Felder, aber nicht, ob das Zusammenspiel
stimmt — ob es den Versandartikel wirklich gibt zum Beispiel.

## src/features/shop/views/shop.kleinanzeigen.vue

Kleinanzeigen-Board (dev/shop-kleinanzeigen.md): der Arbeitsplatz des
Verkaufskanals Kleinanzeigen.

Kleinanzeigen.de hat keine Schnittstelle. Das Board nimmt dem Benutzer
deshalb alles ab, was sich abnehmen lässt: Es schlägt vor, was sich zu
Geld machen lässt (gebundenes Kapital, das sich nicht bewegt), bereitet
jede Anzeige fertig vor, sagt, was online zu tun ist (Preis geändert,
ausverkauft, auffrischen), sammelt die Anfragen aus dem Postfach und
hält den Verkauf mit Rechnung und Lagerbuchung fest.

Rechte: lesen mit shop_order, shop_part_edit oder edit_shop_config;
anbieten und verkaufen mit shop_part_edit oder edit_shop_config.

## src/features/shop/views/shop.orders.vue

Bestellungen aus den Verkaufskanälen (HugoShop und eBay), mit Zahlungsstand,
Bestellstatus und Lieferstatus (dev/shop-bestellstatus.md). Beide Status
leitet die Datenbank ab (shop_order_state); ein Klick auf den Chip setzt
ihn von Hand oder gibt ihn an die Automatik zurück.

Der zweite Reiter zeigt die schwebenden PayPal-Zahlungen. Solange niemand
hinsieht, bleibt eine schwebende Zahlung offen stehen — das ist der Ort,
an dem jemand hinsieht.

## src/features/shop/views/shop.sales.vue

Verkaufte Artikel: welche Artikel über die Verkaufskanäle wie oft verkauft
wurden und was sie heute kosten.

Gezählt wird in der Datenbank (getShopSoldParts): Positionen der Rechnungen
aus den Verkaufskanälen und Verkäufe über Kleinanzeigen ohne Rechnung,
ohne stornierte Bestellungen und ohne Versandartikel. Der aktuelle Preis
ist der Bruttopreis in den Kanälen, in denen der Artikel heute angeboten
wird — unterscheiden sich die Kanäle, steht die Spanne da.

Recht: shop_order oder edit_shop_config — wie die Bestellungen.

## src/features/shop/views/shop.shipping.vue

Versandarten: eigene Ansicht im Shop-Menü (dev/shop-versand.md).

Länderzonen, Versandarten mit Anbieter, Versandartikel, Rang und Grenzen
sowie die Preisstufen je Kanal, Zone, Gewicht und Stückzahl; zwischen
Länderzonen und Versandarten die Lieferzeiten in Tagen je Lieferbedingung
(shop-delivery-times.config.vue). Die Karte
selbst ist shop-shipping.config.vue; bis hierher stand sie in der
Firmenkonfiguration (Reiter Shop). Ob die Preise brutto oder netto
gelten, liest sie aus getShopShipping.

Recht: edit_shop_config — wie die Versand-API (getShopShipping und Co.).

## src/features/shop/views/shop.withdrawals.vue

Eingegangene Widerrufe (§ 356a BGB).

Die Bridge schrieb sie in eine Logdatei; hier stehen sie in der Datenbank
und lassen sich als bearbeitet vormerken. Gelöscht wird nichts — ein
Vorgang, der nachweisbar sein muss, bleibt stehen.
