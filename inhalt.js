// ------------------------------------------------------------
// ALLE TEXTE DER SEITE STEHEN HIER.
// Platzhalter einfach überschreiben, der Rest passt sich an.
// ------------------------------------------------------------

window.INHALT = {
  gruss: {
    titel: "Frohe Weihnachten!",
    text:
      "Dieses Jahr gibt es von mir etwas Selbstgemachtes: zwei Vinaigrettes, " +
      "in meiner Küche angerührt und abgefüllt. Tippt auf ein Fläschchen und " +
      "ihr seht, wozu es am besten passt.",
    unterschrift: "Elia"
  },

  // Adresse des Google-Skripts für die Bewertungen (siehe README).
  // Leer lassen, solange es noch nicht eingerichtet ist.
  bewertungenUrl: "",

  vinaigrettes: [
    {
      id: "flasche-1",
      name: "Vinaigrette Nr. 1",
      kurz: "Platzhalter: hell, frisch, mit Zitrone und Senf.",
      farbe: "#d9b44a",            // Farbe der gezeichneten Flasche
      foto: "",                    // später z. B. "bilder/flasche-1.jpg"
      beschreibung:
        "Hier kommt eine kurze Beschreibung hin: wie sie schmeckt, was drin ist, " +
        "wie lange sie hält.",
      haltbarkeit: "Im Kühlschrank etwa 3 Wochen. Vor Gebrauch schütteln.",
      gerichte: [
        { name: "Feldsalat mit Birne und Walnüssen", text: "Platzhalter: ein, zwei Sätze, wie man sie dazu benutzt." },
        { name: "Ofengemüse", text: "Platzhalter: nach dem Backen darüberträufeln." },
        { name: "Linsensalat", text: "Platzhalter: noch warm untermischen, dann zieht sie gut ein." }
      ],
      rezept: {
        menge: "Für ein Fläschchen (ca. 250 ml)",
        zutaten: ["Platzhalter-Zutat 1", "Platzhalter-Zutat 2", "Platzhalter-Zutat 3"],
        schritte: ["Platzhalter: erster Schritt.", "Platzhalter: zweiter Schritt."]
      }
    },
    {
      id: "flasche-2",
      name: "Vinaigrette Nr. 2",
      kurz: "Platzhalter: dunkel, kräftig, mit Balsamico.",
      farbe: "#7a2430",
      foto: "",
      beschreibung:
        "Hier kommt eine kurze Beschreibung hin: wie sie schmeckt, was drin ist, " +
        "wie lange sie hält.",
      haltbarkeit: "Im Kühlschrank etwa 3 Wochen. Vor Gebrauch schütteln.",
      gerichte: [
        { name: "Rucola mit Parmesan", text: "Platzhalter: ein, zwei Sätze, wie man sie dazu benutzt." },
        { name: "Gegrillter Ziegenkäse", text: "Platzhalter: ein paar Tropfen zum Schluss." },
        { name: "Rote Bete", text: "Platzhalter: einfach darübergeben und kurz ziehen lassen." }
      ],
      rezept: {
        menge: "Für ein Fläschchen (ca. 250 ml)",
        zutaten: ["Platzhalter-Zutat 1", "Platzhalter-Zutat 2", "Platzhalter-Zutat 3"],
        schritte: ["Platzhalter: erster Schritt.", "Platzhalter: zweiter Schritt."]
      }
    }
  ],

  // Fünf Fragen. "richtig" ist die Nummer der richtigen Antwort (0 = erste).
  fragen: [
    { frage: "Platzhalter-Frage 1?", antworten: ["Antwort A", "Antwort B", "Antwort C"], richtig: 0 },
    { frage: "Platzhalter-Frage 2?", antworten: ["Antwort A", "Antwort B", "Antwort C"], richtig: 1 },
    { frage: "Platzhalter-Frage 3?", antworten: ["Antwort A", "Antwort B", "Antwort C"], richtig: 2 },
    { frage: "Platzhalter-Frage 4?", antworten: ["Antwort A", "Antwort B", "Antwort C"], richtig: 0 },
    { frage: "Platzhalter-Frage 5?", antworten: ["Antwort A", "Antwort B", "Antwort C"], richtig: 1 }
  ]
};
