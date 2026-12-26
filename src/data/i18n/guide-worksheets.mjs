// One unit per field, shared by the form, static results and live results.
// Translation columns follow the locale order below.
const locales = ["en", "es", "pt-BR", "fr", "de", "it"];
const fields = {
  size:["","Kit A+B","Kit A+B","Kit A+B","Kit A+B","Gebinde A+B","Kit A+B"],
  density:["kg/L","Mixed density","Densidad de la mezcla","Densidade da mistura","Masse volumique du mélange","Dichte der Mischung","Densità della miscela"],
  thickness:["mm","Wet thickness","Espesor húmedo","Espessura úmida","Épaisseur humide","Nassschichtdicke","Spessore umido"],
  extra:["%","Allowance","Margen","Margem","Marge","Zuschlag","Margine"],
  area:["m²","Project area","Superficie total","Área total","Surface totale","Gesamtfläche","Superficie totale"],
  netArea:["m²","Net per kit","Área neta por kit","Área líquida por kit","Surface nette par kit","Nettofläche je Gebinde","Area netta per kit"],
  usableArea:["m²","Per kit with allowance","Por kit con margen","Por kit com margem","Par kit avec marge","Je Gebinde mit Zuschlag","Per kit con margine"],
  needed:["L","With allowance","Con margen","Com margem","Avec marge","Mit Zuschlag","Con margine"],
  count:["","Whole kits","Kits completos","Kits inteiros","Kits entiers","Ganze Gebinde","Kit interi"],
  spare:["L","Left after allowance","Sobra tras el margen","Sobra após a margem","Reste après marge","Rest nach Zuschlag","Residuo dopo il margine"],
  length:["cm","Length","Largo","Comprimento","Longueur","Länge","Lunghezza"],
  width:["cm","Width","Ancho","Largura","Largeur","Breite","Larghezza"],
  depth:["cm","Depth","Profundidad","Profundidade","Profondeur","Tiefe","Profondità"],
  first:["L","Section 1","Tramo 1","Trecho 1","Tronçon 1","Abschnitt 1","Tratto 1"],
  second:["L","Section 2","Tramo 2","Trecho 2","Tronçon 2","Abschnitt 2","Tratto 2"],
  net:["L","Net volume","Volumen neto","Volume líquido","Volume net","Nettovolumen","Volume netto"],
  unweighted:["L","Using a simple mean","Con la media simple","Com média simples","Avec la moyenne simple","Bei einfachem Mittel","Con la media semplice"],
  volume:["L","Net volume","Volumen neto","Volume líquido","Volume net","Nettovolumen","Volume netto"],
  relative:["×","Thickness 2 ÷ 1","Espesor 2 ÷ 1","Espessura 2 ÷ 1","Épaisseur 2 ÷ 1","Dicke 2 ÷ 1","Spessore 2 ÷ 1"],
  residue:["mL","Loss per batch","Pérdida por tanda","Perda por mistura","Perte par mélange","Verlust je Ansatz","Perdita per miscela"],
  batches:["","Batches","Tandas","Misturas","Mélanges","Ansätze","Miscele"],
  kit:["L","Kit A+B","Kit A+B","Kit A+B","Kit A+B","Gebinde A+B","Kit A+B"],
  fixed:["L","Total cup loss","Residuo en vasos","Resíduo nos copos","Résidus dans les pots","Becherreste","Residui nei bicchieri"],
  effective:["%","Total allowance","Margen total","Margem total","Marge totale","Gesamtzuschlag","Margine totale"],
  surcharge:["¤/m²","Topcoat premium","Suplemento del acabado","Acréscimo do acabamento","Surcoût de finition","Aufpreis Deckschicht","Supplemento finitura"],
  days:["","Days saved","Días ahorrados","Dias poupados","Jours gagnés","Eingesparte Tage","Giorni risparmiati"],
  daily:["¤","Cost per closed day","Coste por día de cierre","Custo por dia parado","Coût par jour de fermeture","Kosten je Sperrtag","Costo per giorno di chiusura"],
  premium:["¤","Extra cost","Sobrecoste","Custo adicional","Surcoût","Mehrkosten","Costo aggiuntivo"],
  breakEven:["¤","Break-even per day","Umbral diario","Equilíbrio por dia","Seuil par jour","Schwelle je Tag","Pareggio al giorno"],
  benefit:["¤","Net saving (+) or cost (−)","Ahorro (+) o gasto (−)","Economia (+) ou custo (−)","Gain (+) ou coût (−)","Ersparnis (+) oder Kosten (−)","Risparmio (+) o costo (−)"],
  patch:["m²","Repair area","Zona a reparar","Área de reparo","Surface à reprendre","Reparaturfläche","Area da riparare"],
  rate:["kg/m²","Rate per coat","Consumo por capa","Consumo por demão","Consommation par couche","Verbrauch je Schicht","Consumo per mano"],
  pack:["kg","Kit A+B","Kit A+B","Kit A+B","Kit A+B","Gebinde A+B","Kit A+B"],
  price:["¤","Kit price","Precio del kit","Preço do kit","Prix du kit","Gebindepreis","Prezzo del kit"],
  partial:["","Kits for repair","Kits para reparar","Kits para reparo","Kits pour la reprise","Gebinde für Reparatur","Kit per il ritocco"],
  complete:["","Kits for entire floor","Kits para todo el suelo","Kits para o piso todo","Kits pour tout le sol","Gebinde für Gesamtfläche","Kit per tutto il pavimento"],
  unused:["kg","Unused material","Material sobrante","Material restante","Surplus","Überschuss","Materiale residuo"],
  difference:["¤","Extra for entire floor","Extra por renovar todo","Acréscimo para o piso todo","Supplément pour tout le sol","Mehrkosten für Gesamtfläche","Extra per tutto il pavimento"],
  trial:["m²","Test area","Superficie de prueba","Área de teste","Surface d’essai","Testfläche","Area di prova"],
  used:["kg","Used on test area","Usado en la prueba","Usado no teste","Quantité utilisée","Testverbrauch","Consumo di prova"],
  actualRate:["kg/m²","Measured rate","Consumo medido","Consumo medido","Consommation mesurée","Gemessener Verbrauch","Consumo misurato"],
  planned:["kg","Full coat at label rate","Capa según ficha","Demão conforme ficha","Couche selon la fiche","Gesamt laut Datenblatt","Mano da scheda"],
  forecast:["kg","Full coat at test rate","Capa según prueba","Demão conforme teste","Couche selon l’essai","Gesamt laut Test","Mano dalla prova"],
  remaining:["kg","Still needed","Falta aplicar","Falta aplicar","Reste à appliquer","Restbedarf","Ancora da applicare"],
  kits:["","Kits on hand","Kits disponibles","Kits disponíveis","Kits en stock","Vorhandene Gebinde","Kit disponibili"],
  stock:["L","On hand","Disponible","Disponível","Disponible","Vorrat","Disponibilità"],
  perCm:["L/cm","Per cm of width","Por cm de ancho","Por cm de largura","Par cm de largeur","Je cm Breite","Per cm di larghezza"],
  maxWidth:["cm","Maximum mean width","Ancho medio máximo","Largura média máxima","Largeur moyenne maximale","Maximale mittlere Breite","Larghezza media massima"],
  edge:["m","Exposed edge length","Longitud de cantos","Comprimento das bordas","Longueur des chants","Offene Kantenlänge","Lunghezza bordi"],
  height:["cm","Edge height","Altura del canto","Altura da borda","Hauteur du chant","Kantenhöhe","Altezza bordo"],
  faces:["m²","Edge area","Área de cantos","Área das bordas","Surface des chants","Kantenfläche","Area dei bordi"],
  total:["mm","Total depth","Profundidad total","Profundidade total","Profondeur totale","Gesamttiefe","Profondità totale"],
  min:["mm","Minimum per layer","Mínimo por capa","Mínimo por camada","Minimum par couche","Minimum je Schicht","Minimo per strato"],
  max:["mm","Maximum per layer","Máximo por capa","Máximo por camada","Maximum par couche","Maximum je Schicht","Massimo per strato"],
  limit:["L","Volume limit per layer","Límite por capa","Limite por camada","Limite par couche","Volumengrenze je Schicht","Limite per strato"],
  lifts:["","Equal layers","Capas iguales","Camadas iguais","Couches égales","Gleiche Schichten","Strati uguali"],
  liftDepth:["mm","Depth per layer","Espesor por capa","Espessura por camada","Épaisseur par couche","Schichtdicke","Spessore per strato"],
  perLayer:["L","Volume per layer","Volumen por capa","Volume por camada","Volume par couche","Volumen je Schicht","Volume per strato"],
  impossible:["mm","No feasible split. Below minimum at","División inviable. Espesor inferior al mínimo","Divisão inviável. Abaixo do mínimo","Découpage impossible. Sous le minimum","Keine Aufteilung möglich. Unter Mindestdicke","Divisione impossibile. Sotto il minimo"],
  sample:["mL","Primer used","Imprimación usada","Primer usado","Primaire utilisé","Verbrauchte Grundierung","Primer usato"],
  spread:["L/m²","Measured rate","Consumo medido","Consumo medido","Consommation mesurée","Gemessener Verbrauch","Consumo misurato"],
  primer:["L","Primer","Imprimación","Primer","Primaire","Grundierung","Primer"],
  top:["L","Finish","Acabado","Acabamento","Finition","Deckschicht","Finitura"],
  sag:["mm","Mean deflection","Flecha media","Flecha média","Flèche moyenne","Mittlere Durchbiegung","Flessione media"],
  missing:["L","Apparent loss","Pérdida aparente","Perda aparente","Perte apparente","Scheinbarer Verlust","Perdita apparente"],
  displacement:["L","From deflection","Por flexión","Por flexão","Due à la flexion","Durch Verformung","Per flessione"],
  residual:["L","Difference after deflection","Diferencia tras la flexión","Diferença após a flexão","Écart après flexion","Differenz nach Verformung","Differenza dopo la flessione"],
  equivalent:["mm","Mean drop for entire loss","Descenso medio equivalente","Desnível médio equivalente","Baisse moyenne équivalente","Entsprechender mittlerer Abfall","Calo medio equivalente"],
  diameter:["cm","Insert diameter","Diámetro del disco","Diâmetro do disco","Diamètre du disque","Scheibendurchmesser","Diametro del disco"],
  full:["L","Empty mold","Molde vacío","Molde vazio","Moule vide","Leere Form","Stampo vuoto"],
  insert:["L","Displaced volume","Volumen desplazado","Volume deslocado","Volume déplacé","Verdrängtes Volumen","Volume spostato"],
  mass:["kg","Mixed mass A+B","Masa de la mezcla A+B","Massa da mistura A+B","Masse du mélange A+B","Masse der Mischung A+B","Massa della miscela A+B"],
  small:["kg","Small kit","Kit pequeño","Kit pequeno","Petit kit","Kleines Gebinde","Kit piccolo"],
  large:["kg","Large kit","Kit grande","Kit grande","Grand kit","Großes Gebinde","Kit grande"],
  price1:["¤","Small kit price","Precio del pequeño","Preço do pequeno","Prix du petit kit","Preis kleines Gebinde","Prezzo kit piccolo"],
  price2:["¤","Large kit price","Precio del grande","Preço do grande","Prix du grand kit","Preis großes Gebinde","Prezzo kit grande"],
  little:["","Small kits","Kits pequeños","Kits pequenos","Petits kits","Kleine Gebinde","Kit piccoli"],
  big:["","Large kits","Kits grandes","Kits grandes","Grands kits","Große Gebinde","Kit grandi"],
  cost:["¤","Lowest total","Total mínimo","Menor total","Total minimum","Günstigster Gesamtpreis","Totale minimo"],
  reset:["","Reset example","Restablecer ejemplo","Restaurar exemplo","Rétablir l’exemple","Beispiel zurücksetzen","Ripristina esempio"],
  edit:["","Try your measurements","Prueba tus medidas","Teste suas medidas","Essayez vos mesures","Eigene Werte einsetzen","Prova con le tue misure"],
  error:["","Check the inputs and their units.","Revisa los valores y las unidades.","Confira os valores e as unidades.","Vérifiez les valeurs et les unités.","Werte und Einheiten prüfen.","Verifica i valori e le unità."],
  unit:["","Kit unit","Unidad del kit","Unidade do kit","Unité du kit","Gebindeeinheit","Unità del kit"]
};

const prompts = {
  coverage:[
    "Will one kit cover the whole surface? Use the mixed A+B density for a kit sold by weight. For a kit in liters, divide its volume by the wet thickness in mm, then divide by the allowance factor. This assumes a uniform film.",
    "¿Alcanza un kit para toda la superficie? Si compras por peso, usa la densidad de A+B. Para un kit en litros, divide el volumen entre el espesor húmedo en mm y después entre el factor de margen. La capa se supone uniforme.",
    "Um kit cobre a área toda? Para kits em kg, use a densidade de A+B. Para kits em litros, divida o volume pela espessura úmida em mm e depois pelo fator de margem. O cálculo supõe uma camada uniforme.",
    "Un seul kit suffit-il ? Pour un kit au poids, utilisez la masse volumique du mélange A+B. En litres, divisez le volume par l’épaisseur humide en mm puis par le coefficient de marge. La couche est supposée uniforme.",
    "Reicht ein Gebinde? Bei Gewichtsangaben zählt die Dichte von A+B. Teilen Sie die Liter durch die Nassschichtdicke in mm und dann durch den Zuschlagsfaktor. Die Schicht gilt als gleichmäßig.",
    "Basta un kit? Se compri a peso usa la densità della miscela A+B. Dividi i litri per lo spessore umido in mm e poi per il fattore di margine. Lo strato si presume uniforme."
  ],
  channel:[
    "What if the sections differ in length? Add their volumes at the same depth. A simple mean gives a short, wide pocket too much influence.",
    "¿Y si los tramos tienen distinta longitud? Suma los volúmenes a igual profundidad. La media simple da demasiado peso a un ensanche corto.",
    "E se os trechos tiverem comprimentos diferentes? Some os volumes à mesma profundidade. A média simples dá peso demais a um alargamento curto.",
    "Les tronçons sont inégaux ? Additionnez leurs volumes à profondeur constante. Une moyenne simple surestime le poids d’un élargissement court.",
    "Ungleich lange Abschnitte? Addieren Sie die Volumen bei gleicher Tiefe. Das einfache Mittel gewichtet eine kurze breite Stelle zu stark.",
    "I tratti hanno lunghezze diverse? Somma i volumi a profondità costante. La media semplice dà troppo peso a un breve allargamento."
  ],
  profile:[
    "Spread the same volume over two different areas. Compare each calculated thickness with the minimum and maximum for that product.",
    "Reparte el mismo volumen sobre dos superficies distintas. Compara cada espesor con el mínimo y el máximo de su producto.",
    "Distribua o mesmo volume em duas áreas diferentes. Compare cada espessura com os limites do respectivo produto.",
    "Répartissez le même volume sur deux surfaces différentes. Comparez chaque épaisseur aux limites du produit correspondant.",
    "Verteilen Sie dasselbe Volumen auf zwei verschiedene Flächen. Prüfen Sie jede Dicke anhand der Produktgrenzen.",
    "Distribuisci lo stesso volume su due superfici diverse. Confronta ogni spessore con i limiti del relativo prodotto."
  ],
  waste:[
    "How much stays in the cups? Enter the surface allowance separately. If it already includes cup losses, set the loss per batch to zero.",
    "¿Cuánto queda en los vasos? Indica el margen de la superficie por separado. Si ya incluye el residuo del vaso, pon cero por tanda.",
    "Quanto fica nos copos? Separe a margem da superfície. Caso ela já inclua o resíduo do copo, informe zero por mistura.",
    "Combien reste-t-il dans les pots ? Isolez la marge liée au support. Si elle inclut déjà les résidus, saisissez zéro par mélange.",
    "Was bleibt im Becher? Geben Sie den Zuschlag für den Untergrund getrennt ein. Enthält er bereits die Becherreste, setzen Sie den Verlust je Ansatz auf null.",
    "Quanto resta nei bicchieri? Separa il margine per il supporto. Se include già il residuo del bicchiere, imposta a zero la perdita per miscela."
  ],
  downtime:[
    "Is faster reopening worth the extra cost? Use the difference between written return-to-service dates for the same traffic load.",
    "¿Compensa abrir antes? Usa los días de diferencia entre las fechas de reapertura por escrito para el mismo tipo de tráfico.",
    "Vale a pena reabrir antes? Use a diferença entre as datas de liberação por escrito para o mesmo tipo de tráfego.",
    "Une réouverture anticipée vaut-elle le surcoût ? Comparez les dates écrites de remise en service pour le même trafic.",
    "Lohnt sich die frühere Freigabe? Vergleichen Sie schriftliche Freigabetermine für dieselbe Verkehrsbelastung.",
    "Conviene riaprire prima? Usa la differenza tra le date di riapertura confermate per iscritto per lo stesso tipo di traffico."
  ],
  repair:[
    "Repair a patch or recoat the floor? Compare one coat in whole kits. Price preparation, color matching and labor separately.",
    "¿Reparar o renovar todo? Compara una capa en kits completos. Presupuesta aparte preparación, igualación del color y mano de obra.",
    "Remendar ou refazer tudo? Compare uma demão em kits inteiros. Orce preparo, ajuste de cor e mão de obra à parte.",
    "Reprise locale ou réfection complète ? Comparez une couche en kits entiers. Chiffrez séparément préparation, teinte et main-d’œuvre.",
    "Ausbessern oder ganz erneuern? Vergleichen Sie ganze Gebinde für eine Schicht. Kalkulieren Sie Vorbereitung, Farbabgleich und Arbeit separat.",
    "Ritocco o rinnovo completo? Confronta i kit interi per una mano. Calcola a parte preparazione, corrispondenza del colore e manodopera."
  ],
  strip:[
    "Will the first strip change the order? Include it in the total area. Project its measured use over one coat only, assuming the remaining surface is similar.",
    "¿Cambia el pedido tras la primera franja? Inclúyela en el área total. Extrapola su consumo a una sola capa si el resto del suelo es similar.",
    "A primeira faixa muda o pedido? Inclua a faixa na área total. Projete o consumo para uma demão se o restante do piso for semelhante.",
    "La première bande modifie-t-elle la commande ? Incluez-la dans la surface totale. Extrapolez sa consommation à une couche si le reste du sol est comparable.",
    "Ändert die erste Bahn die Bestellung? Rechnen Sie sie zur Gesamtfläche. Übertragen Sie den gemessenen Verbrauch auf eine Schicht bei vergleichbarem Untergrund.",
    "La prima fascia cambia l’ordine? Includila nella superficie totale. Estendi il consumo a una sola mano se il resto del fondo è simile."
  ],
  river:[
    "How wide can the channel be before you need another kit? Check the length-weighted mean width against this limit. Count only usable, compatible stock.",
    "¿Qué ancho obliga a comprar otro kit? Compara la media ponderada por longitud con este límite. Cuenta solo material utilizable y compatible.",
    "Que largura exige outro kit? Compare a média ponderada pelo comprimento com esse limite. Conte apenas o estoque compatível em boas condições.",
    "À quelle largeur faut-il un kit de plus ? Comparez la largeur moyenne pondérée par la longueur à ce seuil. Comptez les stocks compatibles utilisables.",
    "Ab welcher Breite brauchen Sie ein weiteres Gebinde? Vergleichen Sie den längengewichteten Mittelwert mit dieser Grenze. Zählen Sie nur verwendbare, kompatible Vorräte.",
    "Oltre quale larghezza serve un altro kit? Confronta la media ponderata per lunghezza con questa soglia. Conta solo le scorte utilizzabili e compatibili."
  ],
  counter:[
    "Do the edges push you into another kit? Enter the top area after cutouts. The estimate assumes equal wet thickness on all faces and excludes runoff beyond your allowance.",
    "¿Los cantos exigen otro kit? Indica la superficie superior sin los huecos. Se supone el mismo espesor húmedo en todas las caras. Incluye el goteo en el margen.",
    "As bordas exigem outro kit? Informe a área do tampo descontando os recortes. O cálculo usa a mesma espessura úmida em todas as faces. Preveja o escorrimento na margem.",
    "Les chants imposent-ils un kit de plus ? Déduisez les découpes du plateau. Le calcul suppose la même épaisseur humide sur chaque face. Prévoyez les coulures dans la marge.",
    "Erfordern die Kanten ein weiteres Gebinde? Ziehen Sie Ausschnitte von der Oberseite ab. Die Rechnung nimmt überall dieselbe Nassschichtdicke an. Berücksichtigen Sie Tropfverluste im Zuschlag.",
    "I bordi richiedono un altro kit? Sottrai i ritagli dal piano. Il calcolo usa lo stesso spessore umido su tutte le facce. Considera le colature nel margine."
  ],
  layers:[
    "Can equal layers meet all three limits? Replace the example limits with the product sheet values. Check batch size, temperature and recoat time separately.",
    "¿Cumplen las capas iguales los tres límites? Sustituye los ejemplos por los valores de la ficha. Verifica por separado el tamaño de tanda, la temperatura y el plazo entre capas.",
    "Camadas iguais atendem aos três limites? Substitua os exemplos pelos valores da ficha. Verifique à parte o volume por mistura, a temperatura e o intervalo entre camadas.",
    "Des couches égales respectent-elles les trois limites ? Remplacez les exemples par les valeurs de la fiche. Vérifiez séparément le volume par mélange, la température et le délai de recouvrement.",
    "Erfüllen gleich dicke Schichten alle drei Grenzen? Ersetzen Sie die Beispielwerte durch die Datenblattangaben. Prüfen Sie Ansatzgröße, Temperatur und Überarbeitungszeit separat.",
    "Strati uguali rispettano i tre limiti? Sostituisci gli esempi con i valori della scheda. Verifica a parte quantità per miscela, temperatura e intervallo tra gli strati."
  ],
  primer:[
    "How much primer and finish? Scale the sample to the full area. Use wet thickness for the finish only. The allowance applies to both purchases.",
    "¿Cuánta imprimación y cuánto acabado? Escala la prueba al área total. Usa el espesor húmedo solo para el acabado. El margen se aplica a ambas compras.",
    "Quanto comprar de primer e acabamento? Projete o teste para a área total. Use a espessura úmida só para o acabamento. A margem vale para os dois produtos.",
    "Combien de primaire et de finition ? Extrapolez l’essai à toute la surface. L’épaisseur humide concerne la finition seule. La marge s’applique aux deux achats.",
    "Wie viel Grundierung und Deckschicht? Rechnen Sie den Test auf die Gesamtfläche hoch. Die Nassschichtdicke gilt nur für die Deckschicht, der Zuschlag für beide Produkte.",
    "Quanto primer e quanta finitura? Estendi la prova a tutta la superficie. Lo spessore umido riguarda solo la finitura. Il margine si applica a entrambi."
  ],
  sag:[
    "Could a bowed base explain the missing volume? Use the mean deflection across the wetted rectangular area. A negative difference means the assumed deflection explains more than the loss. Inspect the seams either way.",
    "¿Explica la flexión el volumen perdido? Usa la flecha media del rectángulo mojado. Si la diferencia es negativa, la flexión estimada explica más que la pérdida. Revisa las juntas igualmente.",
    "A flexão explica a perda? Use a flecha média da área retangular molhada. Se a diferença for negativa, a flexão estimada supera a perda observada. Confira as juntas de qualquer forma.",
    "La flexion explique-t-elle le manque ? Utilisez la flèche moyenne du rectangle mouillé. Un écart négatif signifie que la flexion estimée dépasse la perte. Contrôlez quand même les joints.",
    "Erklärt die Verformung die Fehlmenge? Verwenden Sie die mittlere Durchbiegung der benetzten Rechteckfläche. Eine negative Differenz bedeutet, dass die Verformung mehr als den Verlust erklärt. Prüfen Sie immer die Fugen.",
    "La flessione spiega il volume mancante? Usa la flessione media del rettangolo bagnato. Un valore negativo indica che la flessione stimata supera la perdita. Controlla comunque le giunzioni."
  ],
  insert:[
    "How much resin does a solid disk displace? It must fit inside the rectangle and span the full wet thickness. Use mixed density to convert the net liters to kg before adding any allowance.",
    "¿Cuánta resina desplaza un disco macizo? Debe caber en el rectángulo y ocupar todo el espesor húmedo. Usa la densidad de A+B para pasar de litros a kg antes del margen.",
    "Quanto um disco sólido desloca? Ele deve caber no retângulo e ocupar toda a espessura úmida. Use a densidade de A+B para converter litros em kg antes da margem.",
    "Quel volume déplace un disque plein ? Il doit tenir dans le rectangle et occuper toute l’épaisseur humide. Convertissez les litres en kg avec la masse volumique de A+B avant la marge.",
    "Wie viel verdrängt eine massive Scheibe? Sie muss ins Rechteck passen und die ganze Nassschicht ausfüllen. Rechnen Sie die Liter vor dem Zuschlag mit der Mischdichte in kg um.",
    "Quanto volume sposta un disco pieno? Deve stare nel rettangolo e occupare tutto lo spessore umido. Converti i litri in kg con la densità di A+B prima del margine."
  ],
  order:[
    "Which combination costs least? Include the allowance in the target mass. Compare two sizes of the same product at your kit prices. At equal cost, the smaller surplus wins.",
    "¿Qué combinación cuesta menos? Incluye el margen en la masa total. Compara dos formatos del mismo producto a tus precios por kit. A igual coste se elige el menor sobrante.",
    "Qual combinação custa menos? Inclua a margem na massa total. Compare dois tamanhos do mesmo produto pelos preços por kit. Em caso de empate, vale a menor sobra.",
    "Quelle combinaison coûte le moins ? Incluez la marge dans la masse totale. Comparez deux formats du même produit au prix du kit. À coût égal, le plus petit surplus l’emporte.",
    "Welche Kombination kostet am wenigsten? Rechnen Sie den Zuschlag in die Gesamtmasse ein. Vergleichen Sie zwei Größen desselben Produkts zum jeweiligen Gebindepreis. Bei gleichem Preis zählt der kleinere Rest.",
    "Quale combinazione costa meno? Includi il margine nella massa totale. Confronta due formati dello stesso prodotto ai tuoi prezzi per kit. A parità di costo vince il residuo minore."
  ]
};

export const guideTypes = {
  "epoxy-coverage-chart":"coverage",
  "how-to-measure-a-river-table-for-epoxy":"channel",
  "deep-pour-vs-table-top-epoxy":"profile",
  "epoxy-waste-factor-guide":"waste",
  "polyaspartic-vs-epoxy":"downtime",
  "epoxy-floor-pros-and-cons":"repair",
  "how-to-epoxy-a-garage-floor":"strip",
  "river-table-epoxy-cost":"river",
  "epoxy-countertop-cost":"counter",
  "epoxy-pour-depth-guide":"layers",
  "seal-coat-vs-flood-coat":"primer",
  "how-to-prevent-epoxy-leaks":"sag",
  "how-to-calculate-epoxy-pour":"insert",
  "epoxy-kit-size-guide":"order"
};

export function guideCopy(id, locale = "en") {
  const index = locales.indexOf(locale);
  const currency = locale === "pt-BR" ? "R$" : locale === "en" ? "$" : "€";
  const label = key => {
    const match = /^(area|length|width|film)([12])$/.exec(key);
    const base = match ? (match[1] === "film" ? "thickness" : match[1]) : key;
    const entry = fields[base];
    if (index < 0 || !entry?.[index+1]) throw Error("Missing worksheet label " + locale + "/" + key);
    return [entry[index+1] + (match ? " " + match[2] : ""), entry[0].replace("¤",currency)];
  };
  return { prompt: prompts[id][index], label };
}
