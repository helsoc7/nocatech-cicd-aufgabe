#!/usr/bin/env bash
set -euo pipefail

printf '\n===============================================\n'
printf ' NovaTech CI/CD Codespace wird vorbereitet\n'
printf '===============================================\n\n'

printf 'Node.js: '
node --version
printf 'npm:     '
npm --version

printf '\n1/3 Abhängigkeiten reproduzierbar installieren ...\n'
npm ci

printf '\n2/3 Syntaxprüfung ausführen ...\n'
npm run lint

printf '\n3/3 Test-Build erzeugen ...\n'
npm run build

printf '\nCodespace ist bereit.\n'
printf 'Öffne AUFGABENBLATT.md und starte mit Phase 1.\n'
printf 'Hinweis: npm test soll am Anfang absichtlich fehlschlagen.\n\n'
