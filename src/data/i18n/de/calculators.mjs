// 19 specialized calculators for German (de).
// Anchored on verified high-CPC German keywords (Garagenboden, Kellerboden, Grundierung, Dichte, Arbeitsplatte, Untersetzer, €, m², mm, kg).

export const deCalculators = {
  "garage-floor-epoxy-calculator": {
    calculatorType: "local-floor",
    title: "Garagenboden Epoxidharz Kosten: Rechner für Gebinde, Grundierung & m²-Preis",
    h1: "Garagenboden Epoxidharz-Kostenrechner",
    description: "Berechne den Bedarf an 2K-Epoxidharz, Grundierung und ganzen Gebinden für deinen Garagenboden sowie die Gesamtkosten pro m² in Euro (DIY oder Fachbetrieb).",
    intro: "Gib die Nettofläche deiner Garage in m² und den Verbrauch je Schicht laut Datenblatt ein. Der Rechner trennt Grundierung und Deckschicht, rundet auf ganze Gebinde und zeigt den m²-Preis.",
    primaryKeyword: "epoxidharz für garagenboden",
    supportingKeywords: ["garagenboden epoxidharz kosten", "epoxidharz boden garage", "2k epoxidharz bodenbeschichtung garage"],
    searchAliases: ["garagenboden beschichten kosten pro m2", "garagenboden epoxidharz rechner"],
    answerHeading: "Was kostet eine Epoxidharz-Beschichtung für eine 36-m²-Garage?",
    answer: "36 m² · 5,94 kg + 19,8 kg → 2 × 5 kg + 2 × 10 kg. 1 046 € (29,06 €/m²).",
    bullets: [
      "Trennt Epoxidharz-Grundierung und 2K-Deckbeschichtung vor dem Aufrunden auf ganze Gebinde.",
      "Vergleicht Eigenleistung (Arbeitslohn = 0 €) direkt mit einem Fachbetriebs-Angebot.",
      "Nutzt realistische Praxisverbräuche wie Sikafloor-264 Plus, EPODEX oder Bauhaus/OBI 2K-Systeme."
    ],
    howTo: [
      "Miss Länge und Breite der nutzbaren Garagenfläche in Metern und ziehe feste Sockel ab.",
      "Übernehme den Verbrauch je Schicht (kg/m²) aus dem technischen Merkblatt.",
      "Trage Schleifmaschinen-Miete oder Riss-Spachtelung unter Untergrundvorbereitung ein."
    ],
    mistakes: [
      "1K-Garagenfarbe statt 2K-Epoxidharz verwenden — sie löst sich oft unter warmen Autoreifen (Weichmacherwanderung).",
      "Ölflecken oder Zementschlämme nicht vorab mechanisch anschleifen und entfetten."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Trenne Garagenboden und Einfahrt. Schon ein zusätzlicher Quadratmeter erfordert ein drittes Set für die Deckschicht. Vergleiche die Kosten ganzer Sets und prüfe die Freigabe zum Parken im Datenblatt.", points: ["36 × 0,15 × 1,10 = 5,94 kg", "36 × 2 × 0,25 × 1,10 = 19,8 kg → 2 × 10 kg · 1 046 € = 2 × 60 + 2 × 125 + 36 × 16 + 100"] },
    ],
    formDefaults: { primerPrice: "60", finishPrice: "125", laborRate: "16", prepTotal: "100", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "river-table-epoxy-calculator": {
    calculatorType: "river",
    title: "Rivertisch Epoxidharz-Rechner: Holz, Flussbreite, Liter & Güsse planen",
    h1: "Rivertisch Epoxidharz-Rechner",
    description: "Berechne genau, wie viel Epoxidharz du für deinen Rivertisch oder Holztisch brauchst. Mit Abschnitts-Messung für Baumkanten, Saugverlust und Schichtanzahl.",
    intro: "Miss den Harzkanal zwischen deinen Holzbohlen im Schnellmodus oder abschnittsweise entlang unregelmäßiger Baumkanten. Inklusive Saugverlust-Reserve für Holz und Grundierung.",
    primaryKeyword: "epoxidharz holz",
    supportingKeywords: ["rivertisch epoxidharz rechner", "epoxidharz auf holz", "rivertisch epoxidharz berechnen"],
    searchAliases: ["epoxidharz für holz rechner", "rivertisch harzmenge"],
    answerHeading: "Wie viel Epoxidharz braucht ein 180 cm langer Rivertisch?",
    answer: "Die 12 % Gesamtreserve schließen geplante Verluste ein. Verringere sie, wenn du Grundierung und Saugverluste getrennt erfasst. Vergleiche drei gleich lange Abschnitte mit 12, 15 und 18 cm Breite.",
    bullets: [
      "Abschnittsmodus erfasst geschwungene Naturkanten (Baumkante) deutlich genauer als ein Einzelmaß.",
      "Berücksichtigt Saugverlust im trockenen Holz und eine vorherige Kanten-Versiegelung.",
      "Berechnet sichere Einzelgüsse anhand der maximalen Gießhöhe deines Tiefengussharzes."
    ],
    howTo: [
      "Miss die lichte Kanallänge und die fertig gehobelte Bohlenstärke in Zentimetern.",
      "Nutze bei stark geschwungenen Kanten den Abschnittsmodus mit 3 bis 6 Messpunkten.",
      "Lasse die Saugverlust-Reserve bei offenporigen Hölzern wie Eiche, Nussbaum oder Olive aktiv."
    ],
    mistakes: [
      "Dünnschicht-Laminierharz 4 cm hoch auf einmal vergießen — Überhitzung, Risse und Vergilbung sind die Folge.",
      "Schalung nicht dicht genug mit Silikon versiegeln und Harzverlust riskieren."
    ],
    sections: [
      { title: "Rechenbeispiel", points: ["180 × 15 × 3,8 ÷ 1 000 = 10,26 L", "10,26 × 1,12 ≈ 11,49 L"] },
      { title: "Grenzen laut Datenblatt", body: "Vergleiche Schichthöhe, Höchstvolumen und Bezugstemperatur. Eine niedrige Viskosität beschreibt das Fließverhalten. Prüfe für tiefe Hohlräume zusätzlich die Grenzen für dein Formmaterial." }
    ],
    faq: [
      { q: "Wann darf ich die nächste Schicht auftragen?", a: "Notiere Temperatur und Startzeit. Prüfe das Überarbeitungsfenster im Datenblatt. Ist es verstrichen, halte dich vor dem Weiterarbeiten an die Vorgaben zur Oberflächenvorbereitung." }
    ],
    formDefaults: { segmentWidth1: "12", segmentWidth2: "15", segmentWidth3: "18", length: "180", avgWidth: "15", depth: "3.8", wastePct: "12" }
  },

  "deep-pour-epoxy-calculator": {
    calculatorType: "deep-pour",
    title: "Epoxidharz Tiefenguss-Rechner: Schichthöhe, Volumen & Gebinde planen",
    h1: "Epoxidharz Tiefenguss- und Dickschicht-Rechner",
    description: "Berechne das Volumen in Litern und plane Schichten und Mischansätze nach den Grenzwerten für dein Tiefengussharz.",
    intro: "Gib Länge, Breite und Gesamttiefe in Zentimetern ein. Trage die maximale Gießhöhe aus dem Datenblatt ein, um sichere Einzelschichten und passende Gebinde zu planen.",
    primaryKeyword: "epoxidharz tiefenguss rechner",
    supportingKeywords: ["epoxidharz dickschicht gießen", "epoxidharz gießen", "maximale gießhöhe epoxidharz"],
    searchAliases: ["dickschicht epoxidharz rechner", "tiefenguss harz berechnen"],
    answerHeading: "Wie viel Harz braucht ein 5 cm tiefer Dickschichtguss?",
    answer: "Eine Form mit 120 × 35 cm und 5 cm Tiefe fasst 21,0 L netto. Inklusive 10 % Reserve ergeben sich 23,1 L (~25,4 kg bei 1,10 kg/L). Bei 2,5 cm maximaler Gießhöhe laut Hersteller sind zwei getrennte Güsse nötig.",
    bullets: [
      "Teilt tiefe Güsse sauber nach Hersteller-Schichtgrenze auf.",
      "Hilft beim Preisvergleich zwischen 5-kg-, 10-kg- und 20-kg-Gebinden.",
      "Schützt vor exothermer Überhitzung, Schrumpf und Gelbstich."
    ],
    howTo: [
      "Innenmaße der Form und gewünschte Gesamthöhe in cm eingeben.",
      "Maximal zulässige Gießhöhe pro Lage bei 20 °C Raumtemperatur aus dem Datenblatt prüfen.",
      "Raumtemperatur konstant zwischen 18 °C und 21 °C halten."
    ],
    mistakes: [
      "Hohe Mischmengen zu lange im engen Eimer stehen lassen — im Topf startet die Hitzereaktion viel schneller als flächig gegossen."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Bei angenommenen 4 L je Ansatz runde je Schicht auf. Prüfe, ob 10,5 L je Schicht zulässig sind und die Verarbeitungszeit für drei Ansätze reicht.", points: ["120 × 35 × 2,5 ÷ 1 000 = 10,5 L", "2 × ⌈10,5 ÷ 4⌉ = 6"] },
      { title: "Grenzen laut Datenblatt", body: "Notiere Temperatur und Startzeit. Prüfe das Überarbeitungsfenster im Datenblatt. Ist es verstrichen, halte dich vor dem Weiterarbeiten an die Vorgaben zur Oberflächenvorbereitung." }
    ],
    faq: [
      { q: "Wie lange dauert die Aushärtung?", a: "Unterscheide Verarbeitungszeit, Entformung und vollständige Aushärtung. Nutze die Zeiten im Datenblatt für Temperatur, Dicke und Volumen deines Projekts." }
    ],
    formDefaults: { length: "120", width: "35", depth: "5", wastePct: "10" }
  },

  "table-top-epoxy-calculator": {
    calculatorType: "coating",
    title: "Epoxidharz-Tisch selber machen: Rechner für Tischplatte in m² & Litern",
    h1: "Epoxidharz-Tischplatten-Rechner",
    description: "Berechne genau, wie viel Epoxidharz du für eine Tischplatte oder Holzversiegelung brauchst. Mit Schichtdicke in mm, Kantenablauf und Gebindevergleich.",
    intro: "Gib die Fläche deiner Tischplatte in m² (oder Länge und Breite in cm) sowie die gewünschte Schichtdicke in Millimetern ein. Ideal für Hochglanz-Deckschichten auf Holz.",
    primaryKeyword: "epoxidharz tisch selber machen",
    supportingKeywords: ["epoxidharz tischplatte", "epoxidharz versiegelung holz", "tisch mit epoxidharz beschichten"],
    searchAliases: ["epoxidharz tisch rechner", "tischplatte epoxidharz menge"],
    answerHeading: "Wie viel Epoxidharz braucht eine 2-m²-Tischplatte?",
    answer: "Für eine Tischplatte von 200 × 100 cm (2 m²) mit 2 mm Deckschicht sind 4,0 L netto nötig. Mit 10 % Reserve und 4 % Kantenablauf plane rund 4,56 L (~5,0 kg) ein.",
    bullets: [
      "Nutzt die exakte Beziehung 1 m² × 1 mm = 1 L für Flächen und Maße.",
      "Berücksichtigt Ablaufverluste an freien Tischkanten ohne Randbegrenzung.",
      "Mit Rückwärtsrechnung: Wie viel m² deckt dein vorhandenes Gebinde?"
    ],
    howTo: [
      "Fläche (m²) oder Maße (cm) wählen und 1,5 bis 3 mm für selbstverlaufenden Glanz eingeben.",
      "Tischplatte exakt mit der Wasserwaage ausrichten.",
      "Unbehandeltes Holz vorab dünn grundieren, um Ausgasungsblasen zu stoppen."
    ],
    mistakes: [
      "Weniger als 1 mm Schichtdicke auftragen — die Oberflächenspannung erzeugt dann unbenetzte Stellen."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Vier Zentimeter hohe Kanten können mehr als den Zuschlag von 4 % verbrauchen. Bei erfasster Kantenfläche setze den Kantenzuschlag auf null und behalte den Verarbeitungsverlust bei.", points: ["2 × (2 + 1) × 0,04 = 0,24 m²", "(2 + 0,24) × 2 × 1,10 ≈ 4,93 L"] },
      { title: "Grenzen laut Datenblatt", body: "Prüfe vor der Auswahl die Wärmebeständigkeit nach vollständiger Aushärtung und die Nutzungseinschränkungen. Dokumentiere eine Probe auf demselben Untergrund." }
    ],
    faq: [
      { q: "Wie viel m² schafft 1 kg Epoxidharz auf einer Tischplatte?", a: "Bei 1,10 kg/L entspricht 1 kg etwa 0,91 L: Bei 2 mm Schichtdicke reicht das für ca. 0,45 m² netto (bei 1 mm ca. 0,82 m² inkl. 10 % Reserve)." }
    ],
    formDefaults: { surfaceArea: "2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "countertop-epoxy-calculator": {
    calculatorType: "countertop",
    title: "Epoxidharz Arbeitsplatte Rechner: L-Form, Ausschnitte & Kanten in Litern",
    h1: "Epoxidharz Arbeitsplatten-Rechner",
    description: "Berechne den Epoxidharz-Bedarf für gerade oder L-förmige Küchenarbeitsplatten inklusive Spülenausschnitt, Kochfeld, Kanten und Rückwand.",
    intro: "Addiere alle Schenkel deiner Arbeitsplatte, ziehe Spülen- und Kochfeldausschnitte ab und beziehe sichtbare Vorderkanten direkt in die Bestellmenge ein.",
    primaryKeyword: "epoxidharz arbeitsplatte",
    supportingKeywords: ["epoxidharz küchenarbeitsplatte", "epoxidharz lebensmittelecht", "arbeitsplatte mit epoxidharz beschichten"],
    searchAliases: ["epoxidharz arbeitsplatte rechner", "arbeitsplatte epoxidharz menge"],
    answerHeading: "Wie viel Epoxidharz braucht eine 3,2-m²-Küchenarbeitsplatte?",
    answer: "Für 3,2 m² Nettofläche (nach Abzug von Spüle und Herd) bei 2 mm Schichtdicke ergeben sich 6,4 L netto. Mit 10 % Reserve für Kanten und Anmischgefäße plane 7,0 bis 7,5 L (~8 kg) ein.",
    bullets: [
      "Berechnet L- und U-Formen ohne doppelte Zählung der Eckfläche.",
      "Zieht Ausschnitte für Spüle und Kochfeld sauber ab.",
      "Erfasst Vorderkanten und Rückwand (Spritzschutz) in einem Durchgang."
    ],
    howTo: [
      "Hauptfläche eingeben und unter Weitere Schenkel, Ausschnitte & Kanten alle Zusatzmaße ergänzen.",
      "Alte Laminat- oder Steinflächen gründlich entfetten und mit Korn 100–120 anschleifen.",
      "Abklebeband an der Tropfkante abziehen, solange das Harz noch zähflüssig ist."
    ],
    mistakes: [
      "Heiße Töpfe direkt auf die Epoxid-Arbeitsplatte stellen oder ohne lebensmittelechte Freigabe arbeiten."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Miss den zweiten Schenkel der L-Platte ab dem Ende des ersten. Ziehe die Spüle nur bei vorhandenem Ausschnitt ab und addiere 4 m Sichtkanten.", points: ["2,5 × 0,6 + 3 × 0,6 − 0,6 × 0,5 + 4 × 0,05 = 3,2 m²", "3,2 × 2 × 1,10 = 7,04 L"] },
      { title: "Grenzen laut Datenblatt", body: "Prüfe vor der Auswahl die Wärmebeständigkeit nach vollständiger Aushärtung und die Nutzungseinschränkungen. Dokumentiere eine Probe auf demselben Untergrund." }
    ],
    faq: [
      { q: "Kann man eine alte Küchenarbeitsplatte direkt mit Epoxidharz überziehen?", a: "Ja, sofern die Oberfläche fest, fettfrei, matt angeschliffen und passend grundiert ist." }
    ],
    formDefaults: { surfaceArea: "3.2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "epoxy-flake-calculator": {
    calculatorType: "flake",
    title: "Epoxidharz Farbchips-Rechner: Verbrauch, kg und Pakete für Böden",
    h1: "Epoxidharz Farbchips- und Flakes-Rechner",
    description: "Berechne wie viel Kilogramm und Gebinde Farbchips (Einstreuchips / Flakes) du für Teil- oder Volleinstreuung auf Epoxidharz-Böden brauchst.",
    intro: "Gib die Bodenfläche in m² und die gewünschte Einstreudichte ein (leicht, mittel, stark oder Volleinstreuung), um Gewicht und Gebindezahl zu kalkulieren.",
    primaryKeyword: "epoxidharz farbchips rechner",
    supportingKeywords: ["farbchips verbrauch pro m2", "epoxidharz boden flakes", "einstreuchips epoxidboden"],
    searchAliases: ["farbchips epoxidharz menge", "flakes boden rechner"],
    answerHeading: "Wie viel kg Farbchips braucht man für 36 m²?",
    answer: "Beim Beispielverbrauch für ¼-Zoll-Chips bleiben fast 6 kg übrig. Prüfe vor der Preiseingabe das Packungsgewicht und passe den Verbrauch anhand einer Musterplatte an.",
    bullets: [
      "Vergleicht dekorative Teileinstreuung mit rutschhemmender Volleinstreuung.",
      "Rundet inklusive Reserve direkt auf ganze Verpackungseinheiten.",
      "Ideal für Garage, Werkstatt, Keller und Gewerbeflächen."
    ],
    howTo: [
      "Einheit auf m² stellen und die Nettofläche eingeben.",
      "Chips locker nach oben werfen, damit sie gleichmäßig in die frische Basisschicht fallen.",
      "Nach Trocknung abspachteln, absaugen und klar versiegeln."
    ],
    mistakes: [
      "Farbchips erst einstreuen, wenn die Basisschicht bereits angezogen hat."
    ],
    sections: [
      { title: "Rechenbeispiel", points: ["36 m² × 0,6103 kg/m² × 1,10 ≈ 24,17 kg", "3 × 10 kg − 24,17 kg ≈ 5,83 kg"] },
      { title: "Warum eine transparente Kopfversiegelung Pflicht ist", body: "Eine klare PU- oder Epoxid-Deckversiegelung bindet die Chips fest ein, schützt vor Schmutz und sorgt für definierte Rutschhemmung." }
    ],
    faq: [
      { q: "Kann man abgefegte überschüssige Farbchips wiederverwenden?", a: "Ja, sauber und trocken zusammengefegte Chips lassen sich sieben und für das nächste Projekt aufheben." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", wastePct: "10" }
  },

  "void-fill-epoxy-calculator": {
    calculatorType: "void-fill",
    title: "Epoxidharz Holzrisse & Astlöcher füllen: Mengenrechner in mL",
    h1: "Rechner für Holzrisse und Astlöcher mit Epoxidharz",
    description: "Berechne genau in Millilitern, wie viel Epoxidharz du zum Ausgießen von Rissen, Fugen und Astlöchern im Massivholz mit Schleifübermaß brauchst.",
    intro: "Miss Länge, mittlere Breite und Tiefe des Risses in Zentimetern. Der Rechner ergänzt Übermaß zum Planschleifen und eine praxisgerechte Becher-Reserve.",
    primaryKeyword: "epoxidharz holz risse füllen",
    supportingKeywords: ["astlöcher mit epoxidharz füllen", "holzfugen epoxidharz menge", "risse im holz ausgießen"],
    searchAliases: ["epoxidharz risse holz rechner", "holzrisse ausgießen menge"],
    answerHeading: "Wie viel Epoxidharz braucht ein 60 cm langer Holzriss?",
    answer: "Rechne mit 15 % Verlust und 8 % Schleifzugabe. Schalte die Zugabe aus, wenn das Aufmaß sie enthält. Beachte die Schleiffreigabe im Datenblatt.",
    bullets: [
      "Präzise mL-Berechnung für kleine Reparatur- und Tischler-Chargen.",
      "Option für Schleifübermaß gegen leichtes Einsinken am Rand.",
      "Geeignet für Eichenbalken, Tischplatten, Schneidebretter und Möbelbau."
    ],
    howTo: [
      "Riss gründlich aussaugen und von losem Splint oder Rinde befreien.",
      "Unterseite mit starkem Klebeband oder Alutape absolut dicht abkleben.",
      "1 bis 2 mm überfüllen und nach voller Aushärtung bündig schleifen."
    ],
    mistakes: [
      "Durchgehende Risse unten nicht sauber abdichten und Harz durchlaufen lassen."
    ],
    sections: [
      { title: "Rechenbeispiel", points: ["60 × 3 × 2 = 360 mL", "360 × (1 + 0,15 + 0,08) = 442,8 mL"] },
    ],
    formDefaults: { length: "60", width: "3", depth: "2", wastePct: "15" }
  },

  "epoxy-mixing-ratio-guide": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "mix-ratio" },
    title: "Epoxidharz mischen: Mischungsverhältnis-Rechner (1:1, 2:1, 100:50)",
    h1: "Epoxidharz Mischungsverhältnis-Rechner & Tabelle",
    description: "Berechne gramm- oder millilitergenau Harz (Komponente A) und Härter (Komponente B) für Mischungsverhältnisse 1:1, 2:1, 3:1 oder 100:60.",
    intro: "Gib die gewünschte Gesamtmenge ein und wähle das Mischungsverhältnis laut Hersteller-Etikett. Gewicht- und Volumenverhältnisse niemals miteinander verwechseln.",
    primaryKeyword: "epoxidharz mischen",
    supportingKeywords: ["epoxidharz mischungsverhältnis", "2k epoxidharz mischen", "epoxidharz härter verhältnis"],
    searchAliases: ["mischungsverhältnis epoxidharz rechner", "epoxidharz mischtabelle"],
    answerHeading: "Wie berechne ich das Mischungsverhältnis 2:1 oder 100:50?",
    answer: "Bei einem Gewichtsverhältnis von 2:1 (100:50) teilst du die Gesamtmenge durch 3: Für 300 g Mischung wiegst du exakt 200 g Harz (A) und 100 g Härter (B) ab. Bei 1:1 teilst du durch 2 (150 + 150). Prüfe immer, ob dein Datenblatt Gewicht oder Volumen vorschreibt.",
    bullets: [
      "Teilt jede Wunschmenge sekundenschnell in Komponente A und Komponente B.",
      "Unterstützt 1:1, 2:1, 3:1 sowie individuelle Verhältnisse wie 100:45 oder 100:60.",
      "Verhindert klebrige Fehlgüsse durch strikte Trennung von Gramm und Millilitern."
    ],
    howTo: [
      "Auf dem Gebinde prüfen, ob Gewichts- (g) oder Volumenanteile (mL) gelten.",
      "Digitale Feinwaage (0,1 g oder 1 g) verwenden und Becher vor jeder Komponente tarieren.",
      "Prüfe Mischverfahren und Mischdauer in der Anleitung für das System A+B."
    ],
    mistakes: [
      "Mehr Härter zugeben in der Hoffnung auf schnellere Trocknung — das zerstört die Vernetzung und macht das Harz weich oder klebrig.",
      "Gewichtsverhältnis nach Volumen im Messbecher abmessen."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Tariere für zwei gleiche Ansätze jeweils neu. Fathom nennt 100:44 nach Gewicht und 2:1 nach Volumen. Für die Waage gilt das erste Verhältnis.", points: ["TotalBoat Fathom · 144 g × 100 ÷ 144 = 100 g", "144 g − 100 g = 44 g · 2 × (50 g + 22 g)"] },
    ],

  },

  "epoxy-cost-calculator": {
    calculatorType: "cost",
    title: "Epoxidharz Preis-Rechner: Projektbudget & Gebindegrößen in Euro",
    h1: "Epoxidharz Kosten- und Preisrechner",
    description: "Berechne die Materialkosten für dein Epoxidharz-Projekt in Euro und vergleiche 1-kg-, 5-kg- und 20-kg-Gebinde nach Gesamtpreis und Restmenge.",
    intro: "Gib dein berechnetes Gesamtvolumen in Litern und den Literpreis deines Anbieters ein. Vergleiche zwei Gebindegrößen direkt miteinander.",
    primaryKeyword: "epoxidharz kosten rechner",
    supportingKeywords: ["was kostet epoxidharz", "epoxidharz preis", "epoxidharz budget berechnen"],
    searchAliases: ["epoxidharz preis rechner", "harzkosten berechnen"],
    answerHeading: "Was kostet Epoxidharz für ein 5-Liter-Projekt?",
    answer: "Bei 28 €/L kosten 5 L ohne Reserve 140 €. Mit 8 % Zuschlag sind es 151,20 €. Gibt es nur 3-Liter-Sets, zahlst du beim gleichen Literpreis 168 €.",
    bullets: [
      "Rechnet deinen Volumenbedarf direkt in ein klares Euro-Budget um.",
      "Vergleicht zwei Gebindegrößen inklusive Restmenge und Ersparnis.",
      "Erkennt automatisch, ob eine Kombination zweier Gebinde günstiger ist."
    ],
    howTo: [
      "Gesamtbedarf inklusive Reserve in Litern eingeben.",
      "Gebindepreis durch das gesamte Mischvolumen (A+B) teilen.",
      "Preise realer Anbieter (EPODEX, Resin Pro, Bauhaus, OBI, Hornbach) gegenüberstellen."
    ],
    mistakes: [
      "Kilopreis direkt mit Literpreis vergleichen ohne Umrechnung über die Dichte (~1,1 kg/L)."
    ],
    sections: [
      { title: "Rechenbeispiel", points: ["5 L × 1,08 = 5,4 L", "5,4 × 28 = 151,20"] },
      { title: "Preisfaktoren bei Epoxidharz", body: "Glasklare UV-stabilisierte Gießharze und Tiefengussharze sind pro Liter spürbar teurer als pigmentierte 2K-Bodenfarben." }
    ],
    faq: [
      { q: "Enthält der Rechner Werkzeug und Pigmente?", a: "Er kalkuliert das reine Harz-Härter-System. Grundierung, Farbpigmente und Schleifmittel bitte getrennt addieren." }
    ],
    formDefaults: { costUnit: "liters", quantity: "5" }
  },

  "epoxy-unit-converter": {
    formDefaults: { quantity: "1", fromUnit: "kilograms", toUnit: "liters", unit: "metric" },
    category: "converter",
    calculatorType: "converter",
    title: "Epoxidharz Dichte & Umrechner: kg in Liter, mL und US-Gallonen",
    h1: "Epoxidharz Einheiten-Umrechner & Dichte (kg ↔ L)",
    description: "Rechne Liter, Milliliter, US-Gallonen und Fluid Ounces um und bestimme über die Epoxidharz-Dichte exakt, wie viel Liter 1 kg Harz ergibt.",
    intro: "Wandle internationale Mengenangaben (Gallonen, Quarts, oz) sicher in mL und Liter um und rechne Kilogramm-Gebinde über die Mischdichte in Volumen um.",
    primaryKeyword: "epoxidharz dichte",
    supportingKeywords: ["dichte epoxidharz", "1 kg epoxidharz wieviel liter", "1 liter epoxidharz wieviel kg"],
    searchAliases: ["epoxidharz umrechner", "epoxidharz gewicht in volumen"],
    answerHeading: "Wie viel Liter ist 1 kg Epoxidharz?",
    answer: "Klares, ungefülltes Epoxidharz besitzt eine typische Mischdichte von ca. 1,10 kg/L: 1 kg ergibt somit ~0,909 L (909 mL) und 1 L wiegt ~1,10 kg. Pigmentierte Bodenbeschichtungen wie Sikafloor-264 Plus liegen bei ~1,48 kg/L (1 kg ≈ 0,68 L).",
    bullets: [
      "Konvertiert sofort zwischen Litern, mL, cm³, US-Gallonen, Quarts und fl oz.",
      "Unverzichtbar bei englischsprachigen Anleitungen und US-Gebinden.",
      "Erklärt die genaue Umrechnung von Masse (kg) zu Volumen (L) per Datenblatt-Dichte."
    ],
    howTo: [
      "Wert eingeben sowie Ausgangs- und Zieleinheit wählen.",
      "Für kg → L teilst du die Masse (kg) durch die Mischdichte (kg/L) aus dem Datenblatt.",
      "Es gilt immer: 1 cm³ = 1 mL und 1.000 mL = 1 Liter."
    ],
    mistakes: [
      "1 kg Epoxidharz pauschal mit 1 Liter gleichsetzen — bei gefüllten Bodenharzen entsteht so über 30 % Rechenfehler."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Prüfe Temperatur und Dichte von A+B. Der zweite Wert stammt aus dem französischen Datenblatt für Sikafloor-151 bei 23 °C. Multipliziere für die Rückrechnung die Liter mit derselben Dichte.", points: ["1 kg ÷ 1,10 kg/L ≈ 909 mL", "1 kg ÷ 1,47 kg/L ≈ 680 mL"] },
      { title: "Wichtige Umrechnungsfaktoren", body: "1 US-Gallone = 3,785 L | 1 US-Quart = 0,946 L | 1 US fl oz = 29,57 mL | 1 m² × 1 mm Nassschicht = 1 Liter." }
    ],
    faq: [
      { q: "Wo finde ich die exakte Dichte meines Epoxidharzes?", a: "Im technischen Datenblatt (TDS) unter ‚Dichte der Mischung (A+B) bei 20 °C‘ in g/cm³ oder kg/L." }
    ]
  },

  "epoxy-seal-coat-calculator": {
    calculatorType: "seal-coat",
    title: "Epoxidharz Grundierung Verbrauch: Rechner für Holz & Beton (Seal Coat)",
    h1: "Epoxidharz Grundierungs- und Versiegelungsrechner",
    description: "Berechne den genauen Verbrauch für deine 2K-Epoxidharz-Grundierung oder dünne Holz-Versiegelung (Seal Coat) vor der Hauptschicht.",
    intro: "Eine dünne Grundierung schließt Poren in Beton oder Holz und verhindert Luftblasen in der Deckschicht. Berechne die benötigten Liter oder kg ohne Überkauf.",
    primaryKeyword: "epoxidharz grundierung",
    supportingKeywords: ["2k epoxidharz grundierung", "epoxidharz grundieren", "epoxidharz versiegelung"],
    searchAliases: ["grundierung für epoxidharz", "epoxidharz grundierung verbrauch"],
    answerHeading: "Wie hoch ist der Verbrauch einer Epoxidharz-Grundierung?",
    answer: "Für 3 m² Holz mit 0,3 mm Versiegelungsschicht reichen 0,9 L netto (~1,0 L mit 10 % Reserve). Auf Betonböden liegt eine 2K-Grundierung meist bei 0,15 bis 0,30 kg/m² je nach Saugfähigkeit.",
    bullets: [
      "Speziell abgestimmt auf dünne 0,2–0,5 mm Grundierschichten.",
      "Reduziert Ausgasungsblasen aus Holz- und Betonporen drastisch.",
      "Wechsel zwischen Schichtdicke (mm) und Hersteller-Reichweite (m²/L)."
    ],
    howTo: [
      "Gesamtfläche inklusive sichtbarer Kanten erfassen.",
      "Dünn mit Zahnspachtel, Rolle oder Pinsel einarbeiten, keine Pfützen stehen lassen.",
    ],
    mistakes: [
      "Grundierung auf saugendem Beton weglassen und anschließend Krater sowie Blasen in der Deckschicht erhalten."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Vergleiche die Solldicke mit einer angenommenen Ergiebigkeit von 4 m²/L. Nutze je Schicht eine Methode. Das Überarbeitungsfenster hängt vom System und der Temperatur ab.", points: ["3 × 0,3 × 1,10 = 0,99 L", "3 ÷ 4 × 1,10 = 0,825 L"] },
    ],
    formDefaults: { surfaceArea: "3", thickness: "0.3", coats: "1", wastePct: "10" }
  },

  "resin-mold-calculator": {
    calculatorType: "mold",
    supportsCount: true,
    title: "Silikonform für Epoxidharz: Volumen-Rechner in mL für Formen & Serien",
    h1: "Epoxidharz Silikonformen-Rechner",
    description: "Berechne genau in mL, wie viel Epoxidharz deine Silikonformen brauchen — per Innenmaß oder Wassermessung, auch für Serien und mehrere Formgrößen.",
    intro: "Gib die Innenmaße deiner Silikonform in cm ein oder trage das mit Wasser ausgeliterte Volumen in mL ein. Addiere ganze Serien und bis zu drei verschiedene Formgrößen.",
    primaryKeyword: "silikonform für epoxidharz",
    supportingKeywords: ["epoxidharz form", "epoxidharz formen", "epoxidharz basteln"],
    searchAliases: ["silikonformen für epoxidharz", "silikonform epoxidharz menge berechnen"],
    answerHeading: "Wie bestimme ich die Harzmenge für eine Silikonform?",
    answer: "Bei geometrischen Formen gilt Länge × Breite × Höhe in cm (= mL). Bei unregelmäßigen Formen (Schmuck, Figuren, Buchstaben) fülle die Form mit Wasser und wiege es ab: 1 g Wasser = 1 mL. Danach absolut trocken wischen.",
    bullets: [
      "Zwei Modi: Innenmaße in cm oder direkt gemessenes Volumen in mL.",
      "Multipliziert identische Formen und summiert bis zu drei verschiedene Formgrößen.",
      "Zeigt Mischung inklusive Reserve sowie Teil A und Teil B."
    ],
    howTo: [
      "Innenmaße ohne Silikonwandstärke ablesen.",
      "Bei komplexen Formen auf Bekanntes Formvolumen umschalten.",
      "Bei Kleinstmengen unter 100 mL mindestens 10 % Reserve für Becherwand einplanen."
    ],
    mistakes: [
      "Restfeuchtigkeit nach dem Wassertest in der Form lassen — Wasser trübt das Harz und stört die Aushärtung."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Ersetze bei abgerundeten Formen das Quadervolumen durch die gemessenen 110 mL. Addiere die beiden kleinen Formen vor dem Zuschlag von 10 %.", points: ["6 × 10 × 10 × 1,2 = 720 mL", "(6 × 110 + 2 × 35) × 1,10 = 803 mL"] },
      { title: "Von Millilitern auf Gramm für die Feinwaage", body: "Multipliziere die mL mit der Dichte (~1,10 g/mL): Für 60 mL Volumen wiegst du etwa 66 g netto (oder ~73 g mit 10 % Reserve) ab." }
    ],
    faq: [
      { q: "Welches Epoxidharz passt für kleine Silikonformen?", a: "Ein dünnflüssiges, glasklares Bastel- und Schmuckharz entlüftet in feinen Ecken am besten." }
    ],
    formDefaults: { length: "10", width: "10", depth: "1.2", count: "6", wastePct: "10" }
  },

  "resin-coaster-calculator": {
    calculatorType: "coaster",
    supportsCount: true,
    title: "Epoxidharz Untersetzer Rechner: mL pro Stück & komplette Sets",
    h1: "Epoxidharz Untersetzer-Rechner",
    description: "Berechne gramm- und millilitergenau, wie viel Epoxidharz du für 4, 6 oder 8 runde oder eckige Untersetzer brauchst — inklusive Reserve und A/B-Aufteilung.",
    intro: "Wähle rund oder eckig, gib Durchmesser oder Kantenlänge in Zentimetern, Dicke und Stückzahl ein und mische genau die benötigte Menge ohne unnötigen Rest.",
    primaryKeyword: "epoxidharz untersetzer",
    supportingKeywords: ["epoxidharz untersetzer menge", "untersetzer gießen epoxidharz", "wie viel epoxidharz für untersetzer"],
    searchAliases: ["untersetzer epoxidharz rechner", "epoxidharz untersetzer ml"],
    answerHeading: "Wie viel Epoxidharz braucht ein 6er-Set Untersetzer?",
    answer: "Ein runder Untersetzer mit 10 cm Durchmesser und 0,5 cm (5 mm) Höhe benötigt 39,27 mL netto. Für 6 Stück sind das 235,62 mL; mit 8 % Reserve ergeben sich 254,5 mL (~280 g).",
    bullets: [
      "Exakte mL-Angabe verhindert Überschuss bei eingefärbtem Harz.",
      "Unterstützt runde, quadratische und rechteckige Formen in cm.",
      "Berechnet Gesamtmenge, Teil A/B und Materialkosten für das ganze Set."
    ],
    howTo: [
      "Innendurchmesser der Silikonform und Füllhöhe (meist 0,5 bis 0,8 cm) eingeben.",
      "Anzahl der gewünschten Untersetzer angeben.",
      "Bei Einlegern (Blüten, Steine) die Höhe leicht reduzieren."
    ],
    mistakes: [
      "Zu kleine Einzelmengen unter 30 g anrühren, bei denen Wiegetoleranzen stärker ins Gewicht fallen."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Ein Quadrat mit Seitenlänge gleich dem Durchmesser erfordert insgesamt 69,53 mL mehr. Ein 250-mL-Set reicht für sechs Scheiben nur mit kleinerer Reserve.", points: ["6 × π × 5² × 0,5 × 1,08 ≈ 254,47 mL", "6 × 10² × 0,5 × 1,08 = 324 mL"] },
      { title: "Grenzen laut Datenblatt", body: "Prüfe vor der Auswahl die Wärmebeständigkeit nach vollständiger Aushärtung und die Nutzungseinschränkungen. Dokumentiere eine Probe auf demselben Untergrund." }
    ],
    faq: [
      { q: "Wie dick sollten Epoxidharz-Untersetzer sein?", a: "Mindestens 5 bis 8 mm, damit sie stabil bleiben und sich bei Wärme nicht verziehen." }
    ],
    formDefaults: { diameter: "10", depth: "0.5", count: "6", wastePct: "8" }
  },

  "resin-dice-calculator": {
    calculatorType: "dice",
    supportsCount: true,
    title: "Epoxidharz Spielwürfel-Rechner: Volumen für RPG-Würfelsets in mL",
    h1: "Epoxidharz Spielwürfel-Rechner",
    description: "Berechne genau in mL, wie viel Epoxidharz du für 7er-Polyeder-Würfelsets (PnP / RPG) oder klassische Würfel inklusive Überlauf-Reserve brauchst.",
    intro: "Nutze das gemessene Volumen deiner Würfelform oder berechne Würfel-Rohlinge. Ideal für mehrere Sets in einem Durchgang im Drucktopf.",
    primaryKeyword: "epoxidharz würfel rechner",
    supportingKeywords: ["rpg würfel epoxidharz ml", "wie viel harz für würfelset", "würfelform volumen epoxidharz"],
    searchAliases: ["spielwürfel epoxidharz menge", "würfel gießen harz"],
    answerHeading: "Wie viel Epoxidharz braucht ein 7er-RPG-Würfelset?",
    answer: "Die erste Rechnung gilt für zwei Würfel. Die zweite gilt für zwei Sets mit je 35 mL gemessenem Volumen. Prüfe, ob die Angusskanäle enthalten sind.",
    bullets: [
      "Wechselt zwischen Würfel-Rohling und gemessenem Set-Volumen.",
      "Skaliert sauber auf 2 oder 3 Sets gleichzeitig für genaueres Abwiegen.",
      "Reduziert Fehlstellen an den oberen Kanten durch realistische Reserve."
    ],
    howTo: [
      "Wähle Gemessenes Form- oder Set-Volumen und trage die mL deines 7er-Sets ein.",
      "Plane 15 bis 20 % Reserve für Kleinstchargen und Deckelüberstand ein.",
      "Langsam in dünnem Strahl eingießen, um Luftblasen zu minimieren."
    ],
    mistakes: [
      "Weniger als 20 g mit einer groben Küchenwaage (1-g-Schritte) abwiegen."
    ],
    sections: [
      { title: "Rechenbeispiel", points: ["2 × 1,6³ × 1,15 ≈ 9,42 mL", "2 × 35 × 1,15 = 80,5 mL"] },
      { title: "Glasklare Würfel ohne Mikroblasen", body: "Ein Drucktopf (2,5–3 bar) drückt Mikroblasen unsichtbar zusammen; alternativ Harz A vor dem Mischen im warmen Wasserbad leicht temperieren." }
    ],
    faq: [
      { q: "Warum lohnt es sich, 2 Würfelsets auf einmal zu gießen?", a: "Ab ~70 mL sinkt der prozentuale Wiegefehler deutlich und der relative Verlust im Mischbecher fällt geringer aus." }
    ],
    formDefaults: { count: "2", wastePct: "15" }
  },

  "resin-art-pricing-calculator": {
    calculatorType: "pricing",
    title: "Epoxidharz Kunst Preisrechner: Verkaufspreis, Arbeitszeit & Marge",
    h1: "Preisrechner für Epoxidharz-Kunst & Handwerk",
    description: "Berechne faire, profitable Verkaufspreise für Schmuck, Untersetzer, Bretter und Kunstwerke aus Epoxidharz inklusive Arbeitszeit, Ausschuss und Plattformgebühren.",
    intro: "Gib Harzmenge, Literpreis, Pigmente, Verpackung, Arbeitsstunden, erwarteten Ausschuss und Verkaufsgebühren ein, um einen tragfähigen Verkaufspreis zu ermitteln.",
    primaryKeyword: "epoxidharz kunst preis rechner",
    supportingKeywords: ["epoxidharz preise berechnen kunst", "verkaufspreis epoxidharz berechnen", "epoxidharz kalkulation"],
    searchAliases: ["kunstwerke epoxidharz kalkulieren", "preis berechnen epoxidharz"],
    answerHeading: "Wie kalkuliere ich den Verkaufspreis für Epoxidharz-Handwerk?",
    answer: "Addiere Material, Form-Abnutzung, Verpackung und deinen Stundenlohn, berücksichtige den Ausschussanteil und teile durch (1 − Verkaufsgebühr − Gewinnmarge). So bleibt nach Etsy-Gebühren und Arbeitszeit echter Gewinn übrig.",
    bullets: [
      "Bepreist deine Arbeitszeit fürs Gießen, Schleifen und Polieren realistisch als Kosten.",
      "Legt Ausschuss durch Blasen oder Fehlgüsse auf verkäufliche Stücke um.",
      "Rechnet Gebühren von Etsy, eBay, Shopify oder Kunsthandwerkermärkten exakt ein."
    ],
    howTo: [
      "Verbrauch in mL pro Stück und realen Literpreis eingeben.",
      "Anteilige Kosten der Silikonform (Kaufpreis ÷ ca. 20 Güsse) unter Zubehör eintragen.",
      "Gebührensatz deines Verkaufskanals und Ziel-Gewinnmarge festlegen."
    ],
    mistakes: [
      "Nur den Harzpreis mal drei nehmen und Schleifstunden sowie 15 % Marktplatzgebühren vergessen."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Bei 18 € direkten Kosten und 10 % Ausschuss kostet jedes verkäufliche Stück 20 €. Von 30 € gehen 1 € Festgebühr und 3 € Provision ab. Es bleiben 6 € Gewinn.", points: ["18 ÷ (1 − 0,10) = 20", "(20 + 1) ÷ (1 − 0,10 − 0,20) = 30"] },
      { title: "Marge statt einfachem Aufschlag", body: "Eine echte Gewinnmarge bezieht sich auf den Endpreis. Nur so siehst du, welcher Anteil vom Verkaufspreis nach allen Gebühren wirklich bleibt." }
    ],
    faq: [
      { q: "Sind Umsatzsteuer und Versandkosten enthalten?", a: "Nur wenn du sie in deine Gemeinkosten aufnimmst oder im Anschluss gemäß deiner Steuerregelung aufschlägst." }
    ]
  },

  "epoxy-cost-per-square-foot": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "area-cost" },
    title: "Epoxidharz Kosten pro qm für Tische, Arbeitsplatten & Flächen",
    h1: "Epoxidharz-Materialkosten pro m²",
    description: "Berechne die reinen Materialkosten pro Quadratmeter Epoxidharz für Tischplatten, Theken und Flächen nach Schichtdicke in mm und Literpreis in Euro.",
    intro: "Vergleiche auf einen Blick den Materialpreis pro m² bei 0,5 mm, 1 mm, 2 mm und 3 mm Schichtdicke und ergänze bei Bedarf weitere Kosten pro m².",
    primaryKeyword: "epoxidharz kosten pro qm tisch",
    supportingKeywords: ["epoxidharz boden kosten pro m2", "epoxidharz preis pro m2", "materialkosten epoxidharz qm"],
    searchAliases: ["kosten pro qm epoxidharz", "epoxidharz qm preis tisch"],
    answerHeading: "Was kostet ein Quadratmeter nur an Epoxidharz?",
    answer: "Da 1 m² bei 1 mm genau 1 Liter erfordert (1,1 L inkl. 10 % Reserve), liegt ein Harz zu 28 €/L bei 30,80 €/m² (1 mm) bzw. 61,60 €/m² (2 mm). Bei einer 0,3-mm-Rollbeschichtung sinkt der Materialanteil auf ca. 9,20 €/m².",
    bullets: [
      "Übersetzt deinen Literpreis direkt in Kosten pro Quadratmeter bei beliebiger Dicke.",
      "Trennt Harzkosten von optionalen Zusatzkosten pro m².",
      "Hilfreich für maßgefertigte Tische, Tresen und Arbeitsplatten."
    ],
    howTo: [
      "Fläche in m² und gewünschte Schichtdicke in mm eingeben.",
      "Deinen echten Literpreis der fertigen A+B-Mischung einsetzen.",
      "Auswirkung von 1 mm gegenüber 2 mm oder 3 mm direkt vergleichen."
    ],
    mistakes: [
      "Quadratmeterpreise dünner Bodenfarbe mit einer 2-mm-Hochglanz-Tischbeschichtung verwechseln."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Verteile fixe Mietkosten auf die Fläche. Bei 2,5 m² erhöhen 100 € den Preis um 40 €/m². Bei 10 m² sind es nur 10 €/m².", points: ["2,5 × 2 × 1,10 = 5,5 L", "5,5 × 28 ÷ 2,5 = 61,60"] },
      { title: "Warum Schichtdicke der größte Preistreiber ist", body: "Jeder zusätzliche Millimeter verbraucht exakt 1 L/m² mehr. Prüfe bei jedem Angebot genau die vereinbarte Schichtstärke." }
    ],
    faq: [
      { q: "Ist die Verlegung im qm-Preis enthalten?", a: "Standardmäßig werden nur die Harzkosten angezeigt; Arbeitslohn kannst du im Feld Weitere Kosten pro Fläche ergänzen." }
    ],
    formDefaults: { surfaceArea: "2.5", thickness: "2", wastePct: "10" }
  },

  "epoxy-floor-thickness": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "film-thickness" },
    title: "Epoxidharz Schichtdicke Boden: mm, Mils, Nass- & Trockenschicht",
    h1: "Epoxidharz Schichtdicke am Boden: Ratgeber & Rechner",
    description: "Welche Schichtdicke in mm braucht ein Epoxidharz-Boden in Keller, Garage oder Werkstatt? Rechne Nassschicht und Festkörperanteil in Trockenschicht um.",
    intro: "Berechne die echte Trockenschichtdicke aus Nassschicht und Festkörperanteil (%). Lösemittelfreie 100-%-Systeme schrumpfen nicht; wasserbasierte Farben verlieren Schichtdicke beim Trocknen.",
    primaryKeyword: "epoxidharz schichtdicke boden",
    supportingKeywords: ["epoxidharz boden dicke", "schichtdicke garagenboden epoxidharz", "nassschicht trockenschicht epoxid"],
    searchAliases: ["epoxidboden schichtdicke", "wie dick ist epoxidharz boden"],
    answerHeading: "Wie dick ist eine Epoxidharz-Bodenbeschichtung?",
    answer: "Bei 80 % Volumenfestkörper ergeben zwei nasse Schichten zu je 10 mil rund 0,406 mm trocken. Prüfe die Einheit im Datenblatt. Ein mil entspricht einem Tausendstel Zoll.",
    bullets: [
      "Zeigt den Schichtverlust bei Produkten unter 100 % Festkörperanteil.",
      "Verknüpft Trockenschichtdicke (mm / mils) direkt mit dem Materialverbrauch.",
      "Hilft beim Prüfen von Handwerkerangeboten auf echte Schichtstärke."
    ],
    howTo: [
      "m² auswählen und Bodenfläche eingeben.",
      "Festkörperanteil aus dem Datenblatt eintragen (100 % bei Rein-Epoxid; 45–65 % bei wässrigen 2K-Lacken).",
      "Gesamtdicke aller Lagen prüfen."
    ],
    mistakes: [
      "Eine 0,3-mm-Rollversiegelung als 2-mm-Verlaufbeschichtung einkalkulieren."
    ],
    sections: [
      { title: "Rechenbeispiel", points: ["10 mil × 0,0254 = 0,254 mm", "0,254 × 0,80 × 2 = 0,4064 mm"] },
      { title: "Schichtdicken nach Belastungsklasse", body: "0,3–0,5 mm: Keller & leichte Garagen. 2–3 mm: Wohnräume, Designböden & stark genutzte Garagen. 4–5 mm: Werkstatt & Schwerlast." }
    ],
    faq: [
      { q: "Wie viel mm sind 10 mils?", a: "10 mils entsprechen 0,254 mm (254 Mikrometer). 1 mm entspricht rund 39,4 mils." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "totalboat-epoxy-kit-calculator": {
    calculatorType: "totalboat-kits",
    title: "TotalBoat TableTop Epoxidharz-Rechner: Gebinde & Vergleich in m²",
    h1: "TotalBoat TableTop Set-Rechner",
    description: "TotalBoat TableTop · 2 US qt, 1 US gal, 2 US gal. Vergleiche drei Gebindegrößen für A+B. Ein 2-Gallonen-Set spart Verpackungen, lässt aber rund 2,39 L übrig. Trage zum Kostenvergleich alle drei Preise ein.",
    intro: "Plane Projekte mit TotalBoat TableTop bequem mit metrischen Eingaben (m² und mm) und vergleiche geringsten Restbestand sowie kleinste Gebindezahl.",
    primaryKeyword: "totalboat epoxidharz rechner",
    supportingKeywords: ["totalboat tabletop sets", "totalboat verbrauch m2", "totalboat kit vergleich"],
    searchAliases: ["totalboat rechner", "totalboat sets berechnen"],
    answerHeading: "Wie viel Fläche schafft ein 1-Gallonen-Set TotalBoat TableTop?",
    answer: "Ein gemischtes 1-Gallonen-Set (3,785 L) deckt bei 2 mm Schichtdicke rund 1,89 m² bzw. bei 3 mm rund 1,26 m² vor Reserve und Kantenablauf.",
    bullets: [
      "2 US qt · 1 US gal · 2 US gal (A+B)",
      "Vergleicht geringsten Verschnitt mit minimaler Paketanzahl.",
      "Funktioniert mit metrischen Maßen (m² & mm)."
    ],
    howTo: [
      "Fläche in m² und Schichtdicke in mm eingeben.",
      "Reserve und Kantenablauf festlegen.",
      "Optional reale Set-Preise eintragen für den direkten Preisvergleich."
    ],
    mistakes: [
      "TableTop (Dünnschicht bis ~3 mm) für tiefe Rivertisch-Güsse einsetzen."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Vergleiche drei Gebindegrößen für A+B. Ein 2-Gallonen-Set spart Verpackungen, lässt aber rund 2,39 L übrig. Trage zum Kostenvergleich alle drei Preise ein.", points: ["2,4 × 2 × 1,08 = 5,184 L", "1 US gal + 2 US qt ≈ 5,678 L → +0,494 L"] },
    ],
    formDefaults: { surfaceArea: "2.4", thickness: "2", wastePct: "8" }
  },

  "basement-epoxy-floor-cost": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "local-price" },
    title: "Was kostet ein Kellerboden aus Epoxidharz pro m²?",
    h1: "Kostenrechner für Kellerböden aus Epoxidharz",
    description: "Berechne die Kosten pro m² für einen Epoxidharz-Kellerboden in Euro — inklusive Feuchtigkeitssperre, Grundierung, Vorbereitung und Verlegung.",
    intro: "Erfasse Material, Vorbereitung und Verlegung für deinen Kellerboden. Vergleiche die Angebote mit deiner Kalkulation.",
    primaryKeyword: "epoxidharz boden keller kosten",
    supportingKeywords: ["epoxidharz boden keller", "epoxidharz kellerboden", "kellerboden beschichten epoxidharz kosten"],
    searchAliases: ["kellerboden epoxidharz kosten", "epoxidharz keller preis pro m2"],
    answerHeading: "Was kostet ein Epoxidharz-Boden im Keller (24 m²)?",
    answer: "Für 24 m² ergeben sich im Beispiel 652 € oder 27,17 €/m². Darin stecken 10,56 L Mischung, 288 € Arbeitskosten und 100 € Vorbereitung.",
    bullets: [
      "Trennt Materialkosten, Fixkosten fürs Schleifen und Quadratmeter-Lohn.",
      "Berücksichtigt die typische Keller-Herausforderung: aufsteigende Restfeuchte.",
      "Berechnet wahlweise über m²/L, kg/m² oder Nassschichtdicke in mm."
    ],
    howTo: [
      "Netto-Kellerfläche in m² eintragen und zuerst die Bodenfeuchte prüfen.",
      "Bei feuchtem Altbau-Keller eine dampfdiffusionsoffene oder feuchtigkeitstolerante Grundierung einplanen.",
      "Gesamtsumme mit deinem Handwerkerangebot vergleichen."
    ],
    mistakes: [
      "Dampfdichtes Standard-Epoxidharz auf feuchten Kellerbeton auftragen — Blasenbildung und Abplatzungen sind vorprogrammiert."
    ],
    sections: [
      { title: "Rechenbeispiel", body: "Weise beim Kellerboden die Kosten der Feuchtemessung separat aus. Addiere eine gegebenenfalls freigegebene Sperrschicht zur Vorbereitungspauschale. 240 € zusätzlich erhöhen den Preis hier um 10 €/m².", points: ["24 × 2 ÷ 5 × 1,10 = 10,56 L", "10,56 × 25 + 24 × 12 + 100 = 652"] },
    ],
    formDefaults: { surfaceArea: "24" }
  }
};
