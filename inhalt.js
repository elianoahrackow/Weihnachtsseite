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
      name: "Balsamico mit Feige und Rosmarin",
      kurz: "Dunkel, rund und leicht süß.",
      farbe: "#5b1f24",            // Farbe der gezeichneten Flasche
      foto: "",                    // später z. B. "bilder/flasche-1.jpg"
      beschreibung:
        "Balsamico, über Nacht mit Schalotten und Rosmarin gezogen, dazu Senf, " +
        "ein bisschen Feigen-Senfsauce und Honig. Kräftig, aber nicht scharf, " +
        "mit einer leichten Süße, die gut zu Käse und allem aus dem Ofen passt.",
      haltbarkeit: "Gekühlt lagern, bis 5. Januar aufbrauchen, vor Gebrauch schütteln. Enthält Senf.",
      gerichte: [
        { name: "Feldsalat mit Birne und Walnüssen", text: "Der Klassiker dafür. Mit etwas Ziegenkäse oder Blauschimmelkäse obendrauf wird es fast ein Hauptgericht." },
        { name: "Ofengemüse mit Kürbis und Roter Bete", text: "Nach dem Backen noch warm darüberträufeln, dann zieht es richtig ein." },
        { name: "Gebackener Ziegenkäse oder Halloumi", text: "Ein paar Löffel über den heißen Käse geben, dazu Rucola." },
        { name: "Linsensalat", text: "Belugalinsen oder Berglinsen noch lauwarm damit anmachen, Rucola und Feta dazu." }
      ],
      rezept: {
        menge: "Für ein Fläschchen (ca. 250 ml)",
        zutaten: [
          "65 ml Balsamico",
          "½ Schalotte, sehr fein gewürfelt",
          "1 kleines Stück Rosmarinzweig",
          "¼ TL Salz",
          "2 TL Rôtisseur-Senf (ca. 10 g)",
          "2 TL Feigen-Senfsauce (ca. 10 g)",
          "1 TL Honig",
          "Pfeffer",
          "170 ml Olivenöl"
        ],
        schritte: [
          "Balsamico mit Schalotte, Rosmarin und Salz verrühren und abgedeckt 1 bis 2 Stunden im Kühlschrank ziehen lassen.",
          "Durch ein feines Sieb gießen und die Schalotten gut ausdrücken.",
          "Senf, Feigen-Senfsauce und Honig einrühren.",
          "Das Olivenöl langsam unterrühren, bis alles schön verbunden ist.",
          "Mit Pfeffer abschmecken, abfüllen und kalt stellen. Vor Gebrauch schütteln."
        ]
      }
    },
    {
      id: "flasche-2",
      name: "Estragon-Vinaigrette",
      kurz: "Hell, frisch, mit Dijon-Senf.",
      farbe: "#d4b24c",
      foto: "",
      beschreibung:
        "Weißweinessig mit Schalotten und Estragon, dazu ordentlich Dijon-Senf. " +
        "Frisch und ein bisschen französisch, der Estragon gibt eine feine, " +
        "leicht anisartige Note.",
      haltbarkeit: "Gekühlt lagern, bis 5. Januar aufbrauchen, vor Gebrauch schütteln. Enthält Senf.",
      gerichte: [
        { name: "Grüner Blattsalat", text: "Kopfsalat, Radieschen, vielleicht ein paar Kräuter. Mehr braucht es nicht." },
        { name: "Lauwarmer Kartoffelsalat", text: "Die Kartoffeln noch warm damit mischen und eine halbe Stunde ziehen lassen." },
        { name: "Lauch vinaigrette", text: "Lauch weich garen, abkühlen lassen und mit der Vinaigrette und einem gehackten Ei servieren." },
        { name: "Zu Fisch oder kaltem Hähnchen", text: "Einfach daneben oder darüber, zum Beispiel zu Lachs oder Resten vom Festessen." }
      ],
      rezept: {
        menge: "Für ein Fläschchen (ca. 250 ml)",
        zutaten: [
          "50 ml Weißweinessig",
          "20 ml Wasser",
          "1 kleine Schalotte, sehr fein gewürfelt",
          "1 TL getrockneter Estragon",
          "¼ TL Salz",
          "1 Prise Zucker",
          "1 EL Dijon-Senf (ca. 16 g)",
          "Pfeffer",
          "170 ml Olivenöl"
        ],
        schritte: [
          "Essig, Wasser, Schalotte, Estragon, Salz und Zucker verrühren und abgedeckt 1 bis 2 Stunden im Kühlschrank ziehen lassen.",
          "Durch ein feines Sieb gießen und die Schalotten gut ausdrücken.",
          "Den Dijon-Senf einrühren.",
          "Das Olivenöl langsam unterrühren, bis alles schön verbunden ist.",
          "Mit Pfeffer abschmecken, abfüllen und kalt stellen. Vor Gebrauch schütteln."
        ]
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
