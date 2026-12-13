// 19 specialized calculators for Italian (it).
// Anchored on verified Italian DataForSEO keywords (pavimento in resina garage, top cucina, stampi, densità, autolivellante, €, mq, mm, kg).

export const itCalculators = {
  "garage-floor-epoxy-calculator": {
    calculatorType: "local-floor",
    title: "Costo Pavimento Epossidico Garage: Calcolatore Kit, Primer e Prezzo al mq",
    h1: "Calcolatore Costo Pavimento in Resina per Garage",
    description: "Calcola primer, finitura, kit interi e costo al mq in euro per rivestire il pavimento del garage in resina epossidica (fai da te o con posa professionale).",
    intro: "Inserisci i metri quadrati netti del garage e il consumo per mano indicato in scheda tecnica. Il calcolatore separa primer e finitura e confronta il budget al mq.",
    primaryKeyword: "pavimento per garage in resina",
    supportingKeywords: ["costo pavimento epossidico garage", "pavimento in resina garage", "resina pavimento garage"],
    searchAliases: ["pavimento garage in resina", "resina per garage costo"],
    answerHeading: "Quanto costa un pavimento in resina epossidica per un garage da 36 mq?",
    answer: "36 m² · 5,94 kg + 19,8 kg → 2 × 5 kg + 2 × 10 kg. 1 046 € (29,06 €/m²).",
    bullets: [
      "Calcola primer e finitura separatamente arrotondando ai formati interi (5 kg / 10 kg / 20 kg).",
      "Confronta il costo fai da te (posa = 0 €) con un preventivo completo chiavi in mano.",
      "Coerente con i consumi reali di cicli come Sikafloor-264, Resin Pro, Leroy Merlin e Tecnomat."
    ],
    howTo: [
      "Misura lunghezza e larghezza utili del garage in metri escludendo eventuali scaffali fissi.",
      "Inserisci il consumo per singola mano in kg/m² tratto dalla scheda tecnica.",
      "Aggiungi eventuale noleggio levigatrice o stuccatura crepe nella preparazione del fondo."
    ],
    mistakes: [
      "Usare vernici monocomponenti che si staccano sotto gli pneumatici caldi.",
      "Applicare la resina sopra macchie d’olio senza sgrassaggio profondo e levigatura meccanica."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Distingui il pavimento del garage dalla rampa. Un metro quadrato in più richiede già un terzo kit di finitura. Confronta i prezzi dei kit interi e verifica i tempi di carrabilità sulla scheda.", points: ["36 × 0,15 × 1,10 = 5,94 kg", "36 × 2 × 0,25 × 1,10 = 19,8 kg → 2 × 10 kg · 1 046 € = 2 × 60 + 2 × 125 + 36 × 16 + 100"] },
    ],
    formDefaults: { primerPrice: "60", finishPrice: "125", laborRate: "16", prepTotal: "100", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "river-table-epoxy-calculator": {
    calculatorType: "river",
    title: "Tavolo Legno e Resina Epossidica: Calcolatore Litri, Colate e Kit",
    h1: "Calcolatore per Tavolo in Legno e Resina Epossidica",
    description: "Calcola quanti litri e kg di resina epossidica servono per un tavolo in legno e resina (river table). Misurazione rapida o a tratti con margine di assorbimento.",
    intro: "Misura il canale tra le tavole di legno in modalità rapida o a sezioni per bordi naturali irregolari. Il calcolo include assorbimento del legno, mano di sigillatura e margine.",
    primaryKeyword: "resina epossidica per legno",
    supportingKeywords: ["tavolo in legno e resina epossidica", "legno e resina epossidica", "resina epossidica su legno"],
    searchAliases: ["tavolo legno resina epossidica", "calcolatore river table resina"],
    answerHeading: "Quanta resina serve per un tavolo in legno e resina da 180 cm?",
    answer: "Il margine totale del 12 % comprende le perdite previste. Riducilo se conteggi sigillatura e assorbimento a parte. Confronta tre tratti uguali larghi 12, 15 e 18 cm.",
    bullets: [
      "Modalità a sezioni ideale per tavole con bordo vivo (live edge) di larghezza variabile.",
      "Separa margine di assorbimento del legno poroso e strato di sigillatura anti-bolle.",
      "Pianifica il numero di colate sicure inserendo lo spessore massimo della resina."
    ],
    howTo: [
      "Misura lunghezza utile dello stampo e spessore finito della tavola piallata in centimetri.",
      "Scegli A sezioni per canali irregolari e inserisci 3–6 larghezze equidistanti.",
      "Mantieni attiva la riserva di assorbimento su legni porosi come rovere, noce o ulivo."
    ],
    mistakes: [
      "Colare una resina da rivestimento sottile in spessori di 4 cm in un’unica passata, causando surriscaldamento e crepe."
    ],
    sections: [
      { title: "Esempio di calcolo", points: ["180 × 15 × 3,8 ÷ 1 000 = 10,26 L", "10,26 × 1,12 ≈ 11,49 L"] },
      { title: "Limiti della scheda tecnica", body: "Confronta spessore per strato, volume massimo e temperatura indicata. Una bassa viscosità descrive la fluidità. Per cavità profonde verifica anche i limiti previsti per il tipo di stampo." }
    ],
    faq: [
      { q: "Quando posso applicare un altro strato?", a: "Annota temperatura e ora di inizio. Verifica l’intervallo di ricopertura sulla scheda. Se è trascorso segui la preparazione indicata dal produttore prima di proseguire." }
    ],
    formDefaults: { segmentWidth1: "12", segmentWidth2: "15", segmentWidth3: "18", length: "180", avgWidth: "15", depth: "3.8", wastePct: "12" }
  },

  "deep-pour-epoxy-calculator": {
    calculatorType: "deep-pour",
    title: "Resina Epossidica Autolivellante e Alti Spessori: Calcolatore Colate",
    h1: "Calcolatore Resina Autolivellante e Alti Spessori",
    description: "Calcola litri, strati e impasti per colate profonde. Verifica gli spessori ammessi per la resina da colata e per quella autolivellante.",
    intro: "Inserisci lunghezza, larghezza e profondità totale in centimetri. Indica lo spessore massimo per singola colata della scheda tecnica per suddividere il lavoro in sicurezza.",
    primaryKeyword: "pavimento in resina autolivellante",
    supportingKeywords: ["resina epossidica autolivellante", "resina colata", "resina autolivellante"],
    searchAliases: ["calcolatore resina autolivellante", "resina epossidica alti spessori"],
    answerHeading: "Quanta resina serve per una colata da 5 cm di spessore?",
    answer: "Un volume di 120 × 35 cm con 5 cm di spessore equivale a 21,0 L netti. Con il 10% di margine servono 23,1 L (~25,4 kg a 1,10 kg/L). Con limite di 2,5 cm per colata occorrono due versamenti.",
    bullets: [
      "Calcola volume in litri e numero di colate entro i limiti termici del produttore.",
      "Confronta formati da 5 kg, 10 kg e 20 kg prima dell’acquisto.",
      "Riduce il rischio di picco esotermico, ingiallimento e fessurazioni."
    ],
    howTo: [
      "Inserisci le misure interne in centimetri e l’altezza finale desiderata.",
      "Controlla lo spessore massimo consentito a 20 °C sulla scheda tecnica.",
      "Mantieni l’ambiente tra 18 °C e 22 °C durante l’intera catalisi."
    ],
    mistakes: [
      "Lasciare grandi quantità di resina miscelata ferme nel secchio, dove il calore accelera la reazione."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Con un limite ipotetico di 4 L per impasto arrotonda per strato. Verifica che siano ammessi 10,5 L per strato e che ci sia tempo per tre impasti.", points: ["120 × 35 × 2,5 ÷ 1 000 = 10,5 L", "2 × ⌈10,5 ÷ 4⌉ = 6"] },
      { title: "Limiti della scheda tecnica", body: "Annota temperatura e ora di inizio. Verifica l’intervallo di ricopertura sulla scheda. Se è trascorso segui la preparazione indicata dal produttore prima di proseguire." }
    ],
    faq: [
      { q: "Quanto dura l’indurimento?", a: "Distingui lavorabilità, sformatura e indurimento completo. Consulta i tempi della scheda per temperatura, spessore e volume del progetto." }
    ],
    formDefaults: { length: "120", width: "35", depth: "5", wastePct: "10" }
  },

  "table-top-epoxy-calculator": {
    calculatorType: "coating",
    title: "Tavolo in Resina Epossidica: Calcolatore Rivestimento in mq e Litri",
    h1: "Calcolatore per Tavolo in Resina Epossidica",
    description: "Calcola litri e kg di resina epossidica trasparente per rivestire un piano tavolo o tavolino. Regola spessore in mm, bordi e margine di sicurezza.",
    intro: "Inserisci la superficie del piano in m² (oppure lunghezza e larghezza in cm) e lo spessore del rivestimento in millimetri per ottenere subito il fabbisogno reale.",
    primaryKeyword: "tavolo in resina epossidica",
    supportingKeywords: ["tavoli in resina epossidica", "resina tavolo", "tavolino resina epossidica"],
    searchAliases: ["tavolo resina epossidica", "calcolatore rivestimento tavolo resina"],
    answerHeading: "Quanta resina epossidica serve per rivestire un tavolo da 2 mq?",
    answer: "Per un tavolo da 200 × 100 cm (2 m²) con uno strato da 2 mm servono 4,0 L netti. Aggiungendo il 10% di margine e il 4% per i bordi, pianifica circa 4,56 L (~5,0 kg).",
    bullets: [
      "Applica la formula esatta 1 m² × 1 mm = 1 L per area o dimensioni.",
      "Include margine dedicato per colature sui bordi liberi.",
      "Modalità inversa per sapere quanti mq copre un kit già acquistato."
    ],
    howTo: [
      "Scegli Superficie (m²) o Dimensioni (cm) e imposta 2–3 mm per effetto vetro.",
      "Metti in bolla perfetta il piano prima della colata.",
      "Stendi sempre una mano sottile sigillante sul legno grezzo."
    ],
    mistakes: [
      "Versare meno di 1 mm di spessore creando zone scoperte per tensione superficiale."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Bordi alti 4 cm possono superare il 4 % previsto. Se aggiungi la loro superficie, azzera la maggiorazione per i bordi e mantieni lo scarto di applicazione.", points: ["2 × (2 + 1) × 0,04 = 0,24 m²", "(2 + 0,24) × 2 × 1,10 ≈ 4,93 L"] },
      { title: "Limiti della scheda tecnica", body: "Prima di scegliere la finitura verifica la resistenza termica dopo l’indurimento completo e i limiti di utilizzo. Annota l’esito di una prova sullo stesso supporto." }
    ],
    faq: [
      { q: "Quanti mq copre 1 kg di resina su un tavolo?", a: "Con densità 1,10 kg/L, 1 kg (~0,91 L) copre circa 0,45 m² a 2 mm netti oppure ~0,82 m² a 1 mm con il 10% di margine." }
    ],
    formDefaults: { surfaceArea: "2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "countertop-epoxy-calculator": {
    calculatorType: "countertop",
    title: "Resina Top Cucina: Calcolatore Piano di Lavoro a L, Fori e Bordi",
    h1: "Calcolatore Resina Epossidica per Top Cucina",
    description: "Calcola la quantità esatta di resina per rivestire un top cucina dritto o a L, sottraendo foro lavello e piano cottura e includendo bordi e alzatina.",
    intro: "Somma i diversi tratti del piano di lavoro, sottrai l’area dei fori per lavello e piano cottura e aggiungi i bordi verticali a vista prima di miscelare.",
    primaryKeyword: "resina top cucina",
    supportingKeywords: ["resina cucina", "resina epossidica top cucina", "piano di lavoro resina epossidica"],
    searchAliases: ["top cucina resina calcolo", "calcolatore top cucina resina"],
    answerHeading: "Quanta resina serve per un top cucina da 3,2 mq?",
    answer: "Per 3,2 m² netti (sottratti lavello e fornelli) a 2 mm di spessore servono 6,4 L netti. Con il 10% di margine per bordi e contenitori, prepara 7,0–7,5 L (~8 kg).",
    bullets: [
      "Gestisce cucine a L senza contare due volte l’angolo.",
      "Sottrae esattamente i fori di lavello e piano cottura.",
      "Calcola bordi frontali e alzatina paraschizzi in un’unica stima."
    ],
    howTo: [
      "Inserisci il tratto principale e apri Tratti aggiuntivi, fori e bordi per gli altri elementi.",
      "Sgrassa a fondo il vecchio laminato o marmo e carteggia con grana 100–120.",
      "Rimuovi il nastro di contenimento dai bordi quando la resina è in fase gel."
    ],
    mistakes: [
      "Appoggiare pentole bollenti direttamente sul top in resina senza sottopentola."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Nel top da cucina a L misura il secondo tratto dalla fine del primo. Sottrai il lavello solo se il foro è già aperto e aggiungi 4 m di bordi a vista.", points: ["2,5 × 0,6 + 3 × 0,6 − 0,6 × 0,5 + 4 × 0,05 = 3,2 m²", "3,2 × 2 × 1,10 = 7,04 L"] },
      { title: "Limiti della scheda tecnica", body: "Prima di scegliere la finitura verifica la resistenza termica dopo l’indurimento completo e i limiti di utilizzo. Annota l’esito di una prova sullo stesso supporto." }
    ],
    faq: [
      { q: "Si può applicare la resina sopra un vecchio top in laminato?", a: "Sì, dopo accurato sgrassaggio, carteggiatura opacizzante e primer aggrappante epossidico." }
    ],
    formDefaults: { surfaceArea: "3.2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "epoxy-flake-calculator": {
    calculatorType: "flake",
    title: "Calcolatore Scaglie (Flakes) per Pavimento in Resina: Chili e Confezioni",
    h1: "Calcolatore di Scaglie per Pavimento in Resina",
    description: "Calcola quanti kg e confezioni di scaglie decorative (flakes) servono per pavimenti in resina a spolvero parziale o saturazione completa.",
    intro: "Inserisci la superficie del pavimento in m² e la densità di spolvero (leggera, media, densa o saturazione completa) per stimare il peso e il numero di confezioni.",
    primaryKeyword: "calcolatore scaglie pavimento resina",
    supportingKeywords: ["flakes pavimento resina consumo", "scaglie decorative resina epossidica", "pavimento resina effetto granito"],
    searchAliases: ["scaglie pavimento resina", "flakes resina epossidica"],
    answerHeading: "Quanti kg di scaglie servono per un garage da 36 mq?",
    answer: "Con il consumo di esempio per scaglie da ¼ di pollice avanzano quasi 6 kg. Verifica il peso della confezione prima del prezzo e regola il consumo su un campione.",
    bullets: [
      "Confronta spolvero decorativo parziale e saturazione antiscivolo totale.",
      "Arrotonda con margine al numero intero di confezioni.",
      "Ideale per garage, laboratori e locali commerciali."
    ],
    howTo: [
      "Imposta m² e inserisci la superficie netta del pavimento.",
      "Lancia le scaglie verso l’alto per una caduta uniforme sulla mano fresca.",
      "Rimuovi e aspira l’eccesso dopo l’indurimento prima della sigillatura trasparente."
    ],
    mistakes: [
      "Spolverare quando lo strato base ha già perso appiccicosità."
    ],
    sections: [
      { title: "Esempio di calcolo", points: ["36 m² × 0,6103 kg/m² × 1,10 ≈ 24,17 kg", "3 × 10 kg − 24,17 kg ≈ 5,83 kg"] },
      { title: "Finitura trasparente protettiva", body: "Una mano trasparente poliuretanica o epossidica fissa stabilmente le scaglie e rende la superficie lavabile e resistente." }
    ],
    faq: [
      { q: "Le scaglie in eccesso recuperate si possono riutilizzare?", a: "Sì, se pulite e asciutte possono essere setacciate e conservate per altri lavori." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", wastePct: "10" }
  },

  "void-fill-epoxy-calculator": {
    calculatorType: "void-fill",
    title: "Riempimento Crepe e Nodi del Legno con Resina Epossidica (mL)",
    h1: "Calcolatore Resina per Crepe e Nodi nel Legno",
    description: "Calcola i millilitri precisi di resina epossidica per stuccare e riempire crepe, fessure e nodi nel legno massello con margine per carteggiatura.",
    intro: "Misura lunghezza, larghezza media e profondità della crepa in centimetri. Include il leggero sovraspessore per portare a filo in carteggiatura.",
    primaryKeyword: "riempimento crepe legno resina epossidica",
    supportingKeywords: ["stuccare crepe legno resina", "riempire nodi legno resina epossidica", "fessure legno resina"],
    searchAliases: ["crepe legno resina calcolo", "resina nodi legno ml"],
    answerHeading: "Quanta resina preparare per una crepa lunga 60 cm?",
    answer: "Prevedi il 15 % di scarto e l’8 % per la levigatura. Disattiva il sovraspessore se è già incluso nella misura. Verifica quando è possibile levigare.",
    bullets: [
      "Pensato per piccoli lotti in mL senza sprecare resina pigmentata.",
      "Opzione sovraspessore per compensare il ritiro e livellare bene.",
      "Perfetto per travi, tavoli rustici, taglieri e restauro falegnameria."
    ],
    howTo: [
      "Aspira tutta la segatura e la polvere dall’interno della fessura.",
      "Sigilla il lato inferiore con nastro da imballaggio o alluminio per evitare perdite.",
      "Riempi 1–2 mm sopra il piano e carteggia solo a catalisi completa."
    ],
    mistakes: [
      "Dimenticare di sigillare le crepe passanti sotto la tavola."
    ],
    sections: [
      { title: "Esempio di calcolo", points: ["60 × 3 × 2 = 360 mL", "360 × (1 + 0,15 + 0,08) = 442,8 mL"] },
    ],
    formDefaults: { length: "60", width: "3", depth: "2", wastePct: "15" }
  },

  "epoxy-mixing-ratio-guide": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "mix-ratio" },
    title: "Dosaggio Resina Epossidica A e B: Calcolatore 1:1, 2:1, 100:60 e Guida",
    h1: "Calcolatore e Guida al Dosaggio Resina Epossidica",
    description: "Calcola grammi o mL esatti di resina (A) e catalizzatore (B) per rapporti 1:1, 2:1, 3:1 o personalizzati (100:60, 100:50) e scopri come si usa correttamente.",
    intro: "Inserisci la quantità totale desiderata e imposta il rapporto della tua scheda tecnica. Non applicare mai un rapporto in peso usando i millilitri.",
    primaryKeyword: "resina epossidica come si usa",
    supportingKeywords: ["dosaggio resina epossidica", "rapporto miscelazione resina epossidica", "come si usa la resina epossidica"],
    searchAliases: ["calcolo dosaggio resina epossidica", "proporzione resina e indurente"],
    answerHeading: "Come calcolare il dosaggio 100:60 o 2:1 in grammi?",
    answer: "Con rapporto 2:1 (100:50) dividi il totale per 3: su 300 g servono 200 g di resina (A) e 100 g di catalizzatore (B). Con 100:60 (molto diffuso nei kit italiani come Resin Pro), su 160 g servono 100 g di A e 60 g di B. Verifica sempre se il rapporto è in peso o in volume.",
    bullets: [
      "Suddivide qualsiasi quantità totale in Parte A e Parte B al decimo di grammo.",
      "Supporta rapporti 1:1, 2:1, 3:1 e personalizzati (100:60, 100:55, 100:45).",
      "Separa in modo chiaro dosaggio in peso (bilancia) da dosaggio in volume."
    ],
    howTo: [
      "Controlla sull’etichetta se il rapporto è in peso (g) o in volume (mL).",
      "Usa una bilancia digitale precisa (0,1 g o 1 g) azzerando la tara prima di ciascun componente.",
      "Verifica metodo e durata della miscelazione nelle istruzioni del sistema A+B."
    ],
    mistakes: [
      "Aggiungere catalizzatore extra per far asciugare prima: rovina la reazione chimica e lascia il pezzo gommoso.",
      "Usare bicchieri graduati in mL per una resina con rapporto in peso."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Per due impasti uguali rifai la tara ogni volta. La scheda Fathom indica 100:44 in peso e 2:1 in volume. Per la bilancia usa il primo rapporto.", points: ["TotalBoat Fathom · 144 g × 100 ÷ 144 = 100 g", "144 g − 100 g = 44 g · 2 × (50 g + 22 g)"] },
    ],

  },

  "epoxy-cost-calculator": {
    calculatorType: "cost",
    title: "Prezzo Resina Epossidica: Calcolatore Budget Materiali e Kit in Euro",
    h1: "Calcolatore Prezzo Resina Epossidica",
    description: "Calcola il costo della resina epossidica per il tuo progetto in euro e confronta confezioni da 1 kg, 5 kg e 20 kg per spendere meno.",
    intro: "Inserisci i litri di miscela necessari e il prezzo al litro del tuo fornitore per stimare la spesa complessiva e confrontare due formati di kit.",
    primaryKeyword: "resina epossidica prezzo",
    supportingKeywords: ["prezzo resina epossidica", "quanto costa la resina epossidica", "costi resina epossidica"],
    searchAliases: ["resina epossidica prezzi", "calcolatore prezzo resina"],
    answerHeading: "Quanto costa la resina epossidica per un progetto da 5 litri?",
    answer: "A 28 €/L la spesa senza scarto sarebbe 140 €. Con l’8 % di margine sale a 151,20 €. Se trovi solo kit da 3 L pagherai 168 € allo stesso prezzo al litro.",
    bullets: [
      "Converte subito il fabbisogno in litri in un budget chiaro in euro.",
      "Confronta due formati di kit mostrando acquisto totale e avanzo.",
      "Individua quando combinare due taglie dello stesso prodotto fa risparmiare."
    ],
    howTo: [
      "Inserisci i litri totali già comprensivi di margine.",
      "Dividi il prezzo del kit A+B per i litri effettivi di miscela.",
      "Confronta i prezzi reali di fornitori italiani (Resin Pro, Leroy Merlin, Tecnomat, Sika)."
    ],
    mistakes: [
      "Confrontare il prezzo al kg con il prezzo al litro senza applicare la densità (~1,1 kg/L)."
    ],
    sections: [
      { title: "Esempio di calcolo", points: ["5 L × 1,08 = 5,4 L", "5,4 × 28 = 151,20"] },
      { title: "Cosa incide sul prezzo della resina epossidica", body: "Trasparenza cristallina, protezione anti-ingiallimento UV e capacità di colata ad alto spessore hanno prezzi più elevati rispetto alle vernici epossidiche pigmentate." }
    ],
    faq: [
      { q: "Il budget include pigmenti e manodopera?", a: "No, riguarda la sola resina miscelata; aggiungi separatamente primer, coloranti e attrezzatura." }
    ],
    formDefaults: { costUnit: "liters", quantity: "5" }
  },

  "epoxy-unit-converter": {
    formDefaults: { quantity: "1", fromUnit: "kilograms", toUnit: "liters", unit: "metric" },
    category: "converter",
    calculatorType: "converter",
    title: "Densità Resina Epossidica e Convertitore: kg in Litri, mL e Galloni",
    h1: "Convertitore di Unità e Densità Resina Epossidica",
    description: "Converti litri, mL, galloni USA e once fluide, e calcola esattamente quanti litri sono 1 kg di resina epossidica in base alla densità.",
    intro: "Passa in un attimo dalle unità anglosassoni (galloni, quarts, fl oz) al sistema metrico (mL, L, cm³) e converti correttamente i chili delle confezioni in litri.",
    primaryKeyword: "densità resina epossidica",
    supportingKeywords: ["1 kg resina epossidica quanti litri", "1 litro resina epossidica quanto pesa", "convertitore resina epossidica"],
    searchAliases: ["densita resina epossidica", "conversione kg litri resina"],
    answerHeading: "Quanti litri sono 1 kg di resina epossidica?",
    answer: "Una resina trasparente non caricata ha una densità tipica di ~1,10 kg/L: quindi 1 kg corrisponde a ~0,909 L (909 mL) e 1 L pesa ~1,10 kg. I cicli pigmentati da pavimento (come Sikafloor-264 a ~1,40 kg/L) danno circa 0,71 L per kg.",
    bullets: [
      "Converte subito litri, millilitri, cm³, galloni USA, quarts e once fluide.",
      "Elimina errori quando si seguono tutorial o schede tecniche americane.",
      "Chiarisce la conversione massa (kg) ↔ volume (L) usando la densità A+B."
    ],
    howTo: [
      "Inserisci la quantità e seleziona l’unità di partenza e di arrivo.",
      "Per passare da kg a litri dividi il peso (kg) per la densità della miscela (kg/L).",
      "Ricorda che 1 cm³ = 1 mL e 1.000 mL = 1 litro."
    ],
    mistakes: [
      "Trattare 1 kg di resina come se fosse sempre 1 litro esatto."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Controlla temperatura e densità di A+B. Il secondo valore viene dalla scheda francese Sikafloor-151 a 23 °C. Per tornare ai kg moltiplica i litri per la stessa densità.", points: ["1 kg ÷ 1,10 kg/L ≈ 909 mL", "1 kg ÷ 1,47 kg/L ≈ 680 mL"] },
      { title: "Equivalenze rapide utili in cantiere", body: "1 gallone USA = 3,785 L | 1 quart USA = 0,946 L | 1 fl oz USA = 29,57 mL | 1 m² × 1 mm di spessore = 1 L." }
    ],
    faq: [
      { q: "Dove si legge la densità della propria resina?", a: "Nella scheda tecnica (TDS) alla voce «Densità della miscela A+B a 20 °C» in g/cm³ o kg/L." }
    ]
  },

  "epoxy-seal-coat-calculator": {
    calculatorType: "seal-coat",
    title: "Calcolatore Primer e Mano di Sigillatura Resina Epossidica (Seal Coat)",
    h1: "Calcolatore Primer e Strato di Sigillatura Epossidico",
    description: "Calcola la quantità esatta in mL o litri per il primer o la mano sottile di sigillatura (seal coat) su legno o cemento prima della colata principale.",
    intro: "La mano di sigillatura chiude i pori di legno o cemento impedendo la risalita di bolle d’aria nella finitura. Calcola la dose minima necessaria senza sprechi.",
    primaryKeyword: "calcolatore primer resina epossidica",
    supportingKeywords: ["primer resina epossidica consumo", "sigillare legno prima della resina", "mano di fondo resina"],
    searchAliases: ["primer epossidico consumo", "seal coat resina epossidica"],
    answerHeading: "Quanta resina serve per sigillare il legno prima della colata?",
    answer: "Per 3 m² di legno con uno strato sottile di 0,3 mm servono 0,9 L netti (~1,0 L con il 10% di margine). Su legni molto porosi sono utili due passate sottili a pennello.",
    bullets: [
      "Calibrato su spessori sottili da 0,2 a 0,5 mm per bloccare il degasaggio.",
      "Riduce drasticamente le bolle nella colata di finitura.",
      "Supporta sia spessore in mm sia resa dichiarata del primer (m²/L)."
    ],
    howTo: [
      "Inserisci l’intera superficie inclusi i bordi grezzi del legno.",
      "Stendi uno strato sottilissimo a spatola o pennello evitando accumuli.",
    ],
    mistakes: [
      "Saltare la mano sigillante su legno asciutto sperando di rimuovere tutte le bolle con la fiamma."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Confronta lo spessore teorico con una resa ipotetica di 4 m²/L. Usa un solo metodo per mano. L’intervallo di ricopertura dipende dal sistema e dalla temperatura.", points: ["3 × 0,3 × 1,10 = 0,99 L", "3 ÷ 4 × 1,10 = 0,825 L"] },
    ],
    formDefaults: { surfaceArea: "3", thickness: "0.3", coats: "1", wastePct: "10" }
  },

  "resin-mold-calculator": {
    calculatorType: "mold",
    supportsCount: true,
    title: "Stampi per Resina Epossidica: Calcolatore Volume in mL e Serie",
    h1: "Calcolatore Resina per Stampi in Silicone",
    description: "Calcola i millilitri di resina epossidica per stampi in silicone rettangolari, tondi o di capacità nota. Somma più cavità e gruppi di stampi diversi.",
    intro: "Calcola dalle dimensioni interne in centimetri oppure inserisci la capacità esatta misurata con acqua in mL. Perfetto per gioielli, portachiavi, vassoi e creazioni fai da te.",
    primaryKeyword: "stampi per resina epossidica",
    supportingKeywords: ["stampi in silicone per resina epossidica", "resina stampi", "resina gioielli"],
    searchAliases: ["calcolatore stampi resina", "stampo per resina epossidica calcolo"],
    answerHeading: "Come calcolare quanti mL di resina entrano in uno stampo in silicone?",
    answer: "Per forme geometriche moltiplica lunghezza × larghezza × profondità in cm (= mL). Per stampi sagomati (gioielli, lettere, ciondoli) riempi lo stampo d’acqua e pesala: 1 g d’acqua = 1 mL. Asciuga al 100% lo stampo prima della colata.",
    bullets: [
      "Doppia modalità: misure interne in cm o capacità misurata in mL.",
      "Moltiplica cavità identiche e somma fino a 3 diversi formati nello stesso lotto.",
      "Separa Parte A e Parte B includendo lo scarto nel bicchiere."
    ],
    howTo: [
      "Misura l’interno utile dello stampo in cm senza lo spessore del silicone.",
      "Per forme irregolari usa Capacità nota dello stampo dopo la prova con acqua.",
      "Aggiungi il 10% di margine sui piccoli lotti sotto i 100 mL."
    ],
    mistakes: [
      "Lasciare gocce d’acqua residue nello stampo dopo la misura: l’umidità opacizza e rovina la resina."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Per stampi con angoli arrotondati sostituisci il volume del parallelepipedo con i 110 mL misurati. Somma i due stampi piccoli prima del 10 %.", points: ["6 × 10 × 10 × 1,2 = 720 mL", "(6 × 110 + 2 × 35) × 1,10 = 803 mL"] },
      { title: "Convertire mL in grammi per il fai da te", body: "Moltiplica i mL per la densità (~1,10 g/mL): per 60 mL netti pesa circa 66 g (oppure ~73 g con il 10% di margine)." }
    ],
    faq: [
      { q: "Quale resina è migliore per stampi piccoli e gioielli?", a: "Una resina trasparente a bassa viscosità che rilascia facilmente le bolle anche negli angoli sottili." }
    ],
    formDefaults: { length: "10", width: "10", depth: "1.2", count: "6", wastePct: "10" }
  },

  "resin-coaster-calculator": {
    calculatorType: "coaster",
    supportsCount: true,
    title: "Calcolatore Resina per Sottobicchieri: mL per Pezzo e Set Completi",
    h1: "Calcolatore Resina per Sottobicchieri",
    description: "Calcola i mL precisi di resina epossidica per realizzare set da 4, 6 o 8 sottobicchieri tondi o quadrati, con divisione A+B e margine.",
    intro: "Scegli tondo o quadrato, inserisci diametro o lato in centimetri, spessore desiderato e numero di pezzi per miscelare la dose esatta.",
    primaryKeyword: "calcolatore sottobicchieri resina",
    supportingKeywords: ["quanta resina per sottobicchieri", "sottobicchieri resina epossidica ml", "stampo sottobicchieri resina"],
    searchAliases: ["sottobicchieri resina calcolo", "resina sottobicchieri"],
    answerHeading: "Quanti mL di resina servono per un set da 6 sottobicchieri?",
    answer: "Un sottobicchiere tondo da 10 cm di diametro e 0,5 cm (5 mm) di spessore richiede 39,27 mL netti. Per 6 pezzi sono 235,62 mL; con l’8% di margine prepara 254,5 mL (~280 g).",
    bullets: [
      "Calcola al millilitro evitando sprechi di resina già pigmentata.",
      "Supporta stampi tondi, quadrati e rettangolari in centimetri.",
      "Fornisce dose A/B e costo indicativo dell’intero set."
    ],
    howTo: [
      "Inserisci il diametro interno dello stampo e l’altezza di colata (0,5–0,8 cm).",
      "Indica il numero totale di sottobicchieri del lotto.",
      "Riduci leggermente la profondità se inserisci fiori secchi o pietre voluminose."
    ],
    mistakes: [
      "Miscelare meno di 30 g per un singolo pezzo, amplificando gli errori della bilancia."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Passare al quadrato con lato pari al diametro richiede 69,53 mL in più. Un kit da 250 mL basta per sei dischi solo riducendo il margine.", points: ["6 × π × 5² × 0,5 × 1,08 ≈ 254,47 mL", "6 × 10² × 0,5 × 1,08 = 324 mL"] },
      { title: "Limiti della scheda tecnica", body: "Prima di scegliere la finitura verifica la resistenza termica dopo l’indurimento completo e i limiti di utilizzo. Annota l’esito di una prova sullo stesso supporto." }
    ],
    faq: [
      { q: "Qual è lo spessore consigliato per i sottobicchieri in resina?", a: "Tra 5 e 8 mm per mantenere rigidità e stabilità al calore." }
    ],
    formDefaults: { diameter: "10", depth: "0.5", count: "6", wastePct: "8" }
  },

  "resin-dice-calculator": {
    calculatorType: "dice",
    supportsCount: true,
    title: "Calcolatore Resina per Dadi GDR: Volume Stampi e Lotti in mL",
    h1: "Calcolatore Resina per Dadi in Resina",
    description: "Calcola i millilitri di resina epossidica necessari per set da 7 dadi poliedrici (GDR / D&D) o dadi cubici, con margine per coperchio e residuo.",
    intro: "Inserisci la capacità misurata del tuo stampo da 7 dadi oppure stima blocchi cubici. Utile per preparare più set insieme in camera a pressione.",
    primaryKeyword: "calcolatore dadi resina",
    supportingKeywords: ["dadi gdr resina epossidica ml", "quanta resina per dadi", "stampo dadi resina volume"],
    searchAliases: ["dadi in resina calcolo", "volume dadi gdr resina"],
    answerHeading: "Quanta resina consuma un set da 7 dadi GDR?",
    answer: "Il primo conto vale per due cubi. Il secondo usa due set di dadi da 35 mL misurati per set. Controlla se la misura include i canali.",
    bullets: [
      "Alterna tra cubo pieno e capacità reale del set poliedrico.",
      "Dimensiona 2 o 3 set in un unico lotto più facile da pesare con precisione.",
      "Previene vuoti sulle facce superiori grazie al margine calibrato."
    ],
    howTo: [
      "Seleziona Capacità misurata di stampo o set e inserisci i mL del tuo stampo.",
      "Mantieni il 15–20% di margine sui piccoli volumi.",
      "Cola lentamente a filo lungo il bordo per ridurre l’aria intrappolata."
    ],
    mistakes: [
      "Pesare meno di 20 g con una bilancia imprecisa."
    ],
    sections: [
      { title: "Esempio di calcolo", points: ["2 × 1,6³ × 1,15 ≈ 9,42 mL", "2 × 35 × 1,15 = 80,5 mL"] },
      { title: "Dadi trasparenti senza bolle", body: "Una pentola a pressione (2,5–3 bar) elimina le microbolle; senza pentola, scalda leggermente il componente A a bagnomaria tiepido prima di miscelare." }
    ],
    faq: [
      { q: "Perché conviene colare 2 set di dadi alla volta?", a: "Con 70–80 mL l’errore percentuale della bilancia si dimezza e lo scarto proporzionale diminuisce." }
    ],
    formDefaults: { count: "2", wastePct: "15" }
  },

  "resin-art-pricing-calculator": {
    calculatorType: "pricing",
    title: "Calcolatore Prezzo Creazioni in Resina: Margine, Lavoro e Commissioni",
    h1: "Calcolatore Prezzo di Vendita per Creazioni in Resina",
    description: "Calcola il prezzo di vendita sostenibile per gioielli, sottobicchieri e oggetti in resina epossidica includendo resina, ore di lavoro, scarti e commissioni.",
    intro: "Inserisci i mL per pezzo, prezzo della resina, accessori, imballaggio, ore di lavoro, scarti previsti e commissioni di vendita per determinare il prezzo corretto.",
    primaryKeyword: "calcolatore prezzo creazioni resina",
    supportingKeywords: ["come calcolare prezzo creazioni resina", "vendere creazioni resina prezzo", "margine artigianato resina"],
    searchAliases: ["prezzo vendita oggetti resina", "calcolare prezzo gioielli resina"],
    answerHeading: "Come calcolare il prezzo di vendita di una creazione in resina?",
    answer: "Somma i costi diretti (resina, pigmenti, usura stampo, imballaggio e manodopera), adegua il costo per gli scarti e applica: Prezzo = (Costo pezzo riuscito + quota fissa) ÷ (1 − commissione % − margine %).",
    bullets: [
      "Valorizza le tue ore di colata, rifinitura e lucidatura come costo reale.",
      "Distribuisce gli scarti tecnici sui pezzi vendibili.",
      "Include commissioni di Etsy, Shopify, Vinted Pro o mercatini."
    ],
    howTo: [
      "Inserisci i mL usati per pezzo e il prezzo reale al litro della resina.",
      "Ripartisci il costo dello stampo in silicone sul numero di utilizzi stimati.",
      "Imposta commissioni della piattaforma e margine di utile desiderato."
    ],
    mistakes: [
      "Moltiplicare solo il costo della resina per 3 dimenticando ore di lavoro, usura stampi e commissioni."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Con costo diretto di 18 € e 10 % di scarti ogni pezzo vendibile costa 20 €. Dai 30 € togli 1 € fisso e 3 € di commissione. Restano 6 € di utile.", points: ["18 ÷ (1 − 0,10) = 20", "(20 + 1) ÷ (1 − 0,10 − 0,20) = 30"] },
      { title: "Margine reale vs semplice ricarico", body: "Il margine è l’utile diviso per il prezzo di vendita finale, non sul costo iniziale: solo così proteggi davvero il tuo guadagno." }
    ],
    faq: [
      { q: "IVA e spedizione sono già incluse?", a: "Solo se le inserisci tra i costi fissi o le applichi separatamente in base al tuo regime fiscale." }
    ]
  },

  "epoxy-cost-per-square-foot": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "area-cost" },
    title: "Costo Resina Epossidica al mq: Tavoli, Top Cucina e Superfici",
    h1: "Costo della Resina Epossidica al mq",
    description: "Calcola il costo al metro quadro di sola resina epossidica in base allo spessore in mm e al prezzo al litro in euro per tavoli, banconi e rivestimenti.",
    intro: "Confronta immediatamente quanto incide la resina al mq a 0,5 mm, 1 mm, 2 mm e 3 mm, con possibilità di aggiungere altri costi per superficie.",
    primaryKeyword: "costo resina epossidica al mq",
    supportingKeywords: ["quanto costa resina al mq", "prezzo resina al metro quadro", "costo materiale resina mq"],
    searchAliases: ["prezzo al mq resina epossidica", "costo mq resina tavolo"],
    answerHeading: "Quanto costa un metro quadro di sola resina epossidica?",
    answer: "Poiché 1 m² a 1 mm richiede 1 L (1,1 L con il 10% di margine), una resina da 28 €/L costa 30,80 €/mq a 1 mm e 61,60 €/mq a 2 mm. In una verniciatura sottile da 0,3 mm scende intorno a 9,20 €/mq.",
    bullets: [
      "Traduce subito il prezzo al litro in costo al metro quadro per qualsiasi spessore.",
      "Separa la spesa di resina da eventuali costi accessori al mq.",
      "Perfetto per preventivare tavoli, top cucina e banconi bar."
    ],
    howTo: [
      "Inserisci superficie in m² e spessore per mano in mm.",
      "Imposta il prezzo al litro reale della miscela A+B.",
      "Valuta l’impatto del passaggio da 1 mm a 2 o 3 mm."
    ],
    mistakes: [
      "Usare il prezzo al mq di una vernice sottile per stimare un rivestimento da 2 mm."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Ripartisci il noleggio fisso sulla superficie. Su 2,5 m², 100 € aggiungono 40 €/m². Su 10 m² lo stesso noleggio aggiunge solo 10 €/m².", points: ["2,5 × 2 × 1,10 = 5,5 L", "5,5 × 28 ÷ 2,5 = 61,60"] },
      { title: "Spessore e costo: relazione diretta", body: "Raddoppiare lo spessore da 1 mm a 2 mm raddoppia esattamente il costo della resina. Verifica sempre lo spessore dichiarato nei preventivi." }
    ],
    faq: [
      { q: "Questo costo al mq comprende la posa?", a: "Di default calcola solo il materiale; per aggiungere la manodopera compila Altri costi per superficie." }
    ],
    formDefaults: { surfaceArea: "2.5", thickness: "2", wastePct: "10" }
  },

  "epoxy-floor-thickness": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "film-thickness" },
    title: "Spessore Pavimento in Resina: mm, Mils, Film Umido e Residuo Secco",
    h1: "Guida e Calcolatore Spessore Pavimento in Resina",
    description: "Quale spessore in mm scegliere per un pavimento in resina (a rullo, autolivellante o multistrato)? Converti spessore umido e residuo secco in spessore finale.",
    intro: "Calcola lo spessore secco effettivo dallo spessore umido e dal residuo secco in volume. Le resine 100% solidi non calano in asciugatura; le vernici all’acqua o solvente si riducono.",
    primaryKeyword: "spessore pavimento in resina",
    supportingKeywords: ["pavimento in resina spessore", "quanti mm pavimento resina", "spessore resina epossidica pavimento"],
    searchAliases: ["spessore resina pavimento mm", "spessore pavimento resina epossidica"],
    answerHeading: "Che spessore ha un pavimento in resina epossidica?",
    answer: "Con l’80 % di solidi in volume, due mani umide da 10 mil danno circa 0,406 mm a secco. Verifica l’unità. Un mil equivale a un millesimo di pollice.",
    bullets: [
      "Calcola il calo di spessore delle vernici epossidiche con residuo secco inferiore al 100%.",
      "Collega spessore secco (mm / mils) al consumo reale al metro quadro.",
      "Aiuta a verificare se un preventivo include un vero autolivellante o una semplice pittura."
    ],
    howTo: [
      "Seleziona m² e inserisci la superficie del pavimento.",
      "Inserisci il residuo secco dalla scheda tecnica (100% per resina pura; 45–65% per vernici all’acqua).",
      "Verifica lo spessore complessivo finale su tutte le mani."
    ],
    mistakes: [
      "Confondere una verniciatura da 0,3 mm con un pavimento continuo autolivellante da 2–3 mm."
    ],
    sections: [
      { title: "Esempio di calcolo", points: ["10 mil × 0,0254 = 0,254 mm", "0,254 × 0,80 × 2 = 0,4064 mm"] },
      { title: "Scegliere lo spessore giusto per ogni ambiente", body: "0,3–0,5 mm: cantine e garage leggeri. 2–3 mm: abitazioni, cucine, bagni e garage intensivi. 4–5 mm: officine e industrie." }
    ],
    faq: [
      { q: "Quanti millimetri corrispondono a 10 mils?", a: "10 mils equivalgono a 0,254 mm (254 micron). 1 mm corrisponde a circa 39,4 mils." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "totalboat-epoxy-kit-calculator": {
    calculatorType: "totalboat-kits",
    title: "Calcolatore Kit TotalBoat TableTop: Formati e Confronto in mq",
    h1: "Calcolatore Kit TotalBoat TableTop",
    description: "TotalBoat TableTop · 2 US qt, 1 US gal, 2 US gal. Confronta tre formati di miscela A+B. Un kit da 2 galloni riduce i colli ma lascia circa 2,39 L. Inserisci i tre prezzi per confrontare la spesa.",
    intro: "Se utilizzi o importi la resina TotalBoat TableTop, questo calcolatore converte le tue misure in m² e mm per trovare la combinazione di kit con minore scarto o miglior prezzo.",
    primaryKeyword: "calcolatore kit totalboat",
    supportingKeywords: ["totalboat tabletop resa", "kit totalboat resina", "quanto copre totalboat"],
    searchAliases: ["totalboat calcolatore", "kit totalboat epossidica"],
    answerHeading: "Quanti mq copre un kit TotalBoat TableTop da 1 gallone?",
    answer: "Un kit miscelato da 1 gallone USA (3,785 L) copre circa 1,89 m² a 2 mm di spessore oppure 1,26 m² a 3 mm prima del margine di sicurezza.",
    bullets: [
      "2 US qt · 1 US gal · 2 US gal (A+B)",
      "Confronta il minor numero di confezioni con il minor avanzo.",
      "Supporta misure metriche (m² e mm) con calcolo preciso."
    ],
    howTo: [
      "Inserisci superficie in m² e spessore desiderato in mm.",
      "Imposta margine e perdite sui bordi.",
      "Inserisci opzionalmente i prezzi reali per confrontare la spesa."
    ],
    mistakes: [
      "Usare TableTop (fino a ~3 mm) per colate profonde da 4 cm."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "Confronta tre formati di miscela A+B. Un kit da 2 galloni riduce i colli ma lascia circa 2,39 L. Inserisci i tre prezzi per confrontare la spesa.", points: ["2,4 × 2 × 1,08 = 5,184 L", "1 US gal + 2 US qt ≈ 5,678 L → +0,494 L"] },
    ],
    formDefaults: { surfaceArea: "2.4", thickness: "2", wastePct: "8" }
  },

  "basement-epoxy-floor-cost": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "local-price" },
    title: "Costo Pavimento Resina Cantina: Prezzo al mq, Umidità e Primer",
    h1: "Costo Pavimento in Resina per Cantina e Seminterrato",
    description: "Stima il prezzo al mq in euro per rivestire una cantina o taverna con resina epossidica, includendo barriera vapore antiumidità, fondo e posa.",
    intro: "Calcola il budget della cantina separando materiale, preparazione del cemento, primer barriera vapore e posa per valutare con precisione i preventivi.",
    primaryKeyword: "costo pavimento resina cantina",
    supportingKeywords: ["pavimento in resina cantina", "resina epossidica cantina umidita", "prezzo pavimento resina seminterrato"],
    searchAliases: ["pavimento resina cantina prezzo", "resina cantina costo mq"],
    answerHeading: "Quanto costa un pavimento in resina in una cantina da 24 mq?",
    answer: "Per 24 m² il preventivo di esempio ammonta a 652 €, ossia 27,17 €/m². Comprende 10,56 L di miscela, 288 € di posa e 100 € di preparazione.",
    bullets: [
      "Separa costo resina, preparazione fissa e posa al metro quadro.",
      "Richiama l’attenzione sull’umidità controterra tipica di cantine e taverne.",
      "Calcola per resa (m²/L), consumo (kg/m²) o spessore umido (mm)."
    ],
    howTo: [
      "Inserisci i m² netti della cantina e verifica prima l’umidità del massetto.",
      "Se c’è risalita capillare, aggiungi un primer epossidico barriera vapore o ciclo traspirante.",
      "Confronta la stima con il preventivo dell’applicatore."
    ],
    mistakes: [
      "Posare resina epossidica standard su un seminterrato umido senza barriera vapore, causando rigonfiamenti."
    ],
    sections: [
      { title: "Esempio di calcolo", body: "In cantina separa il costo della misura di umidità. Somma l’eventuale barriera compatibile alla preparazione fissa. In questo esempio 240 € aggiuntivi incidono per 10 €/m².", points: ["24 × 2 ÷ 5 × 1,10 = 10,56 L", "10,56 × 25 + 24 × 12 + 100 = 652"] },
    ],
    formDefaults: { surfaceArea: "24" }
  }
};
