import { floorText, priceText } from "../assets/project-math.js";

export const molds = {
  de: {
    h1:"Epoxidharz-Rechner",title:"Epoxidharz-Rechner für Formen, Volumen und Mischmengen",
    description:"Berechne Harz und Härter für Quader, Zylinder, Kugeln und Würfel. Vergleiche Mischvolumen, Reserve und Gebindepreise für mehrere Güsse.",
    intro:"Gib die Innenmaße einer Form in Zentimetern ein. Für eine Serie berechnet der Rechner die gesamte Mischung in Millilitern oder Litern und die Kosten ganzer Gebinde.",
    heading:"Form und Stückzahl",answerHeading:"Wie viel Epoxidharz brauche ich für eine Platte?",
    answer:"Bei 30 × 20 cm und 8 mm Füllhöhe gibst du 0,8 cm als Tiefe ein. Das sind 480 mL pro Stück. Mit 8 % Reserve ergeben sich 518,4 mL. Ein Set mit 500 mL Mischvolumen reicht also nicht.",
    sections:[
      {title:"Eine Aussparung berücksichtigen",body:"Bleibt ein Holzstück von 10 × 5 × 0,8 cm im Guss, verdrängt es 40 mL. Ziehe das vor dem Zuschlag ab. Für diese Platte sind es dann 440 × 1,08 = 475,2 mL."},
      {title:"Kugel oder Halbkugel?",body:"Eine Kugel mit 6 cm Durchmesser fasst rund 113,1 mL. Für zwei gleich große Halbkugeln gibst du eine Kugel ein. Bei einer einzelnen Halbkugel halbiere den Bedarf."}
    ],
    faq:[{q:"Kann ich ein Set in kg mit Litern vergleichen?",a:"Teile das Gesamtgewicht in kg durch die Mischdichte in kg/L aus dem Datenblatt. Bei angenommenen 1,1 kg/L ergeben 1,1 kg genau einen Liter."}],
    how:"Maße ablesen",tip:"Miss die Füllhöhe des Harzes und den Innendurchmesser der Form.",error:"Verwechsle Durchmesser und Radius nicht.",
    form:{"Round / Cylinder":"Rund / Zylinder",Sphere:"Kugel",Cube:"Würfel","Side length":"Kantenlänge","Depth / height":"Tiefe / Höhe"},
    note:"Der Literpreis ist ein Beispiel. Gib das Mischvolumen beider Komponenten an.",result:"Mischung mit Reserve",faqHeading:"Fragen zur Gießform"
  },
  fr: {
    h1:"Calculateur de résine époxy",title:"Calculateur de résine époxy pour moules et séries en mL",
    description:"Calculez le volume de résine par moule et pour toute une série. Dosez A et B en volume et comparez les kits avec une marge de perte.",
    intro:"Choisissez une forme et mesurez son intérieur en centimètres. Indiquez le nombre de pièces identiques pour obtenir le volume total de mélange, marge comprise.",
    heading:"Dimensions du moule",answerHeading:"Combien de résine époxy faut-il pour quatre cylindres ?",
    answer:"Pour un diamètre de 10 cm et une hauteur de 5 mm, entrez 0,5 cm. Chaque pièce demande 39,27 mL. Quatre pièces avec 8 % de marge nécessitent environ 169,65 mL.",
    sections:[
      {title:"Passer des millilitres au dosage",body:"Avec un rapport de 2 pour 1 en volume, divisez 169,65 mL en trois parts. Prévoyez 113,10 mL de A et 56,55 mL de B. Un rapport donné en poids demande une pesée."},
      {title:"Mesurer un cadre creux",body:"Un cadre de 30 × 20 cm avec une ouverture de 24 × 14 cm laisse 264 cm² à remplir. À 1 cm de hauteur, cela représente 264 mL avant marge. Pour le simuler, saisissez un rectangle de 24 × 11 × 1 cm."}
    ],
    faq:[{q:"Comment calculer la quantité pour plusieurs tailles ?",a:"Faites un calcul par format, additionnez les volumes avec la même marge puis arrondissez une seule fois au nombre de kits à acheter."}],
    how:"Relever les dimensions",tip:"Mesurez la hauteur de résine et non la profondeur totale du moule.",error:"Ne comptez pas deux fois le nombre de pièces.",
    form:{"Round / Cylinder":"Rond / cylindre",Sphere:"Sphère",Cube:"Cube","Side length":"Arête","Depth / height":"Profondeur / hauteur"},
    note:"Prix au litre fictif. Utilisez le volume du mélange A+B indiqué sur votre kit.",result:"Mélange avec marge",faqHeading:"Questions sur les moules"
  },
  it: {
    h1:"Calcolatore di resina epossidica",title:"Calcolatore resina epossidica per stampi, cubi e sfere",
    description:"Calcola i millilitri per stampo, i litri totali, il margine e la divisione tra resina e indurente in volume. Confronta i kit in euro.",
    intro:"Scegli la forma interna dello stampo e inserisci le misure in centimetri. Per più pezzi uguali indica la quantità e confronta i formati disponibili.",
    heading:"Forma e misure",answerHeading:"Quanta resina epossidica serve per otto cubi?",
    answer:"Un cubo di lato 5 cm contiene 125 mL. Otto cubi richiedono 1 L netto. Con un margine dell’8% servono 1,08 L, quindi un kit da un litro lascia scoperti 80 mL.",
    sections:[
      {title:"Sottrarre un oggetto nello stampo",body:"Un inserto pieno di 3 × 3 × 3 cm occupa 27 mL. Per otto cubi da 5 cm con un inserto ciascuno il volume netto scende a (125 − 27) × 8 = 784 mL. Con l’8% di margine servono 846,72 mL."},
      {title:"Scegliere tra due kit",body:"Se occorrono 1,08 L, due confezioni da 600 mL lasciano 120 mL. Tre da 400 mL danno lo stesso volume. Confronta i prezzi complessivi di confezioni dello stesso prodotto."}
    ],
    faq:[{q:"Posso usare il rapporto in peso con i millilitri?",a:"Usa il rapporto in volume indicato dal produttore. Se la scheda riporta solo il peso, dosa i componenti con una bilancia."}],
    how:"Misure interne",tip:"Per la sfera misura il diametro nel punto più largo.",error:"Inserisci il diametro intero, non il raggio.",
    form:{"Round / Cylinder":"Tondo / cilindro",Sphere:"Sfera",Cube:"Cubo","Side length":"Lato","Depth / height":"Profondità / altezza"},
    note:"Il prezzo al litro è ipotetico. Inserisci il volume totale della miscela A+B.",result:"Miscela con margine",faqHeading:"Domande sugli stampi"
  }
};

export const floorProjects = {
  es:{
    h1:"Calculadora de suelo epoxi",title:"Calculadora de suelo epoxi para garajes y talleres en kg",
    description:"Calcula los kilos de imprimación y acabado, los kits enteros, el sobrante y el coste de aplicación del suelo de tu garaje.",
    intro:"Mide la superficie que vas a revestir. Introduce el consumo por capa de cada producto y el peso total de cada kit A+B. Añade los precios si quieres un presupuesto.",
    heading:"Capas del suelo",answerHeading:"¿Cuántos kits hacen falta para un garaje de 36 m²?",
    answer:"Con un 10 % de margen, una imprimación de 0,15 kg/m² requiere 5,94 kg y dos capas de 0,25 kg/m² necesitan 19,8 kg. Compra dos kits de 5 kg y dos de 10 kg respectivamente.",
    sections:[
      {title:"Descontar una zona sin revestir",body:"Si un banco fijo ocupa 6 m² de los 36 m², calcula 30 m². La imprimación baja a 4,95 kg y basta un kit. El acabado requiere 16,5 kg y sigue necesitando dos."},
      {title:"Del pedido al coste por metro cuadrado",body:"En el ejemplo de 36 m², los kits cuestan 370 €. Con 16 €/m² de aplicación y 100 € de preparación, el total ficticio es de 1.046 €, o 29,06 €/m²."}
    ],
    faq:[{q:"¿Y si el rendimiento figura en m²/kg?",a:"Invierte el valor para obtener kg/m² por capa. Por ejemplo, 4 m²/kg equivalen a 0,25 kg/m². Si pone m²/L necesitas además la densidad de la mezcla."}],
    how:"Medición del garaje",tip:"Suma las zonas con el mismo sistema antes de redondear la compra.",error:"No sumes el sobrante de imprimación al acabado.",faqHeading:"Dudas sobre la compra"
  },
  fr:{
    h1:"Calculateur de sol époxy",title:"Calculateur de sol époxy pour garage en kg et kits complets",
    description:"Préparez la liste des kits de primaire et de finition pour votre garage. Vérifiez les restes et le devis de pose en euros.",
    intro:"Indiquez la surface nette et la consommation de chaque produit en kg par m² et par couche. Laissez les prix vides pour obtenir uniquement la liste des achats.",
    heading:"Primaire et finition",answerHeading:"Quelle quantité de résine pour un garage de 36 m² ?",
    answer:"Avec 10 % de marge, le primaire à 0,15 kg/m² demande 5,94 kg. Deux couches de finition à 0,25 kg/m² demandent 19,8 kg. Il reste 4,06 kg sur deux kits de primaire de 5 kg et 0,2 kg sur deux kits de finition de 10 kg.",
    sections:[
      {title:"Comparer deux conditionnements de primaire",body:"Pour 5,94 kg, deux kits de 3 kg laissent 60 g. À 42 € le kit, le primaire coûte 84 €. Deux kits de 5 kg à 60 € coûteraient 120 €. Comparez le même produit et la même composition A+B."},
      {title:"Ajouter la pose au devis",body:"Dans le devis fictif, quatre kits coûtent 370 €, la pose 576 € et la préparation 100 €. Le total de 1 046 € revient à 29,06 €/m²."}
    ],
    faq:[{q:"Comment traiter deux pièces contiguës ?",a:"Si les produits et les couches sont identiques, additionnez les surfaces avant de calculer les kits. Sinon, faites deux listes séparées."}],
    how:"Surface nette",tip:"Déduisez les zones qui ne recevront pas de résine.",error:"La consommation de la finition se saisit pour une seule couche.",faqHeading:"Questions sur le chantier"
  },
  it:{
    h1:"Calcolatore per pavimento epossidico",title:"Calcolatore pavimento epossidico per garage e cantina",
    description:"Stima primer, finitura, kit A+B, materiale avanzato e costi di posa del pavimento in resina epossidica.",
    intro:"Inserisci la superficie netta e i consumi delle singole mani. Per il preventivo aggiungi i prezzi dei kit, il costo della posa e la preparazione del fondo.",
    heading:"Strati e confezioni",answerHeading:"Quanta resina serve per un garage da 36 m²?",
    answer:"Con il 10% di margine il primer da 0,15 kg/m² richiede 5,94 kg. Due mani di finitura da 0,25 kg/m² richiedono 19,8 kg. Occorrono due kit da 5 kg di primer e due da 10 kg di finitura.",
    sections:[
      {title:"Includere anche il risvolto",body:"Un bordo lungo 18 m e alto 10 cm aggiunge 1,8 m². Se il ciclo è lo stesso, inserisci 37,8 m². La finitura sale a 20,79 kg e richiede un terzo kit da 10 kg."},
      {title:"Quanto incide la posa?",body:"Nel preventivo di esempio per 36 m², 370 € di materiale, 576 € di posa e 100 € per il fondo danno 1.046 €, cioè 29,06 €/m²."}
    ],
    faq:[{q:"Il primer è già compreso nel ciclo?",a:"Se il prodotto non prevede un primer separato, imposta il consumo del primer a 0 e verifica la quantità indicata per ogni mano di finitura."}],
    how:"Misura del pavimento",tip:"Calcola separatamente le zone che hanno cicli diversi.",error:"Non arrotondare i kg prima del calcolo delle confezioni.",faqHeading:"Domande sulla posa"
  }
};
for (const [locale,page] of Object.entries(floorProjects)) page.result=floorText(locale).count;

export const priceProjects = {
  "pt-BR":{
    title:"Preço do piso epóxi por m² com material e mão de obra",h1:"Preço do piso epóxi por m²",
    description:"Calcule o valor do metro quadrado de piso epóxi em reais. Separe resina, mão de obra e preparo e compare com uma proposta fechada.",
    intro:"Use o rendimento por demão e o preço local da mistura para estimar o valor aplicado por m². Compare com uma proposta para a mesma área e os mesmos serviços.",
    answerHeading:"Como calcular o preço do metro quadrado de piso epóxi?",
    answer:"No exemplo de 20 m², duas demãos a 5 m²/L com 10% de margem pedem 8,8 L. A R$ 85/L, o material custa R$ 748. Somando R$ 700 de aplicação e R$ 250 de preparo, o total é R$ 1.698 ou R$ 84,90/m².",
    sections:[
      {title:"A proposta inclui o preparo?",body:"Uma proposta de R$ 1.800 para os mesmos 20 m² sai a R$ 90/m², ou R$ 102 a mais no total. Se já inclui lixamento, não acrescente essa cobrança outra vez."},
      {title:"Quanto custa só a resina?",body:"No exemplo, são R$ 37,40/m² de resina pelo consumo teórico com margem. Se a loja só vende kits de 5 L, a compra será de 10 L. Para incluir a sobra e separar o fundo, use a calculadora de piso."}
    ],
    faq:[{q:"Como usar o valor por quilo?",a:"Selecione kg/m² e use o preço do kit dividido pelo peso total de A+B. Um kit de 5 kg por R$ 300 equivale a R$ 60/kg."}],
    how:"Como comparar propostas",tip:"Use o preço da mistura e o rendimento por demão.",error:"Não some uma proposta fechada ao total calculado.",faqHeading:"Dúvidas sobre preços"
  },
  es:{
    title:"Precio del suelo epoxi por m² con instalación y preparación",h1:"Precio del suelo epoxi por m²",
    description:"Calcula el precio por metro cuadrado del suelo de resina epoxi. Compara material, instalación y preparación con una oferta en euros.",
    intro:"Introduce el precio de tu proveedor y el coste de instalación. Compara el importe por metro cuadrado con un presupuesto cerrado para el mismo suelo.",
    answerHeading:"¿Cuánto cuesta el m² de suelo de resina epoxi?",
    answer:"Ejemplo para 20 m² con dos capas, 5 m²/L y un 10 % de margen. Los 8,8 L a 25 €/L cuestan 220 €. Con 240 € de mano de obra y 100 € de preparación, son 560 € en total o 28 €/m².",
    sections:[
      {title:"Comparar dos presupuestos de garaje",body:"Una oferta de 600 € para 20 m² cuesta 30 €/m². Son 40 € más que el cálculo. Comprueba si incluye reparación de grietas, imprimación, impuestos y retirada de residuos antes de decidir."},
      {title:"Qué cambia al duplicar la superficie",body:"Si el trabajo fijo de preparación sigue costando 100 €, en 40 m² baja de 5 a 2,50 €/m². Con los demás valores iguales, el total es de 1.020 €, o 25,50 €/m²."}
    ],
    faq:[{q:"¿Se incluyen kits completos?",a:"El precio se basa en el consumo de la capa con margen. Para redondear a kits completos y separar la imprimación, utiliza la calculadora de suelo."}],
    how:"Revisar el precio",tip:"Compara importes con el mismo tratamiento de impuestos.",error:"No añadas la preparación si ya está incluida en la mano de obra.",faqHeading:"Preguntas sobre el presupuesto"
  },
  fr:{
    title:"Prix de la résine époxy au m² avec ou sans pose",h1:"Prix de la résine époxy au m²",
    description:"Estimez le prix au m² suivant l’épaisseur, le rendement ou les kg par couche. Comparez la fourniture et la pose à un devis complet.",
    intro:"Choisissez la donnée de votre fiche produit. Le calcul sépare la résine, la pose et les frais fixes pour comparer un devis sur la même surface.",
    answerHeading:"Quel prix au m² pour la résine seule et avec pose ?",
    answer:"Sur 20 m², deux couches à 5 m²/L avec 10 % de marge demandent 8,8 L. À 25 €/L, la résine revient à 11 €/m². Avec 12 €/m² de pose et 100 € de préparation, le total est de 560 €, soit 28 €/m².",
    sections:[
      {title:"Passer d’une épaisseur à un prix",body:"Pour une couche humide de 1 mm sur 20 m², prévoyez 20 L avant marge. Avec 10 % de plus et un prix fictif de 25 €/L, la résine seule revient à 550 €, soit 27,50 €/m². Vérifiez la consommation indiquée pour votre support."},
      {title:"Lire l’écart avec un devis",body:"Un devis de 600 € dépasse l’exemple initial de 40 €. Comparez les mêmes postes, notamment le ponçage et le primaire. Si la préparation est comprise dans la pose, indiquez 0 pour ce forfait."}
    ],
    faq:[{q:"Le calcul inclut-il les bidons entiers ?",a:"Le coût porte sur le volume ou le poids consommé avec marge. Pour chiffrer les kits entiers et le primaire séparément, utilisez le calculateur de sol."}],
    how:"Comparer à périmètre égal",tip:"Saisissez tous les prix sur la même base de taxes.",error:"Ne confondez pas l’épaisseur totale avec celle de chaque couche.",faqHeading:"Questions sur les devis"
  },
  de:{
    title:"Epoxidharz-Kosten pro m² nach Verbrauch und Schichtdicke",h1:"Epoxidharz-Kosten pro m²",
    description:"Berechne die Materialkosten pro Quadratmeter aus Literpreis, Schichtdicke oder kg-Verbrauch. Vergleiche Arbeitslohn und Vorbereitung mit einem Komplettangebot.",
    intro:"Was kostet Epoxidharz für deinen Boden? Gib die Werte aus dem Produktdatenblatt und deinem Angebot ein. Vergleiche Material und Verlegung getrennt.",
    answerHeading:"Was kostet ein Quadratmeter Epoxidharz mit Verlegung?",
    answer:"Bei 20 m² und zwei Schichten mit 5 m²/L ergeben sich inklusive 10 % Zuschlag 8,8 L. Bei 25 €/L kosten die Materialien 220 €. Mit 240 € Lohn und 100 € Vorbereitung sind es 560 € oder 28 €/m².",
    sections:[
      {title:"Kellerboden nach Schichtdicke kalkulieren",body:"Wähle für 15 m² eine Nassschicht von 0,5 mm und eine Schicht. Mit 10 % Zuschlag sind das 8,25 L. Zu 25 €/L kostet das Harz 206,25 € oder 13,75 €/m². Setze den Verbrauch aus dem Datenblatt ein, wenn er abweicht."},
      {title:"Garagenangebot mit Eigenleistung vergleichen",body:"Ein Komplettangebot für 600 € liegt 40 € über dem ersten Beispiel. Setzt du den Arbeitslohn auf 0 und behältst die Vorbereitung bei, sinkt die Schätzung auf 320 €. Der eigene Zeitaufwand bleibt unbewertet."}
    ],
    faq:[{q:"Sind ganze Gebinde und Grundierung enthalten?",a:"Der Rechner bewertet die Verbrauchsmenge einer Beschichtung mit Zuschlag. Im Epoxidboden-Rechner kannst du Grundierung und Deckschicht getrennt auf volle Gebinde aufrunden."}],
    how:"Angebot prüfen",tip:"Nutze bei allen Preisen dieselbe Steuerbasis.",error:"Untergrundvorbereitung nur einmal ansetzen.",faqHeading:"Fragen zum Quadratmeterpreis"
  },
  it:{
    title:"Prezzo pavimento in resina epossidica al m² con posa",h1:"Prezzo del pavimento in resina epossidica al m²",
    description:"Confronta costo della resina, posa e preparazione al metro quadrato con un preventivo per il pavimento del garage o della cantina.",
    intro:"Inserisci la resa per mano e il prezzo del prodotto. Il confronto mostra quanto incidono la posa e la preparazione del fondo sul prezzo al metro quadrato.",
    answerHeading:"Quanto costa un pavimento in resina al metro quadrato?",
    answer:"Nell’esempio da 20 m², due mani con resa di 5 m²/L e margine del 10% richiedono 8,8 L. A 25 €/L il materiale costa 220 €. Con 240 € di posa e 100 € per il fondo si arriva a 560 €, pari a 28 €/m².",
    sections:[
      {title:"Calcolare il costo da un kit in kg",body:"Un kit da 5 kg a 90 € costa 18 €/kg. Con 0,28 kg/m² per mano, due mani e il 10% di margine servono 12,32 kg per 20 m². La quantità consumata vale 221,76 €. Tre kit interi costano invece 270 €."},
      {title:"Il preventivo comprende la posa?",body:"Un preventivo di 600 € equivale a 30 €/m² per 20 m². La differenza con l’esempio iniziale è di 40 €. Verifica se entrambe le cifre includono primer, preparazione e imposte."}
    ],
    faq:[{q:"Come escludere il costo della posa?",a:"Inserisci 0 per la posa. Se prepari il fondo senza spese, indica 0 anche per quella voce. Per i kit interi usa il calcolo del pavimento."}],
    how:"Verifica del preventivo",tip:"Usa lo stesso criterio per le imposte in tutte le voci.",error:"Non aggiungere il preventivo completo alle singole spese.",faqHeading:"Domande sul prezzo"
  }
};
for (const [locale,page] of Object.entries(priceProjects)) {
  const w=priceText(locale);
  Object.assign(page,{heading:w.compare,result:w.perArea,note:w.note});
}
