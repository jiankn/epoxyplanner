// 15 guides + 8 hub/info/legal pages = 23 pages for Italian (it).

export const itGuidesInfo = {
  "epoxy-coverage-chart": {
    pageType: "guide",
    category: "guide",
    title: "Tabella Consumo Resina Epossidica al mq (1 kg, 1 Litro e Spessori)",
    h1: "Tabella di Consumo della Resina Epossidica al m²",
    description: "Scopri quanti metri quadri coprono 1 kg, 1 litro, 5 kg e 20 kg di resina epossidica da 0,3 mm a 3 mm di spessore umido.",
    intro: "Tabella pratica di riferimento per convertire spessore in mm, litri al m² e chili al m² prima di ordinare i kit di resina.",
    primaryKeyword: "tabella consumo resina epossidica",
    supportingKeywords: ["1 kg di resina epossidica quanti mq copre", "resa resina epossidica al mq", "quanta resina per 100 mq"],
    searchAliases: ["tabella resa resina epossidica", "consumo resina al mq tabella"],
    answerHeading: "Quanti metri quadri coprono 1 litro e 1 kg di resina epossidica?",
    answer: "A 1 mm di spessore umido, 1 litro copre esattamente 1 m² netto (0,91 m² con il 10% di margine). Con densità di 1,10 kg/L, 1 kg (~0,91 L) copre 0,91 m² a 1 mm oppure 0,45 m² a 2 mm. In verniciatura a rullo (0,25 kg/m²/mano), 1 kg rende fino a 4 m² per mano.",
    sections: [
      { title: "Esempio di calcolo", body: "Cosa cambia a parità di peso? La prima divisione dà i litri di miscela, l’ultima tiene conto di un margine del 10 % sul fabbisogno netto. Verifica la densità di A+B.", points: ["5 kg ÷ 1,10 kg/L ÷ 2 mm ÷ 1,10 ≈ 2,07 m²", "5 kg ÷ 1,47 kg/L ÷ 2 mm ÷ 1,10 ≈ 1,55 m²"] },
      {
        title: "Tabella completa per spessore (densità tipica 1,10 kg/L)",
        table: {
          headers: ["Spessore umido", "Litri / m²", "Kg / m²", "m² per 1 L", "m² per 1 kg"],
          rows: [
            ["0,3 mm (primer / pittura)", "0,30 L", "0,33 kg", "3,33 m²", "3,03 m²"],
            ["0,5 mm (vernice ad alto spessore)", "0,50 L", "0,55 kg", "2,00 m²", "1,82 m²"],
            ["1,0 mm (rivestimento sottile)", "1,00 L", "1,10 kg", "1,00 m²", "0,91 m²"],
            ["2,0 mm (autolivellante / tavolo)", "2,00 L", "2,20 kg", "0,50 m²", "0,45 m²"],
            ["3,0 mm (finitura spessa)", "3,00 L", "3,30 kg", "0,33 m²", "0,30 m²"]
          ],
          note: "Valori teorici netti prima dell’8–12% di margine. Per cicli pigmentati da pavimento (~1,40 kg/L), moltiplica i L/m² per 1,40."
        }
      }
    ],
    faq: [
      { q: "Perché in cantiere serve più resina rispetto alla tabella?", a: "Assorbimento del massetto, irregolarità del fondo e residui in secchi e rulli aggiungono mediamente l’8–15% di consumo reale." }
    ]
  },

  "how-to-measure-a-river-table-for-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Come Misurare un Tavolo in Legno e Resina Epossidica (River Table)",
    h1: "Come Misurare un Tavolo in Resina Epossidica",
    description: "Impara il metodo a sezioni per misurare canali irregolari tra tavole di legno con bordo naturale e calcolare esattamente i litri di resina.",
    intro: "Le tavole con bordo vivo variano continuamente di larghezza. Misurare a tratti regolari evita di restare senza resina a metà colata.",
    primaryKeyword: "come misurare tavolo resina epossidica",
    supportingKeywords: ["misurare river table resina", "calcolare larghezza media tavolo legno"],
    searchAliases: ["misurare tavolo legno resina", "come misurare river table"],
    answerHeading: "Qual è il modo più preciso per misurare un canale irregolare?",
    answer: "Dividi la lunghezza del tavolo in 4–6 tratti uguali, misura la larghezza interna al centro di ogni tratto e calcola la media. Moltiplica lunghezza × larghezza media × spessore in cm e dividi per 1.000 per ottenere i litri.",
    comparisonColumn: "Tratto",
    sections: [
      { title: "Esempio di calcolo", body: "Dividi il canale di 180 cm in tre tratti uguali e misura la larghezza media di ciascuno alla quota di colata. Usare sempre la larghezza maggiore aggiungerebbe 2,052 L. Se varia la profondità, calcola i volumi separatamente.", points: ["60 × (12 + 15 + 18) × 3,8 ÷ 1 000 = 10,26 L", "180 × 18 × 3,8 ÷ 1 000 = 12,312 L"] },
      { title: "Sequenza consigliata prima dell’ordine", body: "1) Posiziona le tavole piallate nello stampo nella posizione finale. 2) Segna riferimenti ogni 30 cm. 3) Annota larghezze interne e profondità utile. 4) Aggiungi il 10–15% per assorbimento del legno e livellamento." }
    ],
    faq: [
      { q: "Va tolta la corteccia prima di misurare?", a: "Sì, rimuovi tutta la corteccia friabile e spazzola il bordo prima di rilevare le misure definitive." }
    ]
  },

  "deep-pour-vs-table-top-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Resina da Colata vs Resina da Rivestimento: Quale Scegliere?",
    h1: "Resina da Colata (Alti Spessori) vs Resina da Rivestimento",
    description: "Come leggere i limiti di una resina da colata · La scheda FlowCast riporta da 13 a 38 mm fino a 30 L nelle condizioni indicate.",
    intro: "Come si distribuiscono gli stessi 3 L su un piano sottile e in un canale stretto?",
    primaryKeyword: "resina colata vs rivestimento",
    supportingKeywords: ["resina epossidica da colata", "differenza resina colata e rivestimento", "quale resina usare per tavolo"],
    searchAliases: ["deep pour vs table top resina", "resina alti spessori vs basso spessore"],
    answerHeading: "Quando usare resina da rivestimento e quando resina da colata?",
    answer: "Entrambi i progetti richiedono 3 L. Per il piano verifica la capacità di autolivellarsi e lo spessore minimo. Per il canale incrocia i limiti di altezza e volume con il materiale dello stampo e la temperatura di prova.",
    comparisonColumn: "Superficie",
    sections: [
      { title: "Esempio di calcolo", body: "1,5 m² × 2 mm = 3 L", points: ["0,10 m² × 30 mm = 3 L"] },
      { title: "Verifica sul posto", body: "L’altezza consentita dipende dalla formulazione. Cerca la tabella relativa alla geometria del pezzo e annota i limiti per strato e per impasto." },
      { title: "Come leggere i limiti di una resina da colata", body: "La scheda FlowCast riporta da 13 a 38 mm fino a 30 L nelle condizioni indicate. Il canale da 30 mm supera questa prima verifica. La pellicola da 2 mm resta sotto il minimo. Controlla la versione esatta del prodotto." }
    ]
  },

  "epoxy-waste-factor-guide": {
    pageType: "guide",
    category: "guide",
    title: "Margine di Scarto Resina Epossidica: Quanto Aggiungere al Calcolo?",
    h1: "Guida al Margine di Scarto per Resina Epossidica",
    description: "Come isolare la perdita fissa · Se restano 20 mL nel bicchiere a ogni impasto, quattro impasti perdono 80 mL.",
    intro: "Verifica come varia l’acquisto di kit da 5 L al cambiare dello scarto su 8,8 L netti.",
    primaryKeyword: "margine scarto resina epossidica",
    supportingKeywords: ["quanta resina in piu comprare", "sfrido resina epossidica", "margine sicurezza resina"],
    searchAliases: ["percentuale scarto resina", "fattore scarto resina epossidica"],
    answerHeading: "Che percentuale di margine conviene aggiungere?",
    answer: "Oltre il 13,64 % circa di margine serve una terza confezione. Confronta il consumo di una zona di prova con il suo volume teorico. Sottrai i bordi già misurati prima di considerare lo scarto una perdita.",
    comparisonColumn: "Margine",
    sections: [
      { title: "Esempio di calcolo", body: "8,8 L × 1,08 = 9,504 L → 2 × 5 L", points: ["8,8 L × 1,15 = 10,12 L → 3 × 5 L"] },
      { title: "Verifica sul posto", body: "Pesa il materiale prima e dopo la prova. Un consumo di 560 g contro i 500 g previsti equivale al 12 % in più. Ripeti su un supporto simile." },
      { title: "Come isolare la perdita fissa", body: "Se restano 20 mL nel bicchiere a ogni impasto, quattro impasti perdono 80 mL. È l’8 % di 1 L e solo l’1 % di 8 L. Ripeti la prova con lo stesso recipiente e il numero di impasti previsto." }
    ]
  },

  "polyaspartic-vs-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Resina Poliaspartica vs Epossidica: Prezzo, Resistenza UV e Durata",
    h1: "Resina Poliaspartica vs Epossidica per Pavimenti",
    description: "I preventivi offrono la stessa protezione? · Chiedi il codice di ogni strato e la prova di variazione del colore.",
    intro: "La riduzione del fermo garage giustifica il costo della finitura? Confronta due sistemi con la stessa base e prezzi al litro ipotetici.",
    primaryKeyword: "resina poliaspartica vs epossidica",
    supportingKeywords: ["resina epossidica o poliuretanica", "resina epossidica esterno sole", "pavimento garage poliaspartico"],
    searchAliases: ["poliaspartica o epossidica", "epossidica vs poliuretanica"],
    answerHeading: "Qual è la differenza tra resina epossidica e poliaspartica?",
    answer: "Confronta due mani di epossidica con una base e una finitura poliaspartica compatibile. In questo preventivo ipotetico in euro lo scarto è 1 €/m². Chiedi dati su variazione di colore ai raggi UV, intervallo di ricopertura e carrabilità.",
    comparisonColumn: "Superficie",
    sections: [
      { title: "Esempio di calcolo", body: "36 m² × 2 × 0,20 L/m² × 25 = 360", points: ["36 m² × (0,20 L/m² × 25 + 0,15 L/m² × 40) = 396"] },
      { title: "Verifica sul posto", body: "Valuta il fermo del garage. Se un giorno in meno vale 50 € e il supplemento è 36 €, il vantaggio netto è 14 €. Fatti confermare i tempi per le condizioni del cantiere." },
      { title: "I preventivi offrono la stessa protezione?", body: "Chiedi il codice di ogni strato e la prova di variazione del colore. Confronta spessore secco, preparazione, finitura e manutenzione. Se manca la preparazione del calcestruzzo chiedi il costo prima di confrontare il sovrapprezzo al m²." }
    ]
  },

  "epoxy-floor-pros-and-cons": {
    pageType: "guide",
    category: "guide",
    title: "Pavimento in Resina: Pro e Contro, Durata Reale e Manutenzione",
    h1: "Pavimento in Resina: Pro e Contro",
    description: "Quanto costa una piccola riparazione? · Se la confezione minima pesa 2 kg, un ritocco da 0,5 kg consuma solo un quarto dell’acquisto.",
    intro: "Confronta ritocco e rifacimento completo con un consumo di 0,25 kg/m² e confezioni da 2 kg.",
    primaryKeyword: "pavimento in resina pro e contro",
    supportingKeywords: ["pro e contro pavimento in resina", "pavimento in resina per interni pro e contro", "pavimento in resina vantaggi e svantaggi"],
    searchAliases: ["vantaggi svantaggi pavimento resina", "opinioni pavimento in resina"],
    answerHeading: "Conviene il pavimento in resina e quanti anni dura?",
    answer: "Un pavimento continuo facilita la pulizia, ma un ritocco può restare visibile. Confronta il rifacimento totale con il ripristino delle sole tracce delle ruote. Annota tinta, lotto e finitura e prova a pulire un campione antiscivolo.",
    comparisonColumn: "Ripristino",
    sections: [
      { title: "Esempio di calcolo", body: "24 m² × 0,25 kg/m² = 6 kg", points: ["2 m² × 0,25 kg/m² = 0,5 kg"] },
      { title: "Verifica sul posto", body: "La durata dipende da carichi, acqua e manutenzione. Verifica le esclusioni di garanzia per pneumatici, graffi e umidità. Includi il rinnovo della finitura nel confronto con il gres." },
      { title: "Quanto costa una piccola riparazione?", body: "Se la confezione minima pesa 2 kg, un ritocco da 0,5 kg consuma solo un quarto dell’acquisto. Verifica il minimo miscelabile e la disponibilità della finitura originale." }
    ]
  },

  "how-to-epoxy-a-garage-floor": {
    pageType: "guide",
    category: "guide",
    title: "Posa Pavimento in Resina Passo Passo: Preparazione, Primer e Finitura",
    h1: "Posa del Pavimento in Resina Epossidica Passo Passo",
    description: "Quando rivedere il consumo · Se la prima fascia assorbe 2,7 kg misurane la larghezza reale.",
    intro: "Dividi il pavimento in fasce da 9 m². Confronta il consumo cumulativo per mano con il previsto prima di aprire un’altra confezione.",
    primaryKeyword: "posa pavimento in resina",
    supportingKeywords: ["come applicare resina epossidica sul pavimento", "pavimento in resina fai da te", "pavimento in resina sopra piastrelle"],
    searchAliases: ["come posare pavimento in resina", "applicazione resina pavimento"],
    answerHeading: "Quali sono le fasi per posare un pavimento in resina epossidica?",
    answer: "Prima dell’acquisto verifica umidità, coesione del calcestruzzo e preparazione richiesta. Segna quattro fasce per controllare i consumi. Qui servono 2,25 kg per fascia e per mano. Annota l’ora di inizio e rispetta i tempi di ricopertura e carrabilità della scheda.",
    comparisonColumn: "Fasce",
    sections: [
      { title: "Esempio di calcolo", body: "6 × 6 m = 36 m² → 4 × 9 m²", points: ["9 m² × 0,25 kg/m² × 2 = 4,5 kg"] },
      { title: "Verifica sul posto", body: "Confronta le misure della soletta con la scheda. Pianifica separatamente ripristino, preparazione meccanica, aspirazione, primer e finitura. Consulta la scheda di sicurezza prima di iniziare." },
      { title: "Quando rivedere il consumo", body: "Se la prima fascia assorbe 2,7 kg misurane la larghezza reale. A questo ritmo una mano richiede 10,8 kg invece di 9 kg. Controlla spessore, assorbimento e prodotto prima di estendere il dato alla seconda mano." }
    ]
  },

  "epoxy-resin-calculators-by-brand": {
    pageType: "guide",
    category: "guide",
    allowAds: false,
    title: "Resa Resina Epossidica per Marca: Densità, Rapporti e Schede TDS",
    h1: "Confronto Kit, Densità e Dosaggi per Marca",
    description: "Consulta le schede di 14 prodotti. Confronta rapporti A:B in peso e in volume e densità in kg/L per TotalBoat, EcoPoxy e Sikafloor.",
    intro: "Prima di ordinare o miscelare, verifica sempre la densità della miscela (kg/L) e il rapporto A/B direttamente sulla scheda tecnica del tuo produttore.",
    primaryKeyword: "resa resina epossidica per marca",
    supportingKeywords: ["sikafloor 264 scheda tecnica", "TotalBoat calcolo", "marche resina epossidica confronto"],
    searchAliases: ["schede tecniche resina epossidica", "densita marche resina"],
    answerHeading: "Perché la resa cambia tra marche diverse di resina?",
    answer: "Dipende dalla densità della miscela (~1,10 kg/L per le trasparenti vs ~1,40 kg/L per i cicli pigmentati da pavimento), dal residuo secco e dallo spessore massimo per mano.",
    sections: [
      { title: "Esempio di calcolo", body: "Per TableTop il rapporto è 1:1 in volume e 1,2:1 in peso. Sulla bilancia dividi 660 g per 2,2 parti. I due esempi sono indipendenti. Controlla indurente, revisione della scheda e paese prima di usare la tabella.", points: ["TotalBoat TableTop · 600 mL → 300 + 300 mL", "TotalBoat TableTop · 660 g → 360 + 300 g"] },
      { title: "I 3 valori da controllare in ogni scheda tecnica (TDS)", body: "1) Rapporto A:B in peso o volume; 2) Densità della miscela A+B in kg/L; 3) Consumo consigliato per mano (kg/m²) e spessore massimo a 20 °C." }
    ],
    faq: [
      { q: "Questi dati sostituiscono l’etichetta del mio kit?", a: "No, fai sempre riferimento alla scheda tecnica aggiornata del lotto che stai usando." }
    ]
  },

  "river-table-epoxy-cost": {
    pageType: "guide",
    category: "guide",
    title: "Costo Tavolo in Resina Epossidica e Legno: Budget Materiali in Euro",
    h1: "Quanto Costa Fare un Tavolo in Legno e Resina",
    description: "E se il negozio vende a peso? · Per 11,49 L a 1,10 kg/L occorrono 12,64 kg.",
    intro: "Misura di nuovo prima dell’ordine. Con lunghezza di 180 cm e profondità di 3,8 cm un centimetro di larghezza può cambiare il numero di kit da 4 L.",
    primaryKeyword: "costo tavolo resina epossidica",
    supportingKeywords: ["prezzo tavolo resina e legno", "quanto costa fare tavolo resina", "budget river table"],
    searchAliases: ["tavolo resina epossidica costo", "prezzo materiali tavolo resina"],
    answerHeading: "Quanto costano i materiali per un tavolo da 180 cm?",
    answer: "Preventivo ipotetico per un tavolo con fiume in resina. Con kit da 4 L a 30 €/L acquista 12 L. Aggiungi 180 € di legno e 45 € per cassaforma e finitura. Un centimetro in più di larghezza media porta a 12,26 L e richiede un quarto kit.",
    comparisonColumn: "Larghezza",
    sections: [
      { title: "Esempio di calcolo", body: "180 × 15 × 3,8 cm³ ÷ 1 000 × 1,12 ≈ 11,49 L", points: ["3 × 4 L × 30 + 180 + 45 = 585"] },
      { title: "Verifica sul posto", body: "A 30 €/L consumi 344,70 € per 11,49 L ma spendi 360 €. Sconta le rimanenze solo se puoi conservarle e utilizzarle per un altro lavoro." },
      { title: "E se il negozio vende a peso?", body: "Per 11,49 L a 1,10 kg/L occorrono 12,64 kg. Tre kit da 4 kg non bastano. Dividi il prezzo offerto per il volume utile di A+B prima di sostituire il prezzo di esempio." }
    ]
  },

  "epoxy-countertop-cost": {
    pageType: "guide",
    category: "guide",
    title: "Costo Top Cucina in Resina Epossidica: Prezzi Fai da Te vs Posatore",
    h1: "Quanto Costa Rivestire un Top Cucina in Resina",
    description: "Quanto avanza dal secondo kit? · Con i bordi il fabbisogno sale a 7,04 L.",
    intro: "Confronta tre spessori su un piano da 3 m² con il 10 % di margine. Il costo della resina considera kit interi da 4 L.",
    primaryKeyword: "costo top cucina resina",
    supportingKeywords: ["prezzo top cucina resina epossidica", "rinnovare piano cucina resina costo", "resina cucina prezzo"],
    searchAliases: ["top cucina resina prezzo", "budget top cucina resina"],
    answerHeading: "Quanto costa rivestire un top cucina da 3 mq?",
    answer: "Esempio per un top da cucina. La spesa include 36 € per fondo e materiali di consumo. Sei ore di posa a 35 € portano il totale a 470 €. Confronta preventivi che includano gli stessi tagli, bordi e smontaggio del lavello.",
    comparisonColumn: "Spessore",
    sections: [
      { title: "Esempio di calcolo", body: "3 m² × 2 mm × 1,10 = 6,6 L → 2 × 4 L", points: ["8 L × 28 + 36 = 260 → 260 + 6 × 35 = 470"] },
      { title: "Verifica sul posto", body: "Misura i bordi a vista. Con 5 m di lunghezza e 4 cm di altezza aggiungi 0,20 m², ossia 0,44 L con lo stesso margine. Bastano ancora due kit." },
      { title: "Quanto avanza dal secondo kit?", body: "Con i bordi il fabbisogno sale a 7,04 L. Restano 0,96 L. Se un altro elemento richiede 1,2 L includi un kit aggiuntivo o un formato ridotto compatibile." }
    ]
  },

  "epoxy-pour-depth-guide": {
    pageType: "guide",
    category: "guide",
    title: "Tempi di Asciugatura Resina Epossidica e Spessore Massimo per Colata",
    h1: "Tempi di Asciugatura, Catalisi e Spessore Massimo",
    description: "Perché controllare lo spessore residuo? · Due strati da 25 mm lascerebbero 10 mm.",
    intro: "Pianifica il tempo in base agli strati. Su 0,20 m² confronta strati uguali con limiti ipotetici di 15 e 25 mm per colata.",
    primaryKeyword: "resina epossidica tempi di asciugatura",
    supportingKeywords: ["tempo di catalisi resina epossidica", "quanto tempo asciuga resina epossidica", "spessore massimo colata resina"],
    searchAliases: ["tempi asciugatura resina epossidica", "asciugatura resina ore"],
    answerHeading: "Quanto tempo serve per l’asciugatura completa della resina epossidica?",
    answer: "Con un massimo ipotetico di 25 mm controlla che 20 mm e 4 L per strato rispettino anche i minimi e i limiti termici. Annota separatamente tempo di lavorabilità, ricopertura, sformatura e indurimento completo alla temperatura rilevata.",
    comparisonColumn: "Profondità",
    sections: [
      { title: "Esempio di calcolo", body: "60 mm ÷ 25 mm → 3 × 20 mm", points: ["0,20 m² × 20 mm = 4 L"] },
      { title: "Verifica sul posto", body: "Una superficie asciutta al tatto può ancora deformarsi sotto carico. Se la scheda riporta solo i tempi a 23 °C e il laboratorio è a 16 °C, chiedi la curva corrispondente." },
      { title: "Perché controllare lo spessore residuo?", body: "Due strati da 25 mm lascerebbero 10 mm. Con un minimo di 15 mm il residuo sarebbe insufficiente. Tre strati uguali da 20 mm rispettano entrambi i limiti geometrici dell’esempio." }
    ]
  },

  "seal-coat-vs-flood-coat": {
    pageType: "guide",
    category: "guide",
    title: "Mano di Primer (Seal Coat) vs Strato di Finitura (Flood Coat) in Resina",
    h1: "Primer Sigillante vs Strato di Finitura in Resina Epossidica",
    description: "Cambia l’acquisto del fondo? · Con latte da 1 L la prova porta l’acquisto da una a due latte.",
    intro: "Stima il fondo per 3 m² su un campione da 0,25 m². L’acquisto include il 10 % di margine e confezioni da 1 L.",
    primaryKeyword: "primer vs strato finitura resina",
    supportingKeywords: ["seal coat e flood coat resina", "sigillare legno prima della finitura", "quante mani resina tavolo"],
    searchAliases: ["mano fondo vs colata finitura", "mano fondo vs finitura resina"],
    answerHeading: "Perché fare una mano sigillante prima della finitura lucida?",
    answer: "La prima mano sigilla i pori, la seconda crea la finitura. Con prodotti diversi arrotonda ogni acquisto separatamente. Prova l’assorbimento e verifica la finestra di ricopertura e la preparazione fra le mani.",
    comparisonColumn: "Prova",
    sections: [
      { title: "Esempio di calcolo", body: "3 m² × 0,3 mm × 1,10 = 0,99 L", points: ["3 m² × 2 mm × 1,10 = 6,60 L"] },
      { title: "Verifica sul posto", body: "Una prova su 0,25 m² ha richiesto 100 mL di fondo, ossia 0,40 L/m². Per 3 m² con il 10 % di margine correggi l’ordine a 1,32 L." },
      { title: "Cambia l’acquisto del fondo?", body: "Con latte da 1 L la prova porta l’acquisto da una a due latte. La quantità di finitura resta invariata. Registra separatamente lotti e tempi dei due prodotti." }
    ]
  },

  "how-to-prevent-epoxy-leaks": {
    pageType: "guide",
    category: "guide",
    title: "Come Evitare Perdite dallo Stampo o Cassaforma in Resina Epossidica",
    h1: "Evitare Perdite di Resina Epossidica Prima della Colata",
    description: "Dove controllare prima di chiudere lo stampo · Fotografa i giunti del fondo, gli angoli e i fissaggi che resteranno nascosti.",
    intro: "Distingui una perdita da una deformazione. La tabella misura il volume in più quando il fondo di 180 × 60 cm cede in media da 0,5 a 2 mm.",
    primaryKeyword: "evitare perdite stampo resina epossidica",
    supportingKeywords: ["sigillare cassaforma tavolo resina", "stampo legno resina non perde", "silicone cassaforma resina"],
    searchAliases: ["evitare perdite cassaforma resina", "sigillare stampo resina"],
    answerHeading: "Come rendere perfettamente stagna una cassaforma per resina?",
    answer: "In una cassaforma da 180 × 60 cm controlla anche i quattro giunti verticali da 5 cm. Segna ogni giunto verificato. Prova la compatibilità del sigillante con il distaccante su uno scarto e chiudi le fessure prima di miscelare.",
    comparisonColumn: "Scarto medio",
    sections: [
      { title: "Esempio di calcolo", body: "2 × (180 + 60) = 480 cm", points: ["480 + 4 × 5 = 500 cm"] },
      { title: "Verifica sul posto", body: "Verifica il livello sugli appoggi definitivi. Su 1,08 m² ogni millimetro in più di spessore medio richiede 1,08 L. Un calo apparente può dipendere dalla flessione del fondo." },
      { title: "Dove controllare prima di chiudere lo stampo", body: "Fotografa i giunti del fondo, gli angoli e i fissaggi che resteranno nascosti. Verifica continuità e tempo di indurimento del sigillante. In caso di dubbio prova prima un giunto identico in scala ridotta." }
    ]
  },

  "how-to-calculate-epoxy-pour": {
    pageType: "guide",
    category: "guide",
    title: "Come Calcolare la Quantità di Resina Epossidica: Formule in cm, mq e kg",
    h1: "Come Calcolare la Quantità di Resina Epossidica Passo Passo",
    description: "Impara le tre formule semplici per calcolare la resina epossidica in mL, litri e chili per pavimenti, tavoli, cilindri e stampi.",
    intro: "Con queste tre formule essenziali puoi calcolare o verificare qualsiasi quantità di resina in pochi secondi.",
    primaryKeyword: "come calcolare quantita resina epossidica",
    supportingKeywords: ["calcolo quantità resina epossidica", "formula calcolo resina epossidica", "come calcolare la resina epossidica"],
    searchAliases: ["formula resina epossidica", "formula calcolo resina epossidica"],
    answerHeading: "Quali sono le formule base per calcolare la resina epossidica?",
    answer: "1) Superficie: Area (m²) × Spessore (mm) = Litri. 2) Stampo rettangolare: Lunghezza × Larghezza × Altezza (in cm) = mL (÷ 1.000 = Litri). 3) Peso in kg: Litri × Densità (~1,10 kg/L). Aggiungi sempre 8–12% di margine.",
    comparisonColumn: "Spessore",
    sections: [
      { title: "Esempio di calcolo", body: "I due conti devono coincidere. Se lo scarto è di un fattore dieci verifica la conversione di 5 mm in 0,5 cm. Per acquistare a peso moltiplica i litri per la densità della miscela e aggiungi il margine una sola volta.", points: ["80 × 40 × 0,5 cm³ = 1 600 mL", "0,8 × 0,4 m² × 5 mm = 1,60 L"] },
      { title: "Esempio rapido", body: "Un top cucina da 2,5 m² con 2 mm di spessore richiede 2,5 × 2 = 5,0 L netti. Con il 10% di margine: 5,5 L, pari a circa 6,05 kg di miscela A+B a 1,10 kg/L." }
    ],
    faq: [
      { q: "1 cm³ corrisponde sempre a 1 mL?", a: "Sì, nel sistema metrico 1 cm³ = 1 mL e 1.000 cm³ = 1 litro esatto." }
    ]
  },

  "epoxy-kit-size-guide": {
    pageType: "guide",
    category: "guide",
    title: "Kit Resina Epossidica: Guida ai Formati (1 kg, 5 kg, 10 kg e 20 kg)",
    h1: "Guida ai Formati di Kit di Resina Epossidica",
    description: "Basta il prezzo al chilo? · Se 10 kg costano 300 € e 20 kg costano 480 €, il prezzo scende da 30 a 24 €/kg.",
    intro: "Confronta kit da 5 kg per 8 L utili con il 10 % di margine. A parità di volume la densità cambia il numero di confezioni.",
    primaryKeyword: "kit resina epossidica",
    supportingKeywords: ["resina kit", "resina epossidica kit", "quale kit resina scegliere"],
    searchAliases: ["formati kit resina epossidica", "scegliere kit resina"],
    answerHeading: "Quale formato di kit scegliere per ogni progetto?",
    answer: "Confronta dieci kit da 1 kg, due da 5 kg e uno da 10 kg. Verifica il peso netto di A+B, se è consentito frazionare il kit e la durata dei singoli componenti dopo l’apertura.",
    comparisonColumn: "Densità",
    sections: [
      { title: "Esempio di calcolo", body: "8 L × 1,10 kg/L × 1,10 = 9,68 kg", points: ["2 × 5 kg → +0,32 kg · 1 × 20 kg → +10,32 kg"] },
      { title: "Verifica sul posto", body: "Con 1,20 kg/L il fabbisogno sale a 10,56 kg. Confronta due kit da 5 kg più uno da 1 kg con tre da 5 kg." },
      { title: "Basta il prezzo al chilo?", body: "Se 10 kg costano 300 € e 20 kg costano 480 €, il prezzo scende da 30 a 24 €/kg. Per un solo progetto da 9,68 kg la confezione piccola fa comunque risparmiare 180 €." }
    ]
  },

  // --- 8 Hub, Info & Legal Pages ---
  guides: {
    pageType: "info",
    category: "info",
    title: "Guide Resina Epossidica: Pavimenti, Dosaggio, Spessori e Asciugatura",
    h1: "Guide Pratiche alla Resina Epossidica",
    description: "Tutte le guide di Epoxy Planner in italiano: posa pavimenti in resina, pro e contro, dosaggio A+B, spessori, tempi di asciugatura e costi al mq.",
    intro: "Consulta le nostre guide tecniche in unità metriche (m², mm, L, kg) ed euro per pianificare pavimenti, garage, tavoli in legno, top cucina e stampi.",
    primaryKeyword: "guide resina epossidica",
    supportingKeywords: ["manuale resina epossidica", "tutorial resina epossidica", "consigli pavimento resina"],
    searchAliases: ["guide pavimento resina", "articoli resina epossidica"],
    cardSummaries: {
      "how-to-epoxy-a-garage-floor": "Preparazione cemento o piastrelle, primer, stesura e asciugatura.",
      "how-to-measure-a-river-table-for-epoxy": "Misura a sezioni i bordi naturali irregolari senza errori.",
      "epoxy-mixing-ratio-guide": "Dosaggio 1:1, 2:1 e 100:60 in peso vs volume con calcolatore.",
      "epoxy-resin-calculators-by-brand": "Densità (kg/L), formati e schede tecniche TDS per marca.",
      "polyaspartic-vs-epoxy": "Resistenza UV, tempi rapidi e confronto costi al mq.",
      "epoxy-floor-pros-and-cons": "Durata reale, graffi, manutenzione e consigli d’uso.",
      "basement-epoxy-floor-cost": "Budget al mq in cantina e test semplice di umidità.",
      "epoxy-floor-thickness": "Spessori in mm tra pittura a rullo, autolivellante e multistrato.",
      "seal-coat-vs-flood-coat": "Perché sigillare i pori prima della finitura spessa.",
      "epoxy-coverage-chart": "Quanti mq coprono 1 kg e 1 litro da 0,3 mm a 3 mm.",
      "how-to-calculate-epoxy-pour": "Le tre formule essenziali in cm, m², litri e chili.",
      "epoxy-waste-factor-guide": "Quale percentuale di margine aggiungere per ogni progetto.",
      "epoxy-kit-size-guide": "Scegliere tra formati da 1 kg, 5 kg, 10 kg e 20 kg.",
      "epoxy-cost-per-square-foot": "Come lo spessore in mm moltiplica il costo al mq.",
      "deep-pour-vs-table-top-epoxy": "Differenza tra resina da colata profonda e da rivestimento.",
      "epoxy-pour-depth-guide": "Tempi di asciugatura, catalisi e limite di spessore per colata.",
      "how-to-prevent-epoxy-leaks": "Checklist per sigillare cassaforme e stampi prima di colare.",
      "river-table-epoxy-cost": "Budget materiali realistico per un tavolo in legno e resina.",
      "epoxy-countertop-cost": "Costo di un top cucina in resina: fai da te vs posatore."
    }
  },

  faq: {
    pageType: "info",
    category: "info",
    title: "Domande Frequenti sui Calcolatori Resina Epossidica (FAQ)",
    h1: "Domande Frequenti sulla Resina Epossidica",
    description: "Risposte chiare su consumo al mq, conversione 1 kg in litri, dosaggio A+B, tempi di asciugatura e scelta dei kit.",
    intro: "Tutte le risposte rapide ai dubbi più comuni prima di acquistare o miscelare resina e catalizzatore.",
    primaryKeyword: "faq resina epossidica",
    supportingKeywords: ["domande frequenti resina epossidica", "aiuto calcolatore resina"],
    searchAliases: ["domande resina epossidica"],
    faq: [
      { q: "Quanti mq copre 1 kg di resina epossidica?", a: "A 1 mm di spessore e densità 1,10 kg/L, 1 kg (~0,91 L) copre ~0,91 m² netti (~0,82 m² con 10% di margine). In pittura a rullo da 0,25 kg/m², fino a 4 m² per mano." },
      { q: "Posso dosare in mL un rapporto indicato in peso?", a: "No: resina e catalizzatore hanno densità diverse; i rapporti in peso richiedono sempre la bilancia." },
      { q: "Quanto tempo impiega ad asciugare la resina?", a: "Distingui lavorabilità, sformatura e indurimento completo. Consulta i tempi della scheda per temperatura, spessore e volume del progetto." },
      { q: "Perché aggiungere l’8–12% di margine?", a: "Per compensare residui nei contenitori, assorbimento del rullo, bordi e piccole irregolarità del supporto." }
    ],
    sections: [
      { title: "Cerchi uno strumento specifico?", body: "Usa la barra di ricerca in alto o scegli la tua categoria (Pavimenti, Tavoli, Stampi, Volume e miscela)." }
    ]
  },

  methodology: {
    pageType: "info",
    category: "info",
    title: "Metodologia di Calcolo Epoxy Planner: Formule, Densità e Fonti TDS",
    h1: "Metodologia dei Calcolatori Epoxy Planner",
    description: "Formule geometriche, conversioni di densità kg/L, arrotondamento dei kit e fonti tecniche TDS utilizzate in Epoxy Planner.",
    intro: "Ogni risultato deriva da formule trasparenti che separano volume netto, margine di scarto e arrotondamento alle confezioni intere.",
    primaryKeyword: "metodologia calcolatore resina epossidica",
    supportingKeywords: ["formule epoxy planner", "fonti tecniche tds"],
    searchAliases: ["metodologia epoxy planner"],
    sections: [
      { title: "Come controllare le unità", body: "Controlla l’ordine di grandezza con 1 m² × 1 mm = 1 L. Un gallone statunitense equivale a 3,785411784 L. Per passare dai m² per gallone ai m²/L dividi la resa per questo fattore." },
      { title: "Formule geometriche e di superficie", body: "Rettangolo = L × P × H (1 cm³ = 1 mL). Cilindro = π × r² × h. Sfera = (4/3) × π × r³. Rivestimento = Superficie (m²) × Spessore (mm) = Litri. Massa ↔ Volume = kg ÷ densità (kg/L)." },
      { title: "Arrotondamento realistico dei kit", body: "Il margine entra una sola volta prima dell’arrotondamento ai kit interi; primer e finitura vengono sempre arrotondati separatamente." }
    ],
    faq: [
      { q: "Da dove provengono i consumi di esempio?", a: "Da schede tecniche pubbliche (come Sikafloor-264), sempre indicate come valori d’esempio modificabili con i tuoi dati." }
    ]
  },

  about: {
    pageType: "info",
    category: "info",
    title: "Chi Siamo — Epoxy Project Planner",
    h1: "Chi Siamo — Epoxy Project Planner",
    description: "Scopri la missione di Epoxy Planner: calcolatori gratuiti, precisi e trasparenti in unità metriche per ogni progetto in resina epossidica.",
    intro: "Epoxy Project Planner aiuta artigiani, falegnami, posatori e appassionati del fai da te a stimare quantità, dosaggi e preventivi di resina epossidica senza sorprese.",
    primaryKeyword: "chi siamo epoxy project planner",
    supportingKeywords: ["su epoxy planner"],
    searchAliases: ["chi siamo epoxy planner"],
    sections: [
      { title: "Perché due preventivi differiscono", body: "Il costo al m² stima il consumo. Il piano per pavimenti arrotonda fondo e finitura a confezioni intere. Confronta superficie, scarti e manodopera a parità di condizioni. I prezzi iniziali in euro sono esempi modificabili." },
      { title: "Il nostro approccio", body: "Strumenti chiari, verificabili e adattati alle unità metriche (m², mm, L, kg) e ai prezzi in euro, senza vincoli di marca." }
    ]
  },

  authors: {
    pageType: "info",
    category: "info",
    title: "Team Editoriale, Verifica e Fonti Tecniche TDS — Epoxy Planner",
    h1: "Team Editoriale e Processo di Verifica",
    description: "Come verifichiamo formule matematiche, test automatici e schede tecniche (TDS) pubblicate sui calcolatori di Epoxy Planner.",
    intro: "Il gruppo di Epoxy Planner cura formule ed esempi.",
    primaryKeyword: "autori epoxy planner",
    supportingKeywords: ["team editoriale epoxy planner", "verifica tds"],
    searchAliases: ["team epoxy planner"],
    sections: [
      { title: "Responsabilità editoriale", body: "Il produttore pubblica i limiti di impiego. Nella tabella dei marchi ogni nome rimanda alla fonte consultata. Un trattino indica che manca un dato verificato per quella base." },
      { title: "Standard di qualità", body: "Verifichiamo i limiti di arrotondamento dei kit, la distinzione peso/volume e le conversioni tra unità prima di ogni rilascio." }
    ]
  },

  contact: {
    pageType: "info",
    category: "info",
    title: "Contatti — Epoxy Project Planner",
    h1: "Contatti",
    description: "Scrivi al team di Epoxy Planner per segnalare correzioni tecniche, suggerire nuovi calcolatori o condividere schede prodotto.",
    intro: "Hai notato un errore di calcolo, vuoi proporre un nuovo strumento o inviare una scheda tecnica? Scrivici.",
    primaryKeyword: "contatti epoxy planner",
    supportingKeywords: ["contattare epoxy planner", "supporto epoxy planner"],
    searchAliases: ["email epoxy planner"],
    sections: [
      { title: "Come segnalare una discrepanza", body: "Indica unità, risultato atteso e valore visualizzato. Per i prodotti specifica nome completo, paese, revisione e pagina della scheda. Oscura nomi dei clienti, indirizzi e prezzi riservati nelle immagini e nei file.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Scrivici via e-mail", body: "Invia un messaggio a hello@epoxyplanner.com indicando il link della pagina e i dettagli della segnalazione." }
    ]
  },

  privacy: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Informativa sulla Privacy — Epoxy Project Planner",
    h1: "Informativa sulla Privacy",
    description: "I calcoli avvengono nel browser. Controlla l’indirizzo prima di condividerlo. Chi riceve il link può leggere le misure e le opzioni incluse.",
    intro: "I calcoli avvengono nel browser. Controlla l’indirizzo prima di condividerlo. Chi riceve il link può leggere le misure e le opzioni incluse.",
    primaryKeyword: "privacy epoxy planner",
    supportingKeywords: ["informativa privacy epoxy planner", "cookie gdpr epoxy planner"],
    searchAliases: ["politica privacy epoxy planner"],
    sections: [
      { title: "Dati sul dispositivo", body: "I nomi di progetti e aree, i valori, i risultati osservati e le date salvati in localStorage restano accessibili a chi usa lo stesso profilo. Elimina le schede o cancella i dati del sito nel browser. Rimuovi separatamente i file CSV scaricati." },
      { title: "Indirizzi ed email", body: "La cronologia può conservare l’intero URL. Il server può registrare IP, ora, percorso e parametri. La parte dopo # resta fuori dalla richiesta HTTP, ma gli script della pagina possono leggerla. Riceviamo indirizzo email e messaggio per rispondere alle richieste. Usiamo PVUV.ai per contare le visite e sapere quali pagine vengono consultate.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Pubblicità e preferenze", body: "Nelle pagine con Google AdSense, Google e altri fornitori possono usare cookie, identificatori del dispositivo, indirizzo IP e pixel di tracciamento per mostrare, personalizzare e misurare annunci in base alle visite precedenti a questo e ad altri siti. A seconda dell’area geografica, apri le opzioni di privacy in fondo a un calcolatore per consultare i fornitori, modificare o revocare il consenso. Il centro per gli annunci Google consente di regolare la personalizzazione.", links: [
        { label: "Google · Come circolano i dati", url: "https://policies.google.com/technologies/partner-sites?hl=it" },
        { label: "Google My Ad Center", url: "https://myadcenter.google.com/" },
        { label: "YourAdChoices", url: "https://optout.aboutads.info/" }
      ] }
    ]
  },

  terms: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Termini di Utilizzo — Epoxy Project Planner",
    h1: "Termini di Utilizzo",
    description: "Condizioni di utilizzo dei calcolatori, delle tabelle di consumo e delle guide pratiche di Epoxy Project Planner.",
    intro: "Le stime di Epoxy Project Planner servono come supporto alla pianificazione e non sostituiscono mai la scheda tecnica ufficiale del produttore.",
    primaryKeyword: "termini utilizzo epoxy planner",
    supportingKeywords: ["condizioni utilizzo epoxy planner"],
    searchAliases: ["termini epoxy planner"],
    sections: [
      { title: "Uso del preventivo", body: "Prima dell’ordine verifica valuta, imposte, trasporto, quantità A+B e servizi inclusi. Modificare i prezzi di esempio non genera un’offerta commerciale né riserva materiale." },
      { title: "Limiti delle stime", body: "Il consumo effettivo dipende da assorbimento del fondo, planarità, temperatura e formulazione specifica del lotto acquistato." },
      { title: "Sicurezza e schede SDS", body: "Segui sempre le istruzioni su aerazione, guanti in nitrile e dispositivi di protezione indicati nella scheda di sicurezza (SDS) del produttore." }
    ]
  }
};
