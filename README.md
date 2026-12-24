# Weihnachts-Vinaigrettes

Kleine, statische Seite (keine Abhängigkeiten, kein Build).

- `index.html` – Seite und Design
- `inhalt.js` – **alle Texte**: Namen, Gerichte, Zutaten, Flaschenfarben
- `apps-script.gs` – optional, speichert Bewertungen in einer Google-Tabelle

## Bewertungen in eine Google-Tabelle schreiben

1. Neue Google-Tabelle anlegen → Erweiterungen → Apps Script.
2. Inhalt von `apps-script.gs` hineinkopieren, speichern.
3. Bereitstellen → Neue Bereitstellung → Typ „Web-App“, Ausführen als „Ich“, Zugriff „Jeder“.
4. Die angezeigte URL in `inhalt.js` bei `bewertungenUrl` eintragen.

Jede Bewertung landet dann als neue Zeile in der Tabelle (Zeit, Vinaigrette, Sterne, Name).
Ohne URL funktioniert die Seite trotzdem, die Bewertung bleibt dann nur im Browser der Person.
