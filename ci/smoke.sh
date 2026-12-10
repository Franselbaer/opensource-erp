#!/usr/bin/env bash
# ci/smoke.sh
#
# Rauchtest gegen eine laufende Instanz: Frontend wird ausgeliefert, die API
# antwortet, der Setup-Zustand ist "ready" und der Standard-Administrator kann
# sich anmelden. Erwartet eine Instanz, die mit tools/oserp-setup.php eingerichtet
# wurde (Standardzugang admin/admin).
#
# Aufruf:  BASE=http://127.0.0.1:8080 ci/smoke.sh

set -euo pipefail

BASE="${BASE:-http://127.0.0.1:8080}"
JAR="$(mktemp)"
trap 'rm -f "$JAR"' EXIT
fehler=0

# api <Pfad> <JSON>  gibt die Antwort aus und bricht bei HTTP-Fehlern ab
api() {
    curl -fsS -b "$JAR" -c "$JAR" -H 'Content-Type: application/json' -d "$2" "$BASE$1"
}

# pruefe <Beschreibung> <Befehl ...>  zählt Fehler, statt sofort abzubrechen
pruefe() {
    local text="$1"; shift
    if "$@" >/dev/null 2>&1; then
        echo "OK      $text"
    else
        echo "FEHLER  $text"
        fehler=$((fehler + 1))
    fi
}

html="$(curl -fsS "$BASE/")"
pruefe "Frontend liefert die Startseite (div#app)" grep -q 'id="app"' <<<"$html"

pruefe "Unbekannter Frontend-Pfad fällt auf index.html zurück" \
    bash -c "curl -fsS '$BASE/kunde/gibt-es-nicht' | grep -q 'id=\"app\"'"

clients="$(api /api/ '{"action":"getClients"}')"
pruefe "getClients liefert mindestens einen Mandanten" \
    jq -e '.success == true and (.payload.clients | length) >= 1' <<<"$clients"

client="$(jq -r '.payload.clients[0].code' <<<"$clients")"

login="$(api /api/ "{\"action\":\"login\",\"username\":\"admin\",\"password\":\"admin\",\"client\":\"$client\"}")"
pruefe "Login admin/admin am Mandanten $client" jq -e '.success == true' <<<"$login"

# Nach abgeschlossener Einrichtung ist die Setup-Aktion nur noch mit Sitzung erreichbar
status="$(api /api/setup/ '{"action":"status"}')"
pruefe "Setup-Zustand ist ready" jq -e '.success == true and .payload.stage == "ready"' <<<"$status"

restore="$(api /api/ '{"action":"restoreSession"}')"
pruefe "Sitzung bleibt über das Cookie erhalten" jq -e '.success == true' <<<"$restore"

if [ "$fehler" -gt 0 ]; then
    echo "$fehler Prüfung(en) fehlgeschlagen"
    exit 1
fi
echo "Rauchtest bestanden"
