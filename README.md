# NovaTech CI/CD-Praxis

In diesem Repository wird eine kleine CI-Pipeline für den
Sensor-Ingestion-Service von NovaTech aufgebaut.

## Direkt im GitHub Codespace arbeiten

Das Repository enthält unter `.devcontainer/` eine fertige Codespace-
Konfiguration. Nach dem Start werden Node.js 24, Docker und die benötigten
VS-Code-Erweiterungen automatisch eingerichtet.

1. In GitHub auf **Code** klicken.
2. **Codespaces** auswählen.
3. **Create codespace on main** starten.
4. Nach der Einrichtung `AUFGABENBLATT.md` öffnen.

Eine ausführlichere Anleitung steht in [`CODESPACES.md`](CODESPACES.md).

## Lokale Befehle

```bash
npm ci
npm run lint
npm test
npm run build
```

Die Starterversion enthält absichtlich einen Fehler. Die Pipeline soll diesen
Fehler sichtbar machen. `npm test` muss deshalb am Anfang fehlschlagen.

Öffne anschließend `AUFGABENBLATT.md`.
