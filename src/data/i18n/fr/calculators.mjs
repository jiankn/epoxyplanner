// 19 specialized calculators for French (fr).
// Native French terminology (sol garage, plan de travail, tableau dosage, densité, €, m², mm, kg).

export const frCalculators = {
  "garage-floor-epoxy-calculator": {
    calculatorType: "local-floor",
    title: "Résine Époxy Sol Garage : Calculateur de Kits, Primaire et Prix en Euros",
    h1: "Calculateur de Résine Époxy pour Sol de Garage",
    description: "Calculez la quantité de primaire et de résine époxy pour un garage de 1 ou 2 voitures et estimez le prix au m² en euros (DIY ou pose par un artisan).",
    intro: "Indiquez la surface utile de votre garage en m² et la consommation par couche de votre fiche technique. Obtenez le nombre exact de kits complets et le budget au m².",
    primaryKeyword: "resine epoxy sol garage",
    supportingKeywords: ["prix sol garage epoxy", "peinture sol epoxy garage", "devis sol epoxy garage"],
    searchAliases: ["sol epoxy garage", "resine epoxy pour garage"],
    answerHeading: "Quel budget et combien de kits pour un garage de 36 m² ?",
    answer: "36 m² · 5,94 kg + 19,8 kg → 2 × 5 kg + 2 × 10 kg. 1 046 € (29,06 €/m²).",
    bullets: [
      "Calcule primaire d’accrochage et résine de finition séparément avant d’arrondir aux bidons entiers.",
      "Compare la peinture époxy roulée (0,3–0,4 mm) face au sol époxy autolissant (2 mm).",
      "Mettez la pose à 0 € pour isoler le coût matériaux en chantier DIY."
    ],
    howTo: [
      "Mesurez longueur et largeur nettes du garage en mètres et déduisez les établis fixes.",
      "Relevez la consommation par couche en kg/m² sur la fiche produit (ex. Sikafloor-264, Leroy Merlin ou Castorama).",
      "Ajoutez la location de ponceuse diamantée ou le rebouchage de fissures dans la préparation."
    ],
    mistakes: [
      "Appliquer une peinture monocomposant qui se décolle sous les pneus chauds en été.",
      "Négliger le dégraissage des taches d’huile et le ponçage mécanique de la laitance du béton."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Distinguez le sol du garage de la rampe extérieure. Un mètre carré de plus impose déjà un troisième kit de finition. Comparez les achats par kits entiers et vérifiez le délai avant stationnement sur la fiche.", points: ["36 × 0,15 × 1,10 = 5,94 kg", "36 × 2 × 0,25 × 1,10 = 19,8 kg → 2 × 10 kg · 1 046 € = 2 × 60 + 2 × 125 + 36 × 16 + 100"] },
    ],
    formDefaults: { primerPrice: "60", finishPrice: "125", laborRate: "16", prepTotal: "100", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "river-table-epoxy-calculator": {
    calculatorType: "river",
    title: "Table Bois et Résine Époxy : Calculateur de Coulée, Litres et Kits",
    h1: "Calculateur pour Table Bois et Résine Époxy",
    description: "Calculez le volume exact de résine époxy pour une table bois et résine (table rivière). Mesure rapide ou par sections irrégulières, marge d’absorption et coulées.",
    intro: "Mesurez la rivière entre vos plateaux de bois en mode rapide ou par tranches régulières. Le calcul intègre l’absorption du bois brut, la couche d’imprégnation et les pertes.",
    primaryKeyword: "table bois resine epoxy",
    supportingKeywords: ["table riviere resine epoxy", "resine epoxy pour bois", "calcul resine epoxy table"],
    searchAliases: ["table bois et resine epoxy", "calculateur table riviere epoxy"],
    answerHeading: "Combien de litres de résine pour une table bois de 180 cm ?",
    answer: "La marge globale de 12 % couvre les pertes prévues. Réduisez-la si vous chiffrez l’imprégnation et l’absorption à part. Comparez trois tronçons égaux de 12, 15 et 18 cm de large.",
    bullets: [
      "Mode par sections conçu pour les bords naturels (live edge) de largeur variable.",
      "Intègre la marge d’absorption du bois poreux et la couche d’imprégnation anti-bulles.",
      "Divise automatiquement en plusieurs coulées si vous saisissez l’épaisseur maximale du produit."
    ],
    howTo: [
      "Mesurez la longueur utile du coffrage et l’épaisseur finale du bois dégauchi en centimètres.",
      "Passez en mode Par sections si la largeur varie fortement et relevez 3 à 6 largeurs.",
      "Activez la marge d’imprégnation pour les essences poreuses (chêne, noyer, frêne, olivier)."
    ],
    mistakes: [
      "Couler une résine de glaçage fine sur 4 cm d’épaisseur en une seule fois, provoquant surchauffe et fissures.",
      "Oublier de rendre le coffrage 100 % étanche au silicone avant de mélanger."
    ],
    sections: [
      { title: "Exemple chiffré", points: ["180 × 15 × 3,8 ÷ 1 000 = 10,26 L", "10,26 × 1,12 ≈ 11,49 L"] },
      { title: "Limites de la fiche technique", body: "Comparez épaisseur par passe, volume maximal et température indiquée. Une faible viscosité décrit la fluidité. Pour une cavité profonde, vérifiez aussi les limites applicables à votre type de moule." }
    ],
    faq: [
      { q: "Quand appliquer la couche suivante ?", a: "Notez la température et l’heure de départ. Consultez la fenêtre de recouvrement de la fiche. Si le délai est dépassé, suivez la préparation prescrite par le fabricant avant de poursuivre." }
    ],
    formDefaults: { segmentWidth1: "12", segmentWidth2: "15", segmentWidth3: "18", length: "180", avgWidth: "15", depth: "3.8", wastePct: "12" }
  },

  "deep-pour-epoxy-calculator": {
    calculatorType: "deep-pour",
    title: "Résine Époxy Forte Épaisseur et Autolissante : Calculateur de Coulées",
    h1: "Calculateur de Résine Époxy Forte Épaisseur",
    description: "Estimez les litres et le nombre de mélanges par coulée. Vérifiez les limites propres à la résine de coulée ou au produit autolissant.",
    intro: "Saisissez longueur, largeur et épaisseur totale en centimètres. Renseignez l’épaisseur maximale autorisée par votre fabricant pour planifier chaque coulée en sécurité.",
    primaryKeyword: "resine epoxy autolissante",
    supportingKeywords: ["resine epoxy forte epaisseur", "resine epoxy sol autolissant", "coulee profonde resine epoxy"],
    searchAliases: ["calculateur forte epaisseur epoxy", "resine epoxy sol autolissante"],
    answerHeading: "Quel volume prévoir pour une coulée forte épaisseur ?",
    answer: "Une zone de 120 × 35 cm sur 5 cm d’épaisseur représente 21,0 L bruts. Avec 10 % de marge, prévoyez 23,1 L (~25,4 kg à 1,10 kg/L). Si la fiche limite à 2,5 cm par passe, réalisez deux coulées successives.",
    bullets: [
      "Calcule le volume total en litres et le découpage en couches sûres.",
      "Compare facilement les conditionnements 5 kg, 10 kg et 20 kg.",
      "Protège contre le jaunissement et les fissures dus au pic exothermique."
    ],
    howTo: [
      "Saisissez les cotes intérieures en centimètres et la profondeur finale souhaitée.",
      "Vérifiez sur la fiche technique la hauteur maximale par coulée à 20 °C.",
      "Maintenez la pièce entre 18 °C et 22 °C pendant toute la polymérisation."
    ],
    mistakes: [
      "Laisser un gros volume de résine mélangée attendre dans le seau : la réaction s’emballe beaucoup plus vite en masse."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Avec un plafond fictif de 4 L par mélange, arrondissez par coulée. Vérifiez que 10,5 L par passe sont permis et que le temps disponible suffit pour trois mélanges.", points: ["120 × 35 × 2,5 ÷ 1 000 = 10,5 L", "2 × ⌈10,5 ÷ 4⌉ = 6"] },
      { title: "Limites de la fiche technique", body: "Notez la température et l’heure de départ. Consultez la fenêtre de recouvrement de la fiche. Si le délai est dépassé, suivez la préparation prescrite par le fabricant avant de poursuivre." }
    ],
    faq: [
      { q: "Combien de temps dure le durcissement ?", a: "Distinguez durée de travail, démoulage et durcissement complet. Relevez les délais de la fiche correspondant à la température, à l’épaisseur et au volume du projet." }
    ],
    formDefaults: { length: "120", width: "35", depth: "5", wastePct: "10" }
  },

  "table-top-epoxy-calculator": {
    calculatorType: "coating",
    title: "Résine Époxy pour Table : Calculateur de Glaçage et Revêtement en m²",
    h1: "Calculateur de Résine Époxy pour Table",
    description: "Calculez combien de litres et de kilos de résine époxy acheter pour glacer ou protéger un plateau de table en bois. Épaisseur en mm, bords et marge inclus.",
    intro: "Indiquez la surface du plateau en m² (ou ses dimensions en cm) et l’épaisseur de glaçage en millimètres pour obtenir le volume exact avec marge de débordement.",
    primaryKeyword: "resine epoxy pour table",
    supportingKeywords: ["table resine epoxy", "table en resine epoxy", "combien de resine epoxy pour une table"],
    searchAliases: ["calculateur table resine epoxy", "quantite resine epoxy table"],
    answerHeading: "Quelle quantité de résine pour glacer une table de 2 m² ?",
    answer: "Pour un plateau de 200 × 100 cm (2 m²) recouvert sur 2 mm, le besoin géométrique est de 4,0 L. En ajoutant 10 % de marge et 4 % pour les coulures sur les chants, prévoyez environ 4,56 L (~5,0 kg).",
    bullets: [
      "Applique la règle directe 1 m² × 1 mm = 1 L en mode surface ou dimensions.",
      "Ajoute une marge dédiée aux bords et coulures sur les plateaux sans coffrage.",
      "Mode inverse intégré pour connaître la surface couverte par un kit déjà en stock."
    ],
    howTo: [
      "Choisissez Surface (m²) ou Dimensions (cm) et saisissez 2 à 3 mm pour un effet miroir.",
      "Mettez impérativement la table de niveau dans les deux axes avant de verser.",
      "Réalisez d’abord une fine couche d’imprégnation sur bois brut."
    ],
    mistakes: [
      "Appliquer moins de 1 mm en glaçage : la tension de surface crée des manques (yeux de poisson)."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Des chants de 4 cm peuvent dépasser le forfait de 4 %. Si vous intégrez leur surface, ramenez ce forfait à zéro et gardez les pertes d’application.", points: ["2 × (2 + 1) × 0,04 = 0,24 m²", "(2 + 0,24) × 2 × 1,10 ≈ 4,93 L"] },
      { title: "Limites de la fiche technique", body: "Avant de choisir la finition, vérifiez la tenue thermique après durcissement complet et les restrictions d’usage. Notez le résultat d’un essai sur le même support." }
    ],
    faq: [
      { q: "Quelle surface couvre 1 kg de résine sur une table ?", a: "À 1,10 kg/L, 1 kg représente ~0,91 L : il couvre environ 0,45 m² à 2 mm d’épaisseur avant marge (ou ~0,82 m² à 1 mm avec 10 % de marge)." }
    ],
    formDefaults: { surfaceArea: "2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "countertop-epoxy-calculator": {
    calculatorType: "countertop",
    title: "Résine Époxy Plan de Travail Cuisine : Calculateur en L, Découpes et Chants",
    h1: "Calculateur de Résine Époxy pour Plan de Travail",
    description: "Calculez la quantité exacte de résine époxy pour un plan de travail de cuisine droit ou en L, en déduisant l’évier et en incluant les chants visibles.",
    intro: "Additionnez les différents pans du plan de travail, soustrayez les découpes d’évier et de plaque de cuisson et ajoutez les chants frontaux ou la crédence.",
    primaryKeyword: "resine epoxy pour plan de travail",
    supportingKeywords: ["plan de travail resine epoxy", "resine epoxy plan de travail cuisine", "resine epoxy alimentaire"],
    searchAliases: ["resine epoxy plan de travail", "calculateur plan de travail epoxy"],
    answerHeading: "Combien de résine époxy pour un plan de travail de 3,2 m² ?",
    answer: "Un plan de travail de 3,2 m² nets (évier déduit) recouvert à 2 mm demande 6,4 L bruts. Avec 10 % de marge pour les chants et les pertes en bac, prévoyez 7,0 à 7,5 L (~8 kg).",
    bullets: [
      "Calcule les plans en L sans compter deux fois la zone d’angle.",
      "Déduit proprement les ouvertures d’évier et de table de cuisson.",
      "Intègre les retombées verticales (chants visibles) et la crédence."
    ],
    howTo: [
      "Saisissez le pan principal puis ouvrez Retours, découpes et chants pour compléter votre cuisine.",
      "Dégraissez minutieusement l’ancien stratifié ou carrelage et poncez au grain 120.",
      "Protégez les façades basses et retirez le ruban de bordure dès que la résine gélifie."
    ],
    mistakes: [
      "Poser une casserole brûlante directement sur un plan en résine sans dessous-de-plat."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Sur un plan de travail en L, mesurez le retour à partir du bord du premier pan. Déduisez l’évier uniquement si la découpe est déjà faite et ajoutez 4 m de chants visibles.", points: ["2,5 × 0,6 + 3 × 0,6 − 0,6 × 0,5 + 4 × 0,05 = 3,2 m²", "3,2 × 2 × 1,10 = 7,04 L"] },
      { title: "Limites de la fiche technique", body: "Avant de choisir la finition, vérifiez la tenue thermique après durcissement complet et les restrictions d’usage. Notez le résultat d’un essai sur le même support." }
    ],
    faq: [
      { q: "Peut-on appliquer de la résine époxy sur un ancien plan de travail stratifié ?", a: "Oui, après dégraissage complet à l’acétone ou alcool, ponçage au grain 100–120 et primaire d’adhérence adapté." }
    ],
    formDefaults: { surfaceArea: "3.2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "epoxy-flake-calculator": {
    calculatorType: "flake",
    title: "Calculateur de Paillettes (Flakes) pour Sol Époxy : Poids et Boîtes",
    h1: "Calculateur de Paillettes pour Sol Époxy",
    description: "Calculez le poids en kg et le nombre de boîtes de paillettes décoratives (flakes) pour un sol époxy en saupoudrage partiel ou à refus complet.",
    intro: "Indiquez la surface du sol en m² et le niveau de densité souhaité (léger, moyen, dense ou saupoudrage complet) pour chiffrer vos boîtes de paillettes.",
    primaryKeyword: "calculateur paillettes sol epoxy",
    supportingKeywords: ["paillettes sol epoxy consommation", "flocons decoratifs resine epoxy", "sol epoxy mouchete"],
    searchAliases: ["paillettes resine epoxy sol", "flakes sol epoxy"],
    answerHeading: "Combien de kg de paillettes pour un garage de 36 m² ?",
    answer: "Au taux indicatif pour des paillettes de ¼ de pouce, il reste près de 6 kg à l’achat. Vérifiez le poids du paquet avant de saisir le prix et ajustez le taux sur une plaque témoin.",
    bullets: [
      "Distingue saupoudrage décoratif partiel et finition complète antidérapante.",
      "Arrondit automatiquement en nombre entier de seaux ou cartons.",
      "Prévient les manques en cours de pose pendant que la résine reste fraîche."
    ],
    howTo: [
      "Sélectionnez m² et indiquez la surface nette de votre sol.",
      "Lancez les paillettes vers le haut pour qu’elles retombent en pluie régulière.",
      "Raclez et aspirez le surplus après séchage avant d’appliquer la finition transparente."
    ],
    mistakes: [
      "Saupoudrer trop tard quand la couche de résine a déjà commencé à figer."
    ],
    sections: [
      { title: "Exemple chiffré", points: ["36 m² × 0,6103 kg/m² × 1,10 ≈ 24,17 kg", "3 × 10 kg − 24,17 kg ≈ 5,83 kg"] },
      { title: "Finition transparente obligatoire", body: "Une couche de scellement polyuréthane ou époxy transparente bloque les paillettes, rend le sol lavable et protège contre les taches." }
    ],
    faq: [
      { q: "Peut-on réutiliser les paillettes balayées après séchage ?", a: "Oui, si elles restent propres et sèches, tamisez-les et conservez-les pour un prochain chantier." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", wastePct: "10" }
  },

  "void-fill-epoxy-calculator": {
    calculatorType: "void-fill",
    title: "Remplissage de Fissures et Nœuds dans le Bois à la Résine Époxy (mL)",
    h1: "Calculateur de Résine pour Fissures et Nœuds du Bois",
    description: "Calculez précisément les mL de résine époxy pour combler fissures, fentes et nœuds dans le bois massif avec marge de ponçage.",
    intro: "Mesurez longueur, largeur moyenne et profondeur de la fissure en centimètres. Le calcul ajoute la surépaisseur de ponçage et la marge de mélange en petit pot.",
    primaryKeyword: "remplissage fissures bois resine epoxy",
    supportingKeywords: ["reboucher fissure bois resine epoxy", "resine epoxy noeud bois", "combler fente bois resine"],
    searchAliases: ["fissures bois resine epoxy", "calculateur fissures bois epoxy"],
    answerHeading: "Combien de résine préparer pour une fissure de 60 cm ?",
    answer: "Prévoyez 15 % de pertes et 8 % pour le ponçage. Désactivez la surépaisseur si elle est déjà mesurée. Consultez la fiche pour le délai avant ponçage.",
    bullets: [
      "Dimensionné pour de petits volumes en mL afin de limiter le gaspillage.",
      "Intègre la surépaisseur utile pour compenser le retrait et poncer à ras.",
      "Convient aux plateaux rustiques, poutres, plans et restauration de meubles."
    ],
    howTo: [
      "Aspirez soigneusement la sciure et la poussière au fond de la fissure.",
      "Étanchéifiez la face inférieure avec du ruban adhésif fort (ruban d’emballage ou aluminium).",
      "Laissez dépasser de 1 à 2 mm puis poncez une fois la résine dure."
    ],
    mistakes: [
      "Oublier de boucher les fentes traversantes sous le plateau."
    ],
    sections: [
      { title: "Exemple chiffré", points: ["60 × 3 × 2 = 360 mL", "360 × (1 + 0,15 + 0,08) = 442,8 mL"] },
    ],
    formDefaults: { length: "60", width: "3", depth: "2", wastePct: "15" }
  },

  "epoxy-mixing-ratio-guide": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "mix-ratio" },
    title: "Tableau de Dosage Résine Époxy A et B : Calculateur 1:1, 2:1 et 3:1",
    h1: "Calculateur et Tableau de Dosage Résine Époxy (A et B)",
    description: "Calculez exactement la quantité de résine (A) et de durcisseur (B) en grammes ou en mL selon le rapport fabricant (1:1, 2:1, 3:1, 100:50 ou 100:60).",
    intro: "Saisissez le volume ou le poids total souhaité et choisissez le ratio inscrit sur votre bidon. Ne mélangez jamais un dosage indiqué en poids avec un verre gradué en mL.",
    primaryKeyword: "tableau dosage résine époxy",
    supportingKeywords: ["quantité résine époxy a et b", "dosage resine epoxy", "tableau dosage résine époxy en ml"],
    searchAliases: ["calcul dosage résine époxy", "proportion resine epoxy durcisseur", "dosage resine epoxy a et b"],
    answerHeading: "Comment calculer le dosage A et B en 2:1 ou 1:1 ?",
    answer: "En rapport 2:1 (100:50), divisez le total par 3 : pour 300 g de mélange il faut exactement 200 g de résine (A) et 100 g de durcisseur (B). En 1:1, divisez par 2 (150 + 150). Respectez toujours la base (poids ou volume) de l’étiquette.",
    bullets: [
      "Répartit instantanément tout mélange total en Part A et Part B.",
      "Prend en charge les ratios 1:1, 2:1, 3:1 et sur mesure (100:60, 100:45, 100:35).",
      "Évite l’erreur classique entre pesée en grammes et mesure volumique en mL."
    ],
    howTo: [
      "Vérifiez sur l’emballage si le ratio est donné en poids (g) ou en volume (mL).",
      "Utilisez une balance de précision (0,1 g ou 1 g) en tarant le pot avant chaque composant.",
      "Vérifiez la méthode et la durée du mélange dans la notice du système A+B."
    ],
    mistakes: [
      "Ajouter un peu plus de durcisseur pour accélérer la prise : cela casse l’équilibre chimique et laisse la résine collante.",
      "Utiliser un gobelet gradué en mL pour une résine dosée au poids."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Pour deux mélanges égaux, refaites la tare à chaque fois. La fiche Fathom indique 100:44 en masse et 2:1 en volume. Sur la balance, retenez le premier rapport.", points: ["TotalBoat Fathom · 144 g × 100 ÷ 144 = 100 g", "144 g − 100 g = 44 g · 2 × (50 g + 22 g)"] },
    ],

  },

  "epoxy-cost-calculator": {
    calculatorType: "cost",
    title: "Prix Résine Époxy : Calculateur de Budget Matériaux et Kits en Euros",
    h1: "Calculateur de Coût de Résine Époxy",
    description: "Estimez le prix de votre résine époxy en euros selon le volume nécessaire. Comparez deux formats de kits (1 kg, 5 kg, 20 kg) pour réduire le coût total.",
    intro: "Indiquez la quantité totale de mélange requise en litres et le prix au litre de votre fournisseur. Comparez les bidons entiers pour optimiser votre achat.",
    primaryKeyword: "prix resine epoxy",
    supportingKeywords: ["cout resine epoxy", "resine epoxy prix", "budget resine epoxy"],
    searchAliases: ["calculateur prix resine epoxy", "prix resine epoxy transparente"],
    answerHeading: "Combien coûte la résine époxy pour un projet de 5 litres ?",
    answer: "À 28 €/L, le coût hors pertes serait de 140 €. Avec 8 % de marge, il atteint 151,20 €. Si seuls des kits de 3 L sont disponibles, vous paierez 168 € au même tarif.",
    bullets: [
      "Transforme directement votre volume de résine en budget matériaux en euros.",
      "Compare deux tailles de conditionnement avec calcul du reste non utilisé.",
      "Identifie lorsqu’une combinaison de deux formats du même produit coûte moins cher."
    ],
    howTo: [
      "Indiquez le volume total marge comprise en litres.",
      "Divisez le prix du kit complet (A+B) par son volume réel mélangé.",
      "Saisissez les prix réels de votre fournisseur (Resin Pro, Leroy Merlin, Castorama, Sika)."
    ],
    mistakes: [
      "Comparer un prix au kg et un prix au litre sans tenir compte de la densité (~1,1 kg/L)."
    ],
    sections: [
      { title: "Exemple chiffré", points: ["5 L × 1,08 = 5,4 L", "5,4 × 28 = 151,20"] },
      { title: "Ce qui fait varier le prix d’une résine époxy", body: "La transparence cristalline, la stabilisation anti-UV et la capacité de coulée forte épaisseur coûtent davantage qu’une peinture époxy pigmentée pour sol." }
    ],
    faq: [
      { q: "Le budget inclut-il les consommables et la main-d’œuvre ?", a: "Non, il couvre uniquement la résine mélangée ; prévoyez séparément primaire, pigments, abrasifs et outillage." }
    ],
    formDefaults: { costUnit: "liters", quantity: "5" }
  },

  "epoxy-unit-converter": {
    formDefaults: { quantity: "1", fromUnit: "kilograms", toUnit: "liters", unit: "metric" },
    category: "converter",
    calculatorType: "converter",
    title: "Densité Résine Époxy et Convertisseur : kg en Litre, mL et Gallons",
    h1: "Convertisseur d’Unités et Densité de Résine Époxy",
    description: "Convertissez litres, mL, gallons US et onces fluides, et passez facilement de 1 kg de résine époxy en litres grâce à la masse volumique du mélange.",
    intro: "Convertissez vos volumes entre unités métriques (mL, L, cm³) et mesures américaines (gallons, quarts, fl oz), avec repères de densité pour les achats vendus au kilo.",
    primaryKeyword: "densité résine époxy",
    supportingKeywords: ["convertir kg resine epoxy en litres", "densite resine epoxy", "convertisseur resine epoxy"],
    searchAliases: ["convertir kg resine epoxy en litres", "densité epoxy"],
    answerHeading: "Combien de litres fait 1 kg de résine époxy ?",
    answer: "Une résine époxy transparente standard a une densité d’environ 1,10 kg/L : 1 kg correspond donc à ~0,909 L (909 mL) et 1 L pèse ~1,10 kg. Pour une résine de sol chargée pigmentée (type Sikafloor-264 à 1,40 kg/L), 1 kg correspond à ~0,71 L.",
    bullets: [
      "Convertit instantanément litres, mL, cm³, gallons US, quarts et onces fluides.",
      "Pratique pour exploiter des fiches ou tutoriels anglophones sans erreur d’unité.",
      "Rappelle la relation exacte poids (kg) ↔ volume (L) selon la densité A+B."
    ],
    howTo: [
      "Saisissez la valeur et choisissez l’unité d’entrée puis l’unité cible.",
      "Pour passer des kilos aux litres, divisez le poids (kg) par la densité du mélange (kg/L).",
      "Retenez que 1 cm³ = 1 mL et 1 000 mL = 1 L."
    ],
    mistakes: [
      "Considérer que 1 kg de résine vaut exactement 1 litre (vrai uniquement pour l’eau)."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Vérifiez température et masse volumique de A+B. La seconde valeur vient de la fiche française Sikafloor-151 à 23 °C. Pour revenir en kg, multipliez les litres par la même masse volumique.", points: ["1 kg ÷ 1,10 kg/L ≈ 909 mL", "1 kg ÷ 1,47 kg/L ≈ 680 mL"] },
      { title: "Repères de conversion rapides", body: "1 gallon US = 3,785 L | 1 quart US = 0,946 L | 1 fl oz US = 29,57 mL | 1 m² × 1 mm d’épaisseur = 1 L." }
    ],
    faq: [
      { q: "Où trouver la densité exacte de ma résine ?", a: "Sur la fiche technique (TDS) à la ligne « Masse volumique du mélange A+B à 20 °C », exprimée en g/cm³ ou kg/L." }
    ]
  },

  "epoxy-seal-coat-calculator": {
    calculatorType: "seal-coat",
    title: "Calculateur de Couche d’Imprégnation (Seal Coat) et Primaire Époxy",
    h1: "Calculateur de Couche de Scellement Époxy",
    description: "Calculez la dose fine de résine époxy (en mL ou litres) pour imprégner et fermer les pores du bois ou du béton avant la couche de finition.",
    intro: "La couche de scellement (seal coat) ferme les pores du bois ou du béton afin d’éviter le dégazage de bulles pendant la coulée principale. Calculez juste ce qu’il faut.",
    primaryKeyword: "couche de scellement resine epoxy",
    supportingKeywords: ["primaire resine epoxy bois", "impregnation bois resine epoxy", "seal coat epoxy calcul"],
    searchAliases: ["calculateur couche scellement epoxy", "primaire bois resine epoxy"],
    answerHeading: "Combien de résine pour une couche d’imprégnation sur bois ?",
    answer: "Pour 3 m² de bois en passe fine de 0,3 mm, le volume brut est de 0,9 L (~1,0 L avec 10 % de marge). Sur bois très ouvert, deux passes très fines au spalter évitent les bulles.",
    bullets: [
      "Adapté aux films fins de 0,2 à 0,5 mm destinés à bloquer l’air des pores.",
      "Réduit massivement l’apparition de bulles lors du glaçage final.",
      "Fonctionne par épaisseur en mm ou par rendement fabricant (m²/L)."
    ],
    howTo: [
      "Mesurez toute la surface y compris les chants bruts du bois.",
      "Étalez en couche très mince à la spatule ou au pinceau puis laissez gélifier.",
    ],
    mistakes: [
      "Sauter la couche d’imprégnation sur un bois sec et tenter de chasser toutes les bulles au chalumeau."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Comparez l’épaisseur théorique à un rendement supposé de 4 m²/L. Retenez une seule méthode par passe. Le délai de recouvrement dépend du système et de la température.", points: ["3 × 0,3 × 1,10 = 0,99 L", "3 ÷ 4 × 1,10 = 0,825 L"] },
    ],
    formDefaults: { surfaceArea: "3", thickness: "0.3", coats: "1", wastePct: "10" }
  },

  "resin-mold-calculator": {
    calculatorType: "mold",
    supportsCount: true,
    title: "Moule Résine Époxy : Calculateur de Volume en mL pour Moules Silicone",
    h1: "Calculateur de Résine pour Moules Silicone",
    description: "Calculez les mL de résine époxy pour vos moules en silicone rectangulaires, ronds ou de capacité connue. Additionnez plusieurs cavités et séries.",
    intro: "Calculez à partir des dimensions intérieures en centimètres ou saisissez directement la capacité mesurée à l’eau en mL. Idéal pour bijoux, plateaux et objets déco.",
    primaryKeyword: "moule resine epoxy",
    supportingKeywords: ["moules silicone pour resine epoxy", "moulage resine epoxy", "resine epoxy pour bijoux"],
    searchAliases: ["calculateur moule resine epoxy", "volume moule silicone resine"],
    answerHeading: "Comment calculer la quantité de résine pour un moule silicone ?",
    answer: "Pour une forme géométrique, multipliez longueur × largeur × hauteur en cm (= mL). Pour un moule irrégulier (bijoux, lettres, figurines), remplissez-le d’eau et pesez l’eau : 1 g d’eau = 1 mL. Séchez parfaitement le moule avant la coulée.",
    bullets: [
      "Deux modes : cotes intérieures en cm ou capacité exacte mesurée en mL.",
      "Multiplie par le nombre de pièces et additionne jusqu’à 3 formats de moules.",
      "Ajoute la marge de perte dans le gobelet et répartit A et B."
    ],
    howTo: [
      "Mesurez l’intérieur utile du moule en cm sans compter l’épaisseur du silicone.",
      "Pour des formes complexes, utilisez Capacité connue du moule après le test à l’eau.",
      "Ajoutez 10 % de marge sur les petits lots (< 100 mL) où le résidu de pot compte."
    ],
    mistakes: [
      "Laisser une goutte d’eau dans le moule après la mesure : l’humidité trouble et empêche la prise de l’époxy."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Pour des moules à coins arrondis, remplacez le volume du pavé par la capacité mesurée de 110 mL. Ajoutez les deux petits moules avant les 10 %.", points: ["6 × 10 × 10 × 1,2 = 720 mL", "(6 × 110 + 2 × 35) × 1,10 = 803 mL"] },
      { title: "Convertir les mL du moule en grammes", body: "Multipliez les mL par la densité (~1,10 g/mL) : pour 80 mL de capacité, préparez environ 88 g nets (ou ~97 g avec 10 % de marge)." }
    ],
    faq: [
      { q: "Quelle résine choisir pour des bijoux et petits moules ?", a: "Une résine époxy transparente fluide (basse viscosité) débulle facilement dans les angles fins." }
    ],
    formDefaults: { length: "10", width: "10", depth: "1.2", count: "6", wastePct: "10" }
  },

  "resin-coaster-calculator": {
    calculatorType: "coaster",
    supportsCount: true,
    title: "Calculateur de Résine pour Sous-Verres : mL par Pièce et Lots",
    h1: "Calculateur de Résine pour Sous-Verres",
    description: "Calculez exactement les mL de résine époxy nécessaires pour un lot de 4, 6 ou 8 sous-verres ronds ou carrés, avec dosage A/B et marge.",
    intro: "Sélectionnez la forme ronde ou carrée, saisissez le diamètre ou le côté en centimètres, l’épaisseur souhaitée et le nombre de sous-verres à couler ensemble.",
    primaryKeyword: "calculateur sous verres resine epoxy",
    supportingKeywords: ["quantite resine sous verre", "sous verres resine epoxy ml", "moule sous verre resine"],
    searchAliases: ["sous verres resine calcul", "resine pour sous verres"],
    answerHeading: "Combien de mL de résine pour 6 sous-verres ronds ?",
    answer: "Un sous-verre rond de 10 cm de diamètre sur 0,5 cm (5 mm) demande 39,27 mL nets. Pour 6 pièces, cela représente 235,62 mL ; avec 8 % de marge, préparez 254,5 mL (~280 g).",
    bullets: [
      "Chiffre vos lots au millilitre près pour limiter le surplus de résine colorée.",
      "Compatible avec moules ronds, carrés et rectangulaires en centimètres.",
      "Calcule le partage A/B et le budget complet du coffret."
    ],
    howTo: [
      "Mesurez le diamètre intérieur du moule en cm et la hauteur de résine (0,5 à 0,8 cm).",
      "Indiquez le nombre de sous-verres de votre série.",
      "Retirez légèrement du volume si vous incluez des fleurs séchées ou éclats minéraux."
    ],
    mistakes: [
      "Préparer un seul sous-verre isolé en trop petite pesée (< 30 g), ce qui amplifie les erreurs de balance."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Passer au carré de côté égal au diamètre ajoute 69,53 mL. Un kit de 250 mL couvre six disques uniquement en réduisant la marge.", points: ["6 × π × 5² × 0,5 × 1,08 ≈ 254,47 mL", "6 × 10² × 0,5 × 1,08 = 324 mL"] },
      { title: "Limites de la fiche technique", body: "Avant de choisir la finition, vérifiez la tenue thermique après durcissement complet et les restrictions d’usage. Notez le résultat d’un essai sur le même support." }
    ],
    faq: [
      { q: "Quelle épaisseur choisir pour des sous-verres durables ?", a: "Entre 5 et 8 mm pour éviter qu’ils ne se déforment sous une tasse chaude." }
    ],
    formDefaults: { diameter: "10", depth: "0.5", count: "6", wastePct: "8" }
  },

  "resin-dice-calculator": {
    calculatorType: "dice",
    supportsCount: true,
    title: "Calculateur de Résine pour Dés en Résine (JDR) : Volume en mL",
    h1: "Calculateur de Résine pour Dés de Jeu",
    description: "Calculez les mL de résine époxy nécessaires pour couler un ou plusieurs sets de 7 dés polyédriques ou dés cubiques, avec marge pour couvercle.",
    intro: "Utilisez la capacité mesurée de votre moule de set JDR ou estimez des cubes pleins. Parfait pour préparer plusieurs sets dans la même session en chambre à pression.",
    primaryKeyword: "calculateur des en resine",
    supportingKeywords: ["des jdr resine epoxy ml", "quantite resine pour des", "moule des resine volume"],
    searchAliases: ["des resine epoxy calcul", "volume set des resine"],
    answerHeading: "Combien de mL de résine pour un set de 7 dés JDR ?",
    answer: "Le premier calcul vise deux cubes. Le second correspond à deux jeux dont la capacité mesurée est de 35 mL chacun. Vérifiez si les canaux sont déjà comptés.",
    bullets: [
      "Bascule entre estimation cubique et capacité réelle du moule JDR.",
      "Dimensionne 2 ou 3 sets en un seul mélange plus fiable à peser.",
      "Évite les bulles ou manques sur la face supérieure."
    ],
    howTo: [
      "Sélectionnez Capacité mesurée et indiquez le volume de votre moule de set en mL.",
      "Ajoutez 15 à 20 % de marge pour les petites coulées.",
      "Versez en filet fin sur le bord des cavités pour laisser l’air s’échapper."
    ],
    mistakes: [
      "Mélanger moins de 20 g avec une balance au gramme près."
    ],
    sections: [
      { title: "Exemple chiffré", points: ["2 × 1,6³ × 1,15 ≈ 9,42 mL", "2 × 35 × 1,15 = 80,5 mL"] },
      { title: "Obtenir des dés sans bulles", body: "Une cuve sous pression (2,5 à 3 bars) comprime les microbulles jusqu’à les rendre invisibles ; sans cuve, tiédissez légèrement la résine A au bain-marie." }
    ],
    faq: [
      { q: "Pourquoi couler 2 sets de dés en même temps ?", a: "Un mélange de 70 à 80 mL réduit nettement l’incertitude de pesée et limite le gaspillage relatif." }
    ],
    formDefaults: { count: "2", wastePct: "15" }
  },

  "resin-art-pricing-calculator": {
    calculatorType: "pricing",
    title: "Calculateur de Prix pour Créations en Résine : Marge, Travail et Frais",
    h1: "Calculateur de Prix de Vente pour Créations en Résine",
    description: "Fixez le juste prix de vente de vos bijoux, sous-verres et plateaux en résine époxy en intégrant matériaux, temps de travail, rebuts et commissions.",
    intro: "Saisissez les mL par pièce, le coût de la résine, les fournitures, l’emballage, votre temps horaire, le taux de pièces ratées et les frais de plateforme pour calculer un prix rentable.",
    primaryKeyword: "calculateur prix creations resine",
    supportingKeywords: ["prix de vente bijoux resine epoxy", "calculer prix artisanat resine", "marge creations resine"],
    searchAliases: ["tarif creations resine", "vendre creations resine prix"],
    answerHeading: "Comment fixer le prix de vente d’une création en résine ?",
    answer: "Additionnez le coût direct (résine, pigments, usure des moules, emballage et main-d’œuvre), corrigez par le taux de rebuts puis appliquez : Prix = (Coût par pièce réussie + frais fixes) ÷ (1 − commission % − marge %).",
    bullets: [
      "Intègre votre temps de coulée, démoulage et ponçage comme coût réel.",
      "Répercute le taux de pièces défectueuses sur les pièces vendables.",
      "Prend en compte les commissions Etsy, SumUp, Shopify ou marchés artisanaux."
    ],
    howTo: [
      "Indiquez le volume de résine par pièce et le prix au litre réel.",
      "Estimez l’amortissement du moule silicone (prix du moule ÷ nombre d’utilisations).",
      "Renseignez les commissions de votre canal de vente et votre marge nette visée."
    ],
    mistakes: [
      "Multiplier simplement le prix de la résine par 3 en oubliant la main-d’œuvre et les commissions."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Avec 18 € de coût direct et 10 % de rebut, chaque pièce vendable coûte 20 €. Sur 30 €, retranchez 1 € fixe et 3 € de commission. Le bénéfice atteint 6 €.", points: ["18 ÷ (1 − 0,10) = 20", "(20 + 1) ÷ (1 − 0,10 − 0,20) = 30"] },
      { title: "Ne pas confondre marge et coefficient multiplicateur", body: "Une marge de 25 % signifie que 25 % du prix payé par le client reste en bénéfice net après paiement des matériaux, du travail et des frais de vente." }
    ],
    faq: [
      { q: "La TVA et les frais de port sont-ils inclus ?", a: "Ils ne sont inclus que si vous les ajoutez dans vos coûts ou les appliquez en sus selon votre statut fiscal." }
    ]
  },

  "epoxy-cost-per-square-foot": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "area-cost" },
    title: "Coût de la Résine Époxy au m² pour Tables, Plans de Travail et Bars",
    h1: "Coût de la Résine Époxy au m²",
    description: "Calculez le coût matière au m² de la résine époxy selon l’épaisseur en mm et le prix au litre en euros pour tables, comptoirs et revêtements.",
    intro: "Estimez immédiatement le coût matière au m² à 0,5 mm, 1 mm, 2 mm ou 3 mm d’épaisseur et ajoutez vos autres postes au m² si nécessaire.",
    primaryKeyword: "cout resine epoxy m2 table",
    supportingKeywords: ["prix resine epoxy m2", "cout au m2 resine epoxy", "prix resine epoxy au m2"],
    searchAliases: ["cout resine au m2", "budget m2 resine epoxy"],
    answerHeading: "Quel est le coût au m² de la résine seule ?",
    answer: "Comme 1 m² sur 1 mm exige 1 L (soit 1,1 L avec 10 % de marge), une résine à 28 €/L revient à 30,80 €/m² à 1 mm et 61,60 €/m² à 2 mm. En peinture fine de 0,3 mm, le coût tombe autour de 9,20 €/m².",
    bullets: [
      "Traduit immédiatement votre prix au litre en coût au m² selon l’épaisseur.",
      "Distingue le poste résine des frais annexes optionnels.",
      "Utile pour chiffrer tables, bars et plans de travail sur mesure."
    ],
    howTo: [
      "Saisissez la surface en m² et l’épaisseur par couche en mm.",
      "Renseignez le prix au litre réel de votre mélange A+B.",
      "Comparez le coût au m² entre 1 mm, 2 mm et 3 mm."
    ],
    mistakes: [
      "Comparer un tarif de peinture de sol mince avec un glaçage épais de 2 à 3 mm."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Répartissez la location fixe sur la surface. Pour 2,5 m², 100 € ajoutent 40 €/m². Pour 10 m², la même location ajoute seulement 10 €/m².", points: ["2,5 × 2 × 1,10 = 5,5 L", "5,5 × 28 ÷ 2,5 = 61,60"] },
      { title: "Pourquoi l’épaisseur fait doubler la facture", body: "Passer de 1 mm à 2 mm double exactement la quantité de résine. Vérifiez toujours l’épaisseur promise sur chaque devis." }
    ],
    faq: [
      { q: "La pose est-elle comprise dans ce coût au m² ?", a: "Par défaut le résultat porte sur la matière seule ; saisissez un montant dans Autres coûts par surface pour inclure la pose." }
    ],
    formDefaults: { surfaceArea: "2.5", thickness: "2", wastePct: "10" }
  },

  "epoxy-floor-thickness": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "film-thickness" },
    title: "Épaisseur Résine Époxy Sol : mm, Mils, Film Humide et Extrait Sec",
    h1: "Guide et Calculateur d’Épaisseur de Sol Époxy",
    description: "Quelle épaisseur en mm prévoir pour un sol en résine époxy (peinture, autolissant ou mortier) ? Convertissez film humide en épaisseur sèche selon l’extrait sec.",
    intro: "Comparez épaisseur humide et épaisseur sèche après évaporation des solvants ou de l’eau. Une résine 100 % extrait sec conserve toute son épaisseur en durcissant.",
    primaryKeyword: "épaisseur résine époxy sol",
    supportingKeywords: ["epaisseur resine epoxy sol", "resine epoxy sol epaisseur", "epaisseur epoxy sol"],
    searchAliases: ["epaisseur sol epoxy mm", "quelle epaisseur resine epoxy sol"],
    answerHeading: "Quelle épaisseur pour un sol en résine époxy ?",
    answer: "À 80 % d’extrait sec en volume, deux couches humides de 10 mil donnent environ 0,406 mm secs. Vérifiez l’unité de la fiche. Un mil vaut un millième de pouce.",
    bullets: [
      "Calcule le retrait d’épaisseur des peintures époxy en phase aqueuse ou solvantée.",
      "Relie directement l’épaisseur sèche visée à la consommation par m².",
      "Permet de vérifier l’épaisseur réelle proposée dans un devis artisan."
    ],
    howTo: [
      "Sélectionnez m² et indiquez la surface de votre sol.",
      "Renseignez l’extrait sec volumique de la fiche technique (100 % pour époxy pur ; 45–65 % pour peinture diluée).",
      "Contrôlez l’épaisseur totale cumulée sur l’ensemble des couches."
    ],
    mistakes: [
      "Croire que deux couches de peinture à 50 % d’extrait sec équivalent à un sol époxy autolissant de 2 mm."
    ],
    sections: [
      { title: "Exemple chiffré", points: ["10 mil × 0,0254 = 0,254 mm", "0,254 × 0,80 × 2 = 0,4064 mm"] },
      { title: "Repères d’épaisseur par usage", body: "0,3–0,5 mm : peinture de sol trafic léger. 2–3 mm : sol époxy autolissant maison, salon ou garage exigeant. 4–5 mm : atelier mécanique et industrie lourde." }
    ],
    faq: [
      { q: "Combien de millimètres font 10 mils ?", a: "10 mils équivalent à 0,254 mm (environ 250 microns). 1 mm équivaut à 39,4 mils." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "totalboat-epoxy-kit-calculator": {
    calculatorType: "totalboat-kits",
    title: "Calculateur de Kits TotalBoat TableTop : Formats et Comparaison",
    h1: "Calculateur de Kits TotalBoat TableTop",
    description: "TotalBoat TableTop · 2 US qt, 1 US gal, 2 US gal. Comparez trois formats de mélange A+B. Un seul kit de 2 gallons réduit le nombre de colis mais laisse environ 2,39 L. Saisissez les trois prix pour comparer la dépense.",
    intro: "Si vous commandez la résine américaine TotalBoat TableTop, ce calculateur convertit vos mesures en m² et mm pour recommander la combinaison de kits la plus économique.",
    primaryKeyword: "calculateur kits totalboat",
    supportingKeywords: ["totalboat tabletop rendement", "kit totalboat epoxy", "surface couverte totalboat"],
    searchAliases: ["totalboat calculateur", "kits totalboat resine"],
    answerHeading: "Quelle surface couvre un kit TotalBoat TableTop de 1 gallon ?",
    answer: "Un kit mélangé de 1 gallon US (3,785 L) couvre environ 1,89 m² à 2 mm d’épaisseur ou 1,26 m² à 3 mm avant marge de perte et coulures.",
    bullets: [
      "2 US qt · 1 US gal · 2 US gal (A+B)",
      "Compare le nombre minimal de kits et le minimum de surplus.",
      "Accepte les mesures métriques (m² et mm) tout en chiffrant les kits en gallons."
    ],
    howTo: [
      "Saisissez votre surface en m² et l’épaisseur visée en mm.",
      "Ajoutez la marge de perte et les bords.",
      "Saisissez les prix disponibles pour voir la combinaison la moins chère."
    ],
    mistakes: [
      "Confondre le format 2 quarts (1,89 L) avec 2 gallons (7,57 L)."
    ],
    sections: [
      { title: "Exemple chiffré", body: "Comparez trois formats de mélange A+B. Un seul kit de 2 gallons réduit le nombre de colis mais laisse environ 2,39 L. Saisissez les trois prix pour comparer la dépense.", points: ["2,4 × 2 × 1,08 = 5,184 L", "1 US gal + 2 US qt ≈ 5,678 L → +0,494 L"] },
    ],
    formDefaults: { surfaceArea: "2.4", thickness: "2", wastePct: "8" }
  },

  "basement-epoxy-floor-cost": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "local-price" },
    title: "Prix Sol Époxy Sous-Sol et Cave : Budget au m² et Barrière Anti-Humidité",
    h1: "Prix d’un Sol en Résine Époxy pour Sous-Sol et Cave",
    description: "Estimez le prix au m² d’un sol époxy en sous-sol ou cave en euros : résine, primaire barrière vapeur contre l’humidité, préparation béton et pose.",
    intro: "Chiffrez votre sous-sol en séparant matériaux, préparation du béton, barrière anti-humidité et pose afin de comparer plusieurs devis à périmètre identique.",
    primaryKeyword: "prix sol epoxy sous sol",
    supportingKeywords: ["resine epoxy sol cave", "sol sous sol resine epoxy", "prix resine epoxy sous sol m2"],
    searchAliases: ["sol epoxy sous sol prix", "resine epoxy cave prix"],
    answerHeading: "Combien coûte un sol époxy dans un sous-sol de 24 m² ?",
    answer: "Pour 24 m², le devis fictif atteint 652 €, soit 27,17 €/m². Il comprend 10,56 L de mélange, 288 € de pose et 100 € de préparation.",
    bullets: [
      "Distingue fourniture, préparation fixe et main-d’œuvre au m².",
      "Intègre la problématique fréquente de remontées capillaires en sous-sol.",
      "Calcule par rendement (m²/L), consommation (kg/m²) ou épaisseur (mm)."
    ],
    howTo: [
      "Saisissez la surface nette de la cave ou du sous-sol en m².",
      "Testez impérativement l’humidité de la dalle avant de choisir votre primaire.",
      "Comparez le total calculé au devis global de l’entreprise."
    ],
    mistakes: [
      "Poser une résine époxy étanche sur un sous-sol humide sans primaire barrière vapeur, causant cloques et décollement."
    ],
    sections: [
      { title: "Exemple chiffré", body: "En sous-sol, isolez le coût du diagnostic d’humidité. Ajoutez au forfait de préparation une éventuelle barrière compatible. Dans cet exemple, 240 € supplémentaires ajoutent 10 €/m².", points: ["24 × 2 ÷ 5 × 1,10 = 10,56 L", "10,56 × 25 + 24 × 12 + 100 = 652"] },
    ],
    formDefaults: { surfaceArea: "24" }
  }
};
