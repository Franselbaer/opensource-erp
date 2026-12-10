<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# Frontend: features-banking

17 Dateien, 3 mit Beschreibung (18 %).

| Datei | Beschreibung |
|---|---|
| [`booking-detail-dialog.component.vue`](#srcfeaturesbankingcomponentsbooking-detail-dialogcomponentvue) | – |
| [`booking-dialog.component.vue`](#srcfeaturesbankingcomponentsbooking-dialogcomponentvue) | – |
| [`chart-booking-dialog.component.vue`](#srcfeaturesbankingcomponentschart-booking-dialogcomponentvue) | – |
| [`fints-sync.component.vue`](#srcfeaturesbankingcomponentsfints-synccomponentvue) | Bankabruf über FinTS als wiederverwendbarer Baustein: Zugang einrichten, PIN abfragen (auf Wunsch verschlüsselt merken), |
| [`kasse.period-picker.component.vue`](#srcfeaturesbankingcomponentskasseperiod-pickercomponentvue) | Zeitraumauswahl der Kasse: Monat (Standard), Jahr oder Gesamt, dazu die |
| [`kasse.send-dialog.component.vue`](#srcfeaturesbankingcomponentskassesend-dialogcomponentvue) | – |
| [`recipient-autocomplete.component.vue`](#srcfeaturesbankingcomponentsrecipient-autocompletecomponentvue) | – |
| [`settlement-dialog.component.vue`](#srcfeaturesbankingcomponentssettlement-dialogcomponentvue) | – |
| [`split-lines.component.vue`](#srcfeaturesbankingcomponentssplit-linescomponentvue) | – |
| [`transaction-documents.component.vue`](#srcfeaturesbankingcomponentstransaction-documentscomponentvue) | – |
| [`tx-filter-bar.component.vue`](#srcfeaturesbankingcomponentstx-filter-barcomponentvue) | Filterleiste für Bankumsätze nach dem Vorbild der Umsatzliste im Banking: Suche (Name, Zweck, Betrag mit "&gt;500", |
| [`banking.hub.vue`](#srcfeaturesbankingviewsbankinghubvue) | – |
| [`banking.kasse.vue`](#srcfeaturesbankingviewsbankingkassevue) | – |
| [`banking.overview.vue`](#srcfeaturesbankingviewsbankingoverviewvue) | – |
| [`banking.reconciliation.vue`](#srcfeaturesbankingviewsbankingreconciliationvue) | – |
| [`banking.transactions.vue`](#srcfeaturesbankingviewsbankingtransactionsvue) | – |
| [`banking.transfers.vue`](#srcfeaturesbankingviewsbankingtransfersvue) | – |

## src/features/banking/components/booking-detail-dialog.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `mode` | String |  | `'bank'` |  |
| `bankTransactionId` | Number |  | `null` |  |
| `transId` | Number |  | `null` |  |
| `cashRegisterId` | Number |  | `null` |  |

**Events:** `update:modelValue`, `edit`, `unbook`, `delete`, `open-invoice`

## src/features/banking/components/booking-dialog.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `transaction` | Object | ja |  |  |
| `accountId` | Number | ja |  |  |

**Events:** `update:modelValue`, `done`, `ignore`, `settlement`, `createAp`, `bookChart`, `documents`

## src/features/banking/components/chart-booking-dialog.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `transaction` | Object |  | `null` |  |
| `edit` | Object |  | `null` | Bearbeiten einer vorhandenen Dialogbuchung: { gl_id, description, lines[{chart_id, accno, description, gross, tax_id, tax_rate}] } |

**Events:** `update:modelValue`, `done`

## src/features/banking/components/fints-sync.component.vue

Bankabruf über FinTS als wiederverwendbarer Baustein: Zugang einrichten, PIN abfragen (auf Wunsch verschlüsselt merken),
TAN eingeben oder Freigabe in der Banking-App abwarten. Die Seite, die ihn einbindet, zeigt nur ihre Knöpfe und ruft
openSync(account) bzw. openSetup(account) auf.

account: { id, name, iban, bank_code, fints_id, has_saved_pin } (Zeile aus bank_accounts mit den Angaben des Abrufs)
Events: synced({ bank_account_id, imported_count }), config-changed({ bank_account_id })
Nach außen: openSync(account), openSetup(account), loading

**Events:** `synced`, `config-changed`

## src/features/banking/components/kasse.period-picker.component.vue

Zeitraumauswahl der Kasse: Monat (Standard), Jahr oder Gesamt, dazu die
Blätterpfeile.

Als eigene Komponente, weil in der Kasse drei Listen denselben Zeitraum
brauchen — Kassenbuch, offene Ausgangs- und offene Eingangsrechnungen. Drei
handgeschriebene Kopien derselben Leiste hätten sich früher oder später
auseinanderentwickelt.

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `mode` | String | ja |  |  |
| `year` | Number | ja |  | 'month' \| 'year' \| 'all' |
| `month` | Number | ja |  |  |

**Events:** `update:mode`, `update:year`, `update:month`

## src/features/banking/components/kasse.send-dialog.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `registerId` | Number |  | `null` |  |
| `fromDate` | String |  | `undefined` |  |
| `toDate` | String |  | `undefined` |  |
| `periodLabel` | String |  | `''` |  |

**Events:** `update:modelValue`, `sent`, `download-package`

## src/features/banking/components/recipient-autocomplete.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Object |  | `null` |  |

**Events:** `update:modelValue`

## src/features/banking/components/settlement-dialog.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Boolean |  | `false` |  |
| `transaction` | Object |  | `null` |  |

**Events:** `update:modelValue`, `booked`

## src/features/banking/components/split-lines.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `modelValue` | Array | ja |  |  |
| `total` | Number |  | `0` |  |
| `items` | Array |  | `() =&gt; []` |  |
| `searchAccounts` | Function |  | `null` |  |
| `accountTitle` | Function |  | `a =&gt; (a ? '${a.accno` |  |
| `accountLabel` | String |  | `''` |  |
| `taxItems` | Array |  | `() =&gt; []` |  |
| `defaultTax` | Function |  | `() =&gt; null` |  |

**Events:** `update:modelValue`, `account-change`

## src/features/banking/components/transaction-documents.component.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `transactionId` | Number | ja |  |  |

**Events:** `changed`

## src/features/banking/components/tx-filter-bar.component.vue

Filterleiste für Bankumsätze nach dem Vorbild der Umsatzliste im Banking: Suche (Name, Zweck, Betrag mit "&gt;500",
"&lt;=50", "100-200") mit Suchhilfe und Rückmeldung, Zeitraum als Monat/Jahr/Gesamt mit Blätterpfeilen, dazu freie
Datumsfelder. Links ist Platz für die Statusauswahl der einbindenden Seite (Standard-Slot).

v-model:search (Suchtext), v-model:from, v-model:to (JJJJ-MM-TT, leer = offen)
Die Suche selbst führt die Seite aus (matchesTxSearch aus useTxSearch.js).

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `search` | String |  | `''` |  |
| `from` | String |  | `''` |  |
| `to` | String |  | `''` |  |

**Events:** `update:search`, `update:from`, `update:to`

**Slots:** `default`

## src/features/banking/views/banking.hub.vue

## src/features/banking/views/banking.kasse.vue

## src/features/banking/views/banking.overview.vue

## src/features/banking/views/banking.reconciliation.vue

## src/features/banking/views/banking.transactions.vue

| Prop | Typ | Pflicht | Standard | Beschreibung |
|---|---|:-:|---|---|
| `id` | [Number,String] | ja |  |  |

## src/features/banking/views/banking.transfers.vue
