// 15 guides + 8 hub/info/legal pages = 23 pages for French (fr).

export const frGuidesInfo = {
  "epoxy-coverage-chart": {
    pageType: "guide",
    category: "guide",
    title: "Tableau de Consommation Résine Époxy au m² (1 kg, 1 Litre et Épaisseurs)",
    h1: "Tableau de Consommation de Résine Époxy au m²",
    description: "Consultez combien de m² couvrent 1 litre, 1 kg, 5 kg et 20 kg de résine époxy de 0,3 mm à 3 mm d’épaisseur humide.",
    intro: "Tableau de référence directe pour convertir épaisseur en mm, litres au m² et kilos au m² avant de commander vos kits de résine époxy.",
    primaryKeyword: "tableau consommation resine epoxy",
    supportingKeywords: ["consommation résine époxy au m2", "combien de kg de resine epoxy par m2", "rendement resine epoxy m2"],
    searchAliases: ["tableau rendement resine epoxy", "consommation resine epoxy m2"],
    answerHeading: "Quelle surface couvrent 1 litre et 1 kg de résine époxy ?",
    answer: "Pour 1 mm d’épaisseur humide, 1 litre couvre exactement 1 m² net (0,91 m² avec 10 % de marge). À une densité typique de 1,10 kg/L, 1 kg (~0,91 L) couvre 0,91 m² à 1 mm ou 0,45 m² à 2 mm. En peinture de sol (0,25 kg/m²/couche), 1 kg couvre 4 m² en une passe.",
    sections: [
      { title: "Exemple chiffré", body: "Que change la densité à poids égal ? La première division donne les litres de mélange. La dernière réserve 10 % sur le besoin net. Relevez la masse volumique de A+B avant de reprendre un rendement.", points: ["5 kg ÷ 1,10 kg/L ÷ 2 mm ÷ 1,10 ≈ 2,07 m²", "5 kg ÷ 1,47 kg/L ÷ 2 mm ÷ 1,10 ≈ 1,55 m²"] },
      {
        title: "Tableau complet par épaisseur (densité 1,10 kg/L)",
        table: {
          headers: ["Épaisseur humide", "Litres / m²", "Kg / m²", "m² par 1 L", "m² par 1 kg"],
          rows: [
            ["0,3 mm (imprégnation / peinture)", "0,30 L", "0,33 kg", "3,33 m²", "3,03 m²"],
            ["0,5 mm (peinture garnissante)", "0,50 L", "0,55 kg", "2,00 m²", "1,82 m²"],
            ["1,0 mm (glaçage fin)", "1,00 L", "1,10 kg", "1,00 m²", "0,91 m²"],
            ["2,0 mm (autolissant / table)", "2,00 L", "2,20 kg", "0,50 m²", "0,45 m²"],
            ["3,0 mm (revêtement épais)", "3,00 L", "3,30 kg", "0,33 m²", "0,30 m²"]
          ],
          note: "Valeurs géométriques nettes avant 8 à 12 % de marge. Pour un sol pigmenté chargé (~1,40 kg/L), multipliez les L/m² par 1,40."
        }
      },
      { title: "Quelle surface avec un kit de 5 kg ou 20 kg ?", body: "Un kit transparent de 20 kg (~18,2 L) couvre environ 16,5 m² à 1 mm ou 8,3 m² à 2 mm avec 10 % de marge. En peinture roulée à 0,25 kg/m² sur deux couches, 5 kg couvrent environ 9 m² marge incluse." }
    ],
    faq: [
      { q: "Pourquoi consomme-t-on plus sur chantier que dans le tableau ?", a: "Un béton poreux ou irrégulier, ainsi que les pertes dans le bac et le rouleau, ajoutent couramment 8 à 15 % de matière." }
    ]
  },

  "how-to-measure-a-river-table-for-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Comment Mesurer une Table Bois et Résine Époxy (Table Rivière)",
    h1: "Comment Mesurer une Table Bois et Résine Époxy",
    description: "Apprenez à mesurer une rivière irrégulière entre deux plateaux de bois à bords naturels par la méthode des sections afin d’estimer le volume exact.",
    intro: "Les bords naturels (live edge) varient sans cesse de largeur. La mesure par tranches régulières évite les mauvaises surprises au milieu d’une coulée épaisse.",
    primaryKeyword: "comment mesurer table resine epoxy",
    supportingKeywords: ["mesurer table riviere epoxy", "calcul largeur moyenne table bois resine"],
    searchAliases: ["mesurer table bois resine", "calculer volume riviere table"],
    answerHeading: "Comment mesurer précisément une rivière irrégulière ?",
    answer: "Divisez la longueur du plateau en 4 à 6 tronçons égaux, relevez la largeur intérieure au centre de chaque tronçon et faites la moyenne. Multipliez longueur × largeur moyenne × épaisseur en cm puis divisez par 1 000 pour obtenir les litres.",
    comparisonColumn: "Tronçon",
    sections: [
      { title: "Exemple chiffré", body: "Divisez les 180 cm en trois tronçons égaux. Relevez la largeur moyenne de chacun à hauteur de coulée. Retenir partout la plus grande ajouterait 2,052 L. Si le fond varie, calculez chaque volume séparément.", points: ["60 × (12 + 15 + 18) × 3,8 ÷ 1 000 = 10,26 L", "180 × 18 × 3,8 ÷ 1 000 = 12,312 L"] },
      { title: "Méthode étape par étape avant achat", body: "1) Placez vos plateaux dégauchis dans le coffrage à leur écartement définitif. 2) Tracez des repères tous les 30 cm. 3) Relevez les largeurs et l’épaisseur utile. 4) Ajoutez 10 à 15 % pour l’absorption du bois et le rattrapage de niveau." }
    ],
    faq: [
      { q: "Faut-il écorcer le bois avant de mesurer ?", a: "Oui, retirez systématiquement toute l’écorce friable et brossez l’aubier avant de prendre vos cotes." }
    ]
  },

  "deep-pour-vs-table-top-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Résine Coulée Profonde vs Résine de Glaçage : Laquelle Choisir ?",
    h1: "Résine de Coulée Profonde vs Résine de Glaçage",
    description: "Lire les limites d’une résine de coulée · La fiche FlowCast indique 13 à 38 mm jusqu’à 30 L dans les conditions précisées.",
    intro: "Comment les mêmes 3 L se répartissent-ils sur un plateau mince et dans une rivière étroite ?",
    primaryKeyword: "resine coulee profonde vs glacage",
    supportingKeywords: ["difference resine inclusion et glacage", "quelle resine choisir pour table", "resine forte epaisseur ou glacage"],
    searchAliases: ["coulee profonde vs glacage", "resine inclusion vs glacage"],
    answerHeading: "Quand choisir une résine de glaçage et quand choisir une coulée profonde ?",
    answer: "Les deux projets consomment 3 L. Pour le plateau, vérifiez le tendu et l’épaisseur minimale. Pour la rivière, croisez hauteur et volume admissibles avec la matière du moule et la température d’essai.",
    comparisonColumn: "Surface",
    sections: [
      { title: "Exemple chiffré", body: "1,5 m² × 2 mm = 3 L", points: ["0,10 m² × 30 mm = 3 L"] },
      { title: "Contrôle sur place", body: "La hauteur admissible dépend de la formulation. Cherchez le tableau correspondant à la géométrie de la pièce et relevez les limites par passe et par mélange." },
      { title: "Lire les limites d’une résine de coulée", body: "La fiche FlowCast indique 13 à 38 mm jusqu’à 30 L dans les conditions précisées. La rivière de 30 mm passe ce premier filtre. Le film de 2 mm reste sous le minimum. Relevez la référence exacte avant de choisir." }
    ]
  },

  "epoxy-waste-factor-guide": {
    pageType: "guide",
    category: "guide",
    title: "Marge de Perte Résine Époxy : Quel Pourcentage Prévoir en Plus ?",
    h1: "Guide de la Marge de Perte en Résine Époxy",
    description: "Isoler la perte fixe · Si 20 mL restent dans le gobelet à chaque mélange, quatre mélanges coûtent 80 mL.",
    intro: "Mesurez l’effet des pertes sur une commande de kits de 5 L pour 8,8 L nets.",
    primaryKeyword: "marge perte resine epoxy",
    supportingKeywords: ["combien de resine en plus prevoir", "marge securite resine epoxy"],
    searchAliases: ["facteur perte resine epoxy", "pourcentage perte resine"],
    answerHeading: "Quelle marge de sécurité ajouter à son calcul ?",
    answer: "Le troisième kit devient nécessaire au-delà d’environ 13,64 % de marge. Comparez la consommation d’une zone témoin à son volume théorique. Déduisez les chants déjà mesurés avant d’attribuer l’écart aux pertes.",
    comparisonColumn: "Marge",
    sections: [
      { title: "Exemple chiffré", body: "8,8 L × 1,08 = 9,504 L → 2 × 5 L", points: ["8,8 L × 1,15 = 10,12 L → 3 × 5 L"] },
      { title: "Contrôle sur place", body: "Pesez le produit avant et après l’essai. Pour 500 g prévus et 560 g consommés, le dépassement atteint 12 %. Refaites l’essai sur un support comparable." },
      { title: "Isoler la perte fixe", body: "Si 20 mL restent dans le gobelet à chaque mélange, quatre mélanges coûtent 80 mL. Cela représente 8 % sur 1 L et seulement 1 % sur 8 L. Refaites l’essai avec le même récipient et le nombre de mélanges prévu." }
    ]
  },

  "polyaspartic-vs-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Polyaspartique vs Époxy : Prix, Résistance UV et Durée de Vie au Sol",
    h1: "Sol Polyaspartique vs Époxy : Comparatif Complet",
    description: "Les deux offres couvrent-elles la même prestation ? · Demandez les références de chaque couche et l’essai de variation de couleur.",
    intro: "Le gain de disponibilité du garage justifie-t-il le surcoût de finition ? Comparez deux systèmes sur la même base avec des prix au litre fictifs.",
    primaryKeyword: "polyaspartique vs epoxy",
    supportingKeywords: ["resine polyaspartique ou epoxy", "resine epoxy exterieur uv", "sol garage polyaspartique"],
    searchAliases: ["polyaspartique ou epoxy", "difference epoxy polyaspartique"],
    answerHeading: "Quelle est la différence entre un sol époxy et polyaspartique ?",
    answer: "Comparez deux passes d’époxy à une base avec finition polyaspartique compatible. Sur ce devis fictif en euros, l’écart est de 1 €/m². Demandez les essais de tenue des teintes aux UV, le délai de recouvrement et celui avant circulation.",
    comparisonColumn: "Surface",
    sections: [
      { title: "Exemple chiffré", body: "36 m² × 2 × 0,20 L/m² × 25 = 360", points: ["36 m² × (0,20 L/m² × 25 + 0,15 L/m² × 40) = 396"] },
      { title: "Contrôle sur place", body: "Chiffrez l’immobilisation du garage. Si un jour gagné vaut 50 € pour un supplément de 36 €, le gain net est de 14 €. Faites préciser le délai pour les conditions du chantier." },
      { title: "Les deux offres couvrent-elles la même prestation ?", body: "Demandez les références de chaque couche et l’essai de variation de couleur. Comparez épaisseur sèche, préparation, texture et entretien. Faites chiffrer toute préparation du béton manquante avant de calculer le supplément au m²." }
    ]
  },

  "epoxy-floor-pros-and-cons": {
    pageType: "guide",
    category: "guide",
    title: "Sol en Résine Époxy : Avantages, Inconvénients et Durée de Vie",
    h1: "Sol en Résine Époxy : Avantages et Inconvénients",
    description: "Quel budget pour une retouche ? · Avec un conditionnement minimal de 2 kg, la retouche de 0,5 kg ne consomme qu’un quart de l’achat.",
    intro: "Comparez une reprise locale et une rénovation complète à 0,25 kg/m² avec des pots de 2 kg.",
    primaryKeyword: "sol resine epoxy avantages inconvenients",
    supportingKeywords: ["sol epoxy maison avis", "duree de vie sol resine epoxy", "inconvenients sol epoxy"],
    searchAliases: ["avantages inconvenients sol epoxy", "avis sol resine epoxy"],
    answerHeading: "Le sol en résine époxy est-il un bon choix et combien de temps dure-t-il ?",
    answer: "Un sol continu facilite le lavage, mais une reprise peut rester visible. Comparez une rénovation complète à celle du passage des roues. Notez teinte, lot et texture puis testez le nettoyage d’un échantillon antidérapant.",
    comparisonColumn: "Retouche",
    sections: [
      { title: "Exemple chiffré", body: "24 m² × 0,25 kg/m² = 6 kg", points: ["2 m² × 0,25 kg/m² = 0,5 kg"] },
      { title: "Contrôle sur place", body: "La durée de service dépend des charges, de l’eau et de l’entretien. Demandez les exclusions de garantie pour pneus, rayures et humidité. Chiffrez la remise en état avant de comparer au carrelage." },
      { title: "Quel budget pour une retouche ?", body: "Avec un conditionnement minimal de 2 kg, la retouche de 0,5 kg ne consomme qu’un quart de l’achat. Vérifiez la quantité minimale de mélange et la disponibilité de la texture d’origine." }
    ]
  },

  "how-to-epoxy-a-garage-floor": {
    pageType: "guide",
    category: "guide",
    title: "Comment Appliquer une Résine Époxy au Sol : Étapes, Pose et Séchage",
    h1: "Comment Appliquer une Résine Époxy sur un Sol Béton ou Garage",
    description: "Quand revoir le métrage · Si la première bande absorbe 2,7 kg, mesurez sa largeur réelle.",
    intro: "Découpez le sol en bandes de 9 m². Comparez la consommation cumulée par passe au prévisionnel avant d’ouvrir un autre pot.",
    primaryKeyword: "pose de resine epoxy",
    supportingKeywords: ["comment appliquer resine epoxy sol", "comment appliquer resine epoxy", "appliquer resine epoxy garage"],
    searchAliases: ["comment poser resine epoxy sol", "etapes pose sol epoxy"],
    answerHeading: "Quelles sont les étapes clés pour poser une résine époxy au sol ?",
    answer: "Avant l’achat, vérifiez humidité, cohésion du béton et préparation exigée. Repérez quatre bandes pour contrôler la consommation. Chacune demande ici 2,25 kg par passe. Notez l’heure de départ et respectez les délais de recouvrement et de circulation de la fiche.",
    comparisonColumn: "Bandes",
    sections: [
      { title: "Exemple chiffré", body: "6 × 6 m = 36 m² → 4 × 9 m²", points: ["9 m² × 0,25 kg/m² × 2 = 4,5 kg"] },
      { title: "Contrôle sur place", body: "Consignez les mesures sur dalle et comparez-les à la fiche. Distinguez réparations, préparation mécanique, dépoussiérage, primaire et finition. Consultez la fiche de sécurité avant de commencer." },
      { title: "Quand revoir le métrage", body: "Si la première bande absorbe 2,7 kg, mesurez sa largeur réelle. À ce rythme, une passe demande 10,8 kg au lieu de 9 kg. Vérifiez épaisseur, absorption et produit avant d’extrapoler à la seconde passe." }
    ]
  },

  "epoxy-resin-calculators-by-brand": {
    pageType: "guide",
    category: "guide",
    allowAds: false,
    title: "Rendement Résine Époxy par Marque : Densités, Ratios et Fiches TDS",
    h1: "Comparatif des Kits, Densités et Dosages par Marque",
    description: "Consultez les fiches de 14 produits. Comparez dosages A:B en masse et en volume et masses volumiques en kg/L pour TotalBoat, EcoPoxy et Sikafloor.",
    intro: "Avant d’acheter ou de mélanger, vérifiez toujours la masse volumique (kg/L) et le dosage A/B sur la fiche technique (TDS) officielle de votre marque.",
    primaryKeyword: "rendement resine epoxy par marque",
    supportingKeywords: ["sikafloor 264 fiche technique", "TotalBoat dosage", "densite marques resine epoxy"],
    searchAliases: ["marques resine epoxy rendement", "fiches techniques resine epoxy"],
    answerHeading: "Pourquoi le rendement change-t-il d’une marque à l’autre ?",
    answer: "La densité varie d’environ 1,10 kg/L pour une résine transparente à 1,40–1,48 kg/L pour un revêtement de sol pigmenté, sans compter l’extrait sec et la viscosité.",
    sections: [
      { title: "Exemple chiffré", body: "La fiche TableTop indique 1:1 en volume et 1,2:1 en masse. Sur la balance, divisez 660 g par 2,2 parts. Les deux exemples sont indépendants. Vérifiez durcisseur, révision et pays avant de reprendre le tableau.", points: ["TotalBoat TableTop · 600 mL → 300 + 300 mL", "TotalBoat TableTop · 660 g → 360 + 300 g"] },
      { title: "Les 3 chiffres à lire sur toute fiche technique (TDS)", body: "1) Ratio A:B en poids ou en volume ; 2) Masse volumique du mélange en kg/L ; 3) Consommation recommandée par couche (kg/m²) et épaisseur maximale." }
    ],
    faq: [
      { q: "Ces repères remplacent-ils l’étiquette de mon bidon ?", a: "Non, référez-vous toujours à la fiche technique en vigueur de votre lot précis." }
    ]
  },

  "river-table-epoxy-cost": {
    pageType: "guide",
    category: "guide",
    title: "Prix Table en Résine Époxy et Bois : Budget Matériaux en Euros",
    h1: "Combien Coûte la Fabrication d’une Table en Résine Époxy ?",
    description: "Et si le fournisseur vend au poids ? · À 1,10 kg/L, 11,49 L demandent 12,64 kg.",
    intro: "Refaites la mesure avant commande. Sur 180 cm de long et 3,8 cm de profondeur, un centimètre de largeur peut changer le nombre de kits de 4 L.",
    primaryKeyword: "prix table resine epoxy",
    supportingKeywords: ["table resine epoxy prix", "cout fabrication table riviere", "budget table bois resine"],
    searchAliases: ["combien coute table resine epoxy", "cout table bois resine"],
    answerHeading: "Quel budget matériaux pour une table de 180 cm ?",
    answer: "Budget fictif pour une table rivière. Avec des kits de 4 L à 30 €/L, achetez 12 L. Ajoutez 180 € de bois et 45 € de coffrage et finition. Un centimètre de largeur moyenne en plus porte le besoin à 12,26 L et impose un quatrième kit.",
    comparisonColumn: "Largeur",
    sections: [
      { title: "Exemple chiffré", body: "180 × 15 × 3,8 cm³ ÷ 1 000 × 1,12 ≈ 11,49 L", points: ["3 × 4 L × 30 + 180 + 45 = 585"] },
      { title: "Contrôle sur place", body: "À 30 €/L, les 11,49 L consommés valent 344,70 € et la dépense atteint 360 €. Ne déduisez les restes que si vous pouvez les conserver et les réutiliser." },
      { title: "Et si le fournisseur vend au poids ?", body: "À 1,10 kg/L, 11,49 L demandent 12,64 kg. Trois kits de 4 kg seraient insuffisants. Divisez le prix proposé par le volume utile de A+B avant de remplacer le prix de l’exemple." }
    ]
  },

  "epoxy-countertop-cost": {
    pageType: "guide",
    category: "guide",
    title: "Prix Plan de Travail en Résine Époxy : Budget DIY vs Artisan en Euros",
    h1: "Guide de Prix pour Plan de Travail en Résine Époxy",
    description: "Que reste-t-il du second kit ? · Avec les chants, le besoin passe à 7,04 L.",
    intro: "Comparez trois épaisseurs sur un plan de 3 m² avec 10 % de marge. Le coût de résine tient compte des kits entiers de 4 L.",
    primaryKeyword: "prix plan de travail resine epoxy",
    supportingKeywords: ["cout plan de travail resine", "renover plan de travail resine epoxy prix", "budget plan cuisine epoxy"],
    searchAliases: ["plan de travail resine epoxy prix", "tarif plan de travail epoxy"],
    answerHeading: "Combien coûte un plan de travail de 3 m² en résine époxy ?",
    answer: "Exemple pour un plan de travail. Les achats incluent 36 € de primaire et de consommables. Six heures de pose à 35 € portent le total à 470 €. Comparez les devis à périmètre égal, découpes, chants et dépose de l’évier compris.",
    comparisonColumn: "Épaisseur",
    sections: [
      { title: "Exemple chiffré", body: "3 m² × 2 mm × 1,10 = 6,6 L → 2 × 4 L", points: ["8 L × 28 + 36 = 260 → 260 + 6 × 35 = 470"] },
      { title: "Contrôle sur place", body: "Mesurez les chants visibles. Sur 5 m de long et 4 cm de haut, ils ajoutent 0,20 m², soit 0,44 L avec la même marge. Les deux kits suffisent encore." },
      { title: "Que reste-t-il du second kit ?", body: "Avec les chants, le besoin passe à 7,04 L. Il reste 0,96 L. Si un autre élément demande 1,2 L, prévoyez un kit supplémentaire ou un petit format compatible." }
    ]
  },

  "epoxy-pour-depth-guide": {
    pageType: "guide",
    category: "guide",
    title: "Temps de Séchage Résine Époxy et Épaisseur Maximale par Coulée",
    h1: "Temps de Séchage, Durcissement et Épaisseur Maximale",
    description: "Pourquoi éviter une dernière passe trop fine ? · Deux passes de 25 mm laisseraient 10 mm.",
    intro: "Planifiez le temps selon le nombre de passes. Sur 0,20 m², comparez des passes égales avec des limites fictives de 15 et 25 mm par coulée.",
    primaryKeyword: "temps de sechage resine epoxy",
    supportingKeywords: ["temps de sechage resine epoxy sol", "resine epoxy temps de sechage", "duree sechage epoxy"],
    searchAliases: ["sechage resine epoxy heures", "temps durcissement resine epoxy"],
    answerHeading: "Quel est le temps de séchage complet de la résine époxy ?",
    answer: "Avec un plafond fictif de 25 mm, vérifiez que 20 mm et 4 L par couche respectent aussi les minima et les contraintes thermiques. Relevez séparément durée de vie en pot, délai de recouvrement, démoulage et durcissement complet à la température mesurée.",
    comparisonColumn: "Profondeur",
    sections: [
      { title: "Exemple chiffré", body: "60 mm ÷ 25 mm → 3 × 20 mm", points: ["0,20 m² × 20 mm = 4 L"] },
      { title: "Contrôle sur place", body: "Une surface sèche au toucher peut encore se déformer sous charge. Si la fiche ne donne que les délais à 23 °C et que l’atelier est à 16 °C, demandez la courbe adaptée." },
      { title: "Pourquoi éviter une dernière passe trop fine ?", body: "Deux passes de 25 mm laisseraient 10 mm. Avec un minimum de 15 mm, ce reste serait trop mince. Trois passes égales de 20 mm respectent les deux contraintes géométriques de l’exemple." }
    ]
  },

  "seal-coat-vs-flood-coat": {
    pageType: "guide",
    category: "guide",
    title: "Couche de Scellement (Seal Coat) vs Couche de Finition (Flood Coat)",
    h1: "Couche d’Imprégnation vs Couche de Finition Époxy",
    description: "Faut-il revoir l’achat du primaire ? · Avec des pots de 1 L, l’essai fait passer la commande de un à deux pots.",
    intro: "Estimez le primaire de 3 m² sur une chute de 0,25 m². L’achat ci-dessous prévoit 10 % de marge et des pots de 1 L.",
    primaryKeyword: "couche de scellement vs couche de finition epoxy",
    supportingKeywords: ["seal coat et flood coat", "couche impregnation bois resine", "glacage table resine epoxy"],
    searchAliases: ["couche scellement vs finition", "impregnation vs glacage epoxy"],
    answerHeading: "Pourquoi faire une couche d’imprégnation avant la finition ?",
    answer: "La première passe bouche les pores, la seconde forme la finition. Si les produits diffèrent, arrondissez chaque achat séparément. Testez l’absorption puis vérifiez le créneau de recouvrement et la préparation entre les passes.",
    comparisonColumn: "Essai",
    sections: [
      { title: "Exemple chiffré", body: "3 m² × 0,3 mm × 1,10 = 0,99 L", points: ["3 m² × 2 mm × 1,10 = 6,60 L"] },
      { title: "Contrôle sur place", body: "Une chute de 0,25 m² a absorbé 100 mL de primaire, soit 0,40 L/m². Pour 3 m² avec 10 % de marge, corrigez la commande à 1,32 L." },
      { title: "Faut-il revoir l’achat du primaire ?", body: "Avec des pots de 1 L, l’essai fait passer la commande de un à deux pots. La quantité de finition reste identique. Relevez séparément les lots et délais de chaque produit." }
    ]
  },

  "how-to-prevent-epoxy-leaks": {
    pageType: "guide",
    category: "guide",
    title: "Comment Éviter les Fuites de Coffrage en Résine Époxy",
    h1: "Éviter les Fuites de Résine Époxy Avant de Couler",
    description: "Quels raccords vérifier avant fermeture ? · Photographiez les raccords du fond, les angles et les fixations qui seront masqués.",
    intro: "Distinguez fuite et déformation. Le tableau donne le volume supplémentaire si le fond de 180 × 60 cm fléchit de 0,5 à 2 mm en moyenne.",
    primaryKeyword: "eviter fuites coffrage resine epoxy",
    supportingKeywords: ["etancheite coffrage table riviere", "moule melamine resine epoxy", "silicone coffrage resine"],
    searchAliases: ["eviter fuite moule resine", "etancheifier coffrage epoxy"],
    answerHeading: "Comment rendre un coffrage parfaitement étanche à la résine ?",
    answer: "Pour un coffrage de 180 × 60 cm, contrôlez aussi les quatre joints verticaux de 5 cm. Marquez les raccords vérifiés. Testez la compatibilité du mastic et du démoulant sur une chute puis corrigez tout jeu avant le mélange.",
    comparisonColumn: "Écart moyen",
    sections: [
      { title: "Exemple chiffré", body: "2 × (180 + 60) = 480 cm", points: ["480 + 4 × 5 = 500 cm"] },
      { title: "Contrôle sur place", body: "Contrôlez le niveau sur les appuis définitifs. Sur 1,08 m², un millimètre moyen supplémentaire absorbe 1,08 L. Une baisse apparente du niveau peut traduire une flexion du fond." },
      { title: "Quels raccords vérifier avant fermeture ?", body: "Photographiez les raccords du fond, les angles et les fixations qui seront masqués. Vérifiez la continuité du cordon et le délai de prise du mastic. En cas de doute, testez d’abord un assemblage identique en miniature." }
    ]
  },

  "how-to-calculate-epoxy-pour": {
    pageType: "guide",
    category: "guide",
    title: "Comment Calculer la Quantité de Résine Époxy : Formules en cm, m² et kg",
    h1: "Comment Calculer la Quantité de Résine Époxy Étape par Étape",
    description: "Maîtrisez les trois formules simples pour calculer votre résine époxy en mL, litres et kg pour sols, tables, cylindres et moules.",
    intro: "Retenez ces trois calculs de base pour vérifier rapidement vos besoins en matière avant de commander.",
    primaryKeyword: "comment calculer resine epoxy",
    supportingKeywords: ["comment calculer quantite resine epoxy", "formule calcul resine epoxy", "calcul volume resine epoxy"],
    searchAliases: ["formule quantite resine epoxy", "calculer volume resine"],
    answerHeading: "Quelles sont les formules simples pour calculer la résine époxy ?",
    answer: "1) Surface : Aire (m²) × Épaisseur (mm) = Litres. 2) Moule rectangulaire : Longueur × Largeur × Hauteur (en cm) = mL (divisez par 1 000 pour des Litres). 3) Poids en kg : Litres × Densité (~1,10 kg/L). Ajoutez 8 à 12 % de marge.",
    comparisonColumn: "Épaisseur",
    sections: [
      { title: "Exemple chiffré", body: "Les deux calculs doivent coïncider. Un facteur dix signale souvent que les 5 mm ont été saisis sans conversion en 0,5 cm. Pour acheter au poids, multipliez les litres par la masse volumique du mélange et ajoutez la marge une seule fois.", points: ["80 × 40 × 0,5 cm³ = 1 600 mL", "0,8 × 0,4 m² × 5 mm = 1,60 L"] },
      { title: "Exemple rapide", body: "Un plan de travail de 2,5 m² en 2 mm demande 2,5 × 2 = 5,0 L nets. Avec 10 % de marge : 5,5 L, soit environ 6,05 kg de mélange A+B à 1,10 kg/L." }
    ],
    faq: [
      { q: "1 cm³ correspond-il toujours à 1 mL ?", a: "Oui, 1 cm³ = 1 mL et 1 000 cm³ = 1 litre exact." }
    ]
  },

  "epoxy-kit-size-guide": {
    pageType: "guide",
    category: "guide",
    title: "Kit Résine Époxy : Guide des Formats (1 kg, 5 kg, 10 kg et 20 kg)",
    h1: "Guide des Formats de Kits de Résine Époxy",
    description: "Le prix au kilo suffit-il ? · Si 10 kg coûtent 300 € et 20 kg coûtent 480 €, le tarif passe de 30 à 24 €/kg.",
    intro: "Comparez la commande de kits de 5 kg pour 8 L utiles avec 10 % de marge. À volume égal, la masse volumique change le nombre de kits.",
    primaryKeyword: "kit resine epoxy",
    supportingKeywords: ["kit resine epoxy debutant", "resine epoxy transparente 20 kg", "quel format kit resine choisir"],
    searchAliases: ["formats kit resine epoxy", "choisir kit resine epoxy"],
    answerHeading: "Quel format de kit choisir selon la taille du projet ?",
    answer: "Comparez le prix de dix kits de 1 kg, deux de 5 kg et un de 10 kg. Vérifiez le poids net A+B. Contrôlez si le fractionnement est autorisé et combien de temps chaque composant se conserve après ouverture.",
    comparisonColumn: "Masse volumique",
    sections: [
      { title: "Exemple chiffré", body: "8 L × 1,10 kg/L × 1,10 = 9,68 kg", points: ["2 × 5 kg → +0,32 kg · 1 × 20 kg → +10,32 kg"] },
      { title: "Contrôle sur place", body: "À 1,20 kg/L, la commande passe à 10,56 kg. Comparez deux kits de 5 kg complétés par 1 kg à trois kits de 5 kg." },
      { title: "Le prix au kilo suffit-il ?", body: "Si 10 kg coûtent 300 € et 20 kg coûtent 480 €, le tarif passe de 30 à 24 €/kg. Pour un seul projet de 9,68 kg, le petit format économise pourtant 180 €." }
    ]
  },

  // --- 8 Hub, Info & Legal Pages ---
  guides: {
    pageType: "info",
    category: "info",
    title: "Guides Résine Époxy : Sols, Dosage A+B, Épaisseur et Temps de Séchage",
    h1: "Guides Pratiques Résine Époxy",
    description: "Tous les guides techniques Epoxy Planner en français : pose au sol, tableau de dosage, temps de séchage, épaisseurs, moules et budgets en euros.",
    intro: "Retrouvez l’ensemble de nos guides pratiques en unités métriques (m², mm, L, kg) pour réussir vos sols, tables bois, plans de travail et moulages.",
    primaryKeyword: "guides resine epoxy",
    supportingKeywords: ["resine epoxy debutant", "tutoriels resine epoxy", "conseils resine epoxy"],
    searchAliases: ["guides epoxy", "manuel resine epoxy"],
    cardSummaries: {
      "how-to-epoxy-a-garage-floor": "Préparation du béton, primaire, pose au rouleau ou raclette et séchage.",
      "how-to-measure-a-river-table-for-epoxy": "Mesurez une rivière à bords naturels par sections sans erreur de volume.",
      "epoxy-mixing-ratio-guide": "Tableau de dosage 1:1, 2:1 et 3:1 en poids vs volume avec calculateur.",
      "epoxy-resin-calculators-by-brand": "Densités (kg/L), formats et fiches techniques TDS de référence.",
      "polyaspartic-vs-epoxy": "Tenue aux UV, rapidité de séchage et prix comparés au m².",
      "epoxy-floor-pros-and-cons": "Durée de vie réelle, rayures et entretien d’un sol époxy.",
      "basement-epoxy-floor-cost": "Budget au m² en sous-sol et test simple d’humidité sur dalle.",
      "epoxy-floor-thickness": "Épaisseur en mm : peinture roulée, autolissant ou mortier.",
      "seal-coat-vs-flood-coat": "Rôle de la couche d’imprégnation avant le glaçage final.",
      "epoxy-coverage-chart": "Combien de m² couvrent 1 L et 1 kg entre 0,3 mm et 3 mm.",
      "how-to-calculate-epoxy-pour": "Les trois formules de calcul en cm, m², litres et kg.",
      "epoxy-waste-factor-guide": "Quelle marge de perte ajouter selon votre support.",
      "epoxy-kit-size-guide": "Choisir le bon conditionnement entre 1 kg, 5 kg, 10 kg et 20 kg.",
      "epoxy-cost-per-square-foot": "Impact direct de l’épaisseur en mm sur le coût au m².",
      "deep-pour-vs-table-top-epoxy": "Résine d’inclusion profonde vs résine de glaçage fin.",
      "epoxy-pour-depth-guide": "Temps de séchage, durcissement à cœur et épaisseur maximale.",
      "how-to-prevent-epoxy-leaks": "Checklist d’étanchéité de coffrage avant une coulée épaisse.",
      "river-table-epoxy-cost": "Budget matériaux réaliste pour une table bois et résine.",
      "epoxy-countertop-cost": "Coût d’un plan de travail en résine : DIY vs artisan."
    }
  },

  faq: {
    pageType: "info",
    category: "info",
    title: "Questions Fréquentes sur les Calculateurs Résine Époxy (FAQ)",
    h1: "Questions Fréquentes sur la Résine Époxy",
    description: "Réponses directes sur le calcul au m², la conversion 1 kg en litre, le dosage A+B, le temps de séchage et le choix des kits.",
    intro: "Les réponses claires aux questions les plus posées avant de commander ou doser votre résine époxy.",
    primaryKeyword: "faq resine epoxy",
    supportingKeywords: ["questions frequentes resine epoxy", "aide calculateur resine"],
    searchAliases: ["questions resine epoxy"],
    faq: [
      { q: "Quelle surface couvre 1 kg de résine époxy ?", a: "À 1 mm d’épaisseur et densité 1,10 kg/L, 1 kg (~0,91 L) couvre ~0,91 m² net (ou ~0,82 m² avec 10 % de marge). En peinture sol à 0,25 kg/m², 1 kg couvre jusqu’à 4 m² en une couche." },
      { q: "Peut-on mesurer un dosage en poids avec un verre en mL ?", a: "Non : résine et durcisseur n’ont pas la même densité. Un ratio en poids impose une balance." },
      { q: "Combien de temps sèche la résine époxy ?", a: "Distinguez durée de travail, démoulage et durcissement complet. Relevez les délais de la fiche correspondant à la température, à l’épaisseur et au volume du projet." },
      { q: "Pourquoi ajouter 8 à 12 % de marge ?", a: "Pour compenser les pertes dans les pots, le rouleau, les chants et les irrégularités du support." }
    ],
    sections: [
      { title: "Besoin d’un outil précis ?", body: "Utilisez la recherche en haut de page ou choisissez votre catégorie (Sols, Tables, Moules, Volume et dosage)." }
    ]
  },

  methodology: {
    pageType: "info",
    category: "info",
    title: "Méthodologie de Calcul Epoxy Planner : Formules, Densité et Sources",
    h1: "Méthodologie des Calculateurs Epoxy Planner",
    description: "Formules géométriques, conversion masse/volume par densité, arrondi des kits et sources techniques TDS utilisées sur Epoxy Planner.",
    intro: "Chaque outil repose sur des formules géométriques transparentes qui séparent volume brut, marge de perte et arrondi aux bidons complets.",
    primaryKeyword: "methodologie calculateur resine epoxy",
    supportingKeywords: ["formules epoxy planner", "sources techniques tds"],
    searchAliases: ["methodologie epoxy planner"],
    sections: [
      { title: "Vérifier les unités", body: "Contrôlez l’ordre de grandeur avec 1 m² × 1 mm = 1 L. Un gallon américain vaut 3,785411784 L. Pour passer des m² par gallon aux m²/L, divisez le rendement par ce facteur." },
      { title: "Formules de volume et surface", body: "Rectangle = L × l × h (1 cm³ = 1 mL). Cylindre = π × r² × h. Sphère = (4/3) × π × r³. Surface = Aire (m²) × Épaisseur (mm) = Litres. Conversion kg ↔ L = Masse (kg) ÷ Densité (kg/L)." },
      { title: "Arrondi des conditionnements", body: "La marge s’applique une seule fois avant l’arrondi au kit entier ; primaire et finition sont toujours arrondis séparément." }
    ],
    faq: [
      { q: "D’où proviennent les consommations d’exemple ?", a: "De fiches techniques publiques (telles que Sikafloor-264), toujours présentées comme exemples remplaçables par vos données produit." }
    ]
  },

  about: {
    pageType: "info",
    category: "info",
    title: "À Propos d’Epoxy Project Planner",
    h1: "À Propos d’Epoxy Project Planner",
    description: "Découvrez la mission d’Epoxy Planner : des calculateurs gratuits, fiables et transparents en unités métriques pour tous vos projets résine époxy.",
    intro: "Epoxy Project Planner accompagne artisans, menuisiers, créateurs et particuliers dans l’estimation précise des volumes, dosages et budgets de résine époxy.",
    primaryKeyword: "a propos epoxy project planner",
    supportingKeywords: ["qui sommes nous epoxy planner"],
    searchAliases: ["a propos epoxy planner"],
    sections: [
      { title: "Pourquoi deux budgets diffèrent", body: "Le coût au m² estime la consommation. La feuille de sol arrondit primaire et finition au conditionnement entier. Comparez surface, pertes et main-d’œuvre à l’identique. Les prix initiaux sont des exemples modifiables en euros." },
      { title: "Notre approche", body: "Des outils sans boîtes noires, adaptés aux unités métriques (m², mm, L, kg) et aux devis en euros, sans imposer de marque commerciale." }
    ]
  },

  authors: {
    pageType: "info",
    category: "info",
    title: "Équipe Éditoriale, Vérification et Sources TDS — Epoxy Planner",
    h1: "Équipe Éditoriale et Processus de Vérification",
    description: "Comment nous vérifions les formules mathématiques, les tests automatisés et les fiches techniques (TDS) utilisés sur Epoxy Planner.",
    intro: "L’équipe Epoxy Planner prépare les formules et les exemples.",
    primaryKeyword: "auteurs epoxy planner",
    supportingKeywords: ["equipe editoriale epoxy planner", "verification tds"],
    searchAliases: ["equipe epoxy planner"],
    sections: [
      { title: "Responsabilité éditoriale", body: "Les limites d’emploi relèvent du fabricant. Dans le tableau des marques, chaque nom renvoie à la source consultée. Un tiret indique l’absence de valeur vérifiée pour cette base." },
      { title: "Exigence de vérification", body: "Nous contrôlons la séparation poids/volume, les arrondis de kits et les références fabricant avant toute mise en ligne." }
    ]
  },

  contact: {
    pageType: "info",
    category: "info",
    title: "Contact — Epoxy Project Planner",
    h1: "Contact",
    description: "Contactez l’équipe Epoxy Planner pour signaler une correction technique, proposer un outil ou partager une fiche produit.",
    intro: "Une question sur une formule, une suggestion d’outil ou une correction technique à signaler ? Écrivez-nous.",
    primaryKeyword: "contact epoxy planner",
    supportingKeywords: ["contacter epoxy planner", "support epoxy planner"],
    searchAliases: ["email epoxy planner"],
    sections: [
      { title: "Signaler un écart", body: "Indiquez unités, résultat attendu et valeur affichée. Pour un produit, précisez nom complet, pays, révision et page de la fiche. Masquez les noms de clients, adresses et prix confidentiels sur les captures et fichiers.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Nous écrire par e-mail", body: "Contactez-nous à hello@epoxyplanner.com en précisant l’adresse de la page concernée et les valeurs de votre calcul." }
    ]
  },

  privacy: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Politique de Confidentialité — Epoxy Project Planner",
    h1: "Politique de Confidentialité",
    description: "Les calculs se font dans le navigateur. Relisez l’adresse avant de la partager. Toute personne disposant du lien peut lire les dimensions et les réglages qu’il contient.",
    intro: "Les calculs se font dans le navigateur. Relisez l’adresse avant de la partager. Toute personne disposant du lien peut lire les dimensions et les réglages qu’il contient.",
    primaryKeyword: "politique de confidentialite epoxy planner",
    supportingKeywords: ["confidentialite epoxy planner", "cookies rgpd epoxy planner"],
    searchAliases: ["confidentialite epoxy planner"],
    sections: [
      { title: "Données sur cet appareil", body: "Les noms des projets et des zones, les valeurs saisies, les résultats observés et les dates enregistrés dans localStorage restent accessibles aux utilisateurs du même profil. Supprimez les fiches ou effacez les données du site dans le navigateur. Supprimez séparément les fichiers CSV téléchargés." },
      { title: "Adresses et courriels", body: "L’historique peut conserver l’adresse complète. L’hébergeur peut enregistrer l’adresse IP, l’heure, le chemin et les paramètres de l’URL. La partie après # est absente de la requête HTTP mais les scripts de la page peuvent la lire. Nous recevons votre adresse et votre message pour vous répondre. Nous utilisons PVUV.ai pour compter les visites et connaître les pages consultées.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Publicité et préférences", body: "Sur les pages avec Google AdSense, Google et d’autres prestataires peuvent utiliser des cookies, des identifiants d’appareil, l’adresse IP et des pixels de suivi pour diffuser, personnaliser et mesurer les annonces selon les visites antérieures sur ce site et ailleurs. Selon votre région, ouvrez les préférences de confidentialité au bas d’un calculateur pour consulter les prestataires, modifier ou retirer votre consentement. Le centre de préférences publicitaires de Google permet de régler la personnalisation.", links: [
        { label: "Google · Circulation des données", url: "https://policies.google.com/technologies/partner-sites?hl=fr" },
        { label: "Google My Ad Center", url: "https://myadcenter.google.com/" },
        { label: "YourAdChoices", url: "https://optout.aboutads.info/" }
      ] }
    ]
  },

  terms: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Conditions d’Utilisation — Epoxy Project Planner",
    h1: "Conditions d’Utilisation",
    description: "Conditions générales d’utilisation des calculateurs, tableaux de dosage et guides pratiques d’Epoxy Project Planner.",
    intro: "Les résultats d’Epoxy Project Planner sont fournis à titre d’aide à la planification et ne remplacent pas la fiche technique officielle de votre produit.",
    primaryKeyword: "conditions utilisation epoxy planner",
    supportingKeywords: ["mentions legales epoxy planner"],
    searchAliases: ["conditions epoxy planner"],
    sections: [
      { title: "Utilisation du chiffrage", body: "Avant commande, vérifiez devise, taxes, livraison, quantité A+B et prestations incluses. Modifier les prix d’exemple ne crée aucune offre commerciale et ne réserve aucun produit." },
      { title: "Portée des estimations", body: "La consommation réelle dépend de la porosité du support, de la température, du mode d’application et des spécifications exactes de votre résine." },
      { title: "Sécurité et fiches FDS", body: "Respectez impérativement les consignes de ventilation, gants nitrile et protections recommandées sur la fiche de données de sécurité (FDS) du fabricant." }
    ]
  }
};
