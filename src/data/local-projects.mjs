import { molds, floorProjects, priceProjects } from "./local-content.mjs";
import { europeanUI } from "./european-ui.mjs";
import { floorText } from "../assets/project-math.js";

export const markets = {
  "pt-BR": { root:"pt-br", volume:"pt-br", coverage:"pt-br/consumo-resina-epoxi-por-m2", floor:"pt-br/calculadora-piso-epoxi", price:"pt-br/preco-piso-epoxi-m2",
    volumeName:"Volume de resina", coverageName:"Consumo por m²", floorName:"Calculadora de piso", priceName:"Preço por m²" },
  es: { root:"es", volume:"es", coverage:"es/consumo-resina-epoxi-por-m2", floor:"es/calculadora-suelo-epoxi", price:"es/precio-suelo-epoxi-m2",
    volumeName:"Volumen de resina", coverageName:"Consumo por m²", floorName:"Calculadora de suelo", priceName:"Precio por m²" },
  fr: { root:"fr", volume:"fr", coverage:"fr/quantite-resine-epoxy-par-m2", floor:"fr/calculateur-sol-epoxy", price:"fr/prix-resine-epoxy-m2",
    volumeName:"Volume de résine", coverageName:"Quantité par m²", floorName:"Calculateur de sol", priceName:"Prix au m²" },
  de: { root:"de", volume:"de", coverage:"de/epoxidharz-verbrauch-pro-m2", floor:"de/epoxidboden-rechner", price:"de/epoxidharz-kosten-pro-m2",
    volumeName:"Harzvolumen", coverageName:"Verbrauch pro m²", floorName:"Epoxidboden-Rechner", priceName:"Kosten pro m²" },
  it: { root:"it", volume:"it", coverage:"it/consumo-resina-epossidica-m2", floor:"it/calcolatore-pavimento-epossidico", price:"it/prezzo-pavimento-resina-epossidica-m2",
    volumeName:"Volume di resina", coverageName:"Consumo al m²", floorName:"Calcolo pavimento", priceName:"Prezzo al m²" }
};
export const families = {volume:"epoxy-calculator",coverage:"epoxy-coverage-calculator",floor:"epoxy-floor-coverage-calculator",price:"epoxy-flooring-cost-calculator"};
export function marketLinks(locale, except) {
  const m=markets[locale];
  return Object.keys(families).filter(key=>m[key] && m[key]!==except).map(key=>({label:m[key+"Name"],slug:m[key]}));
}
const privacy = {
  de: {
    allRightsReserved:"Alle Rechte vorbehalten.", privacy:"Datenschutz (EN)",terms:"Nutzungsbedingungen (EN)",privacyChoices:"Datenschutzoptionen",
    privacyModalClose:"Schließen",privacyModalEyebrow:"Datenschutz",privacyModalTitle:"Anzeigen und Datenschutz",
    privacyModalIntro:"Hier können Sie Ihre Einwilligung für Werbung ändern, sofern diese Option in Ihrer Region verfügbar ist.",
    privacyModalChange:"Einwilligung ändern",privacyModalAdsSettings:"Google-Werbeeinstellungen",privacyModalPolicy:"Datenschutz (EN)",
    privacyModalDisclosure:"Die verfügbaren Einstellungen hängen von Ihrer Region und den eingebundenen Diensten ab."
  },
  it: {
    allRightsReserved:"Tutti i diritti riservati.",privacy:"Privacy (EN)",terms:"Condizioni (EN)",privacyChoices:"Scelte sulla privacy",
    privacyModalClose:"Chiudi",privacyModalEyebrow:"Privacy",privacyModalTitle:"Privacy degli annunci",
    privacyModalIntro:"Qui puoi modificare il consenso agli annunci se questa opzione è disponibile nella tua area.",
    privacyModalChange:"Modifica consenso",privacyModalAdsSettings:"Impostazioni annunci Google",privacyModalPolicy:"Privacy (EN)",
    privacyModalDisclosure:"Le opzioni disponibili dipendono dalla tua area e dai servizi utilizzati."
  }
};
const resin = {
  "pt-BR": {
    title:"Calculadora de resina epóxi para moldes e peças em ml e litros",
    h1:"Calculadora de resina epóxi",
    description:"Calcule o volume de moldes retangulares, redondos, cúbicos ou esféricos. Informe a quantidade de peças, separe A e B e compare kits em reais.",
    intro:"Meça o interior de um molde e indique quantas peças iguais vai fazer. Veja o volume de mistura, a reserva para perdas e o custo dos kits em reais.",
    heading:"Medidas do molde", answerHeading:"Exemplo com seis porta-copos",
    answer:"Uma cavidade circular de 10 cm de diâmetro e 0,5 cm de altura tem 39,27 mL. Para seis peças são 235,62 mL. Com 8% de sobra, planeje 254,47 mL de mistura. Um kit com rendimento de 250 mL fica curto por cerca de 4,47 mL.",
    sections:[
      {title:"Como calcular o volume de resina",body:"No retângulo, multiplique comprimento, largura e altura. Para um cilindro, use π × (diâmetro ÷ 2)² × altura. Com medidas em cm o resultado é em mL. Divida por 1.000 para obter litros."},
      {title:"Quando usar a calculadora por m²",body:"Para um tampo com espessura uniforme, use a área e a espessura da camada. Se a ficha informar consumo em kg/m², use a ferramenta de consumo em vez de tratar kg como litros."},
      {title:"Como comprar para uma série",body:"Some as peças antes de arredondar os kits. Se a madeira ou outra peça ocupar parte do molde, desconte esse volume antes de calcular a margem."}
    ],
    faq:[{q:"Posso dividir a mistura em duas partes iguais?",a:"Só se a ficha indicar 1:1 na mesma unidade. Para 300 mL na proporção 2:1 por volume são 200 mL de A e 100 mL de B. Uma proporção em massa requer os dados do fabricante."}],
    how:"Como medir a peça",tip:"Use a altura da resina, não a altura externa do molde.",error:"Não multiplique o resultado pelo número de peças outra vez.",
    form:{"Round / Cylinder":"Redondo / cilindro",Sphere:"Esfera",Cube:"Cubo","Side length":"Aresta","Depth / height":"Profundidade / altura"},
    note:"O preço em reais por litro é ilustrativo. Use o rendimento misturado do seu kit e o valor da loja.",result:"Mistura com reserva",faqHeading:"Dúvidas sobre moldes"
  },
  es: {
    title:"Calculadora de resina epoxi para moldes y figuras en ml y litros",
    h1:"Calculadora de resina epoxi",
    description:"Calcula la cantidad de resina epóxica para moldes, cilindros, esferas y cubos. Compara el volumen de varias piezas, la mezcla A+B y el precio de los kits.",
    intro:"Elige la forma, introduce las medidas interiores y el número de piezas. El resultado incluye ambos componentes y el margen que elijas.",
    heading:"Dimensiones de la pieza",answerHeading:"Ejemplo con una bandeja rectangular",
    answer:"Una bandeja de 30 × 20 cm con 0,8 cm de relleno necesita 480 ml. Con un 8% de margen son 518,4 ml. Para dos bandejas, el pedido sube a 1.036,8 ml y un kit de un litro ya no basta.",
    sections:[
      {title:"Cómo calcular la cantidad de resina epóxica",body:"Multiplica largo × ancho × profundidad en centímetros. El resultado en cm³ equivale a mililitros. Para un cilindro utiliza π × radio² × altura. En el formulario se introduce el diámetro completo."},
      {title:"¿Una pieza o una superficie?",body:"Una esfera de 6 cm de diámetro ocupa unos 113,1 ml. Un revestimiento se calcula de otra forma. Si tienes una superficie en m² y un espesor en mm o una ficha en kg/m², utiliza el cálculo de consumo por superficie."},
      {title:"Comparar envases en euros",body:"Comprueba si la etiqueta indica litros de mezcla o solo de resina A. Para comparar dos kits, divide el precio por los litros combinados y revisa también el coste de comprar envases completos."}
    ],
    faq:[{q:"¿Cuánta resina y cuánto endurecedor necesito?",a:"Si el fabricante especifica 2:1 por volumen, para 300 ml de mezcla se necesitan 200 ml de A y 100 ml de B. Una proporción en gramos no se puede aplicar directamente a mililitros."}],
    how:"Cómo medir el molde",tip:"Mide la profundidad de llenado. Descuenta las inclusiones que ocupen espacio.",error:"No vuelvas a aplicar el margen al comparar los kits.",
    form:{"Round / Cylinder":"Redondo / cilindro",Sphere:"Esfera",Cube:"Cubo","Side length":"Arista","Depth / height":"Profundidad / altura"},
    note:"El precio por litro en euros es un ejemplo. Sustitúyelo por el precio real de la mezcla.",result:"Mezcla con margen",faqHeading:"Preguntas sobre moldes"
  }
};

export const productSheets = {
  de:{label:"Sika Deutschland · Sikafloor-264 Plus (PDF, S. 2–3)",url:"https://deu.sika.com/dam/dms/deaddconst01/b/sikafloor-264-plus.pdf"},
  it:{label:"Sika Italia · Sikafloor-264 (PDF, pp. 2–3)",url:"https://ita.sika.com/dms/getdocument.get/7d2dc595-82e7-47df-b1e4-0dfe236b7c95/sikafloor_-264.pdf"}
};
const coverage = {
  de:{
    title:"Epoxidharz Verbrauch pro m² berechnen – kg, Liter und Fläche",h1:"Epoxidharz-Verbrauch pro m²",
    description:"Berechne, wie viel Epoxidharz du pro m² brauchst oder wie weit 1 kg reicht. Nutze Schichtdicke, Dichte oder Verbrauch aus dem Datenblatt und vergleiche Gebinde.",
    intro:"Wie viel Boden lässt sich mit einem Gebinde beschichten? Gib die vorhandene Menge ein oder berechne aus Fläche und Schichtdicke, wie viel Harz und Härter du zusammen brauchst.",
    heading:"Bedarf oder Reichweite berechnen",answerHeading:"Wie weit reicht 1 kg Epoxidharz?",
    answer:"Bei einer angenommenen Mischdichte von 1,10 kg/L ergeben 1 kg rund 0,909 L. Bei 1 mm Nassschicht reicht das für 0,909 m². Mit 10 % Zuschlag bleiben rund 0,826 m². Die tatsächliche Dichte steht im Datenblatt.",
    sections:[
      {title:"36 m² mit Sikafloor-264 Plus",body:"Für die Basisschicht des Systems MultiDur ES-10 nennt Sika 0,25–0,30 kg/m² je Schicht und etwa 1,48 kg/L für die Mischung. Im Beispiel ergeben 36 m² × 0,28 kg/m² × 2 Schichten × 1,10 einschließlich Zuschlag 22,176 kg oder rund 14,98 L. Die Grundierung kommt separat dazu. Der Preis ist frei gewählt.",links:[productSheets.de]},
      {title:"Verbrauch für einen Kellerboden",body:"Beispiel für 18 m² und zwei Anstriche mit jeweils 0,25 kg/m². Der rechnerische Bedarf beträgt 9 kg, mit 10 % Zuschlag 9,9 kg. Zwei Gebinde à 5 kg reichen. Die Grundierung wird getrennt kalkuliert."},
      {title:"Angaben im Datenblatt richtig einsetzen",body:"Steht der Verbrauch in kg/m² je Schicht auf dem Etikett, rechne direkt mit diesem Wert. Für die Fläche aus einem Vorrat in kg ist dann keine Dichte nötig. Die Nassschichtdicke ist nur eine Alternative zur Verbrauchsangabe."}
    ],
    faq:[{q:"Wie viel Fläche schaffe ich mit 5 Litern?",a:"Bei 0,5 mm sind es theoretisch 10 m² pro Schicht. Für zwei Schichten mit 10 % Zuschlag ergeben sich 5 ÷ 0,5 ÷ 2 ÷ 1,10 = 4,55 m²."}],
    how:"Rechenweg",tip:"1 m² × 1 mm Nassschicht entspricht 1 L Mischung.",error:"Trockenschichtdicke und Nassschichtdicke nicht verwechseln.",
    note:"Alle Vorgaben sind Beispiele. Für den Materialpreis pro m² den Preis der Mischung pro Liter eingeben.",result:"Benötigte Mischung",faqHeading:"Fragen zur Reichweite",
    headers:["Nassschicht","Liter pro m²","Fläche mit 1 kg"],caption:"Eine Schicht bei angenommener Dichte 1,10 kg/L, ohne Zuschläge."
  },
  it:{
    title:"Consumo di resina epossidica al m² – calcolo in kg e litri",h1:"Consumo di resina epossidica al m²",
    description:"Calcola quanti kg di resina servono per metro quadrato e quanti m² puoi coprire con la miscela disponibile. Confronta spessore, resa e costo dei kit.",
    intro:"Parti dalla superficie da rivestire o dai kg e litri che hai già. Puoi usare lo spessore umido oppure la resa per mano indicata nella scheda tecnica.",
    heading:"Calcola consumo e resa",answerHeading:"Quanti kg di resina servono per m²?",
    answer:"Per uno strato umido da 1 mm su 1 m² serve 1 L di miscela. Se la densità dichiarata è 1,10 kg/L, il consumo è 1,10 kg/m². Con una confezione da 5 kg copri 4,55 m² prima delle perdite, oppure 4,13 m² con il 10% di margine.",
    sections:[
      {title:"36 m² a rullo con Sikafloor-264",body:"Per il rivestimento a rullo Sika indica 0,25–0,30 kg/m² e una densità della miscela di circa 1,40 kg/L. Con due mani da 0,28 kg/m² e il 10% di margine il calcolo è 36 × 0,28 × 2 × 1,10 = 22,176 kg, pari a 15,84 L. Il primer è escluso. Il prezzo è ipotetico. Per un autolivellante usa il consumo specifico per mm.",links:[productSheets.it]},
      {title:"Esempio per un piano da 2,4 m²",body:"Con 2 mm di spessore servono 4,8 L. Con un margine del 10% diventano 5,28 L. A una densità ipotetica di 1,10 kg/L il peso è 5,81 kg. Un kit da 5 kg non è sufficiente."},
      {title:"Come leggere la resa della confezione",body:"Se l’etichetta riporta 0,25 kg/m² per mano, una confezione da 5 kg basta per 20 m² con una mano o 10 m² con due mani, senza margine. In questo caso non devi convertire i kg in litri."}
    ],
    faq:[{q:"Posso ricavare il costo della posa dal prezzo al litro?",a:"Il prezzo al litro copre solo il materiale. Il preventivo di posa deve indicare anche la preparazione del fondo e la manodopera. Non sommare due volte le voci già comprese."}],
    how:"Come misurare",tip:"Usa la densità della miscela A+B, non quella del solo componente A.",error:"Non applicare lo spessore e la resa della scheda tecnica nella stessa formula.",
    note:"I prezzi sono esempi in euro per litro di miscela. Inserisci il tuo prezzo per stimare il solo materiale.",result:"Miscela necessaria",faqHeading:"Domande sulla resa",
    headers:["Spessore umido","Litri per m²","Superficie con 1 kg"],caption:"Una mano con densità ipotetica di 1,10 kg/L, senza margini."
  }
};
const floors = {
  "pt-BR":{
    title:"Calculadora de piso epóxi – kits, mão de obra e preço por m²",h1:"Calculadora de piso epóxi",
    description:"Monte o orçamento de piso epóxi em reais. Calcule kits de fundo e acabamento separadamente, inclua preparo e mão de obra e veja o custo por metro quadrado.",
    intro:"Informe o consumo de cada camada e o peso da mistura por kit. Para saber quanto vai gastar, preencha os preços e os valores de aplicação da sua obra.",
    heading:"Planeje o piso por camada",answerHeading:"Orçamento de exemplo para 36 m²",result:"Kits inteiros",
    answer:"Com 10% de reserva, o fundo a 0,15 kg/m² exige 5,94 kg e duas demãos a 0,25 kg/m² exigem 19,80 kg. São dois kits de 5 kg para o fundo e dois de 10 kg para o acabamento.",
    sections:[
      {title:"Quanto custa o metro quadrado?",body:"No exemplo, os kits de fundo custam R$ 140 cada e os de acabamento R$ 360 cada. Materiais somam R$ 1.000. Com R$ 35/m² de aplicação e R$ 250 de preparo, o orçamento chega a R$ 2.510 ou R$ 69,72/m². Valores fictícios para conferir a conta."},
      {title:"Como comparar com a proposta do aplicador",body:"Confira quais demãos estão incluídas. Se a mão de obra já cobre o preparo, informe 0 no preparo. Se a proposta já inclui os materiais, compare o total dela com o resultado em vez de somar os dois."}
    ],
    faq:[{q:"Posso usar o que sobrou do fundo para o acabamento?",a:"O cálculo separa produtos e arredonda cada compra para kits inteiros. A sobra de 4,06 kg do fundo não reduz a compra de acabamento."}],
    how:"Como medir o piso",tip:"Some as áreas que recebem o mesmo sistema de pintura e desconte as áreas sem aplicação.",error:"Não use o consumo total do sistema como se fosse o consumo de cada demão.",faqHeading:"Dúvidas sobre o orçamento"
  },
  de:{
    title:"Epoxidboden-Rechner für Material, Gebinde und Kosten pro m²",h1:"Epoxidboden-Rechner",
    description:"Berechne den Bedarf an Grundierung und Deckschicht in kg, die Anzahl ganzer Gebinde und die Kosten pro m² mit deinem eigenen Angebot für die Verlegung.",
    intro:"Plane Grundierung und Deckschichten getrennt. Ergänze die Preise aus deinem Angebot, um Material, Arbeitslohn und Untergrundvorbereitung pro Quadratmeter zu vergleichen.",
    heading:"Bodenaufbau kalkulieren",answerHeading:"Beispiel für eine Garage mit 36 m²",result:"Ganze Gebinde",
    answer:"Bei 0,15 kg/m² für die Grundierung und zweimal 0,25 kg/m² für die Deckschicht ergeben sich mit 10 % Zuschlag 5,94 kg und 19,80 kg. Der Einkauf umfasst zwei 5-kg-Gebinde und zwei 10-kg-Gebinde.",
    sections:[
      {title:"Kosten für einen Quadratmeter",body:"Rechenbeispiel mit frei gewählten Preisen. Zwei Gebinde Grundierung zu je 60 € und zwei Gebinde Deckschicht zu je 125 € ergeben 370 €. Bei 16 €/m² Arbeitslohn und 100 € für die Vorbereitung sind das 1.046 € oder 29,06 €/m²."},
      {title:"Warum ein kleinerer Raum pro m² teurer sein kann",body:"Bei 30 m² sinkt der Bedarf an Grundierung auf 4,95 kg. Jetzt genügt ein 5-kg-Gebinde. Für die Deckschicht sind weiterhin zwei Gebinde nötig. Vergleiche deshalb die tatsächliche Gebindezahl und die festen Kosten für den Untergrund."}
    ],
    faq:[{q:"Wie vergleiche ich Eigenleistung und Fachbetrieb?",a:"Für den reinen Materialeinkauf Arbeitslohn und Vorbereitung mit 0 eintragen. Für das zweite Szenario die angebotenen Beträge einsetzen. Bereits enthaltene Positionen nicht erneut addieren."}],
    how:"Fläche bestimmen",tip:"Für einen rechteckigen Raum Länge und Breite in Metern multiplizieren. Unbeschichtete Bereiche abziehen.",error:"Verbrauch je Schicht und Gesamtverbrauch des Systems nicht verwechseln.",faqHeading:"Fragen zur Bodenkalkulation"
  }
};
const reverseGuide = {
  "pt-BR": ["Quantos m² consigo cobrir com 5 litros?", "Escolha Área com kg ou L e 5 L. Com 1 mm, duas demãos e 10% de sobra, o rendimento é 5 ÷ 1 ÷ 2 ÷ 1,10 = 2,27 m². Se a ficha indicar kg/m², use esse consumo por demão."],
  es: ["¿Cuánto cubren 20 litros de resina epoxi?", "Selecciona Área con kg o L y 20 L. Con una capa de 1 mm y un margen del 10%, puedes cubrir 18,18 m². Para dos capas iguales son 9,09 m². Si el envase indica m²/L por capa, usa esa opción."],
  fr: ["Quelle surface couvrir avec 1 kg de résine ?", "Sélectionnez Surface avec kg ou L. À 0,25 kg/m² par couche, 1 kg couvre 4 m² avant pertes, soit 1,82 m² pour deux couches avec 10 % de marge. La masse volumique ne sert que pour passer du poids au volume ou inversement."]
};
export function existingCoverage(page) {
  const [title,body]=reverseGuide[page.locale];
  const links=marketLinks(page.locale,page.slug);
  return {...page,localeRootSlug:markets[page.locale].root,sections:[...page.sections,{title,body}],
    nav:marketLinks(page.locale),footerNav:[...marketLinks(page.locale),...page.footerNav.filter(a=>!a.slug.includes("/"))],
    nextStepLinks:[...links,...page.nextStepLinks.filter(a=>a.slug.endsWith("#calculator"))],lastmod:"2026-12-12"};
}
export function localProjects(calculatorPage,activeLocales) {
  const pages=[];
  for(const [kind,project] of Object.entries({volume:{...resin,...molds},coverage,floor:{...floors,...floorProjects},price:priceProjects})) {
    for (const [locale,c] of Object.entries(project)) {
      const m=markets[locale], slug=m[kind], base=activeLocales[locale];
      const ui=base?.ui || europeanUI[locale];
      const numberLocale=base?.numberLocale || (locale==="de"?"de-DE":"it-IT");
      const area=kind==="coverage", budget=kind==="floor";
      const note=budget ? floorText(locale).note : c.note;
      const links=marketLinks(locale,slug);
      const first=budget ? m.price : kind==="price" ? m.floor : m.coverage;
      const next=[...links.filter(l=>l.slug===first),...links.filter(l=>l.slug!==first)];
      const sections=[...c.sections];
      if(area) {
        const num=v=>v.toLocaleString(numberLocale,{maximumFractionDigits:3});
        sections.unshift({title:c.headers[2],table:{headers:c.headers,rows:[0.5,1,2,3].map(mm=>[num(mm)+" mm",num(mm)+" L",num(1/1.1/mm)+" m²"]),note:c.caption}});
      }
      const footerNav=[...marketLinks(locale),{label:(ui.seeMethodology || (locale==="pt-BR"?"Metodologia":"Metodología"))+" (EN)",slug:"methodology"}];
      pages.push(calculatorPage({
        slug,locale,numberLocale,htmlLang:locale,languageName:base?.name || (locale==="de"?"Deutsch":"Italiano"),
        localeRootSlug:m.root,currency:base?.currency || "EUR",priceUnit:"liter",defaultUnit:"metric",
        title:c.title,h1:c.h1,description:c.description,intro:c.intro,
        calculatorType:kind==="price"?"local-price":area?"coating":budget?"local-floor":"general",
        supportsCount:kind==="volume",eyebrow:ui.calculators,answerHeading:c.answerHeading,answer:c.answer,
        howTo:[c.tip],mistakes:[c.error],bullets:[],sections,faq:c.faq,related:[],nextStepLinks:next,
        nav:marketLinks(locale),footerNav,compareLabel:ui.compareEyebrow,note,resultEyebrow:c.result,
        ui:{...ui,...privacy[locale],formReplacements:{...ui.formReplacements,...c.form},
          calculatorHeading:c.heading,howToTitle:c.how,faqHeading:c.faqHeading,currentRecommendation:c.result,fieldNote:note,resultEyebrow:c.result},
        lastmod:"2026-12-12"
      }));
    }
  }
  return pages;
}
