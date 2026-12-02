# Weihnachts-Vinaigrettes

Kleine, statische Seite (keine Abhängigkeiten, kein Build).

- `index.html` – Seite und Design
- `inhalt.js` – **alle Texte**: Namen, Gerichte, Rezepte, die fünf Fragen
- `apps-script.gs` – optional, speichert Bewertungen in einer Google-Tabelle
- `bilder/` – hier die echten Fotos ablegen und in `inhalt.js` bei `foto` eintragen

## Bewertungen in eine Google-Tabelle schreiben

1. Neue Google-Tabelle anlegen → Erweiterungen → Apps Script.
2. Inhalt von `apps-script.gs` hineinkopieren, speichern.
3. Bereitstellen → Neue Bereitstellung → Typ „Web-App“, Ausführen als „Ich“, Zugriff „Jeder“.
4. Die angezeigte URL in `inhalt.js` bei `bewertungenUrl` eintragen.

Jede Bewertung landet dann als neue Zeile in der Tabelle (Zeit, Vinaigrette, Sterne, Name).
Ohne URL funktioniert die Seite trotzdem, die Bewertung bleibt dann nur im Browser der Person.

## Hinweis zum Rätsel
Die Antworten stehen im Quelltext. Für die Familie reicht das; wirklich geheim ist es nicht.
