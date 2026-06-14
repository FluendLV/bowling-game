bowling-game.ts – enthält die kompletten Spielregeln als reine Funktionen (Score berechnen, Scoreboard erstellen, Spielende erkennen und verbleibende Pins bestimmen). Kein Angular, kein State.

app.component.ts – die komplette UI. Die Würfe werden in einem Signal gespeichert, alles andere wird daraus über computed abgeleitet.

Beides wurde testgetrieben mit eigenen .spec.ts-Dateien entwickelt: bowling.spec.ts sichert die Spielregeln ab, app.component.spec.ts testet das gerenderte DOM aus Benutzersicht.

Mögliche nächste Schritte wären: den Spielstand in localStorage speichern, mehrere Spieler unterstützen, Tastatureingaben hinzufügen und einen Playwright End to End Test ergänzen – zusätzlich zu den bestehenden Jest Unit Tests.