<!-- GENERIERT von tools/gen-docs.mjs — nicht von Hand ändern. Änderungen gehören in die Kommentare des Quelltexts. -->

# API-Modul lib

Gemeinsame Hilfsfunktionen für mehrere Module, nicht direkt aufrufbar

Endpunkt: `POST /api/lib/` mit JSON-Körper `{"action": "<Aktion>", …Parameter}`. Alle Aktionen außer den öffentlichen (`login`, `restoreSession`, `getClients`, `logout`) verlangen eine angemeldete Sitzung. Antworten haben die Form `{"success": true|false, "text": "…", "payload": …}`.

83 Funktionen: 83 Aktionen (79 beschrieben).

## Aktionen

| Aktion | Beschreibung |
|---|---|
| [`aiAssertExternalEnabled`](#aiassertexternalenabled) | Bricht ab, wenn externe KI abgeschaltet ist |
| [`aiAssistants`](#aiassistants) | Registry der KI-Assistenten: Konfigurationsschlüssel und Vorgabemodell |
| [`aiExternalConfigKey`](#aiexternalconfigkey) | Schlüssel des zentralen Schalters für externe KI (Cloud) |
| [`aiExternalEnabled`](#aiexternalenabled) | Ist externe KI (Anthropic-Cloud) für diesen Mandanten freigegeben? |
| [`aiModelChoices`](#aimodelchoices) | Auswählbare Modelle |
| [`aiModelConfigKey`](#aimodelconfigkey) | Liefert den defaults_oserp-Schlüssel eines Assistenten |
| [`aiResponseText`](#airesponsetext) | Liefert den Antworttext einer Messages-API-Antwort |
| [`ausgangsrechnungArchivieren`](#ausgangsrechnungarchivieren) | Ausgangsrechnung archivieren. |
| [`backgroundPhpCli`](#backgroundphpcli) | Sucht das PHP für die Kommandozeile |
| [`backgroundStartPhp`](#backgroundstartphp) | Startet ein PHP-Skript als eigenen Prozess und kehrt sofort zurück |
| [`belegAblageEintragen`](#belegablageeintragen) | Ablage abschliessen: Pfad eintragen und die Aufbewahrungsfrist setzen. |
| [`belegAufbewahrungBis`](#belegaufbewahrungbis) | Ende der Aufbewahrungsfrist für einen heute abgelegten Beleg. |
| [`belegProtokoll`](#belegprotokoll) | Zugriff auf einen Beleg protokollieren. |
| [`belegSchreiben`](#belegschreiben) | Belegdatei schreiben und gegen Überschreiben sperren. |
| [`belegsucheBedingungen`](#belegsuchebedingungen) | Baut FROM/WHERE-Teil und Parameter der Belegsuche. |
| [`belegsucheKonfig`](#belegsuchekonfig) | Konfiguration je Belegart (Tab der Suche). |
| [`browseDirectories`](#browsedirectories) | Listet die Verzeichnisse (und auf Wunsch Dateien) eines Verzeichnisses |
| [`browseRelativePath`](#browserelativepath) | Der Pfad relativ zu seiner Wurzel, oder null wenn er die Wurzel selbst ist |
| [`browseResolvePath`](#browseresolvepath) | Löst einen angefragten Pfad auf und prüft ihn gegen die Wurzeln |
| [`browseRootDirs`](#browserootdirs) | Die Einstiegspunkte des Auswahldialogs |
| [`extensionConflicts`](#extensionconflicts) | Liefert je Erweiterung die Erweiterungen, mit denen sie nicht gleichzeitig aktiv sein darf |
| [`extensionSourceTables`](#extensionsourcetables) | Prüft welche der beiden Herkunftstabellen in dieser Datenbank vorhanden sind |
| [`extensionsSelectSql`](#extensionsselectsql) | Liefert den SQL-Ausdruck, der die aktiven Erweiterungen liest |
| [`findExtensionConflict`](#findextensionconflict) | Sucht in einer Menge von Erweiterungen das erste Paar, das sich gegenseitig ausschliesst |
| [`getActiveExtensions`](#getactiveextensions) | Liefert die Namen aller aktiven Erweiterungen |
| [`hasExtensionsTable`](#hasextensionstable) | Prüft ob die Tabelle extensions_oserp in dieser Datenbank vorhanden ist |
| [`isExtensionActive`](#isextensionactive) | Prüft ob eine bestimmte Erweiterung aktiv ist |
| [`isValidDbName`](#isvaliddbname) | Prüft einen Datenbanknamen: Kleinbuchstaben, Ziffern, Unterstrich, Bindestrich |
| [`kassenkontoBedingung`](#kassenkontobedingung) | SQL-Bedingung „dieses Konto ist ein Kassenkonto". |
| [`mitarbeiterId`](#mitarbeiterid) | Mitarbeiter-ID des Aufrufers aus den Anfragedaten. |
| [`oserpLlmChat`](#oserpllmchat) | Sendet eine Chat-Anfrage an den lokalen LLM und liefert die Antwort als Text. |
| [`pgIdent`](#pgident) | Quoted einen PostgreSQL-Bezeichner (Datenbank, Rolle, Tabelle) |
| [`portalWebsitesSelectSql`](#portalwebsitesselectsql) | Liefert den SQL-Ausdruck, der die eingeschalteten Webseiten des Kundenportals zählt |
| [`resolveAiModel`](#resolveaimodel) | Ermittelt das Modell für einen Assistenten |
| [`serviceLicenseB64`](#servicelicenseb64) | base64url ohne Füllzeichen |
| [`serviceLicenseDecode`](#servicelicensedecode) | Liest einen Lizenzschlüssel und prüft seine Signatur |
| [`serviceLicensePayloadOk`](#servicelicensepayloadok) | Prüft die Angaben eines Schlüssels (auch vor dem Ausstellen) |
| [`serviceLicenseSign`](#servicelicensesign) | Stellt einen Lizenzschlüssel aus (nur tools/oserp-license.php — der Webserver |
| [`serviceLicenseStatus`](#servicelicensestatus) | Stand des Servicevertrags für die Firma: Schlüssel, Inhaber und je Funktion, |
| [`serviceLicenseStripKeys`](#servicelicensestripkeys) | Nimmt die Schlüssel des Servicevertrags aus einer Liste zu speichernder |
| [`suggestDbName`](#suggestdbname) | Macht aus einem Firmennamen einen Vorschlag für den Datenbanknamen |
| [`tenantAdminConnect`](#tenantadminconnect) | Verbindung zur Wartungsdatenbank "postgres" des Servers (für CREATE/DROP DATABASE) |
| [`tenantAdminStatus`](#tenantadminstatus) | Prüft, ob der Benutzer Systemadministrator ist |
| [`tenantAllRights`](#tenantallrights) | Liefert den Rechtekatalog (ohne Kategorien-Überschriften) |
| [`tenantAuthSchemaState`](#tenantauthschemastate) | Ermittelt den Ausbauzustand einer Auth-Datenbank |
| [`tenantAvailableCharts`](#tenantavailablecharts) | Verfügbare Kontenrahmen: jedes Verzeichnis backend/upstall/&lt;skr&gt;/ mit company_schema.sql |
| [`tenantClientPdo`](#tenantclientpdo) | Verbindung zur Firmen-DB eines Mandanten (null, wenn nicht erreichbar) |
| [`tenantConnect`](#tenantconnect) | Baut eine nicht-persistente Verbindung zu einer Datenbank auf |
| [`tenantCreateCompany`](#tenantcreatecompany) | Legt eine neue Firmen-Datenbank an und registriert sie als Mandant |
| [`tenantDatabaseExists`](#tenantdatabaseexists) | Prüft, ob eine Datenbank auf dem Server existiert |
| [`tenantDropDatabase`](#tenantdropdatabase) | Löscht eine Datenbank vom Server (trennt vorher alle Verbindungen) |
| [`tenantEnsureDefaultAdmin`](#tenantensuredefaultadmin) | Legt den Standardadministrator an, wenn die Auth-Datenbank noch keinen Benutzer hat |
| [`tenantEnsureEmployee`](#tenantensureemployee) | Stellt beim Login sicher, dass der Benutzer im aktuellen Mandanten als Mitarbeiter existiert |
| [`tenantEnsureFullAccessGroup`](#tenantensurefullaccessgroup) | Sorgt für die Gruppe "Vollzugriff" (alle Rechte) — wie kivitendo beim Anlegen der Auth-DB |
| [`tenantInspectDatabase`](#tenantinspectdatabase) | Untersucht eine Datenbank: Auth-DB? Firmen-DB? OSERP-Erweiterungen vorhanden? |
| [`tenantInstallationIncomplete`](#tenantinstallationincomplete) | Ist die Installation unvollstaendig, also der Einrichtungsassistent zustaendig? |
| [`tenantInstallationState`](#tenantinstallationstate) | Ermittelt, wie weit die Installation gediehen ist |
| [`tenantInstallAuthSchema`](#tenantinstallauthschema) | Spielt das OSERP-Auth-Schema (inkl. kivitendo-Tabellen) in eine Auth-DB ein |
| [`tenantKivitendoSchemaTag`](#tenantkivitendoschematag) | kivitendo-Schemastand einer Firmen-Datenbank (höchster release_-Tag in schema_info) |
| [`tenantKivitendoSchemaWarnings`](#tenantkivitendoschemawarnings) | Warnt für jeden Mandanten, dessen kivitendo-Schema älter ist als das, was OSERP braucht |
| [`tenantListDatabases`](#tenantlistdatabases) | Listet alle Datenbanken des Servers (ohne Templates) |
| [`tenantMarkEmployeesDeleted`](#tenantmarkemployeesdeleted) | Markiert die Mitarbeiter-Datensätze eines Benutzers in allen Mandanten als gelöscht |
| [`tenantRequiredKivitendoTag`](#tenantrequiredkivitendotag) | kivitendo-Schemastand, den OSERP voraussetzt (höchster release_-Tag der Basisdumps) |
| [`tenantResyncSequences`](#tenantresyncsequences) | Setzt alle serial-/identity-Sequenzen eines Schemas auf MAX(id) |
| [`tenantRoleInfo`](#tenantroleinfo) | Liefert die Rechte der verbundenen Rolle (Superuser / darf Datenbanken anlegen) |
| [`tenantSaveClient`](#tenantsaveclient) | Registriert einen Mandanten in auth.clients (oder aktualisiert ihn) inkl. Zuordnungen |
| [`tenantSaveUser`](#tenantsaveuser) | Legt einen Benutzer an oder aktualisiert ihn |
| [`tenantSetGroupRights`](#tenantsetgrouprights) | Setzt die Rechte einer Gruppe komplett neu (kivitendo speichert jedes Recht mit granted true/false) |
| [`tenantSetLinks`](#tenantsetlinks) | Setzt Zuordnungen einer Verknüpfungstabelle komplett neu |
| [`tenantSetUserConfig`](#tenantsetuserconfig) | Schreibt Schlüssel/Wert-Paare nach auth.user_config (null löscht den Schlüssel) |
| [`tenantSyncClientEmployees`](#tenantsyncclientemployees) | Gleicht die Mitarbeiter-Tabelle eines Mandanten mit seinen Benutzern ab |
| [`tenantSyncUserEmployees`](#tenantsyncuseremployees) | Gleicht die Mitarbeiter in allen Mandanten eines Benutzers ab |
| [`upstallBaseDir`](#upstallbasedir) | Basisverzeichnis der Upstall-Dateien |
| [`upstallChecksum`](#upstallchecksum) | Pruefsumme der Dateien, die das Update aus einem Verzeichnis anwendet |
| [`upstallDirsFor`](#upstalldirsfor) | Die Upstall-Verzeichnisse einer Firmen-Datenbank: CRM-Basis und aktive Erweiterungen |
| [`upstallStoreChecksums`](#upstallstorechecksums) | Haelt fest, auf welchem Stand der Upstall-Dateien die Datenbank jetzt ist |
| [`upstallUpdateNeeded`](#upstallupdateneeded) | Muss die Firmen-Datenbank aktualisiert werden? |
| [`whisperConfigKeys`](#whisperconfigkeys) | Schlüssel in defaults_oserp, die whisperTranscribe() auswertet |
| [`whisperTranscribe`](#whispertranscribe) | Audio transkribieren |

## Einzelbeschreibungen

### aiAssertExternalEnabled

Bricht ab, wenn externe KI abgeschaltet ist

Zentraler Riegel: resolveAiModel() ruft ihn vor jedem Anthropic-Aufruf.
Aufrufer ohne Modellwahl (Hintergrunddienste) rufen ihn selbst.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$config` | array | Bereits geladene defaults_oserp-Werte |

**Fehler:** ApiError AI_EXTERNAL_DISABLED

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 140</sub>

### aiAssistants

Registry der KI-Assistenten: Konfigurationsschlüssel und Vorgabemodell

'unsupported' zählt Modelle auf, die dieser Assistent nicht verträgt.

**Rückgabe:** array [assistent =&gt; ['key' =&gt; string, 'default' =&gt; string, 'unsupported' =&gt; array]]

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 42</sub>

### aiExternalConfigKey

Schlüssel des zentralen Schalters für externe KI (Cloud)

Steht neben 'anthropic_api_key' in jeder Konfigurationsabfrage eines
Assistenten, damit resolveAiModel() den Schalter ohne zweite Abfrage sieht.

**Rückgabe:** string Schlüssel in defaults_oserp

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 108</sub>

### aiExternalEnabled

Ist externe KI (Anthropic-Cloud) für diesen Mandanten freigegeben?

Firmenkonfiguration → KI und Gesundheit → „Externe KI (Cloud) verwenden".
Der Upstall legt den Schlüssel an: bestehende Installationen mit Schlüssel
bleiben an, neue Installationen starten aus. Fehlt der Schlüssel in der
übergebenen Konfiguration (Aufrufer hat ihn nicht geladen), gilt „an" —
jede Konfigurationsabfrage eines Assistenten nimmt ihn deshalb mit.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$config` | array | Bereits geladene defaults_oserp-Werte (key =&gt; value) |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 124</sub>

### aiModelChoices

Auswählbare Modelle

Gleichzeitig die Positivliste: Was hier nicht steht, geht nicht an die
Anthropic-API — weder aus der Mandanteneinstellung noch aus dem Request.

**Rückgabe:** array Liste der Modell-IDs

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 25</sub>

### aiModelConfigKey

Liefert den defaults_oserp-Schlüssel eines Assistenten

Damit steht der Schlüsselname nur an einer Stelle und die Abfrage der
jeweiligen API-Funktion kann ihn in ihr vorhandenes SELECT aufnehmen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$assistant` | string | Name aus aiAssistants() |

**Rückgabe:** string Schlüssel in defaults_oserp

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 92</sub>

### aiResponseText

Liefert den Antworttext einer Messages-API-Antwort

Neuere Modelle (z. B. claude-opus-5) stellen dem Text einen
„thinking“-Block voran. Wer nur content[0].text liest, bekommt dann
einen leeren String und meldet „Leere Antwort von Claude“. Hier werden
alle Textblöcke in Reihenfolge zusammengefügt; Blöcke anderer Typen
(thinking, tool_use) werden übersprungen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$responseData` | array\|null | Dekodierte JSON-Antwort der Messages-API |

**Rückgabe:** string Zusammengefügter Antworttext, leer wenn kein Textblock vorhanden

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 204</sub>

### ausgangsrechnungArchivieren

Ausgangsrechnung archivieren.

Bis hierher wurde keine einzige versendete Rechnung aufbewahrt: sie entstand
bei jedem Aufruf neu aus Daten und Vorlage. Das trägt nur, solange beides
unverändert ist — ändert jemand die Rechnungsvorlage, sieht ein Nachdruck von
2024 anders aus als das, was der Kunde damals bekommen hat, und niemand merkt
es. Deshalb wird beim Drucken eine unveränderliche Kopie abgelegt.

Wann eine neue Fassung entsteht: Es wird archiviert, wenn es noch keine Kopie
gibt, die **nach** der letzten Änderung der Rechnung entstanden ist. Ein
zweiter Druck derselben Rechnung legt also nichts Neues an; wird die Rechnung
geändert und erneut gedruckt, kommt eine zweite Fassung dazu. Genau das ist
die Historie, die eine Prüfung sehen will.

Bewusst NICHT über den Hash abgegrenzt: LaTeX schreibt einen Zeitstempel ins
PDF, zwei Drucke derselben Rechnung sind daher nie bytegleich. Eine
Hash-Prüfung würde bei jedem Druck eine neue Fassung anlegen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |
| `$arId` | int | ar.id der Ausgangsrechnung |
| `$fakturaType` | string | Belegart; archiviert wird nur 'invoice' |
| `$pdfInhalt` | string | PDF-Bytes |
| `$dateiname` | string | Vorgeschlagener Dateiname |
| `$employeeId` | int\|null | Wer gedruckt hat |

**Rückgabe:** int|null Beleg-ID der neuen Fassung, null wenn nichts abgelegt wurde

<sub>Quelle: `backend/api/lib/belegablage.php`, Zeile 154</sub>

### backgroundPhpCli

Sucht das PHP für die Kommandozeile

Unter PHP-FPM zeigt PHP_BINARY auf php-fpm, nicht auf das PHP für die
Kommandozeile. Gesucht wird deshalb neben PHP_BINDIR nach php&lt;Version&gt; und
php; im eingebauten Entwicklungsserver ist PHP_BINARY bereits das richtige.

**Rückgabe:** string Pfad, leer wenn keines gefunden wurde

<sub>Quelle: `backend/api/lib/background.php`, Zeile 17</sub>

### backgroundStartPhp

Startet ein PHP-Skript als eigenen Prozess und kehrt sofort zurück

Jedes Argument wird maskiert. setsid löst den Prozess von PHP-FPM, damit er
weiterläuft, wenn der Arbeitsprozess der Anfrage beendet oder neu gestartet
wird. Geerbte Deskriptoren werden geschlossen: ein Kindprozess hielte sonst
die Sockets des Webservers fest, solange er läuft.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$skript` | string | Absoluter Pfad des PHP-Skripts |
| `$argumente` | array | Argumente des Skripts |
| `$ausgabe` | string | Datei für Standard- und Fehlerausgabe des Prozesses |

**Rückgabe:** array pid (0, wenn nicht gestartet), fehler (leer, wenn gestartet)

<sub>Quelle: `backend/api/lib/background.php`, Zeile 48</sub>

### belegAblageEintragen

Ablage abschliessen: Pfad eintragen und die Aufbewahrungsfrist setzen.

Die Spalte retention_until kommt erst mit dem Schema-Update in die Datenbank.
Zwischen dem Ausrollen des Codes und dem Update-Lauf gäbe es sonst ein
Zeitfenster, in dem jeder Beleg-Upload an einer fehlenden Spalte scheitert —
für den Anwender ein kaputtes Programm, obwohl nur eine Migration fehlt.
Deshalb wird die Spalte geprüft, genau wie es das Kassenmodul bei seinen
optionalen Tabellen hält.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |
| `$docId` | int | Beleg |
| `$storedPath` | string | Ablagepfad, relativ zum Mandantenverzeichnis |

<sub>Quelle: `backend/api/lib/belegablage.php`, Zeile 67</sub>

### belegAufbewahrungBis

Ende der Aufbewahrungsfrist für einen heute abgelegten Beleg.

Die Dauer steht in defaults_oserp unter `beleg_aufbewahrung_jahre`. Ohne
Eintrag gelten 10 Jahre — bewusst der längere der beiden gängigen Werte.
Für Buchungsbelege wurde die Frist zwar verkürzt, für andere Unterlagen nicht;
welche Frist im Einzelfall greift, gehört zum Steuerberater und nicht in eine
fest verdrahtete Zahl.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |

**Rückgabe:** string Datum als YYYY-MM-DD

<sub>Quelle: `backend/api/lib/belegablage.php`, Zeile 46</sub>

### belegProtokoll

Zugriff auf einen Beleg protokollieren.

Schlägt bewusst nie fehl: ein Protokollfehler darf weder eine Buchung noch
eine Belegansicht verhindern. Fehlt die Tabelle (ältere Datenbank), passiert
schlicht nichts.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |
| `$documentId` | int | Beleg |
| `$employeeId` | int\|null | Wer |
| `$aktion` | string | ablage\|ansicht\|pruefung\|verknuepfung |
| `$ergebnis` | string\|null | bei Prüfungen: ok\|geaendert\|fehlt |
| `$hinweis` | string\|null | Freitext |

<sub>Quelle: `backend/api/lib/belegablage.php`, Zeile 105</sub>

### belegSchreiben

Belegdatei schreiben und gegen Überschreiben sperren.

Der Schreibschutz (0444) ist kein Ersatz für ein Archivsystem: wer Root-Rechte
auf dem Server hat, kommt daran vorbei. Er verhindert aber, dass die Anwendung
selbst oder ein unbedachtes Skript einen abgelegten Beleg überschreibt — und
genau das ist der Fall, der im Alltag vorkommt.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$absoluterPfad` | string | Zielpfad |
| `$inhalt` | string | Dateiinhalt |

**Rückgabe:** bool true bei Erfolg

<sub>Quelle: `backend/api/lib/belegablage.php`, Zeile 23</sub>

### belegsucheBedingungen

Baut FROM/WHERE-Teil und Parameter der Belegsuche.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$type` | string | Belegart (Schluessel aus belegsucheKonfig) |
| `$where` | array | Filter: document_number, cv_name, transdate_from/to,<br>                     amount_from/to, status ('open'\|'closed'\|'storno' — storno nur ar/ap) |

**Rückgabe:** array ['cfg' =&gt; array, 'tbl' =&gt; string, 'from' =&gt; string (FROM + JOIN), 'where' =&gt; string (WHERE ...), 'params' =&gt; array]

**Fehler:** ApiError bei unbekannter Belegart

<sub>Quelle: `backend/api/lib/belegsuche.php`, Zeile 115</sub>

### belegsucheKonfig

Konfiguration je Belegart (Tab der Suche).

print_type_expr: SQL-Ausdruck, der je Zeile die Belegart fuer den Druck
liefert (PRINT_TEMPLATE_MAP in print/print.php). Gutschriften stehen in ar
mit type = 'credit_note' (ar_type grenzt sie von den Rechnungen ab),
Lieferscheine tragen den Einkauf im record_type.

status_expr: offener Betrag — ABS, weil Gutschriften negativ gebucht sind.
Tabellen mit status_expr (ar, ap) kennen kivitendos Storno: Stornobeleg mit
storno_id, stornierte Rechnung nur storno = true; beide gelten als erledigt.

**Rückgabe:** array

<sub>Quelle: `backend/api/lib/belegsuche.php`, Zeile 23</sub>

### browseDirectories

Listet die Verzeichnisse (und auf Wunsch Dateien) eines Verzeichnisses

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$path` | string | Verzeichnis, das gezeigt werden soll; leer für die erste Wurzel |
| `$files` | bool | true listet auch Dateien auf (für Felder, die eine Datei meinen) |

**Nicht beschriebene Parameter:** `files`, `path`

Beispiel (`POST /api/lib/`):

```json
{
  "action": "browseDirectories",
  "path": "",
  "files": false
}
```

<sub>Quelle: `backend/api/lib/directory_browser.php`, Zeile 174</sub>

### browseRelativePath

Der Pfad relativ zu seiner Wurzel, oder null wenn er die Wurzel selbst ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pfad` | string | Absoluter Pfad |
| `$wurzel` | string | Absolute Wurzel |

**Rückgabe:** string

<sub>Quelle: `backend/api/lib/directory_browser.php`, Zeile 160</sub>

### browseResolvePath

Löst einen angefragten Pfad auf und prüft ihn gegen die Wurzeln

Der Dialog öffnet dort, wo das Feld steht — das ist nicht immer ein
vorhandenes Verzeichnis. Statt dann abzubrechen, zeigt er das Nächstliegende
und sagt, warum (notice):

Datei            ihr Verzeichnis (Logdatei, Programm) — ohne Hinweis
  gibt es nicht    das nächste vorhandene übergeordnete Verzeichnis
                   (missing), etwa für eine Logdatei, die erst entsteht
  außerhalb        die erste Wurzel (outside)

realpath() folgt Symlinks; ein Symlink aus dem erlaubten Bereich heraus
landet deshalb ebenfalls bei outside.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pfad` | string | Angefragter Pfad, leer für die erste Wurzel |
| `$wurzeln` | array | Erlaubte Wurzeln |

**Rückgabe:** array path (aufgelöst), notice (null oder ['type' =&gt; …, 'path' =&gt; …])

**Fehler:** ApiError BROWSE_NO_ROOTS, BROWSE_PATH_RELATIVE

<sub>Quelle: `backend/api/lib/directory_browser.php`, Zeile 118</sub>

### browseRootDirs

Die Einstiegspunkte des Auswahldialogs

Steht in der settings.ini `browse_roots`, gilt allein diese Liste. Sonst
werden die Wurzeln abgeleitet: die Installation und ihr Elternverzeichnis,
die Verzeichnisse der bereits eingetragenen Pfade und die üblichen Orte.
Eine Wurzel, die unter einer anderen liegt, fällt weg.

**Rückgabe:** array Liste absoluter, vorhandener Verzeichnisse

<sub>Quelle: `backend/api/lib/directory_browser.php`, Zeile 35</sub>

### extensionConflicts

Liefert je Erweiterung die Erweiterungen, mit denen sie nicht gleichzeitig aktiv sein darf

Die Unverträglichkeit steht deklarativ in der extension.json der Erweiterung
(Schlüssel "conflicts", Liste von Erweiterungsnamen) — nicht im Code. Die
Beziehung gilt in beide Richtungen, auch wenn sie nur auf einer Seite
eingetragen ist: schliesst A die Erweiterung B aus, schliesst B auch A aus.

**Rückgabe:** array&lt;string, string[]&gt; Name der Erweiterung =&gt; Namen der unverträglichen Erweiterungen

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 118</sub>

### extensionSourceTables

Prüft welche der beiden Herkunftstabellen in dieser Datenbank vorhanden sind

Bewusst ohne Zwischenspeicher und immer gegen die übergebene Verbindung:
updateAllDatabases() arbeitet in einem Durchlauf nacheinander mit mehreren
Mandanten-Datenbanken, die unterschiedlich weit migriert sein können.

Dass beide fehlen, ist kein theoretischer Fall: eine frisch angelegte
Mandanten-Datenbank hat vor dem ersten Schema-Update auch kein
defaults_oserp (siehe Logmeldung "relation defaults_oserp does not exist").

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |

**Rückgabe:** array{extensions: bool, defaults: bool}

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 18</sub>

### extensionsSelectSql

Liefert den SQL-Ausdruck, der die aktiven Erweiterungen liest

Übergangslösung für den Rollout: Solange extensions_oserp auf einem Mandanten
noch fehlt, wird der alte Einzelwert aus defaults_oserp gelesen. Der Tabellenname
darf in der Abfrage gar nicht auftauchen, wenn es die Tabelle nicht gibt — sonst
scheitert bereits das Parsen, nicht erst die Ausführung.

Kann entfernt werden, sobald alle Mandanten das Schema-Update hatten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |
| `$asJson` | bool | true: json_agg-Ausdruck zum Einsetzen in die Session-Abfragen,<br>                    false: vollständiges SELECT mit Spalte "extension" |

**Rückgabe:** string SQL-Teilausdruck

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 55</sub>

### findExtensionConflict

Sucht in einer Menge von Erweiterungen das erste Paar, das sich gegenseitig ausschliesst

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$names` | string[] | Namen der Erweiterungen, die gleichzeitig aktiv sein sollen |

**Rückgabe:** string[]|null Die beiden unverträglichen Namen oder null, wenn die Menge verträglich ist

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 140</sub>

### getActiveExtensions

Liefert die Namen aller aktiven Erweiterungen

Erweiterungen sind eigenständige Module (LxCars und künftige). Der Name
entspricht dem Verzeichnis unter backend/upstall/, backend/api/ und
src/features/. Mehrere Erweiterungen können gleichzeitig aktiv sein.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |

**Rückgabe:** string[] Namen der aktiven Erweiterungen, alphabetisch sortiert

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 89</sub>

### hasExtensionsTable

Prüft ob die Tabelle extensions_oserp in dieser Datenbank vorhanden ist

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Datenbankverbindung |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 36</sub>

### isExtensionActive

Prüft ob eine bestimmte Erweiterung aktiv ist

Exakter Vergleich — kein str_contains, damit sich Namen mit gemeinsamem
Wortbestandteil nicht gegenseitig treffen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$extension` | string | Name der Erweiterung |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 104</sub>

### isValidDbName

Prüft einen Datenbanknamen: Kleinbuchstaben, Ziffern, Unterstrich, Bindestrich

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | string | Datenbankname |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 57</sub>

### kassenkontoBedingung

SQL-Bedingung „dieses Konto ist ein Kassenkonto".

Gedacht für den WHERE-Teil einer Abfrage über chart. Die Bedingung enthält
keine Platzhalter und keine Eingaben von aussen, sie kann also gefahrlos in
eine Abfrage eingesetzt werden.

Zweiter Zweig: eine Bezeichnung, die „Kasse" enthält. Damit werden Nebenkassen
gefunden, die im Standardkontenrahmen keine feste Nummer haben. „Sparkasse"
und alles mit „Bank" sind ausgenommen — sonst würde jedes Sparkassenkonto zur
Kasse; „Krankenkasse" ebenso (1369 „Forderungen gegenüber Krankenkassen").

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$alias` | string | Tabellen-Alias von chart in der aufrufenden Abfrage |

**Rückgabe:** string SQL-Bedingung, in Klammern gefasst

<sub>Quelle: `backend/api/lib/kontenrahmen.php`, Zeile 29</sub>

### mitarbeiterId

Mitarbeiter-ID des Aufrufers aus den Anfragedaten.

Bewusst NICHT aus $_SESSION: die Anmeldung liefert die ID an den
Frontend-Store, und der schickt sie bei jeder Anfrage mit (siehe
Axios-Interceptor in src/main.js). `$_SESSION['employee_id']` wird im
gesamten Projekt an keiner Stelle gesetzt — jede Auswertung darauf ergab
NULL, und deshalb stand an keinem abgelegten Beleg, wer ihn abgelegt hat.
Für die Nachvollziehbarkeit nach GoBD ist das die entscheidende Angabe.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$data` | array | Anfragedaten der API-Funktion |

**Nicht beschriebene Parameter:** `employee_id`

**Rückgabe:** int|null Mitarbeiter-ID oder null, wenn keine mitgeschickt wurde

<sub>Quelle: `backend/api/lib/mitarbeiter.php`, Zeile 20</sub>

### oserpLlmChat

Sendet eine Chat-Anfrage an den lokalen LLM und liefert die Antwort als Text.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$messages` | array | Liste von ['role' =&gt; 'system\|user\|assistant', 'content' =&gt; '...'] |
| `$opts` | array | ['model' =&gt; string, 'temperature' =&gt; float, 'max_tokens' =&gt; int, 'json' =&gt; bool, 'timeout' =&gt; int] |

**Nicht beschriebene Parameter:** `choices`

**Rückgabe:** string         Antworttext des Assistenten

**Fehler:** ApiError       LLM_UNAVAILABLE (Dienst nicht erreichbar) / LLM_ERROR (ungültige Antwort)

Beispiel (`POST /api/lib/`):

```json
{
  "action": "oserpLlmChat",
  "messages": [
    {
      "role": "user",
      "content": "Antworte mit genau einem Wort: Testerfolg?"
    }
  ]
}
```

<sub>Quelle: `backend/api/lib/llm.php`, Zeile 25</sub>

### pgIdent

Quoted einen PostgreSQL-Bezeichner (Datenbank, Rolle, Tabelle)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$name` | string | Bezeichner |

**Rückgabe:** string Gequoteter Bezeichner

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 47</sub>

### portalWebsitesSelectSql

Liefert den SQL-Ausdruck, der die eingeschalteten Webseiten des Kundenportals zählt

Für die Sitzungsabfragen (company_config.portal_websites): die Kundenakte
zeigt den Reiter „Kundenkonto“ nur, wenn mindestens eine Webseite
eingeschaltet ist (Firmenkonfiguration → Funktionen → Kundenportal). Vor dem
ersten Schema-Update fehlt website_oserp — der Name darf dann nicht in der
Abfrage stehen, sonst scheitert schon das Parsen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |

**Rückgabe:** string SQL-Teilausdruck (Zahl)

<sub>Quelle: `backend/api/lib/extensions.php`, Zeile 162</sub>

### resolveAiModel

Ermittelt das Modell für einen Assistenten

Vorher der zentrale Riegel: ist externe KI abgeschaltet, gibt es kein
Modell und damit keinen Aufruf (AI_EXTERNAL_DISABLED).

Reihenfolge: Wahl am Prompt, dann Mandanteneinstellung, dann Vorgabe.
Werte ausserhalb von aiModelChoices() werden verworfen — eine veraltete
oder verschriebene Modell-ID soll keinen API-Fehler auslösen, sondern auf
die Vorgabe zurückfallen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$config` | array | Bereits geladene defaults_oserp-Werte (key =&gt; value) |
| `$assistant` | string | Name aus aiAssistants() |
| `$override` | string\|null | Modellwahl aus dem Request (nur für die Sitzung) |

**Rückgabe:** string Modell-ID für die Anthropic-API

**Fehler:** ApiError AI_EXTERNAL_DISABLED

<sub>Quelle: `backend/api/lib/ai_model.php`, Zeile 164</sub>

### serviceLicenseB64

base64url ohne Füllzeichen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$raw` | string |  |

**Rückgabe:** string

<sub>Quelle: `backend/api/lib/license.php`, Zeile 51</sub>

### serviceLicenseDecode

Liest einen Lizenzschlüssel und prüft seine Signatur

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$token` | string | Schlüssel, wie er eingetragen wurde (Leerraum und Umbrüche sind egal) |

**Rückgabe:** array ['state' =&gt; 'none'|'valid'|'invalid'|'unverifiable', 'payload' =&gt; array|null]               valid heißt: echt. Ob er abgelaufen ist, entscheidet serviceLicenseStatus().

<sub>Quelle: `backend/api/lib/license.php`, Zeile 99</sub>

### serviceLicensePayloadOk

Prüft die Angaben eines Schlüssels (auch vor dem Ausstellen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$payload` | mixed |  |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/license.php`, Zeile 72</sub>

### serviceLicenseSign

Stellt einen Lizenzschlüssel aus (nur tools/oserp-license.php — der Webserver
hat den privaten Schlüssel nicht)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$payload` | array | holder, features, valid_until |
| `$secretKey` | string | privater Ed25519-Schlüssel (roh, 64 Byte) |

**Rückgabe:** string

<sub>Quelle: `backend/api/lib/license.php`, Zeile 141</sub>

### serviceLicenseStatus

Stand des Servicevertrags für die Firma: Schlüssel, Inhaber und je Funktion,
ob ein Hinweis fällig ist. Merkt dabei den Beginn des Testzeitraums für
jede Funktion, die eingeschaltet ist und noch keinen hat.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Firmen-Datenbank |

**Rückgabe:** array key_state, holder, valid_until, expired, shop_url, features[name] =&gt; [enabled, state, until]

<sub>Quelle: `backend/api/lib/license.php`, Zeile 171</sub>

### serviceLicenseStripKeys

Nimmt die Schlüssel des Servicevertrags aus einer Liste zu speichernder
defaults_oserp-Werte: Lizenzschlüssel und Beginn der Testzeiträume schreibt
nur saveServiceLicense() bzw. serviceLicenseStatus() — sonst ließe sich der
Testzeitraum über die allgemeine Konfiguration neu starten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$values` | array | Schlüssel =&gt; Wert |

**Rückgabe:** array ohne service_license und service_trial_*

<sub>Quelle: `backend/api/lib/license.php`, Zeile 155</sub>

### suggestDbName

Macht aus einem Firmennamen einen Vorschlag für den Datenbanknamen

"Müller & Söhne GmbH" -&gt; "mueller_soehne_gmbh"

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$companyName` | string | Firmenname |

**Rückgabe:** string Datenbankname-Vorschlag

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 69</sub>

### tenantAdminConnect

Verbindung zur Wartungsdatenbank "postgres" des Servers (für CREATE/DROP DATABASE)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$host` | string | Host |
| `$port` | int\|string | Port |
| `$user` | string | Rolle |
| `$pass` | string | Passwort |

**Rückgabe:** PDO

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 118</sub>

### tenantAdminStatus

Prüft, ob der Benutzer Systemadministrator ist

Reihenfolge:
  1. Explizit: auth.user_config oserp_admin = 1 (wird in der Benutzerverwaltung gesetzt)
  2. settings.ini [company] admin_users (Altbestand, weiterhin gültig)
  3. Übergang für bestehende kivitendo-Installationen: solange NIEMAND explizit
     Administrator ist, zählt das kivitendo-Recht "admin" in irgendeiner Gruppe.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$userId` | int | Benutzer-ID |
| `$login` | string | Anmeldename |
| `$settingsAdmins` | array\|null | Logins aus admin_users; null = aus der settings.ini.<br>       Andere Listen beantworten die Frage "wäre er es mit dieser Liste noch?"<br>       — die Systemeinstellungen fragen so, bevor sie admin_users ändern. |

**Rückgabe:** array ['is_admin' =&gt; bool, 'source' =&gt; 'explicit'|'settings'|'legacy_right'|null, 'legacy_mode' =&gt; bool]

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 1032</sub>

### tenantAllRights

Liefert den Rechtekatalog (ohne Kategorien-Überschriften)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |

**Rückgabe:** array Liste der Rechtenamen

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 460</sub>

### tenantAuthSchemaState

Ermittelt den Ausbauzustand einer Auth-Datenbank

Grundlage fuer die Entscheidung "Installation fertig oder nicht": ohne Tabellen oder
ohne Benutzer ist keine Anmeldung moeglich, dann gehoert der Benutzer in den
Einrichtungsassistenten statt auf die Anmeldemaske.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Verbindung zur Auth-Datenbank |

**Rückgabe:** array{has_schema: bool, users: int, clients: int, usable: bool}

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 312</sub>

### tenantAvailableCharts

Verfügbare Kontenrahmen: jedes Verzeichnis backend/upstall/&lt;skr&gt;/ mit company_schema.sql

**Rückgabe:** array [{id, name}]

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 243</sub>

### tenantClientPdo

Verbindung zur Firmen-DB eines Mandanten (null, wenn nicht erreichbar)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$client` | array | Zeile aus auth.clients |

**Rückgabe:** PDO|null

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 600</sub>

### tenantConnect

Baut eine nicht-persistente Verbindung zu einer Datenbank auf

Nicht persistent, weil Setup und Administration kurzlebige Verbindungen zu
wechselnden Datenbanken brauchen (Anlegen, Prüfen, Löschen).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$host` | string | Host |
| `$port` | int\|string | Port |
| `$dbname` | string | Datenbankname |
| `$user` | string | Rolle |
| `$pass` | string | Passwort |
| `$timeout` | int | Verbindungs-Timeout in Sekunden |

**Rückgabe:** PDO

**Fehler:** PDOException

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 96</sub>

### tenantCreateCompany

Legt eine neue Firmen-Datenbank an und registriert sie als Mandant

Ablauf:
  1. CREATE DATABASE (über die Wartungs-DB, Owner = dbuser)
  2. Kontenrahmen-Dump einspielen (backend/upstall/&lt;skr&gt;/company_schema.sql)
  3. OSERP-Erweiterungen per Update-Mechanismus (crm/company_schema.sql + CSV)
  4. Vollständigen DATEV-Kontenrahmen ergänzen
  5. Firmenname in defaults, Sequenzen synchronisieren
  6. Mandant registrieren, Benutzer/Gruppen zuordnen, Mitarbeiter anlegen

Schlägt ein Schritt nach dem CREATE DATABASE fehl, wird die Datenbank wieder
gelöscht — es bleibt kein halber Mandant zurück.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung (dort wird der Mandant registriert) |
| `$p` | array | Parameter:<br>  companyName  Firmenname (Pflicht)<br>  dbname       Datenbankname (Pflicht, isValidDbName)<br>  skr          Kontenrahmen-Verzeichnis, z. B. skr03 (Pflicht)<br>  dbhost, dbport, dbuser, dbpasswd  Zugang, mit dem OSERP die Firmen-DB nutzt (Pflicht)<br>  adminUser, adminPass  Rolle mit CREATEDB (optional, Standard: dbuser/dbpasswd)<br>  userIds[]    Benutzer, die Zugang bekommen<br>  groupIds[]   Gruppen, die im Mandanten gelten<br>  isDefault    Als Standard-Mandant setzen |

**Rückgabe:** array {client_id, dbname, warnings[]}

**Fehler:** Exception mit sprechender Meldung

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 907</sub>

### tenantDatabaseExists

Prüft, ob eine Datenbank auf dem Server existiert

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdo` | PDO | Verbindung (beliebige DB desselben Servers) |
| `$dbname` | string | Datenbankname |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 167</sub>

### tenantDropDatabase

Löscht eine Datenbank vom Server (trennt vorher alle Verbindungen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$adminPdo` | PDO | Verbindung zur Wartungs-DB |
| `$dbname` | string | Datenbankname |

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 1006</sub>

### tenantEnsureDefaultAdmin

Legt den Standardadministrator an, wenn die Auth-Datenbank noch keinen Benutzer hat

Damit ist eine frisch eingerichtete Datenbank sofort benutzbar: Anmeldung mit
admin/admin. Der Datensatz traegt das Kennzeichen oserp_default_password, solange das
Standardpasswort gilt — die Verwaltung weist darauf hin, und sobald ein Passwort
gesetzt wird, verschwindet das Kennzeichen (siehe saveUser in admin.php).

Ein vorhandener Benutzer wird NIE ueberschrieben: gibt es schon Benutzer, passiert nichts.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$login` | string | Anmeldename (Standard: admin) |
| `$password` | string | Passwort (Standard: admin) |
| `$name` | string | Anzeigename |

**Rückgabe:** int|null Benutzer-ID oder null, wenn bereits Benutzer vorhanden waren

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 418</sub>

### tenantEnsureEmployee

Stellt beim Login sicher, dass der Benutzer im aktuellen Mandanten als Mitarbeiter existiert

Leichtgewichtige Variante von tenantSyncClientEmployees() für genau einen
Benutzer auf der bereits offenen Firmen-Verbindung.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$companyDb` | ApiDatabase | Firmen-Verbindung |
| `$login` | string | Anmeldename |
| `$name` | string\|null | Anzeigename |

**Rückgabe:** int|null employee.id

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 767</sub>

### tenantEnsureFullAccessGroup

Sorgt für die Gruppe "Vollzugriff" (alle Rechte) — wie kivitendo beim Anlegen der Auth-DB

Existiert bereits irgendeine Gruppe, wird nichts angelegt (Rückgabe: ID der
ersten Gruppe mit den meisten Rechten).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$name` | string | Gruppenname |
| `$description` | string | Beschreibung |

**Rückgabe:** int Gruppen-ID

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 494</sub>

### tenantInspectDatabase

Untersucht eine Datenbank: Auth-DB? Firmen-DB? OSERP-Erweiterungen vorhanden?

Wird vom Setup und von "Vorhandene Datenbank verbinden" genutzt, damit der
Benutzer nicht raten muss, welche Datenbank was ist.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$host` | string | Host |
| `$port` | int\|string | Port |
| `$dbname` | string | Datenbankname |
| `$user` | string | Rolle |
| `$pass` | string | Passwort |

**Rückgabe:** array {reachable, error, is_auth, is_company, has_oserp, company, coa, version, users, clients}

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 186</sub>

### tenantInstallationIncomplete

Ist die Installation unvollstaendig, also der Einrichtungsassistent zustaendig?

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 397</sub>

### tenantInstallationState

Ermittelt, wie weit die Installation gediehen ist

Stufen:
  fresh        keine settings.ini — klassischer Erstaufruf
  no_database  settings.ini vorhanden, die Auth-Datenbank gibt es aber noch nicht
  no_schema    Auth-Datenbank vorhanden, aber ohne Tabellen
  no_user      Tabellen vorhanden, aber kein Benutzer
  no_client    Benutzer vorhanden, aber keine Firma — Anmeldung trotzdem unmoeglich
  unreachable  Server antwortet nicht oder die Zugangsdaten stimmen nicht
  ready        alles da, normale Anmeldung

**Rückgabe:** array Zustand mit Verbindungsangaben (ohne Passwort)

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 345</sub>

### tenantInstallAuthSchema

Spielt das OSERP-Auth-Schema (inkl. kivitendo-Tabellen) in eine Auth-DB ein

Idempotent: bestehende Tabellen bleiben, fehlende werden angelegt, Seed-Daten
(Rechtekatalog, schema_info) nur in leere Tabellen geladen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Verbindung zur Auth-Datenbank |

**Rückgabe:** array Ergebnis von updateDatabaseSchema()

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 266</sub>

### tenantKivitendoSchemaTag

kivitendo-Schemastand einer Firmen-Datenbank (höchster release_-Tag in schema_info)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdo` | PDO | Verbindung zur Firmen-DB |

**Rückgabe:** string|null Tag wie 'release_3_7_0', null ohne schema_info (keine kivitendo-DB)

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 648</sub>

### tenantKivitendoSchemaWarnings

Warnt für jeden Mandanten, dessen kivitendo-Schema älter ist als das, was OSERP braucht

Typischer Fall: eine vorhandene kivitendo-Auth-DB wird im Setup übernommen,
die Firmen-DB stammt aber aus kivitendo 3.7 — dann fehlen Spalten wie
invoice.tax_id, und die Anmeldung scheitert mit einem Datenbankfehler. Das
OSERP-Schema-Update fasst kivitendo-Tabellen nicht an; Abhilfe ist das
kivitendo-eigene Upgrade (dev/kivitendo-upgrade-4.0.sh).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |

**Rückgabe:** array Warnungen (leer = alle Mandanten passen)

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 675</sub>

### tenantListDatabases

Listet alle Datenbanken des Servers (ohne Templates)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdo` | PDO | Verbindung |

**Rückgabe:** array [{name, owner, size_bytes}]

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 148</sub>

### tenantMarkEmployeesDeleted

Markiert die Mitarbeiter-Datensätze eines Benutzers in allen Mandanten als gelöscht

kivitendo-Verhalten (SL::Auth::delete_user): Stammdaten werden in die
deleted_*-Spalten gerettet, damit alte Belege den Namen behalten.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$userId` | int | Benutzer-ID |

**Rückgabe:** array Warnungen

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 793</sub>

### tenantRequiredKivitendoTag

kivitendo-Schemastand, den OSERP voraussetzt (höchster release_-Tag der Basisdumps)

OSERP ist auf dem Schema einer bestimmten kivitendo-Version gebaut; die
Basisdumps backend/upstall/skr03|skr04 tragen in schema_info den Tag dieser
Version (etwa release_4_0_0). Der Wert wird aus dem Dump gelesen, nicht
hardcodiert — ein neuer Dump hebt die Anforderung automatisch mit.

**Rückgabe:** string|null Tag wie 'release_4_0_0', null wenn kein Dump lesbar ist

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 619</sub>

### tenantResyncSequences

Setzt alle serial-/identity-Sequenzen eines Schemas auf MAX(id)

Nach dem Einspielen eines Dumps mit expliziten IDs Pflicht, sonst liefert der
nächste INSERT einen "duplicate key".

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | ApiDatabase | Verbindung |
| `$schema` | string | Schema |

**Rückgabe:** int Anzahl synchronisierter Sequenzen

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 283</sub>

### tenantRoleInfo

Liefert die Rechte der verbundenen Rolle (Superuser / darf Datenbanken anlegen)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$pdo` | PDO | Verbindung |

**Rückgabe:** array ['superuser' =&gt; bool, 'createdb' =&gt; bool, 'version' =&gt; string, 'user' =&gt; string]

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 128</sub>

### tenantSaveClient

Registriert einen Mandanten in auth.clients (oder aktualisiert ihn) inkl. Zuordnungen

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$client` | array | name, dbhost, dbport, dbname, dbuser, dbpasswd, is_default (bool) |
| `$userIds` | array\|null | Benutzer-IDs (null = unverändert) |
| `$groupIds` | array\|null | Gruppen-IDs (null = unverändert) |
| `$clientId` | int\|null | Vorhandene ID (Update) oder null |

**Rückgabe:** int Mandanten-ID

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 839</sub>

### tenantSaveUser

Legt einen Benutzer an oder aktualisiert ihn

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$login` | string | Anmeldename |
| `$password` | string\|null | Klartext-Passwort (null = unverändert lassen) |
| `$config` | array | Stammdaten für auth.user_config (name, email, ...); null-Werte löschen den Schlüssel |
| `$userId` | int\|null | Vorhandene ID (Update) oder null (Neuanlage) |

**Rückgabe:** int Benutzer-ID

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 525</sub>

### tenantSetGroupRights

Setzt die Rechte einer Gruppe komplett neu (kivitendo speichert jedes Recht mit granted true/false)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$groupId` | int | Gruppen-ID |
| `$granted` | array | Liste der erteilten Rechte |

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 472</sub>

### tenantSetLinks

Setzt Zuordnungen einer Verknüpfungstabelle komplett neu

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$table` | string | z. B. auth.clients_users |
| `$keyColumn` | string | Spalte des festen Schlüssels (z. B. user_id) |
| `$keyValue` | int | Wert des festen Schlüssels |
| `$valueColumn` | string | Spalte der Zuordnung (z. B. client_id) |
| `$values` | array | Liste der IDs |

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 579</sub>

### tenantSetUserConfig

Schreibt Schlüssel/Wert-Paare nach auth.user_config (null löscht den Schlüssel)

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$userId` | int | Benutzer-ID |
| `$config` | array | Schlüssel =&gt; Wert |

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 552</sub>

### tenantSyncClientEmployees

Gleicht die Mitarbeiter-Tabelle eines Mandanten mit seinen Benutzern ab

Wie kivitendo (SL::DB::Manager::Employee-&gt;update_entries_for_authorized_users):
jeder zugeordnete Benutzer bekommt einen employee-Datensatz (login, name),
bestehende werden reaktiviert (deleted = false) und im Namen aktualisiert.
Nicht mehr zugeordnete Benutzer werden NICHT gelöscht — Belege zeigen auf sie.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$clientId` | int | Mandanten-ID |

**Rückgabe:** array Warnungen (leer = alles gut)

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 708</sub>

### tenantSyncUserEmployees

Gleicht die Mitarbeiter in allen Mandanten eines Benutzers ab

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$authDb` | ApiDatabase | Auth-Verbindung |
| `$userId` | int | Benutzer-ID |

**Rückgabe:** array Warnungen

<sub>Quelle: `backend/api/lib/tenant.php`, Zeile 747</sub>

### upstallBaseDir

Basisverzeichnis der Upstall-Dateien

<sub>Quelle: `backend/api/lib/upstall.php`, Zeile 19</sub>

### upstallChecksum

Pruefsumme der Dateien, die das Update aus einem Verzeichnis anwendet

Genau die Dateien, die updateAllDatabases() liest: auth_schema.sql,
company_schema.sql und die CSV-Daten. Andere Dateien im Verzeichnis
(Sicherungskopien des Editors, anpr_schema.sql) sollen kein Update ausloesen.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$verzeichnis` | string | Name des Upstall-Verzeichnisses, z.B. 'crm' oder 'shop' |

**Rückgabe:** string SHA-256, leer wenn es das Verzeichnis nicht gibt

<sub>Quelle: `backend/api/lib/upstall.php`, Zeile 33</sub>

### upstallDirsFor

Die Upstall-Verzeichnisse einer Firmen-Datenbank: CRM-Basis und aktive Erweiterungen

Dieselbe Auswahl wie in updateAllDatabases(), sonst verglichen Login und
Update verschiedene Dinge.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |

**Rückgabe:** string[]

<sub>Quelle: `backend/api/lib/upstall.php`, Zeile 70</sub>

### upstallStoreChecksums

Haelt fest, auf welchem Stand der Upstall-Dateien die Datenbank jetzt ist

Nur nach einem erfolgreichen, echten Lauf aufrufen — nicht nach einer
Vorschau und nicht nach einem Fehler, sonst gilt ein halbes Update als
vollstaendig.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |
| `$verzeichnisse` | string[] | Angewendete Upstall-Verzeichnisse |

**Rückgabe:** void

<sub>Quelle: `backend/api/lib/upstall.php`, Zeile 120</sub>

### upstallUpdateNeeded

Muss die Firmen-Datenbank aktualisiert werden?

true, sobald eine Pruefsumme fehlt oder abweicht. Scheitert die Pruefung
selbst — etwa weil defaults_oserp oder extensions_oserp noch fehlen —, ist
die Antwort ebenfalls true: genau das behebt ein Update.

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$db` | object | Company-Datenbankverbindung |

**Rückgabe:** bool

<sub>Quelle: `backend/api/lib/upstall.php`, Zeile 90</sub>

### whisperConfigKeys

Schlüssel in defaults_oserp, die whisperTranscribe() auswertet

**Rückgabe:** array

<sub>Quelle: `backend/api/lib/whisper.php`, Zeile 19</sub>

### whisperTranscribe

Audio transkribieren

Der Dienst bekommt das gepflegte Fachbegriffe-Glossar als initial_prompt mit —
das hebt die Trefferquote bei Kfz-Teilen, Arbeitsschritten und Namen. Er
nimmt jedes Format, das ffmpeg lesen kann (wav, ogg/opus, webm).

| Parameter | Typ | Beschreibung |
|---|---|---|
| `$audio` | string | Audio-Bytes |
| `$config` | array | defaults_oserp-Werte (whisperConfigKeys()) |
| `$lang` | string | "de" oder "auto" |
| `$timeout` | int | Sekunden — lange Anrufe brauchen auf der CPU entsprechend |

**Rückgabe:** array          ['text' =&gt; string, 'language' =&gt; ?string, 'duration' =&gt; ?float]

**Fehler:** ApiError       WHISPER_UNREACHABLE / WHISPER_HTTP_&lt;code&gt; / WHISPER_FAILED

<sub>Quelle: `backend/api/lib/whisper.php`, Zeile 37</sub>

## Ohne Beschreibung

Diese Funktionen haben noch keinen Doc-Block:

`secretDecrypt`, `secretEncrypt`, `secretKey`, `serviceLicenseUnB64`
