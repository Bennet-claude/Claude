# Trainings-Zentrale

Trainings-App für Fußballer: erst ein gemeinsamer Winterplan, danach ein Plan, der zu Position, Alter, Team und Zielen passt.

- **Kein Login.** Jede Person hat ihr Konto nur auf dem eigenen Gerät (Speicher des Browsers).
- **Kein Tracking.** Keine Cookies, keine Statistik, keine Inhalte von fremden Seiten. Netlify fügt im kostenlosen Tarif sein Skript für „Powered by Netlify“ ein. Die Regeln in `site/_headers` verbieten der Seite Verbindungen zu fremden Servern.
- **KI nur, wenn man sie einschaltet, und erst ab 16.** Ohne KI folgen die Coaches festen Regeln. Mit KI gehen Frage, Position, Altersgruppe, Ziele, Material und die Einheiten von heute und morgen (auch eigene Workouts) an `netlify/functions/coach`. Plant die KI die Woche, kommen Umfang, Tage mit Team und Spiel und die Einheiten der Woche dazu. Die Funktion speichert keine Fragen und keine Antworten, sie zählt nur mit, begrenzt pro Tag insgesamt und pro Internetanschluss.
- **Eigene Workouts aus einem Satz.** Klare Wünsche liest die App selbst auf dem Gerät. Nur besondere Wünsche gehen an die KI. Was die KI baut, prüfen Server und App noch einmal gegen feste Listen.
- **Knie und Schulter.** Wer es einschaltet, bekommt jeden Tag eine kurze Pflege-Einheit. Die Auswahl bleibt auf dem Gerät und geht nicht an die KI.
- **Schutzregeln.** Schmerzen, Krankheit, Essen, Mittel und Notlagen erkennt `guard.mjs` im Browser und auf dem Server. Dafür gibt es feste Antworten ohne KI.
- **Offline.** Nach dem ersten Öffnen startet die App auch ohne Internet, nur die KI nicht.

`site/` ist die fertige Seite, `netlify/functions/` der kleine Server-Teil.

Die App ersetzt keinen Arzt, keine Physiotherapie und keinen Trainer.
