import { labels } from "../label-library.mjs";
import { guideTypes } from "./guide-worksheets.mjs";
import { getLocalizedSlug } from "./routes.mjs";

const updated = "2026-12-26";
const source = product => ({label: product, url: labels.find(row=>row.product === product).url});

// Keep each reference bound to its own geometry, temperature and edition.
const cure = {
  en: [
    "When can you demold a pour or walk on a floor?",
    "EcoPoxy reports about 3 days to demold FlowCast and 7–14 days to full cure for its 14 L, 38 mm test casting. The stated working range is 20–25 °C. A 4 L layer may behave differently.",
    "The July 2020 UK sheet for Sikafloor-263 SL N lists the following approximate times after application. Keep foot traffic, vehicle access and the recoat window separate.",
    ["Temperature","Foot traffic","Light traffic","Full cure"], "days"
  ],
  es: [
    "¿Cuándo se puede desmoldar o pisar el suelo?",
    "Para una colada de FlowCast de 14 L y 38 mm, EcoPoxy indica unos 3 días para desmoldar y de 7 a 14 días para el curado completo. El intervalo de trabajo indicado es de 20 a 25 °C. Una capa de 4 L puede tardar otro tiempo.",
    "La ficha británica de Sikafloor-263 SL N de julio de 2020 da estos plazos aproximados tras la aplicación. Distingue el paso a pie, el acceso de vehículos y el intervalo entre capas.",
    ["Temperatura","Paso a pie","Tráfico ligero","Curado total"], "días"
  ],
  "pt-BR": [
    "Quando posso desmoldar ou pisar no piso?",
    "Para uma peça de FlowCast de 14 L e 38 mm, a EcoPoxy indica cerca de 3 dias para desmoldar e de 7 a 14 dias para a cura completa. A faixa de trabalho indicada é de 20 a 25 °C. Uma camada de 4 L pode levar outro tempo.",
    "A ficha britânica do Sikafloor-263 SL N de julho de 2020 traz os prazos aproximados após a aplicação. Confira separadamente a liberação para pedestres, veículos e a próxima demão.",
    ["Temperatura","Pedestres","Tráfego leve","Cura completa"], "dias"
  ],
  fr: [
    "Quand peut-on démouler ou marcher sur le sol ?",
    "Pour une coulée de FlowCast de 14 L sur 38 mm, EcoPoxy prévoit environ 3 jours avant démoulage et 7 à 14 jours pour le durcissement complet. La plage de travail indiquée est de 20 à 25 °C. Une couche de 4 L peut suivre un autre rythme.",
    "La fiche britannique du Sikafloor-263 SL N de juillet 2020 donne les délais indicatifs ci-dessous après application. Distinguez le passage à pied, les véhicules et le délai de recouvrement.",
    ["Température","Piétons","Trafic léger","Durcissement complet"], "jours"
  ],
  de: [
    "Wann kann man entformen oder den Boden betreten?",
    "Bei einem FlowCast-Guss mit 14 L und 38 mm nennt EcoPoxy etwa 3 Tage bis zum Entformen und 7 bis 14 Tage bis zur vollständigen Aushärtung. Der angegebene Arbeitsbereich liegt bei 20 bis 25 °C. Für eine 4-L-Schicht können andere Zeiten gelten.",
    "Das britische Datenblatt für Sikafloor-263 SL N vom Juli 2020 nennt folgende Richtwerte nach dem Auftrag. Prüfen Sie Begehbarkeit, Befahrbarkeit und das Zeitfenster zum Überarbeiten getrennt.",
    ["Temperatur","Begehbar","Leichter Verkehr","Voll ausgehärtet"], "Tage"
  ],
  it: [
    "Quando si può sformare o camminare sul pavimento?",
    "Per una colata di FlowCast da 14 L e 38 mm EcoPoxy indica circa 3 giorni per la sformatura e da 7 a 14 giorni per l’indurimento completo. L’intervallo di lavoro indicato è di 20–25 °C. Uno strato da 4 L può richiedere tempi diversi.",
    "La scheda britannica di Sikafloor-263 SL N di luglio 2020 indica questi tempi approssimativi dopo la posa. Distingui il passaggio a piedi, l’accesso dei veicoli e la finestra di ricopertura.",
    ["Temperatura","Pedonabilità","Traffico leggero","Indurimento completo"], "giorni"
  ]
};

const garageSteps = {
  es: [
    "Del hormigón al primer tránsito",
    "Antes de empezar, lee las fichas técnica y de seguridad del sistema completo. Anota el método y el resultado del ensayo de humedad. Si quedan contaminantes o el soporte supera el límite del producto, detén la aplicación.",
    "1. Identifica grietas, zonas débiles y juntas. Sigue el método de preparación y reparación del fabricante, retira el polvo y confirma el perfil exigido antes de imprimar.",
    "2. Marca las franjas y registra hora, temperatura y lote. Mezcla A y B en la proporción indicada. Ajusta el tamaño de cada tanda al tiempo de uso de la mezcla y al método de aplicación.",
    "3. Comprueba la continuidad de la imprimación. Registra el consumo de la primera franja y la hora de fin. Verifica el intervalo mínimo y máximo antes de cada capa.",
    "4. Decide cuándo reabrir según el uso. Para Sikafloor-263 SL N a 20 °C, la ficha británica indica unas 24 h para peatones, 4 días para tráfico ligero y 7 días para curado total. Confirma cuándo puedes aparcar con la ficha de tu sistema."
  ],
  "pt-BR": [
    "Do concreto à liberação do piso",
    "Leia as fichas técnica e de segurança do sistema completo. Anote o método e o resultado do ensaio de umidade. Interrompa a aplicação se houver contaminação ou se a umidade exceder o limite do produto.",
    "1. Mapeie trincas, pontos fracos e juntas. Siga o preparo e o reparo especificados, remova o pó e confira o perfil exigido antes de aplicar o primer.",
    "2. Marque as faixas e registre horário, temperatura e lote. Misture A e B na proporção indicada. Dimensione cada mistura conforme o tempo de uso e o método de aplicação.",
    "3. Confira a continuidade do primer. Registre o consumo da primeira faixa e a hora de término. Respeite os intervalos mínimo e máximo antes de cada demão.",
    "4. Libere o piso conforme o uso. A ficha britânica do Sikafloor-263 SL N a 20 °C indica cerca de 24 h para pedestres, 4 dias para tráfego leve e 7 dias para cura completa. Confira quando estacionar na ficha do seu sistema."
  ],
  fr: [
    "Du béton à la remise en service",
    "Lisez les fiches techniques et de sécurité du système complet. Notez la méthode et le résultat du contrôle d’humidité. Suspendez la pose si le support est contaminé ou si la limite du produit est dépassée.",
    "1. Repérez fissures, zones fragiles et joints. Suivez le procédé de préparation et de réparation prescrit, aspirez la poussière et vérifiez le profil requis avant le primaire.",
    "2. Délimitez les bandes et relevez heure, température et lot. Respectez le dosage A+B. Adaptez chaque gâchée à la durée pratique d’utilisation et au mode de pose.",
    "3. Vérifiez la continuité du primaire. Relevez la consommation de la première bande et l’heure de fin. Vérifiez les délais minimal et maximal avant chaque couche.",
    "4. Planifiez la réouverture selon le trafic. À 20 °C, la fiche britannique du Sikafloor-263 SL N indique environ 24 h pour les piétons, 4 jours pour le trafic léger et 7 jours pour le durcissement complet. Vérifiez le délai de stationnement propre à votre système."
  ],
  de: [
    "Vom Beton bis zur Freigabe",
    "Lesen Sie die Produkt- und Sicherheitsdatenblätter des kompletten Systems. Notieren Sie Messverfahren und Restfeuchte. Bei Verunreinigungen oder überschrittenem Grenzwert die Beschichtung zurückstellen.",
    "1. Risse, Schwachstellen und Fugen markieren. Vorbereitung und Reparatur nach Herstellervorgabe ausführen, Staub entfernen und vor der Grundierung das geforderte Oberflächenprofil prüfen.",
    "2. Bahnen markieren und Uhrzeit, Temperatur und Charge festhalten. A und B nach Vorgabe dosieren. Ansatzgröße an Topfzeit und Auftragstechnik anpassen.",
    "3. Grundierung auf Fehlstellen prüfen. Verbrauch der ersten Bahn und Endzeit notieren. Vor jeder weiteren Schicht das minimale und maximale Überarbeitungsintervall prüfen.",
    "4. Freigabe nach Nutzung planen. Für Sikafloor-263 SL N bei 20 °C nennt das britische Datenblatt etwa 24 Stunden bis zur Begehbarkeit, 4 Tage für leichten Verkehr und 7 Tage für die volle Aushärtung. Die Freigabe zum Parken beim Systemanbieter prüfen."
  ],
  it: [
    "Dal calcestruzzo alla riapertura",
    "Leggi le schede tecniche e di sicurezza del sistema completo. Annota metodo e risultato della prova di umidità. Sospendi la posa se il supporto è contaminato o supera il limite del prodotto.",
    "1. Individua crepe, punti deboli e giunti. Segui le prescrizioni di preparazione e ripristino, aspira la polvere e verifica il profilo richiesto prima del primer.",
    "2. Delimita le fasce e annota ora, temperatura e lotto. Dosa A e B secondo la scheda. Adegua la quantità di ogni miscela al tempo di utilizzo e al metodo di posa.",
    "3. Verifica la continuità del primer. Registra consumo e ora di fine della prima fascia. Controlla gli intervalli minimo e massimo di ricopertura prima di ogni mano.",
    "4. Programma la riapertura in base al traffico. A 20 °C la scheda britannica di Sikafloor-263 SL N indica circa 24 ore per i pedoni, 4 giorni per il traffico leggero e 7 giorni per l’indurimento completo. Verifica quando parcheggiare sulla scheda del tuo sistema."
  ]
};

const editorial = {
  en: ["Reproduce a purchase decision", "Illustrative numbers are editable. Product figures are tied to the named sheet and region. To check rounding, enter 5 kg, 1.10 kg/L, 2 mm, 10% and 4 m². The job needs 8.8 L, or 9.68 kg. Two kits leave 0.32 kg. Increasing the area to 4.2 m² raises demand to 10.164 kg and requires a third kit.", "Run the example", "Product sources", "Report a discrepancy"],
  es: ["Cómo comprobar una compra", "Los ejemplos son editables. Los datos publicados corresponden al producto y país de cada ficha. Prueba 5 kg, 1,10 kg/L, 2 mm, 10 % y 4 m². Necesitas 8,8 L, o 9,68 kg. Con dos kits sobran 0,32 kg. Al pasar a 4,2 m² necesitas 10,164 kg y un tercer kit.", "Probar el ejemplo", "Fichas de producto", "Comunicar un error"],
  "pt-BR": ["Como conferir uma compra", "Os exemplos são editáveis. Os dados publicados correspondem ao produto e ao país da ficha. Teste 5 kg, 1,10 kg/L, 2 mm, 10% e 4 m². São necessários 8,8 L ou 9,68 kg. Com dois kits sobram 0,32 kg. Com 4,2 m² são 10,164 kg e entra um terceiro kit.", "Testar o exemplo", "Fichas de produtos", "Comunicar um erro"],
  fr: ["Vérifier une commande", "Les exemples sont modifiables. Les données publiées concernent le produit et le pays de la fiche. Essayez 5 kg, 1,10 kg/L, 2 mm, 10 % et 4 m². Il faut 8,8 L, soit 9,68 kg. Deux kits laissent 0,32 kg. À 4,2 m², le besoin atteint 10,164 kg et impose un troisième kit.", "Essayer cet exemple", "Fiches des produits", "Signaler une erreur"],
  de: ["Eine Bestellung nachrechnen", "Die Beispiele lassen sich ändern. Produktwerte gelten für das genannte Datenblatt und Land. Testen Sie 5 kg, 1,10 kg/L, 2 mm, 10 % und 4 m². Der Bedarf beträgt 8,8 L oder 9,68 kg. Bei zwei Gebinden bleiben 0,32 kg übrig. Bei 4,2 m² steigt der Bedarf auf 10,164 kg und ein drittes Gebinde wird nötig.", "Beispiel nachrechnen", "Produktdatenblätter", "Fehler melden"],
  it: ["Verificare un acquisto", "Gli esempi sono modificabili. I dati pubblicati si riferiscono al prodotto e al paese della scheda. Prova 5 kg, 1,10 kg/L, 2 mm, 10% e 4 m². Servono 8,8 L, cioè 9,68 kg. Con due kit avanzano 0,32 kg. A 4,2 m² servono 10,164 kg e un terzo kit.", "Prova l’esempio", "Schede dei prodotti", "Segnala un errore"]
};

export function enrichGuide(page) {
  const key = page.canonicalKey ?? page.slug;
  const locale = page.locale || "en";
  if (!guideTypes[key] && key !== "authors" && key !== "garage-floor-epoxy-calculator" && key !== "") return page;
  if (key === "garage-floor-epoxy-calculator" && locale !== "en") return page;
  const result = {...page, lastmod:updated, reviewedOn:updated};
  const sections = [...(page.sections || [])];
  if (key === "epoxy-pour-depth-guide") {
    const [title, casting, floor, headers, days] = cure[locale];
    const table = { headers, rows: [[10,72,6,10],[20,24,4,7],[30,18,2,5]].map(([temp,hours,light,full]) =>
      [temp + " °C", hours + " h", light + " " + days, full + " " + days]) };
    if (locale === "en") {
      sections.push({id:"cure-times", title, body:casting, points:[floor], table,
        links:[source("EcoPoxy FlowCast"), source("Sikafloor-263 SL N")]});
    } else {
      result.answer = casting;
      result.description = casting.split(". ")[0] + ".";
      sections[0] = {...sections[0], body: page.answer, points:[sections[0].body,...sections[0].points]};
      sections.push({id:"cure-times", title, body:floor, table, links:[source("Sikafloor-263 SL N")]});
    }
  }
  if (key === "how-to-epoxy-a-garage-floor" && garageSteps[locale]) {
    const [title, body, ...points] = garageSteps[locale];
    sections.push({id:"floor-steps", title, body, points, links:[source("Sikafloor-263 SL N")]});
  }
  if (key === "authors") {
    const [title,body,example,library,contact] = editorial[locale];
    const link = (target,label,hash="")=>({label,href:"/"+getLocalizedSlug(target,locale)+"/"+hash});
    sections.push({ id:"check-kit", title, body, actions:[
      link("epoxy-coverage-chart",example,"#worksheet"),
      link("epoxy-resin-calculators-by-brand",library,"#label-library"),
      link("contact",contact)
    ] });
  }
  if (key === "garage-floor-epoxy-calculator") {
    sections.push({
      id:"advertised-price", title:"What does a $999 garage offer cover?",
      body:"Suppose an advertised package covers 250 ft², with extra floor area at $5 per ft². For a 20 × 20 ft garage, the extra 150 ft² adds $750. The bill reaches $1,749 before repairs. Ask the installer to mark the included area on a sketch and confirm whether the apron, stem walls and steps count toward the cap.",
      table:{headers:["Illustrative bid","Calculation","Total"], rows:[
        ["Package at 400 ft²","$999 + 150 × $5","$1,749"],
        ["Add grinding and cracks","$1,749 + $350 + $125","$2,224"],
        ["Competing all-in quote","400 × $5.50","$2,200"]
      ]},
      points:["The package can absorb $451 in extras before it ties the all-in bid. Here the extras total $475, so the second bid saves $24. Use $2,200 for A, $1,749 for B and $475 for missing work in the comparison above.",
        "These sample prices illustrate how a floor area cap changes a quote. Ask for both totals in writing with the same preparation, finish, taxes and warranty."],
      actions:[{href:"#project-check",label:"Load this comparison", checkValues:[400,2200,1749,475]}]
    });
  }
  return {...result,sections};
}
