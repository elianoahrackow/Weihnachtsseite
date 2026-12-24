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
      farbe: "#3a2618",            // Farbe der gezeichneten Flasche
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
      zutaten: ["Olivenöl", "Balsamico", "Schalotten", "Rôtisseur-Senf", "Feigen-Senfsauce", "Honig", "Rosmarin", "Salz", "Pfeffer"]
    },
    {
      id: "flasche-2",
      name: "Estragon-Vinaigrette",
      kurz: "Hell, frisch, mit Dijon-Senf.",
      farbe: "#dcc88f",
      foto: "",
      beschreibung:
        "Weißweinessig, in dem Schalotten, Estragon und Schnittlauch gezogen haben, dazu ordentlich Dijon-Senf. " +
        "Frisch und ein bisschen französisch, der Estragon gibt eine feine, " +
        "leicht anisartige Note.",
      haltbarkeit: "Gekühlt lagern, bis 5. Januar aufbrauchen, vor Gebrauch schütteln. Enthält Senf.",
      gerichte: [
        { name: "Grüner Blattsalat", text: "Kopfsalat, Radieschen, vielleicht ein paar Kräuter. Mehr braucht es nicht." },
        { name: "Lauwarmer Kartoffelsalat", text: "Die Kartoffeln noch warm damit mischen und eine halbe Stunde ziehen lassen." },
        { name: "Lauch mit Vinaigrette", text: "Lauch weich garen, abkühlen lassen und mit der Vinaigrette und einem gehackten Ei servieren." },
        { name: "Zu Fisch oder kaltem Hähnchen", text: "Einfach daneben oder darüber, zum Beispiel zu Lachs oder Resten vom Festessen." }
      ],
      zutaten: ["Olivenöl", "Weißweinessig", "Wasser", "Schalotten", "Dijon-Senf", "Estragon", "Schnittlauch", "Salz", "Zucker", "Pfeffer"]
    }
  ]
};
