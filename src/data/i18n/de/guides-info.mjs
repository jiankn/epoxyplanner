// 15 guides + 8 hub/info/legal pages = 23 pages for German (de).

export const deGuidesInfo = {
  "epoxy-coverage-chart": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Verbrauch Tabelle: Wie weit reichen 1 kg & 1 Liter pro m²?",
    h1: "Epoxidharz-Verbrauchstabelle pro m²",
    description: "Übersichtstabelle: Wie viele m² schaffen 1 kg, 1 Liter, 5 kg und 20 kg Epoxidharz bei Schichtdicken von 0,3 mm bis 3 mm?",
    intro: "Schnelle Referenztabelle zum Umrechnen von Schichtdicke (mm), Litern pro m² und Kilogramm pro m² vor dem Gebindekauf.",
    primaryKeyword: "epoxidharz verbrauch tabelle",
    supportingKeywords: ["wie weit reicht 1 kg epoxidharz", "1 kg epoxidharz wie viel m2", "epoxidharz menge pro m2"],
    searchAliases: ["verbrauchstabelle epoxidharz", "epoxidharz reichweite tabelle"],
    answerHeading: "Wie weit reichen 1 Liter und 1 kg Epoxidharz?",
    answer: "Bei 1 mm Nassschicht deckt 1 Liter exakt 1 m² netto (0,91 m² inkl. 10 % Reserve). Bei typischer Dichte von 1,10 kg/L entspricht 1 kg (~0,91 L) ca. 0,91 m² bei 1 mm oder 0,45 m² bei 2 mm. Bei gerollter Bodenbeschichtung (0,25 kg/m²/Lage) schafft 1 kg bis zu 4 m² in einer Schicht.",
    sections: [
      { title: "Rechenbeispiel", body: "Was ändert sich beim Produktwechsel? Der erste Divisor liefert das Mischvolumen, der letzte berücksichtigt 10 % Zuschlag auf den Nettobedarf. Prüfe die Dichte von A+B.", points: ["5 kg ÷ 1,10 kg/L ÷ 2 mm ÷ 1,10 ≈ 2,07 m²", "5 kg ÷ 1,47 kg/L ÷ 2 mm ÷ 1,10 ≈ 1,55 m²"] },
      {
        title: "Verbrauch nach Schichtdicke (Dichte 1,10 kg/L)",
        table: {
          headers: ["Nassschichtdicke", "Liter / m²", "kg / m²", "m² pro 1 L", "m² pro 1 kg"],
          rows: [
            ["0,3 mm (Grundierung / Rollanstrich)", "0,30 L", "0,33 kg", "3,33 m²", "3,03 m²"],
            ["0,5 mm (Dickschicht-Anstrich)", "0,50 L", "0,55 kg", "2,00 m²", "1,82 m²"],
            ["1,0 mm (dünne Versiegelung)", "1,00 L", "1,10 kg", "1,00 m²", "0,91 m²"],
            ["2,0 mm (Verlaufbeschichtung / Tisch)", "2,00 L", "2,20 kg", "0,50 m²", "0,45 m²"],
            ["3,0 mm (starke Deckschicht)", "3,00 L", "3,30 kg", "0,33 m²", "0,30 m²"]
          ],
          note: "Rechnerische Werte ohne Reserve (8–12 % einplanen). Bei pigmentierten Bodenharzen (~1,40–1,48 kg/L) L/m² mit der Datenblatt-Dichte multiplizieren."
        }
      }
    ],
    faq: [
      { q: "Warum ist der Praxisverbrauch oft höher als die Tabelle?", a: "Rauer Beton, kleine Unebenheiten sowie Reste in Eimer und Rolle erhöhen den Bedarf meist um 8 bis 15 %." }
    ]
  },

  "how-to-measure-a-river-table-for-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Rivertisch richtig ausmessen: Harzmenge für Baumkanten berechnen",
    h1: "Rivertisch richtig ausmessen vor dem Epoxidharz-Kauf",
    description: "So misst du unregelmäßige Naturkanten (Baumkanten) eines Rivertisches per Abschnittsmethode, um Liter und Kilogramm genau zu bestimmen.",
    intro: "Naturbelassene Holzkanten schwanken stark in der Breite. Mit der Abschnittsmethode bestimmst du das exakte Flussvolumen vor der Bestellung.",
    primaryKeyword: "rivertisch richtig ausmessen",
    supportingKeywords: ["rivertisch harzmenge ausmessen", "baumkante epoxidharz volumen"],
    searchAliases: ["rivertisch ausmessen", "flussbreite rivertisch messen"],
    answerHeading: "Wie misst man einen geschwungenen Flusskanal exakt aus?",
    answer: "Teile die Tischlänge in 4 bis 6 gleich lange Abschnitte, miss mittig in jedem Abschnitt die lichte Breite zwischen den Bohlen und bilde den Durchschnitt. Länge × Durchschnittsbreite × Tiefe in cm geteilt durch 1.000 ergibt die Liter.",
    comparisonColumn: "Abschnitt",
    sections: [
      { title: "Rechenbeispiel", body: "Teile den 180 cm langen Fluss in drei gleich lange Abschnitte. Miss jeweils die mittlere Breite auf Gusshöhe. Die größte Breite über die ganze Länge ergäbe 2,052 L zu viel. Bei wechselnder Tiefe jeden Abschnitt einzeln berechnen.", points: ["60 × (12 + 15 + 18) × 3,8 ÷ 1 000 = 10,26 L", "180 × 18 × 3,8 ÷ 1 000 = 12,312 L"] },
      { title: "Praxis-Ablauf vor der Bestellung", body: "1) Gehobelte Bohlen endgültig in der Form ausrichten. 2) Alle 30 cm Messpunkte markieren. 3) Lichte Breite und Füllhöhe in cm notieren. 4) 10–15 % Reserve für Holzsaugverlust addieren." }
    ],
    faq: [
      { q: "Sollte lose Rinde vor dem Messen entfernt werden?", a: "Ja, entferne lose Rinde komplett und bürste die Baumkante sauber, bevor du die endgültige Breite misst." }
    ]
  },

  "deep-pour-vs-table-top-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Tiefengussharz vs. Beschichtungsharz: Welches Epoxidharz wofür?",
    h1: "Tiefengussharz vs. Beschichtungsharz im Vergleich",
    description: "Gießgrenzen im Datenblatt lesen · Für FlowCast sind unter den angegebenen Bedingungen 13 bis 38 mm bei bis zu 30 L genannt.",
    intro: "Wie verteilen sich dieselben 3 L auf einer dünnen Platte und in einem schmalen Kanal?",
    primaryKeyword: "tiefengussharz vs beschichtungsharz",
    supportingKeywords: ["welches epoxidharz für tisch", "unterschied tiefenguss und beschichtungsharz", "gießharz vs laminierharz"],
    searchAliases: ["deep pour vs table top epoxidharz", "tiefenguss oder beschichtungsharz"],
    answerHeading: "Wann Tiefengussharz und wann Beschichtungsharz verwenden?",
    answer: "Beide Projekte benötigen 3 L. Für die Platte zählen Verlauf und Mindestschichtdicke. Prüfe für den Kanal die zulässige Gießhöhe zusammen mit Volumen, Formmaterial und Prüftemperatur.",
    comparisonColumn: "Fläche",
    sections: [
      { title: "Rechenbeispiel", body: "1,5 m² × 2 mm = 3 L", points: ["0,10 m² × 30 mm = 3 L"] },
      { title: "Kontrolle vor Ort", body: "Die zulässige Höhe hängt von der Rezeptur ab. Suche die Tabelle zur Form deines Werkstücks und notiere die Grenzen je Schicht und Mischansatz." },
      { title: "Gießgrenzen im Datenblatt lesen", body: "Für FlowCast sind unter den angegebenen Bedingungen 13 bis 38 mm bei bis zu 30 L genannt. Der 30-mm-Kanal erfüllt diese erste Bedingung. Die 2-mm-Schicht unterschreitet die Mindesthöhe. Prüfe die genaue Produktversion." }
    ]
  },

  "epoxy-waste-factor-guide": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Reserve berechnen: Wie viel Prozent Zuschlag sind sinnvoll?",
    h1: "Epoxidharz-Reserve: Wie viel Prozent extra kaufen?",
    description: "Feste Verluste herausrechnen · Bleiben je Ansatz 20 mL im Becher, gehen bei vier Ansätzen 80 mL verloren.",
    intro: "Vergleiche bei 8,8 L Nettobedarf, wie sich der Zuschlag auf die Anzahl der 5-Liter-Sets auswirkt.",
    primaryKeyword: "epoxidharz reserve berechnen",
    supportingKeywords: ["epoxidharz zuschlag prozent", "epoxidharz abfallfaktor", "wie viel epoxidharz mehr kaufen"],
    searchAliases: ["sicherheitszuschlag epoxidharz", "reserve epoxidharz prozent"],
    answerHeading: "Wie viel Prozent Reserve sollte man einrechnen?",
    answer: "Ab rund 13,64 % Zuschlag brauchst du ein drittes Gebinde. Vergleiche den Verbrauch einer Probefläche mit ihrem Sollvolumen. Ziehe bereits erfasste Kanten ab, bevor du die Differenz als Verlust ansetzt.",
    comparisonColumn: "Reserve",
    sections: [
      { title: "Rechenbeispiel", body: "8,8 L × 1,08 = 9,504 L → 2 × 5 L", points: ["8,8 L × 1,15 = 10,12 L → 3 × 5 L"] },
      { title: "Kontrolle vor Ort", body: "Wiege das Material vor und nach dem Versuch. 560 g Verbrauch statt geplanter 500 g ergeben 12 % Mehrbedarf. Wiederhole den Versuch auf vergleichbarem Untergrund." },
      { title: "Feste Verluste herausrechnen", body: "Bleiben je Ansatz 20 mL im Becher, gehen bei vier Ansätzen 80 mL verloren. Das sind 8 % von 1 L und nur 1 % von 8 L. Wiederhole die Probe mit demselben Becher und der geplanten Zahl an Ansätzen." }
    ]
  },

  "polyaspartic-vs-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Polyaspartic vs. Epoxidharz: Kosten, UV-Schutz & Haltbarkeit im Vergleich",
    h1: "Polyaspartic vs. Epoxidharz für Garage und Boden",
    description: "Sind beide Angebote vergleichbar? · Frage nach den Produktnamen je Schicht und der Prüfung der Farbveränderung.",
    intro: "Rechtfertigt eine kürzere Sperrzeit den Aufpreis der Versiegelung? Vergleiche bei gleichem Unterbau zwei Systeme mit angenommenen Literpreisen.",
    primaryKeyword: "polyaspartic vs epoxidharz",
    supportingKeywords: ["polyurea vs epoxidharz boden", "epoxidharz uv beständig", "garagenboden polyaspartic oder epoxid"],
    searchAliases: ["polyaspartic oder epoxidharz", "epoxidharz vs polyaspartic"],
    answerHeading: "Was ist der Unterschied zwischen Epoxidharz und Polyaspartic?",
    answer: "Vergleiche zwei Epoxidschichten mit einer Grundschicht plus freigegebener Polyaspartic-Versiegelung. Im fiktiven Angebot in Euro beträgt der Unterschied 1 €/m². Frage nach Farbänderung unter UV-Licht, Überarbeitungsintervall und Befahrbarkeit.",
    comparisonColumn: "Fläche",
    sections: [
      { title: "Rechenbeispiel", body: "36 m² × 2 × 0,20 L/m² × 25 = 360", points: ["36 m² × (0,20 L/m² × 25 + 0,15 L/m² × 40) = 396"] },
      { title: "Kontrolle vor Ort", body: "Bewerte die Sperrzeit. Spart ein Tag 50 € bei 36 € Mehrkosten, bleiben 14 € Vorteil. Lass dir die Frist für die Bedingungen vor Ort schriftlich bestätigen." },
      { title: "Sind beide Angebote vergleichbar?", body: "Frage nach den Produktnamen je Schicht und der Prüfung der Farbveränderung. Vergleiche Trockenschichtdicke, Untergrundvorbereitung, Struktur und Pflege. Fehlt der Betonschliff in einem Angebot, lass ihn vor dem Preisvergleich je m² ergänzen." }
    ]
  },

  "epoxy-floor-pros-and-cons": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Boden: Vor- und Nachteile, Haltbarkeit & Erfahrungen",
    h1: "Epoxidharz-Boden: Vor- und Nachteile im Praxischeck",
    description: "Was kostet eine kleine Reparatur? · Ist das kleinste Set 2 kg schwer, verbraucht die 0,5-kg-Reparatur nur ein Viertel des Einkaufs.",
    intro: "Vergleiche Ausbesserung und Komplettsanierung bei 0,25 kg/m² und 2-kg-Gebinden.",
    primaryKeyword: "epoxidharz boden vor und nachteile",
    supportingKeywords: ["epoxidharz boden nachteile", "garage epoxidharz nachteile", "kunstharzboden haltbarkeit"],
    searchAliases: ["epoxidharz boden vor- und nachteile", "vorteile nachteile epoxidboden"],
    answerHeading: "Lohnt sich ein Epoxidharz-Boden und wie lange hält er?",
    answer: "Ein fugenarmer Boden ist leicht zu wischen, Ausbesserungen können sichtbar bleiben. Vergleiche die gesamte Fläche mit der Fahrspur allein. Halte Farbe, Charge und Struktur fest und teste die Reinigung eines rutschhemmenden Musters.",
    comparisonColumn: "Reparatur",
    sections: [
      { title: "Rechenbeispiel", body: "24 m² × 0,25 kg/m² = 6 kg", points: ["2 m² × 0,25 kg/m² = 0,5 kg"] },
      { title: "Kontrolle vor Ort", body: "Die Nutzungsdauer hängt von Belastung, Wasser und Pflege ab. Frage nach Garantieausschlüssen für Reifen, Kratzer und Feuchte. Plane beim Vergleich mit Fliesen die Erneuerung der Deckschicht ein." },
      { title: "Was kostet eine kleine Reparatur?", body: "Ist das kleinste Set 2 kg schwer, verbraucht die 0,5-kg-Reparatur nur ein Viertel des Einkaufs. Prüfe die Mindestmischmenge und ob die ursprüngliche Struktur noch erhältlich ist." }
    ]
  },

  "how-to-epoxy-a-garage-floor": {
    pageType: "guide",
    category: "guide",
    title: "Garagenboden mit Epoxidharz beschichten: Schritt-für-Schritt-Anleitung",
    h1: "Garagenboden mit Epoxidharz beschichten: Anleitung",
    description: "Wann die Kalkulation neu prüfen? · Werden auf der ersten Bahn 2,7 kg verbraucht, miss die tatsächliche Breite.",
    intro: "Plane den Boden in Bahnen zu je 9 m². Vergleiche den laufenden Verbrauch je Schicht mit dem Soll, bevor du das nächste Gebinde öffnest.",
    primaryKeyword: "epoxidharz anleitung",
    supportingKeywords: ["garagenboden epoxidharz anleitung", "epoxidharz boden selber machen", "epoxidharz boden streichen"],
    searchAliases: ["garagenboden beschichten anleitung", "epoxidboden verlegen anleitung"],
    answerHeading: "Wie beschichte ich einen Garagenboden Schritt für Schritt?",
    answer: "Prüfe vor dem Kauf Feuchte, Betonfestigkeit und die geforderte Vorbehandlung. Markiere vier Bahnen zur Verbrauchskontrolle. Hier entfallen 2,25 kg je Schicht auf eine Bahn. Notiere den Beginn und prüfe im Datenblatt, wann du überarbeiten und wieder parken darfst.",
    comparisonColumn: "Bahnen",
    sections: [
      { title: "Rechenbeispiel", body: "6 × 6 m = 36 m² → 4 × 9 m²", points: ["9 m² × 0,25 kg/m² × 2 = 4,5 kg"] },
      { title: "Kontrolle vor Ort", body: "Vergleiche die Messwerte der Bodenplatte mit dem Datenblatt. Plane Reparaturen, mechanische Vorbereitung, Entstauben, Grundierung und Deckschicht getrennt. Lies vor Beginn das Sicherheitsdatenblatt." },
      { title: "Wann die Kalkulation neu prüfen?", body: "Werden auf der ersten Bahn 2,7 kg verbraucht, miss die tatsächliche Breite. Hochgerechnet wären es 10,8 kg je Schicht statt 9 kg. Prüfe Dicke, Saugfähigkeit und Produkt vor der Übertragung auf die zweite Schicht." }
    ]
  },

  "epoxy-resin-calculators-by-brand": {
    pageType: "guide",
    category: "guide",
    allowAds: false,
    title: "Epoxidharz Verbrauch & Mischverhältnis nach Hersteller (TDS-Übersicht)",
    h1: "Gebindegrößen, Dichten & Mischverhältnisse nach Hersteller",
    description: "Vergleiche 14 Produkte anhand der Herstellerangaben. Prüfe A:B nach Gewicht und Volumen sowie die Mischdichte in kg/L bei TotalBoat, EcoPoxy und Sikafloor.",
    intro: "Vergleiche veröffentlichte Kennwerte aus Original-Datenblättern und übernehme Dichte sowie Mischverhältnis direkt in deine Kalkulation.",
    primaryKeyword: "epoxidharz verbrauch nach hersteller",
    supportingKeywords: ["sikafloor 264 plus datenblatt", "epoxidharz marken vergleich", "epodex mischverhältnis"],
    searchAliases: ["hersteller datenblätter epoxidharz", "epoxidharz marken dichte"],
    answerHeading: "Warum weichen Verbrauch und Dichte je nach Marke ab?",
    answer: "Ungefüllte Gießharze liegen bei ~1,10 kg/L, während gefüllte 2K-Bodenbeschichtungen wie Sikafloor-264 Plus rund 1,48 kg/L erreichen. Zudem unterscheiden sich Festkörperanteil und maximale Gießhöhe.",
    sections: [
      { title: "Rechenbeispiel", body: "TableTop gibt 1:1 nach Volumen und 1,2:1 nach Gewicht an. Teile für die Waage 660 g durch 2,2 Anteile. Die Beispiele sind unabhängig voneinander. Prüfe Härter, Versionsstand und Land vor der Übernahme.", points: ["TotalBoat TableTop · 600 mL → 300 + 300 mL", "TotalBoat TableTop · 660 g → 360 + 300 g"] },
      { title: "Die 3 Pflichtwerte aus jedem technischen Merkblatt (TDS)", body: "1) Mischverhältnis (Gewicht vs. Volumen); 2) Mischdichte A+B in kg/L; 3) Verbrauch je Schicht (kg/m²) bzw. maximale Gießhöhe bei 20 °C." }
    ],
    faq: [
      { q: "Ersetzt diese Übersicht das Etikett meines gekauften Gebindes?", a: "Nein — prüfe immer das aktuelle Datenblatt deiner exakten Charge." }
    ]
  },

  "river-table-epoxy-cost": {
    pageType: "guide",
    category: "guide",
    title: "Rivertisch Epoxidharz Kosten: Materialbudget in Euro kalkulieren",
    h1: "Was kostet ein selbst gebauter Rivertisch?",
    description: "Was gilt beim Einkauf nach Gewicht? · 11,49 L erfordern bei 1,10 kg/L rund 12,64 kg.",
    intro: "Miss vor der Bestellung noch einmal nach. Bei 180 cm Länge und 3,8 cm Tiefe kann ein Zentimeter Breite die Zahl der 4-Liter-Sets ändern.",
    primaryKeyword: "rivertisch kosten",
    supportingKeywords: ["rivertisch epoxidharz kosten", "epoxidharz tisch kosten selber machen", "was kostet ein epoxidharz tisch"],
    searchAliases: ["kosten rivertisch selber bauen", "epoxidharz tisch budget"],
    answerHeading: "Wie hoch sind die Materialkosten für einen 180-cm-Rivertisch?",
    answer: "Rechenbeispiel für einen Rivertisch mit 4-Liter-Sets zu 30 €/L. Kaufe 12 L und rechne 180 € für Holz und 45 € für Form und Finish dazu. Ein Zentimeter mehr mittlere Breite erhöht den Bedarf auf 12,26 L und erfordert ein viertes Set.",
    comparisonColumn: "Breite",
    sections: [
      { title: "Rechenbeispiel", body: "180 × 15 × 3,8 cm³ ÷ 1 000 × 1,12 ≈ 11,49 L", points: ["3 × 4 L × 30 + 180 + 45 = 585"] },
      { title: "Kontrolle vor Ort", body: "Bei 30 €/L beträgt der Verbrauchswert für 11,49 L rund 344,70 €. Du zahlst 360 €. Ziehe Reste nur ab, wenn sie lagerfähig und für einen weiteren Auftrag nutzbar sind." },
      { title: "Was gilt beim Einkauf nach Gewicht?", body: "11,49 L erfordern bei 1,10 kg/L rund 12,64 kg. Drei 4-kg-Sets reichen nicht. Teile den Angebotspreis durch das nutzbare Volumen von A+B, bevor du den Beispielpreis ersetzt." }
    ]
  },

  "epoxy-countertop-cost": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Arbeitsplatte Kosten: Preisvergleich DIY vs. Handwerker",
    h1: "Was kostet eine Küchenarbeitsplatte aus Epoxidharz?",
    description: "Was bleibt vom zweiten Set? · Mit Kanten steigt der Bedarf auf 7,04 L.",
    intro: "Vergleiche drei Schichtdicken auf 3 m² mit 10 % Reserve. Die Harzkosten berücksichtigen ganze 4-Liter-Sets.",
    primaryKeyword: "epoxidharz arbeitsplatte kosten",
    supportingKeywords: ["küchenarbeitsplatte epoxidharz preis", "arbeitsplatte beschichten kosten", "epoxidharz küche kosten"],
    searchAliases: ["preis epoxidharz arbeitsplatte", "arbeitsplatte epoxidharz budget"],
    answerHeading: "Was kostet das Beschichten einer 3-m²-Arbeitsplatte?",
    answer: "Rechenbeispiel für eine Arbeitsplatte mit 36 € für Grundierung und Verbrauchsmaterial. Sechs Arbeitsstunden zu je 35 € erhöhen die Summe auf 470 €. Prüfe, ob beide Angebote Ausschnitte, Kanten und den Ausbau der Spüle enthalten.",
    comparisonColumn: "Schichtdicke",
    sections: [
      { title: "Rechenbeispiel", body: "3 m² × 2 mm × 1,10 = 6,6 L → 2 × 4 L", points: ["8 L × 28 + 36 = 260 → 260 + 6 × 35 = 470"] },
      { title: "Kontrolle vor Ort", body: "Miss die sichtbaren Kanten. Bei 5 m Länge und 4 cm Höhe kommen 0,20 m² und mit gleicher Reserve 0,44 L hinzu. Die beiden Sets reichen weiterhin." },
      { title: "Was bleibt vom zweiten Set?", body: "Mit Kanten steigt der Bedarf auf 7,04 L. Es bleiben 0,96 L. Braucht ein weiteres Teil 1,2 L, kalkuliere ein zusätzliches Set oder ein passendes Kleingebinde ein." }
    ]
  },

  "epoxy-pour-depth-guide": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Trocknungszeit, Aushärtung & maximale Gießhöhe",
    h1: "Epoxidharz Trocknungszeit, Aushärtung & maximale Gießhöhe",
    description: "Warum die Resthöhe prüfen? · Zwei Schichten zu 25 mm ließen 10 mm übrig.",
    intro: "Plane die Zeit anhand der Schichtzahl. Vergleiche auf 0,20 m² gleich hohe Schichten mit angenommenen Grenzen von 15 und 25 mm je Guss.",
    primaryKeyword: "epoxidharz trocknungszeit",
    supportingKeywords: ["epoxidharz aushärtung", "epoxidharz aushärtungszeit", "epoxidharz maximale gießhöhe"],
    searchAliases: ["wie lange trocknet epoxidharz", "aushärtungszeit epoxidharz"],
    answerHeading: "Wie lange braucht Epoxidharz zum Trocknen und Aushärten?",
    answer: "Bei angenommenen 25 mm Obergrenze müssen auch 20 mm und 4 L je Schicht zu Mindesthöhe und Wärmeentwicklung passen. Notiere Topfzeit, Überarbeitungsfenster, Entformzeit und vollständige Aushärtung bei der gemessenen Temperatur getrennt.",
    comparisonColumn: "Gesamttiefe",
    sections: [
      { title: "Rechenbeispiel", body: "60 mm ÷ 25 mm → 3 × 20 mm", points: ["0,20 m² × 20 mm = 4 L"] },
      { title: "Kontrolle vor Ort", body: "Eine grifffeste Oberfläche kann unter Last noch nachgeben. Nennt das Datenblatt nur Zeiten für 23 °C und hast du 16 °C in der Werkstatt, frage nach der passenden Aushärtekurve." },
      { title: "Warum die Resthöhe prüfen?", body: "Zwei Schichten zu 25 mm ließen 10 mm übrig. Bei einer Mindesthöhe von 15 mm wäre das zu wenig. Drei gleiche Schichten zu 20 mm erfüllen beide geometrischen Grenzen des Beispiels." }
    ]
  },

  "seal-coat-vs-flood-coat": {
    pageType: "guide",
    category: "guide",
    title: "Grundierung (Seal Coat) vs. Deckschicht (Flood Coat) bei Epoxidharz",
    h1: "Grundierschicht (Seal Coat) vs. Deckschicht (Flood Coat)",
    description: "Ändert sich der Einkauf der Grundierung? · Bei 1-Liter-Dosen steigt der Einkauf nach der Probe von einer auf zwei Dosen.",
    intro: "Schätze die Grundierung für 3 m² anhand einer Probe von 0,25 m². Die Bestellung enthält 10 % Reserve und ganze Litergebinde.",
    primaryKeyword: "grundierung vs deckschicht epoxidharz",
    supportingKeywords: ["seal coat und flood coat", "holz vor epoxidharz versiegeln", "deckschicht tisch epoxidharz"],
    searchAliases: ["seal coat vs flood coat epoxid", "versiegelung vs deckschicht harz"],
    answerHeading: "Was ist der Unterschied zwischen Seal Coat und Flood Coat?",
    answer: "Die erste Schicht verschließt Poren, die zweite bildet die Deckschicht. Bei unterschiedlichen Produkten jede Bestellung einzeln aufrunden. Prüfe Saugfähigkeit, Überarbeitungsfenster und die nötige Zwischenbehandlung.",
    comparisonColumn: "Probe",
    sections: [
      { title: "Rechenbeispiel", body: "3 m² × 0,3 mm × 1,10 = 0,99 L", points: ["3 m² × 2 mm × 1,10 = 6,60 L"] },
      { title: "Kontrolle vor Ort", body: "Auf 0,25 m² wurden 100 mL Grundierung verbraucht. Das ergibt 0,40 L/m². Korrigiere die Bestellung für 3 m² mit 10 % Reserve auf 1,32 L." },
      { title: "Ändert sich der Einkauf der Grundierung?", body: "Bei 1-Liter-Dosen steigt der Einkauf nach der Probe von einer auf zwei Dosen. Die Deckschicht bleibt unverändert. Notiere Chargen und Fristen für jedes Produkt separat." }
    ]
  },

  "how-to-prevent-epoxy-leaks": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Schalung abdichten: So verhinderst du Lecks beim Gießen",
    h1: "Epoxidharz-Schalung dicht bauen und Lecks verhindern",
    description: "Welche Stellen vor dem Verschließen prüfen? · Fotografiere Bodenstöße, Ecken und später verdeckte Befestigungen.",
    intro: "Unterscheide Leck und Verformung. Die Tabelle zeigt den Mehrbedarf, wenn der 180 × 60 cm große Boden im Mittel 0,5 bis 2 mm nachgibt.",
    primaryKeyword: "epoxidharz schalung abdichten",
    supportingKeywords: ["epoxidharz abdichten schalung", "gießform abdichten silikon", "rivertisch form bauen"],
    searchAliases: ["schalung epoxidharz dicht", "lecks epoxidharz vermeiden"],
    answerHeading: "Wie dichte ich eine Gießform für Epoxidharz zuverlässig ab?",
    answer: "Prüfe bei einer 180 × 60 cm großen Form auch die vier senkrechten Fugen von je 5 cm. Markiere kontrollierte Nähte. Teste Dichtstoff und Trennmittel zusammen am Reststück und schließe Spalten vor dem Anmischen.",
    comparisonColumn: "Mittlere Abweichung",
    sections: [
      { title: "Rechenbeispiel", body: "2 × (180 + 60) = 480 cm", points: ["480 + 4 × 5 = 500 cm"] },
      { title: "Kontrolle vor Ort", body: "Prüfe die Form auf der endgültigen Auflage. Auf 1,08 m² benötigt jeder Millimeter zusätzlicher mittlerer Höhe 1,08 L. Ein sinkender Pegel kann auch auf einen durchgebogenen Boden hindeuten." },
      { title: "Welche Stellen vor dem Verschließen prüfen?", body: "Fotografiere Bodenstöße, Ecken und später verdeckte Befestigungen. Prüfe die Dichtnaht auf Unterbrechungen und beachte die Aushärtezeit. Teste bei Zweifeln zuerst eine baugleiche Verbindung im Kleinen." }
    ]
  },

  "how-to-calculate-epoxy-pour": {
    pageType: "guide",
    category: "guide",
    title: "Wie viel Epoxidharz berechnen: Einfache Formeln in cm, m² und kg",
    h1: "Epoxidharz-Menge selbst berechnen: Alle Formeln",
    description: "Lerne die drei Grundformeln für Epoxidharz in mL, Litern und Kilogramm für Böden, Tische, Zylinder und Silikonformen.",
    intro: "Mit diesen drei kompakten Rechenwegen überprüfst du jedes Angebot und jeden Bedarf in Sekunden.",
    primaryKeyword: "wie viel epoxidharz berechnen",
    supportingKeywords: ["epoxidharz menge berechnen formel", "epoxidharz bedarf formel", "epoxidharz rechner formel"],
    searchAliases: ["formel epoxidharz berechnen", "epoxidharz volumen formel"],
    answerHeading: "Wie lauten die Grundformeln für den Epoxidharz-Bedarf?",
    answer: "1) Fläche: Fläche (m²) × Schichtdicke (mm) = Liter. 2) Quader/Form: Länge × Breite × Höhe (in cm) = mL (÷ 1.000 = Liter). 3) Gewicht in kg: Liter × Dichte (~1,10 kg/L). Immer 8–12 % Reserve aufschlagen.",
    comparisonColumn: "Dicke",
    sections: [
      { title: "Rechenbeispiel", body: "Beide Wege müssen dasselbe Ergebnis liefern. Bei Faktor zehn prüfe die Umrechnung von 5 mm in 0,5 cm. Multipliziere für den Kauf nach Gewicht die Liter mit der Mischdichte und addiere den Zuschlag einmal.", points: ["80 × 40 × 0,5 cm³ = 1 600 mL", "0,8 × 0,4 m² × 5 mm = 1,60 L"] },
      { title: "Kurzes Rechenbeispiel", body: "Eine Arbeitsplatte mit 2,5 m² und 2 mm Schichtdicke benötigt 2,5 × 2 = 5,0 L netto. Mit 10 % Reserve sind es 5,5 L bzw. rund 6,05 kg bei 1,10 kg/L." }
    ],
    faq: [
      { q: "Ist 1 cm³ wirklich genau 1 mL?", a: "Ja, 1 cm³ entspricht exakt 1 mL und 1.000 cm³ entsprechen 1 Liter." }
    ]
  },

  "epoxy-kit-size-guide": {
    pageType: "guide",
    category: "guide",
    title: "Epoxidharz Set Größen: Ratgeber für 1 kg, 5 kg, 10 kg & 20 kg Gebinde",
    h1: "Epoxidharz-Set & Gebindegrößen richtig wählen",
    description: "Reicht der Kilopreis zum Vergleich? · Kosten 10 kg 300 € und 20 kg 480 €, sinkt der Kilopreis von 30 auf 24 €.",
    intro: "Vergleiche 5-kg-Sets für 8 L Nutzvolumen mit 10 % Reserve. Die Mischdichte entscheidet mit über die Anzahl der Sets.",
    primaryKeyword: "epoxidharz set",
    supportingKeywords: ["epoxidharz gebindegrößen", "epoxidharz 5 kg oder 10 kg", "epoxidharz für anfänger"],
    searchAliases: ["epoxidharz set größen", "welches epoxidharz set kaufen"],
    answerHeading: "Welche Set-Größe passt zu welchem Projekt?",
    answer: "Vergleiche die Preise für zehn 1-kg-Sets, zwei 5-kg-Sets und ein 10-kg-Set. Prüfe das Nettogewicht von A+B, ob Teilmengen zulässig sind und wie lange angebrochene Komponenten haltbar bleiben.",
    comparisonColumn: "Mischdichte",
    sections: [
      { title: "Rechenbeispiel", body: "8 L × 1,10 kg/L × 1,10 = 9,68 kg", points: ["2 × 5 kg → +0,32 kg · 1 × 20 kg → +10,32 kg"] },
      { title: "Kontrolle vor Ort", body: "Bei 1,20 kg/L steigt der Bedarf auf 10,56 kg. Vergleiche zwei 5-kg-Sets plus ein 1-kg-Set mit drei 5-kg-Sets." },
      { title: "Reicht der Kilopreis zum Vergleich?", body: "Kosten 10 kg 300 € und 20 kg 480 €, sinkt der Kilopreis von 30 auf 24 €. Bei einem einzigen Projekt mit 9,68 kg spart das kleinere Gebinde trotzdem 180 €." }
    ]
  },

  // --- 8 Hub, Info & Legal Pages ---
  guides: {
    pageType: "info",
    category: "info",
    title: "Epoxidharz Ratgeber: Böden, Mischverhältnis, Schichtdicke & Trocknungszeit",
    h1: "Epoxidharz-Ratgeber & Anleitungen",
    description: "Alle deutschen Ratgeber auf Epoxy Planner: Garagenboden beschichten, Kellerboden-Kosten, Vor- und Nachteile, Mischverhältnis, Dichte und Trocknungszeit.",
    intro: "Praxisnahe Anleitungen in metrischen Einheiten (m², mm, L, kg) und Euro für Böden, Tische, Arbeitsplatten und Formen.",
    primaryKeyword: "epoxidharz ratgeber",
    supportingKeywords: ["epoxidharz tipps", "epoxidharz boden ratgeber", "epoxidharz für anfänger anleitung"],
    searchAliases: ["ratgeber epoxidharz", "anleitungen epoxidharz"],
    cardSummaries: {
      "how-to-epoxy-a-garage-floor": "Untergrund schleifen, grundieren, mischen, rollen und Aushärtezeiten.",
      "how-to-measure-a-river-table-for-epoxy": "Baumkanten per Abschnittsmethode exakt ausmessen.",
      "epoxy-mixing-ratio-guide": "Mischverhältnis 1:1, 2:1 und 3:1 nach Gewicht vs. Volumen.",
      "epoxy-resin-calculators-by-brand": "Mischdichten, Gebinde und Datenblätter (TDS) nach Hersteller.",
      "polyaspartic-vs-epoxy": "UV-Schutz, Trocknungszeit und Kosten pro m² im Vergleich.",
      "epoxy-floor-pros-and-cons": "Ehrliche Bilanz zu Haltbarkeit, Kratzern und Rutschhemmung.",
      "basement-epoxy-floor-cost": "Kellerboden-Kosten pro m² und Folientest auf Restfeuchte.",
      "epoxy-floor-thickness": "Schichtdicken in mm für Rollanstrich, Verlaufbelag und Mörtel.",
      "seal-coat-vs-flood-coat": "Warum eine Grundierschicht vor der Deckschicht Blasen stoppt.",
      "epoxy-coverage-chart": "Verbrauchstabelle für 1 kg und 1 Liter von 0,3 bis 3 mm.",
      "how-to-calculate-epoxy-pour": "Die drei Grundformeln in cm, m², Litern und kg.",
      "epoxy-waste-factor-guide": "Wie viel Prozent Reserve für Boden, Tisch oder Form sinnvoll sind.",
      "epoxy-kit-size-guide": "Richtige Gebindegröße zwischen 1 kg, 5 kg, 10 kg und 20 kg wählen.",
      "epoxy-cost-per-square-foot": "Wie stark die Schichtdicke den Materialpreis pro m² bestimmt.",
      "deep-pour-vs-table-top-epoxy": "Tiefengussharz vs. Beschichtungsharz klar abgegrenzt.",
      "epoxy-pour-depth-guide": "Trocknungszeiten, Endhärte und maximale Gießhöhe je Schicht.",
      "how-to-prevent-epoxy-leaks": "Checkliste zum Abdichten von Schalungen vor dem Guss.",
      "river-table-epoxy-cost": "Realistisches Materialbudget für deinen Rivertisch.",
      "epoxy-countertop-cost": "Was eine Epoxidharz-Arbeitsplatte im DIY vs. Fachbetrieb kostet."
    }
  },

  faq: {
    pageType: "info",
    category: "info",
    title: "Häufige Fragen zum Epoxidharz-Rechner (FAQ)",
    h1: "Häufige Fragen zu Epoxidharz",
    description: "Kurze, verlässliche Antworten zu Verbrauch pro m², Dichte kg in Liter, Mischverhältnis, Trocknungszeit und Gebindewahl.",
    intro: "Die wichtigsten Antworten vor dem Anmischen von Harz und Härter oder der Bodenkalkulation.",
    primaryKeyword: "epoxidharz faq",
    supportingKeywords: ["häufige fragen epoxidharz", "fragen epoxidharz rechner"],
    searchAliases: ["faq epoxidharz"],
    faq: [
      { q: "Wie weit reicht 1 kg Epoxidharz?", a: "Bei 1 mm Schichtdicke und 1,10 kg/L Dichte deckt 1 kg (~0,91 L) ca. 0,91 m² netto (ca. 0,82 m² inkl. 10 % Reserve). Bei gerollter Bodenbeschichtung (0,25 kg/m²) bis zu 4 m² je Lage." },
      { q: "Darf ich ein Gewichtsverhältnis in Millilitern abmessen?", a: "Nein. Harz und Härter haben unterschiedliche Dichten — Gewichtsangaben immer mit der Waage abwiegen." },
      { q: "Wie lange trocknet Epoxidharz?", a: "Unterscheide Verarbeitungszeit, Entformung und vollständige Aushärtung. Nutze die Zeiten im Datenblatt für Temperatur, Dicke und Volumen deines Projekts." },
      { q: "Warum eine Reserve von 8–12 % einplanen?", a: "Für Reste im Mischgefäß, Farbrolle, Kantenablauf und leichte Unebenheiten des Untergrunds." }
    ],
    sections: [
      { title: "Direkt zum passenden Rechner", body: "Nutze die Suche oben rechts oder wähle deine Projektgruppe (Böden, Tische, Formen, Volumen & Mischung)." }
    ]
  },

  methodology: {
    pageType: "info",
    category: "info",
    title: "Methodik des Epoxy Project Planner: Formeln, Dichte & Datenblätter",
    h1: "Berechnungsmethodik von Epoxy Planner",
    description: "Alle geometrischen Formeln, Dichte-Umrechnungen (kg ↔ L), Gebinderundungen und technischen Datenblätter hinter den Epoxy-Planner-Rechnern.",
    intro: "Nachvollziehbare Mathematik ohne versteckte Annahmen: Rohvolumen, Reserve und Gebindeaufrundung bleiben jederzeit transparent getrennt.",
    primaryKeyword: "methodik epoxidharz rechner",
    supportingKeywords: ["berechnungsgrundlagen epoxy planner", "tds quellen epoxidharz"],
    searchAliases: ["methodik epoxy planner"],
    sections: [
      { title: "Einheiten gegenprüfen", body: "Prüfe die Größenordnung mit 1 m² × 1 mm = 1 L. Eine US-Gallone entspricht 3,785411784 L. Für m²/L teile die Ergiebigkeit in m² je US-Gallone durch diesen Faktor." },
      { title: "Geometrie & Flächenformeln", body: "Quader = L × B × H (1 cm³ = 1 mL). Zylinder = π × r² × h. Kugel = (4/3) × π × r³. Beschichtung = Fläche (m²) × Nassschicht (mm) = Liter. Masse ↔ Volumen = kg ÷ Dichte (kg/L)." },
      { title: "Saubere Gebinderundung", body: "Die Reserve wird einmalig vor dem Aufrunden angewendet; Grundierung und Deckschicht runden immer getrennt auf ganze Gebinde." }
    ],
    faq: [
      { q: "Woher stammen die Beispielverbräuche?", a: "Aus öffentlich zugänglichen Datenblättern (z. B. Sikafloor-264 Plus), stets als anpassbare Rechenbeispiele gekennzeichnet." }
    ]
  },

  about: {
    pageType: "info",
    category: "info",
    title: "Über Epoxy Project Planner",
    h1: "Über Epoxy Project Planner",
    description: "Erfahre mehr über Epoxy Planner: kostenlose, unabhängige und metrisch präzise Epoxidharz-Rechner für Handwerk, DIY und Industrie.",
    intro: "Epoxy Project Planner unterstützt Heimwerker, Tischler, Künstler und Verarbeiter bei der exakten Planung von Mengen, Mischungsverhältnissen und Budgets.",
    primaryKeyword: "ueber epoxy project planner",
    supportingKeywords: ["über epoxy planner"],
    searchAliases: ["ueber uns epoxy planner"],
    sections: [
      { title: "Warum Kostenschätzungen abweichen", body: "Die Kosten je m² beruhen auf dem Verbrauch. Der Bodenplan rundet Grundierung und Deckschicht auf ganze Gebinde auf. Vergleiche Fläche, Verlust und Arbeitskosten auf gleicher Basis. Die Europreise sind veränderbare Beispiele." },
      { title: "Unser Anspruch", body: "Offene, prüfbare Rechner in metrischen Einheiten (m², mm, L, kg) und Euro — ohne versteckte Dichte-Annahmen und herstellerunabhängig." }
    ]
  },

  authors: {
    pageType: "info",
    category: "info",
    title: "Redaktion, Qualitätssicherung & Datenblatt-Quellen — Epoxy Planner",
    h1: "Redaktion und Prüfprozess",
    description: "Wie wir mathematische Formeln, automatisierte Tests und technische Merkblätter (TDS) auf Epoxy Planner prüfen und aktuell halten.",
    intro: "Das Team von Epoxy Planner erstellt Formeln und Beispiele.",
    primaryKeyword: "autoren epoxy planner",
    supportingKeywords: ["redaktion epoxy planner", "qualitätssicherung rechner"],
    searchAliases: ["team epoxy planner"],
    sections: [
      { title: "Redaktionelle Verantwortung", body: "Die Einsatzgrenzen gibt der Hersteller vor. In der Markentabelle verlinkt jeder Name auf die verwendete Quelle. Ein Strich kennzeichnet fehlende geprüfte Angaben für diese Bezugsgröße." },
      { title: "Technischer Prüfstandard", body: "Vor jeder Veröffentlichung laufen automatisierte Genauigkeits- und Browsertests auf Desktop- und Mobilgeräten." }
    ]
  },

  contact: {
    pageType: "info",
    category: "info",
    title: "Kontakt — Epoxy Project Planner",
    h1: "Kontakt",
    description: "Schreibe dem Epoxy-Planner-Team für technische Korrekturen, neue Rechner-Ideen oder Hinweise zu Datenblättern.",
    intro: "Du hast einen Fehler entdeckt, möchtest ein Datenblatt vorschlagen oder eine Frage zur Berechnung stellen? Melde dich gern bei uns.",
    primaryKeyword: "kontakt epoxy planner",
    supportingKeywords: ["support epoxy planner"],
    searchAliases: ["email epoxy planner"],
    sections: [
      { title: "Eine Abweichung melden", body: "Nenne Einheiten, erwartetes Ergebnis und angezeigten Wert. Gib bei Produkten den vollständigen Namen, Land, Stand und Seite des Datenblatts an. Entferne Kundennamen, Adressen und vertrauliche Preise aus Dateien und Bildern.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Kontakt per E-Mail", body: "Erreiche uns unter hello@epoxyplanner.com mit Angabe der Seiten-URL und deiner Frage oder Korrektur." }
    ]
  },

  privacy: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Datenschutzerklärung — Epoxy Project Planner",
    h1: "Datenschutzerklärung",
    description: "Der Browser berechnet die Ergebnisse. Prüfe die Adresse vor dem Teilen. Jeder mit dem Link kann darin enthaltene Maße und Einstellungen lesen.",
    intro: "Der Browser berechnet die Ergebnisse. Prüfe die Adresse vor dem Teilen. Jeder mit dem Link kann darin enthaltene Maße und Einstellungen lesen.",
    primaryKeyword: "datenschutz epoxy planner",
    supportingKeywords: ["datenschutzerklärung epoxy planner", "dsgvo cookies epoxy planner"],
    searchAliases: ["datenschutzerklaerung epoxy planner"],
    sections: [
      { title: "Daten auf diesem Gerät", body: "Gespeicherte Projekt- und Flächennamen, Eingaben, Messwerte und Daten bleiben im localStorage für alle sichtbar, die dasselbe Browserprofil nutzen. Lösche einzelne Einträge oder die Websitedaten im Browser. Heruntergeladene CSV-Dateien musst du separat löschen." },
      { title: "Adressen und E-Mail", body: "Im Verlauf kann die vollständige URL stehen. Der Hoster kann IP-Adresse, Zeitpunkt, Pfad und Abfrageparameter protokollieren. Der Teil nach # fehlt in der HTTP-Anfrage, ist aber für Seitenskripte lesbar. Bei Anfragen erhalten wir deine E-Mail-Adresse und Nachricht zur Beantwortung. Mit PVUV.ai zählen wir Besuche und sehen, welche Seiten aufgerufen werden.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Werbung und Einstellungen", body: "Auf Seiten mit Google AdSense können Google und andere Anbieter Cookies, Gerätekennungen, IP-Adressen und Zählpixel nutzen, um Werbung auszuspielen, zu personalisieren und zu messen. Frühere Besuche hier und auf anderen Websites können dabei einfließen. Je nach Region kannst du in den Datenschutzeinstellungen unten auf einer Rechnerseite Anbieter einsehen und deine Einwilligung ändern oder widerrufen. Die Personalisierung bei Google lässt sich im Anzeigen-Center anpassen.", links: [
        { label: "Google · Umgang mit Daten", url: "https://policies.google.com/technologies/partner-sites?hl=de" },
        { label: "Google My Ad Center", url: "https://myadcenter.google.com/" },
        { label: "YourAdChoices", url: "https://optout.aboutads.info/" }
      ] }
    ]
  },

  terms: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Nutzungsbedingungen — Epoxy Project Planner",
    h1: "Nutzungsbedingungen",
    description: "Nutzungsbedingungen für die kostenlosen Epoxidharz-Rechner, Verbrauchstabellen und Ratgeber von Epoxy Project Planner.",
    intro: "Die Ergebnisse auf Epoxy Project Planner dienen als Planungshilfe und ersetzen niemals das offizielle technische Merkblatt des Herstellers.",
    primaryKeyword: "nutzungsbedingungen epoxy planner",
    supportingKeywords: ["bedingungen epoxy planner"],
    searchAliases: ["agb epoxy planner"],
    sections: [
      { title: "Verwendung der Kalkulation", body: "Prüfe vor der Bestellung Währung, Steuern, Versand, Menge A+B und enthaltene Leistungen. Das Ändern der Beispielpreise erzeugt kein verbindliches Angebot und reserviert keine Ware." },
      { title: "Haftungshinweis zu Schätzwerten", body: "Der tatsächliche Materialverbrauch hängt von Saugfähigkeit, Ebenheit, Temperatur und Produktspezifikation ab." },
      { title: "Arbeitssicherheit & Sicherheitsdatenblätter (SDB)", body: "Beachte vor dem Verarbeiten von 2K-Harzen stets alle Angaben zu Lüftung, Nitrilhandschuhen und persönlicher Schutzausrüstung im Sicherheitsdatenblatt des Herstellers." }
    ]
  }
};
