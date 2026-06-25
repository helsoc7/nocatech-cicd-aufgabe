# Arbeiten mit GitHub Codespaces

Das Repository enthält eine fertige Dev-Container-Konfiguration. Dadurch steht
allen Teilnehmern dieselbe Arbeitsumgebung zur Verfügung.

## Codespace starten

1. Repository in GitHub öffnen.
2. Auf **Code** klicken.
3. Den Reiter **Codespaces** auswählen.
4. **Create codespace on main** anklicken.
5. Warten, bis die automatische Einrichtung abgeschlossen ist.
6. `AUFGABENBLATT.md` öffnen.

Beim ersten Start werden automatisch:

- Node.js 24 bereitgestellt,
- Docker im Codespace eingerichtet,
- die npm-Abhängigkeiten installiert,
- die Syntaxprüfung ausgeführt,
- ein erster Build erzeugt,
- Erweiterungen für GitHub Actions, YAML und Docker installiert.

Der Test wird bei der Einrichtung bewusst **nicht** ausgeführt, weil die
Starterversion einen absichtlichen Fehler enthält. `npm test` soll daher in
Phase 1 zunächst fehlschlagen.

## Nützliche Befehle

```bash
npm ci
npm run lint
npm test
npm run build
docker build -t novatech/sensor-service:local .
```

## VS-Code-Tasks

Die Befehle können auch über die Befehlspalette gestartet werden:

1. `Ctrl+Shift+P` beziehungsweise `Cmd+Shift+P`
2. **Tasks: Run Task** auswählen
3. Gewünschte NovaTech-Aufgabe starten

## Codespace neu aufbauen

Nach einer Änderung an `.devcontainer/devcontainer.json`:

1. Befehlspalette öffnen.
2. **Codespaces: Rebuild Container** auswählen.

## Erwartetes Verhalten

- `npm run lint` ist erfolgreich.
- `npm run build` ist erfolgreich.
- `npm test` schlägt zu Beginn absichtlich fehl.
- Nach der Fehlerbehebung sollen alle Tests erfolgreich sein.
