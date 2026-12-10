<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: core-components

40 Dateien, 23 mit Beschreibung (57 %).

| Datei | Beschreibung |
|---|---|
| [`ai-model-button.vue`](#srccorecomponentsai-model-buttonvue) | Wiederverwendbare Modellwahl für einen KI-Assistenten. |
| [`chat.panel.vue`](#srccorecomponentschatchatpanelvue) | Mitarbeiter-Chat: links die Unterhaltungen, rechts der Verlauf. |
| [`cars.view.vue`](#srccorecomponentscrmviewcarsviewvue) | – |
| [`contact.view.vue`](#srccorecomponentscrmviewcontactviewvue) | – |
| [`crm.view.vue`](#srccorecomponentscrmviewcrmviewvue) | – |
| [`cvdetails.view.vue`](#srccorecomponentscrmviewcvdetailsviewvue) | – |
| [`info.status.view.vue`](#srccorecomponentscrmviewinfostatusviewvue) | – |
| [`occurrence.sent.component.vue`](#srccorecomponentscrmviewoccurrencesentcomponentvue) | Versand-Kurzfassung eines Belegs für die Spalte „Status“ der Belegkarte: |
| [`occurrence.view.vue`](#srccorecomponentscrmviewoccurrenceviewvue) | – |
| [`sales.view.vue`](#srccorecomponentscrmviewsalesviewvue) | – |
| [`cv-image-picker.dialog.vue`](#srccorecomponentscv-image-pickerdialogvue) | Bilder aus der Dateiablage eines Kunden oder Lieferanten auswählen (dieselbe |
| [`directory-picker.dialog.vue`](#srccorecomponentsdirectory-pickerdialogvue) | Auswahl eines Verzeichnisses oder einer Datei auf dem Server. |
| [`form.view.vue`](#srccorecomponentsformviewformviewvue) | – |
| [`html.editor.component.vue`](#srccorecomponentshtmleditorcomponentvue) | – |
| [`help-panel.vue`](#srccorecomponentslayouthelp-panelvue) | Hilfsanzeige: schmale, hohe Leiste am rechten Rand mit der Langfassung |
| [`page-header.vue`](#srccorecomponentslayoutpage-headervue) | Seitenkopf: optionaler Rückweg, Titel, Untertitel, Status neben dem Titel |
| [`section-card.vue`](#srccorecomponentslayoutsection-cardvue) | Abschnittskarte: Kopf mit Symbol, Titel und Aktionen, darunter der Inhalt. |
| [`service-contract-card.vue`](#srccorecomponentslicenseservice-contract-cardvue) | Karte „Servicevertrag" in der Firmenkonfiguration (Reiter Features): |
| [`service-contract-login-dialog.vue`](#srccorecomponentslicenseservice-contract-login-dialogvue) | Hinweis nach dem Anmelden: „Für diese Funktionen ist ein Servicevertrag |
| [`service-contract-notice.vue`](#srccorecomponentslicenseservice-contract-noticevue) | Balken „Für diese Funktion ist ein Servicevertrag nötig" — steht oben in |
| [`markdown-import.dialog.vue`](#srccorecomponentsmarkdown-importdialogvue) | Markdown übernehmen: Text, der schon in Markdown formatiert ist (etwa aus |
| [`responsive.menus.vue`](#srccorecomponentsmenusresponsivemenusvue) | – |
| [`error.view.vue`](#srccorecomponentsmessageserrorviewvue) | – |
| [`messages.view.vue`](#srccorecomponentsmessagesmessagesviewvue) | – |
| [`global-search.component.vue`](#srccorecomponentsnavbarglobal-searchcomponentvue) | – |
| [`info-bar.component.vue`](#srccorecomponentsnavbarinfo-barcomponentvue) | – |
| [`navbar.view.vue`](#srccorecomponentsnavbarnavbarviewvue) | – |
| [`password-field.vue`](#srccorecomponentspassword-fieldvue) | Passwortfeld mit Auge zum Sichtbarmachen. |
| [`path-field.vue`](#srccorecomponentspath-fieldvue) | Textfeld für einen Pfad, mit Ordner-Symbol zum Durchblättern des Servers. |
| [`phone-action-bar.vue`](#srccorecomponentsphone-action-barvue) | – |
| [`phone-config-dialog.vue`](#srccorecomponentsphone-config-dialogvue) | – |
| [`postal.dialog.component.vue`](#srccorecomponentspostalpostaldialogcomponentvue) | Postversand (Hybridbrief) für ein Dokument — Brief oder Beleg. |
| [`einrichtung-dialog.vue`](#srccorecomponentssetupeinrichtung-dialogvue) | Rahmen für die Einrichtungsdialoge (Kundenportal, Shop): ein Dialog mit |
| [`sms-chat.vue`](#srccorecomponentssmssms-chatvue) | SMS-Verlauf mit Eingabezeile – gemeinsam für Kontakt → SMS (eine Rufnummer) |
| [`source.dialog.vue`](#srccorecomponentssourcedialogvue) | Quelltext bearbeiten: den Inhalt des visuellen Editors in CodeMirror |
| [`telegram-chat.vue`](#srccorecomponentstelegramtelegram-chatvue) | Telegram-Kundenchat mit Eingabezeile – gemeinsam für Kontakt → Telegram (ein |
| [`theme-palette-picker.vue`](#srccorecomponentsthemetheme-palette-pickervue) | Farbschema wählen: ein Farbfeld je Palette (src/core/theme/palettes.js). |
| [`toast-stack.vue`](#srccorecomponentstoast-stackvue) | Zeigt die Einblendungen aus core/utils/toasts.js oben rechts an, mehrere |
| [`voice-input-button.vue`](#srccorecomponentsvoice-input-buttonvue) | Wiederverwendbarer Mikrofon-Button für Spracheingabe. |
| [`whatsapp-forward.dialog.vue`](#srccorecomponentswhatsapp-forwarddialogvue) | WhatsApp-Nachricht weiterleiten: Empfänger suchen (bestehende Chats, Kunden, |

## src/core/components/ai-model-button.vue

Wiederverwendbare Modellwahl für einen KI-Assistenten.

Steht am Prompt und schaltet das Modell nur für die Sitzung des Benutzers
um — die dauerhafte Einstellung je Mandant steht in den Firmeneinstellungen
unter "KI und Gesundheit". Die Wahl liegt im ai-model-Store und reist als
Parameter `ai_model` mit dem Aufruf mit.

Beispiel:
    &lt;AiModelButton assistant="car_chat" /&gt;

Der aufrufende Kontext schickt den Wert selbst mit:
    const aiModels = aiModelStore()
    axios.post('/api/lxcars/', {
        action: 'sendCarChatMessage',
        ai_model: aiModels.requestModel('car_chat'),
        ...
    })

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `assistant` | String | ja |  | Kennung des Assistenten aus AI_ASSISTANTS |
| `size` | String |  | `'small'` |  |

## src/core/components/chat/chat.panel.vue

Mitarbeiter-Chat: links die Unterhaltungen, rechts der Verlauf.
    Oeffnet sich nur auf Klick — eine eingehende Nachricht wird stattdessen
    oben eingeblendet (siehe notifyIncoming in useChat.js).
    Der Bubble-Stil ist bewusst der vertraute Messenger-Look, die Farben
    sind aber die des Projekts (Blau wie im Favicon) — der interne Chat
    darf nicht mit dem WhatsApp-Modul (whatsapp.view.vue, gruen) und nicht
    mit Weroni (violett) verwechselt werden.

## src/core/components/crmview/cars.view.vue

## src/core/components/crmview/contact.view.vue

## src/core/components/crmview/crm.view.vue

## src/core/components/crmview/cvdetails.view.vue

**Events:** `tab-change`

## src/core/components/crmview/info.status.view.vue

## src/core/components/crmview/occurrence.sent.component.vue

Versand-Kurzfassung eines Belegs für die Spalte „Status“ der Belegkarte:
je Kanal (E-Mail, WhatsApp, SMS, Post, DHL, Druck) ein Symbol, Einzelheiten
(wann zuletzt, wie oft, an wen, Zustellstatus) im Tooltip. Die Daten kommen
mit getCV (SQL-Funktion record_sent_summary), neuester Kanal zuerst.
Mit show-unsent steht bei einem Beleg ohne Versand ein blasses Uhr-Symbol.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `sent` | Array |  | `() =&gt; []` | sent aus getCV: [{channel, count, sent_at, status, recipient}] |
| `showUnsent` | Boolean |  | `false` | Symbol „noch nicht versendet“ zeigen, wenn es keinen Versand gibt |

## src/core/components/crmview/occurrence.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `searchText` | String |  | `''` | Volltextfilter aus der uebergeordneten "Vorgaenge"-Kopfzeile |

## src/core/components/crmview/sales.view.vue

## src/core/components/cv-image-picker.dialog.vue

Bilder aus der Dateiablage eines Kunden oder Lieferanten auswählen (dieselbe
Ablage wie der Reiter „Dateien“ in der Kundenmaske). Ordner per Klick
öffnen, Bilder per Klick markieren (mehrere möglich), Doppelklick fügt ein
einzelnes Bild sofort ein. Liefert die gewählten Bilder als File-Objekte.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `folder` | Object | ja |  | { cv_id, src } — src 'C' Kunde, 'V' Lieferant |

**Events:** `update:modelValue`, `select`

## src/core/components/directory-picker.dialog.vue

Auswahl eines Verzeichnisses oder einer Datei auf dem Server.

Der Browser kann kein Serververzeichnis auswählen — seine Dateiauswahl
meint immer den Rechner des Benutzers. Deshalb listet das Backend auf
(`browseDirectories`), und dieser Dialog navigiert darin. Sichtbar ist nur,
was unterhalb einer freigegebenen Wurzel liegt.

Wird über `path-field.vue` benutzt; direkt eingebunden geht auch:
    &lt;DirectoryPickerDialog v-model="offen" pick="dir" :start="wert" purpose="…" @select="…" /&gt;

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `pick` | String |  | `'dir'` | 'dir' wählt ein Verzeichnis, 'file' eine Datei darin |
| `purpose` | String |  | `''` | Wofür gewählt wird (Beschriftung des Feldes) — steht dann als Titel; leer = allgemeiner Titel |
| `start` | String |  | `''` | Pfad, bei dem der Dialog öffnet |

**Events:** `select`

## src/core/components/formview/form.view.vue

## src/core/components/html.editor.component.vue

**Slots:** `toolbar-end`

## src/core/components/layout/help-panel.vue

Hilfsanzeige: schmale, hohe Leiste am rechten Rand mit der Langfassung
eines Hilfetexts. Nicht modal — sie schiebt den Inhalt zur Seite, statt
ihn zu verdecken, und lässt sich weiter bedienen. Geöffnet wird sie über
useHelpPanel().zeigen(titel, text); ein weiterer Aufruf tauscht den
Inhalt aus. Einmal je Ansicht einbinden, die lange Hilfen anbietet.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `breite` | Number |  | `340` | Breite in Pixeln — schmal, damit die Leiste möglichst wenig verdrängt |

## src/core/components/layout/page-header.vue

Seitenkopf: optionaler Rückweg, Titel, Untertitel, Status neben dem Titel
und rechts die Aktionen (Umschalter, Knöpfe).

Eine Zeile, die auf jeder Seite gleich aufgebaut ist, damit sich der
Anwender nicht an jeder Maske neu orientieren muss. Bricht auf schmalen
Geräten um: Aktionen rutschen unter den Titel.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `title` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `backTo` | Object |  | `null` |  |
| `backLabel` | String |  | `''` |  |

**Slots:** `actions`, `default`, `subtitle`, `title`

## src/core/components/layout/section-card.vue

Abschnittskarte: Kopf mit Symbol, Titel und Aktionen, darunter der Inhalt.

Ersetzt das in vielen Views kopierte Muster
  &lt;v-card variant="outlined"&gt;&lt;v-card-title class="bg-grey-lighten-4"&gt;…
und bringt die Feld-Konventionen des Projekts (outlined, compact,
hide-details auto) per v-defaults-provider mit — nur für ihren Inhalt,
nicht global. Explizite Props am Feld gewinnen weiterhin.

quiet: ruhige Darstellung ohne Kopffläche, für Lesebreite und den
einfachen Modus. Kann auch von einer Elternansicht per
provide('sectionQuiet', ref) für alle Karten darunter gesetzt werden.
plain: Inhalt ohne Innenabstand (Tabellen, Listen).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `title` | String |  | `''` |  |
| `subtitle` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `quiet` | Boolean |  | `false` |  |
| `plain` | Boolean |  | `false` |  |

**Slots:** `actions`, `default`, `title`

## src/core/components/license/service-contract-card.vue

Karte „Servicevertrag" in der Firmenkonfiguration (Reiter Features):
Lizenzschlüssel eintragen oder entfernen und sehen, für wen und bis wann
er gilt und wie es um die Funktionen des Servicevertrags steht
(Testzeitraum, enthalten, Servicevertrag nötig).

Der Server prüft den Schlüssel beim Speichern und lehnt einen ungültigen
ab (saveServiceLicense); der bisherige bleibt dann stehen.

## src/core/components/license/service-contract-login-dialog.vue

Hinweis nach dem Anmelden: „Für diese Funktionen ist ein Servicevertrag
nötig" — für jede eingeschaltete Funktion des Servicevertrags, deren
Testzeitraum vorbei ist und für die kein gültiger Lizenzschlüssel
eingetragen ist (Stand: serviceLicense.store.js).

Erscheint einmal je Anmeldung und, wer angemeldet bleibt, einmal am Tag.
Die Funktionen laufen weiter. Einmal in App.vue eingebunden.

## src/core/components/license/service-contract-notice.vue

Balken „Für diese Funktion ist ein Servicevertrag nötig" — steht oben in
einer Funktion, die zum Servicevertrag gehört (Werkstattplaner,
Kundenportal), solange kein gültiger Lizenzschlüssel eingetragen und der
Testzeitraum vorbei ist. Die Funktion läuft weiter. Im Testzeitraum, mit
gültigem Schlüssel und in der Schonfrist nach Vertragsende zeigt der
Baustein nichts.

Stand: serviceLicense.store.js (geprüft auf dem Server).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `feature` | String | ja |  |  |

## src/core/components/markdown-import.dialog.vue

Markdown übernehmen: Text, der schon in Markdown formatiert ist (etwa aus
einer Produktbeschreibung des Herstellers, einer KI-Antwort oder einer
Hugo-Seite), in HTML für den visuellen Editor wandeln.

Der Dialog meldet den Text zurück; was damit geschieht, entscheidet der
Aufrufer: „Einfügen“ setzt ihn an die Cursorposition, „Ersetzen“ tauscht
den ganzen Text aus. Geliefert wird HTML (format 'html') oder das
Markdown selbst (format 'markdown', für einen Editor im Markdown-Modus).
Die Vorschau zeigt das Ergebnis so, wie es der Editor anzeigen wird.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `format` | String |  | `'html'` | Was der Aufrufer bekommt: 'html' oder das Markdown selbst |

**Events:** `update:modelValue`, `insert`, `replace`

## src/core/components/menus/responsive.menus.vue

## src/core/components/messages/error.view.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `message` | String |  | `''` |  |
| `type` | String |  | `'warning'` |  |

**Events:** `clear`

## src/core/components/messages/messages.view.vue

## src/core/components/navbar/global-search.component.vue

## src/core/components/navbar/info-bar.component.vue

## src/core/components/navbar/navbar.view.vue

## src/core/components/password-field.vue

Passwortfeld mit Auge zum Sichtbarmachen.

Ersetzt ein `&lt;v-text-field type="password"&gt;` eins zu eins: Alle Attribute
(label, hint, rules, density, variant …) und alle Slots werden an das
Textfeld durchgereicht. Im sichtbaren Zustand steht der Wert im Klartext
und laesst sich markieren und kopieren.

Beispiel:
    &lt;PasswordField v-model="daten.api_key" :label="t('...')" density="compact" /&gt;

Das Auge sitzt rechts im Feld. Wer den Platz dort selbst braucht, kann
#append-inner weiter benutzen — der eigene Inhalt steht dann links neben
dem Auge.

Der Sichtbar-Zustand laesst sich von aussen steuern, etwa um einen frisch
erzeugten Schluessel gleich anzuzeigen:
    &lt;PasswordField v-model="wert" v-model:visible="sichtbar" /&gt;

**Slots:** `append-inner`, `default`

## src/core/components/path-field.vue

Textfeld für einen Pfad, mit Ordner-Symbol zum Durchblättern des Servers.

Ersetzt ein `&lt;v-text-field&gt;` eins zu eins: Alle Attribute und Slots gehen
an das Textfeld. Das Feld bleibt frei beschreibbar — das Symbol ist eine
Hilfe, keine Pflicht. Was der Dialog zeigt, begrenzt das Backend
(`backend/api/lib/directory_browser.php`).

Beispiel — Verzeichnis aus der settings.ini:
    &lt;PathField v-model="wert" :label="…" /&gt;

Beispiel — Datei (Logdatei, Programm):
    &lt;PathField v-model="wert" pick="file" :label="…" /&gt;

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `pick` | String |  | `'dir'` | 'dir' wählt ein Verzeichnis, 'file' eine Datei |

**Slots:** `append-inner`, `default`

## src/core/components/phone-action-bar.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `phone` | String | ja |  |  |
| `name` | String |  | `''` |  |
| `showWhatsapp` | Boolean |  | `true` |  |
| `showNumber` | Boolean |  | `true` |  |
| `whatsappTab` | Boolean |  | `false` |  |
| `showSms` | Boolean |  | `true` |  |
| `smsTab` | Boolean |  | `false` | true: Elternansicht öffnet ihren SMS-Reiter (Ereignis sms), sonst Kontakt → SMS |

**Events:** `whatsapp`, `sms`

## src/core/components/phone-config-dialog.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `phone` | String |  | `''` |  |
| `name` | String |  | `''` |  |

**Events:** `update:modelValue`

## src/core/components/postal/postal.dialog.component.vue

Postversand (Hybridbrief) für ein Dokument — Brief oder Beleg.

Beim Öffnen wird das PDF im Backend erzeugt (preparePostal): daraus kommen
Seitenzahl, Empfängeradresse, Inland/Ausland und beim LetterXpress-Konto
der Preis. Der Benutzer sieht, was es kostet, bevor er einliefert.
Bisherige Einlieferungen stehen mit Status, Sendungsverfolgung und
Versandexemplar darunter.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `recordType` | String | ja |  | Belegart: letter, invoice, order, quotation, delivery_order … |
| `recordId` | [Number,String] |  | `null` |  |

**Events:** `update:modelValue`, `sent`, `changed`

## src/core/components/setup/einrichtung-dialog.vue

Rahmen für die Einrichtungsdialoge (Kundenportal, Shop): ein Dialog mit
Schrittleiste, je Schritt ein Slot mit Erklärung und Feldern, unten
„Zurück“ und „Weiter“ bzw. „Fertig“. Der Inhalt entscheidet, ob es
weitergeht (next-disabled) und erledigt beim Weitergehen das Speichern
(Ereignis next). Zurück geht immer, vorwärts nur Schritt für Schritt —
so wird kein Schritt übersprungen, der etwas prüft.

Texte des Rahmens: setupWizard.* in src/core/views/config/locales.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `title` | String |  | `''` |  |
| `icon` | String |  | `''` |  |
| `steps` | Array | ja |  | [{ key, title }] — title schon übersetzt |
| `step` | Number |  | `1` | Aktueller Schritt, 1-basiert (v-model:step) |
| `nextDisabled` | Boolean |  | `false` |  |
| `nextLoading` | Boolean |  | `false` |  |
| `nextLabel` | String |  | `''` | Eigene Beschriftung für „Weiter“/„Fertig“, leer = Vorgabe |
| `hideNext` | Boolean |  | `false` |  |
| `hideBack` | Boolean |  | `false` |  |
| `busy` | Boolean |  | `false` | Etwas läuft (Speichern, Prüfen): Zurück und Weiter gesperrt |

**Events:** `update:modelValue`, `update:step`, `next`, `back`, `finish`, `close`

**Slots:** `default`, `footer-extra`

## src/core/components/sms/sms-chat.vue

SMS-Verlauf mit Eingabezeile – gemeinsam für Kontakt → SMS (eine Rufnummer)
und den Reiter SMS in der Kundenmaske (alle Nummern des Kunden).

- Text frei änderbar; Zähler zeigt Zeichen, SMS-Teile und Kosten. Typografische
  Zeichen („“ – …) machen eine SMS dreimal so teuer – ein Klick ersetzt sie.
- Datei anhängen (Upload oder aus der Kundenablage): geht als Link mit; {link}
  im Text bestimmt die Stelle, sonst steht er am Ende.
- Ausweich-SMS (statt einer nicht zustellbaren WhatsApp) sind markiert,
  der Grund steht im Tooltip. Abgerufene Links zeigen „geöffnet“.
- Live: neue SMS, Zustellberichte und Ausweich-SMS laden den Verlauf nach.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `phone` | String |  | `''` | Zielnummer für neue SMS |
| `phones` | Array |  | `() =&gt; []` | Weitere Nummern, deren Verlauf mit angezeigt wird (Kundenmaske) |
| `customerId` | [Number,String] |  | `null` |  |
| `src` | String |  | `'C'` |  |
| `height` | String |  | `'480px'` |  |
| `initialText` | String |  | `''` | Vorbelegter Text (z. B. aus „Neue SMS“) |
| `historyByCustomer` | Boolean |  | `true` | Verlauf über alle SMS des Kunden (Reiter) statt nur dieser Nummer (Seite Kontakt → SMS) |

**Events:** `sent`

## src/core/components/source.dialog.vue

Quelltext bearbeiten: den Inhalt des visuellen Editors in CodeMirror
(Zeilennummern, Hervorhebung, Suchen/Ersetzen, Falten) ändern und
zurückgeben, wie der Quelltext-Modus in HugoCMS. Die Sprache folgt dem
Speicherformat des Editors: Markdown oder HTML.

Der Dialog arbeitet auf einer Kopie: „Übernehmen“ meldet den geänderten
Quelltext an den Aufrufer, „Abbrechen“ verwirft alles. HTML wird beim
Öffnen lesbar eingerückt, Markdown bleibt, wie es ist. Was der visuelle
Editor nicht kennt, fällt beim Zurücklesen weg — das sieht man sofort.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `source` | String |  | `''` | Inhalt des visuellen Editors im Speicherformat |
| `language` | String |  | `'markdown'` | Sprache des Quelltextes: 'markdown' oder 'html' |

**Events:** `update:modelValue`, `apply`

## src/core/components/telegram/telegram-chat.vue

Telegram-Kundenchat mit Eingabezeile – gemeinsam für Kontakt → Telegram (ein
Chat) und den Reiter Telegram in der Kundenmaske (verknüpfter Chat des Kunden).

- Fotos der Kunden erscheinen als Vorschau, Dateien und Sprachnachrichten
  lassen sich öffnen; Sprachnachrichten zeigen das Transkript.
- Antworten mit Datei (Upload oder aus der Kundenablage): Bilder gehen als
  Foto, alles andere als Dokument – direkt in Telegram, kein Link.
- Live: neue Nachrichten laden den Verlauf nach.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `chatId` | String |  | `''` | Telegram-Chat (Kontakt → Telegram); sonst der verknüpfte Chat des Kunden |
| `customerId` | [Number,String] |  | `null` |  |
| `src` | String |  | `'C'` |  |
| `height` | String |  | `'480px'` |  |

**Events:** `sent`

## src/core/components/theme/theme-palette-picker.vue

Farbschema wählen: ein Farbfeld je Palette (src/core/theme/palettes.js).
Benutzt in der Benutzerkonfiguration (mit „Firmenstandard“) und in der
Firmenkonfiguration (ohne). v-model ist der Palettenschlüssel, '' steht
für „Firmenstandard“.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | String |  | `''` |  |
| `companyPalette` | String |  | `null` | Palette der Firma: wenn gesetzt, steht „Firmenstandard“ als erste Wahl da |

**Events:** `update:modelValue`

## src/core/components/toast-stack.vue

Zeigt die Einblendungen aus core/utils/toasts.js oben rechts an, mehrere
untereinander. Unabhängig von SweetAlert2, damit ein offener Dialog stehen
bleibt, wenn eine Meldung eintrifft.

Die Anzeigedauer misst der Fortschrittsbalken selbst: seine CSS-Animation
läuft so lange wie der Timer, an ihrem Ende verschwindet die Einblendung.
Steht die Maus darauf, hält die Animation an — und damit auch der Timer.

## src/core/components/voice-input-button.vue

Wiederverwendbarer Mikrofon-Button für Spracheingabe.

Nimmt über das Mikrofon auf, schickt das Audio an den lokalen Whisper-Dienst
und gibt den erkannten Text per Event `@transcript` zurück. Der aufrufende
Kontext entscheidet, was mit dem Text passiert (ins Feld schreiben, anhängen …).

Beispiel:
    &lt;VoiceInputButton @transcript="text =&gt; meinFeld += text" /&gt;

Ein Klick startet die Aufnahme (Button wird rot), der nächste Klick beendet
sie und transkribiert (Spinner). Push-to-talk ist bewusst nicht nötig — für
Kollegen, die schlecht tippen, ist Klick/Klick am robustesten.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `size` | String |  | `'small'` |  |
| `density` | String |  | `'comfortable'` |  |
| `color` | String |  | `'primary'` |  |
| `lang` | String |  | `'de'` |  |

**Events:** `transcript`

## src/core/components/whatsapp-forward.dialog.vue

WhatsApp-Nachricht weiterleiten: Empfänger suchen (bestehende Chats, Kunden,
Lieferanten oder freie Rufnummer), auswählen, senden.

Gemeinsam für die WhatsApp-Ansicht und den WhatsApp-Tab bei Kunde/Lieferant.
Das Senden selbst macht das Backend (forwardWhatsAppMessage), hier wird keine
Datei durch den Browser geschleust.
