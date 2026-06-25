# Praxisaufgabe: Von roter Pipeline zum geprüften Artefakt

## Szenario

NovaTech möchte den Sensor-Ingestion-Service nicht mehr manuell bereitstellen.
Bei jedem Push und Pull Request sollen Quellcode, Tests und Build automatisch
geprüft werden. Nur wenn alle Schritte erfolgreich sind, soll ein versioniertes
Build-Ergebnis gespeichert werden.

Die Anwendung enthält absichtlich einen Fehler. Eure Pipeline soll diesen
Fehler erkennen.

## Arbeitsumgebung

Die Aufgabe ist für GitHub Codespaces vorbereitet. Starte den Codespace über
**Code → Codespaces → Create codespace on main**. Die Umgebung installiert
automatisch Node.js, npm und Docker. Weitere Hinweise stehen in
`CODESPACES.md`.

## Dauer

- Pflichtteil: etwa 60 bis 70 Minuten
- Erweiterung mit Docker: weitere 15 bis 20 Minuten

## Lernziele

Nach der Aufgabe könnt ihr:

- einen GitHub-Actions-Workflow lesen und ergänzen,
- Trigger, Jobs, Steps und Runner erklären,
- einen fehlgeschlagenen Workflow anhand der Logs untersuchen,
- `npm ci`, Tests, Build und Caching in eine Pipeline integrieren,
- ein Build-Artefakt speichern,
- eine Abhängigkeit zwischen Jobs mit `needs` herstellen.

---

# Phase 1: Repository untersuchen – 5 Minuten

Untersucht die vorhandenen Dateien.

Beantwortet:

1. Welche Befehle sind in `package.json` definiert?
2. Was wird durch `npm test` ausgeführt?
3. Welches Verzeichnis erzeugt `npm run build`?
4. Wo muss eine GitHub-Actions-Workflowdatei liegen?
5. Warum enthält das Repository eine `package-lock.json`?

Führt anschließend lokal oder im Codespace aus:

```bash
npm ci
npm run lint
npm test
npm run build
```

Notiert, welcher Befehl fehlschlägt. Behebt den Codefehler noch nicht.

---

# Phase 2: Feature-Branch anlegen – 5 Minuten

Arbeitet nicht direkt auf `main`.

```bash
git switch -c feature/ci-pipeline
```

Alternativ kann der Branch über die GitHub-Oberfläche erstellt werden.

Erklärt kurz:

- Warum wird die Pipeline auf einem Feature-Branch entwickelt?
- Warum sollte `main` geschützt werden?

---

# Phase 3: CI-Workflow ergänzen – 15 Minuten

Öffnet:

```text
.github/workflows/ci.yml
```

Erweitert den Starter-Workflow.

## Anforderungen

Der Workflow soll:

1. bei Pushes auf `main` und `feature/**` starten,
2. bei Pull Requests gegen `main` starten,
3. weiterhin manuell startbar sein,
4. auf `ubuntu-latest` laufen,
5. den Code auschecken,
6. Node.js 24 einrichten,
7. den npm-Cache aktivieren,
8. `npm ci` ausführen,
9. die Syntax prüfen,
10. die Tests ausführen,
11. die Anwendung bauen.

Verwendet dabei:

```yaml
uses: actions/checkout@v6
```

```yaml
uses: actions/setup-node@v6
with:
  node-version: "24"
  cache: npm
```

Commit und Push:

```bash
git add .
git commit -m "Add NovaTech CI workflow"
git push -u origin feature/ci-pipeline
```

Öffnet anschließend einen Pull Request gegen `main`.

---

# Phase 4: Roten Status untersuchen – 10 Minuten

Die Pipeline soll zunächst fehlschlagen.

Öffnet:

```text
GitHub → Actions → fehlgeschlagener Workflow → Job → fehlgeschlagener Step
```

Beantwortet:

1. Welcher Step ist rot?
2. Welche konkrete Fehlermeldung wird angezeigt?
3. Welche Testdatei enthält den fehlgeschlagenen Test?
4. Welche Funktion ist fehlerhaft?
5. Warum ist ein roter Status in diesem Fall hilfreich?

Formuliert einen Satz:

> Die Pipeline hat verhindert, dass ...

---

# Phase 5: Fehler beheben – 10 Minuten

Untersucht:

```text
src/sensor.js
```

Anforderung:

Eine Sensornachricht ohne gültige `machineId` muss abgelehnt werden.

Die Funktion soll einen Fehler mit folgendem Text auslösen:

```text
machineId fehlt
```

Führt danach erneut aus:

```bash
npm test
```

Commit und Push:

```bash
git add src/sensor.js
git commit -m "Validate machine id in sensor messages"
git push
```

Kontrolliert den Pull Request. Alle Quality Checks sollen jetzt grün sein.

---

# Phase 6: Build-Artefakt speichern – 10 Minuten

Erweitert den Job nach dem Build um einen Upload-Step.

Verwendet:

```yaml
- name: Build-Artefakt hochladen
  uses: actions/upload-artifact@v7
  with:
    name: sensor-service-${{ github.sha }}
    path: dist/
    if-no-files-found: error
    retention-days: 7
```

Beantwortet:

1. Warum enthält der Name `${{ github.sha }}`?
2. Warum wird `dist/` und nicht der gesamte Quellcode hochgeladen?
3. Worin unterscheidet sich ein Artefakt von einem Cache?
4. Wo kann das Artefakt nach dem Workflow heruntergeladen werden?

---

# Phase 7: Zweiten Job ergänzen – 10 Minuten

Erstellt einen Job mit dem Namen `artifact-check`.

Anforderungen:

- Der Job soll erst nach `quality` laufen.
- Verwendet dafür `needs: quality`.
- Ladet das zuvor erzeugte Artefakt herunter.
- Prüft, ob `index.js` und `build-info.json` vorhanden sind.

Hilfestellung:

```yaml
- name: Build-Artefakt herunterladen
  uses: actions/download-artifact@v8
  with:
    name: sensor-service-${{ github.sha }}
    path: release/
```

Prüfung:

```yaml
- name: Inhalt prüfen
  run: |
    ls -R release
    test -f release/index.js
    test -f release/build-info.json
```

Erklärt:

> Warum muss `artifact-check` auf `quality` warten?

---

# Erweiterung: Docker-Image bauen – 15 bis 20 Minuten

Erstellt einen dritten Job `docker`.

Anforderungen:

- `needs: quality`
- Code auschecken
- Docker Buildx einrichten
- Docker-Image bauen, aber noch nicht in eine Registry pushen
- Image mit dem Git-SHA taggen

Verwendet:

```yaml
- name: Docker Buildx einrichten
  uses: docker/setup-buildx-action@v4
```

```yaml
- name: Docker-Image bauen
  uses: docker/build-push-action@v7
  with:
    context: .
    push: false
    tags: novatech/sensor-service:${{ github.sha }}
```

Beantwortet:

1. Warum ist ein SHA-Tag besser als nur `latest`?
2. Warum wird das Image in der Übung nicht gepusht?
3. Welche zusätzlichen Schritte wären für einen Push in eine Registry nötig?
4. Sollte ein Produktions-Deployment direkt nach diesem Job automatisch starten?

---

# Ergebnissicherung

Vervollständigt die Tabelle:

| Element | Funktion in der Pipeline |
|---|---|
| `on` | |
| `runs-on` | |
| `uses` | |
| `run` | |
| `needs` | |
| `github.sha` | |
| Cache | |
| Artefakt | |

## Abschlussfragen

1. Welche Stufe der Pipeline hat den eingebauten Fehler entdeckt?
2. Was wäre ohne die Pipeline wahrscheinlich passiert?
3. Welche Schritte gehören zur Continuous Integration?
4. Welcher zusätzliche Schritt wäre für Continuous Delivery nötig?
5. Wo sollte NovaTech eine menschliche Freigabe einbauen?
