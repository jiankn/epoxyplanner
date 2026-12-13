// 19 specialized calculators for Spanish (es).
// Naturally serves Spain (resina epoxi, suelos, €, Leroy Merlin/Obramat) and LATAM (resina epóxica, pisos).

export const esCalculators = {
  "garage-floor-epoxy-calculator": {
    calculatorType: "local-floor",
    title: "Precio Suelo Epoxi Garaje: Calculadora de Kits, Imprimación y Mano de Obra",
    h1: "Calculadora de Suelo Epoxi para Garaje",
    description: "Calcula cuántos kilos de resina epoxi e imprimación necesitas para un garaje de 1 o 2 coches y estima el presupuesto por m² en euros (DIY o profesional).",
    intro: "Introduce la superficie del garaje en m² y el consumo por capa de tu ficha técnica. Calcula los kits completos de imprimación y acabado y el coste por m² con o sin mano de obra.",
    primaryKeyword: "suelo epoxi garaje",
    supportingKeywords: ["precio epoxi garaje", "resina epoxi suelo garaje", "presupuesto suelo epoxi garaje"],
    searchAliases: ["precio suelo epoxi garaje", "resina epoxica para garaje"],
    answerHeading: "¿Cuánta resina y cuánto cuesta un suelo epoxi de garaje de 36 m²?",
    answer: "36 m² · 5,94 kg + 19,8 kg → 2 × 5 kg + 2 × 10 kg. 1 046 € (29,06 €/m²).",
    bullets: [
      "Calcula imprimación y acabado por separado y redondea a envases enteros (5 kg / 10 kg / 20 kg).",
      "Distingue entre pintura epoxi a rodillo y revestimiento autonivelante de mayor espesor.",
      "Permite poner mano de obra a 0 para comparar bricolaje (DIY) frente a instalador."
    ],
    howTo: [
      "Mide el largo y ancho útiles del garaje en metros y multiplica para obtener los m².",
      "Introduce el consumo por capa (kg/m²) publicado por el fabricante (p. ej. Sikafloor, Nazza o Leroy Merlin).",
      "Añade el coste de lijado o reparación de juntas en el campo de preparación fija."
    ],
    mistakes: [
      "Aplicar pintura epoxi sobre hormigón con manchas de aceite sin desengrasar ni abrir poro.",
      "Usar pintura monocomponente barata que se levanta con el calor de los neumáticos (hot tire pickup)."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Separa el suelo del garaje de la rampa exterior. Un metro cuadrado adicional ya exige un tercer kit de acabado. Compara precios por kits completos y verifica cuándo permite aparcar la ficha.", points: ["36 × 0,15 × 1,10 = 5,94 kg", "36 × 2 × 0,25 × 1,10 = 19,8 kg → 2 × 10 kg · 1 046 € = 2 × 60 + 2 × 125 + 36 × 16 + 100"] },
    ],
    formDefaults: { primerPrice: "60", finishPrice: "125", laborRate: "16", prepTotal: "100", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "river-table-epoxy-calculator": {
    calculatorType: "river",
    title: "Resina Epoxi para Mesa de Madera y Mesa Río: Calculadora en Litros y Capas",
    h1: "Calculadora de Resina Epoxi para Mesa de Madera",
    description: "Calcula cuántos litros de resina epoxi o epóxica necesitas para una mesa de madera o mesa río (river table). Incluye medición por tramos y margen de absorción.",
    intro: "Mide el canal entre los tablones de madera en modo rápido o por tramos desiguales. El cálculo incluye margen por absorción de la madera, sellado previo y desperdicio en mezcla.",
    primaryKeyword: "resina epoxi para mesa de madera",
    supportingKeywords: ["mesa de resina epoxica y madera", "resina epoxi para madera", "mesa rio resina epoxi"],
    searchAliases: ["calculadora mesa madera resina", "calcular resina para mesa madera"],
    answerHeading: "¿Cuánta resina epoxi lleva una mesa de madera de 180 cm?",
    answer: "El margen total del 12 % ya incluye las pérdidas previstas. Si mides sellado y absorción aparte, reduce ese margen. Compara tres tramos iguales de 12, 15 y 18 cm de ancho.",
    bullets: [
      "Modo por tramos para calcular canales de borde vivo con anchura variable.",
      "Separa el margen de absorción de la madera y la capa de sellado para evitar burbujas.",
      "Planifica coladas seguras cuando introduces el espesor máximo de tu resina."
    ],
    howTo: [
      "Mide el largo total y el grosor final del tablón cepillado en centímetros.",
      "Si el canal es irregular, usa el modo Por tramos e introduce de 3 a 6 anchuras equidistantes.",
      "Deja activo el margen de absorción si trabajas con nogal, olivo, roble o pino poroso."
    ],
    mistakes: [
      "Verter resina de recubrimiento fino en espesores de 4 cm de una sola vez, provocando reacción exotérmica y grietas.",
      "No sellar los bordes interiores de la madera antes de la colada principal."
    ],
    sections: [
      { title: "Ejemplo de cálculo", points: ["180 × 15 × 3,8 ÷ 1 000 = 10,26 L", "10,26 × 1,12 ≈ 11,49 L"] },
      { title: "Límites de la ficha técnica", body: "Compara espesor por capa, volumen máximo y temperatura indicada. Una viscosidad baja describe la fluidez. Para una cavidad profunda comprueba además los límites para tu tipo de molde." }
    ],
    faq: [
      { q: "¿Cuándo puedo aplicar otra capa?", a: "Anota la temperatura y la hora de inicio. Consulta el intervalo de repintado en la ficha. Si ya pasó, sigue la preparación indicada por el fabricante antes de continuar." }
    ],
    formDefaults: { segmentWidth1: "12", segmentWidth2: "15", segmentWidth3: "18", length: "180", avgWidth: "15", depth: "3.8", wastePct: "12" }
  },

  "deep-pour-epoxy-calculator": {
    calculatorType: "deep-pour",
    title: "Resina Epoxi Autonivelante y Alto Espesor: Calculadora de Coladas y Litros",
    h1: "Calculadora de Resina Epoxi Autonivelante y Alto Espesor",
    description: "Calcula litros y tandas para coladas profundas. Una resina autonivelante para suelos puede tener límites de espesor distintos.",
    intro: "Introduce largo, ancho y espesor total en centímetros. Añade el límite máximo por colada de tu ficha técnica para dividir el proyecto en capas seguras sin sobrecalentar la mezcla.",
    primaryKeyword: "resina epoxi autonivelante",
    supportingKeywords: ["resina epoxi alto espesor", "resina epoxica autonivelante", "resina epoxi autonivelante para suelos"],
    searchAliases: ["calculadora resina autonivelante", "calculo colada profunda epoxi"],
    answerHeading: "¿Cuántos litros necesita una colada de alto espesor?",
    answer: "Un volumen de 120 × 35 cm con 5 cm de profundidad consume 21,0 L brutos. Con un 10 % de margen son 23,1 L (~25,4 kg a 1,10 kg/L). Si tu resina permite 2,5 cm por vertido, divídelo en dos coladas.",
    bullets: [
      "Calcula el volumen total y el número de capas respetando el límite térmico del fabricante.",
      "Útil tanto para suelos autonivelantes gruesos como para bloques y encapsulados en madera.",
      "Compara formatos de 5 kg, 10 kg y 20 kg antes de comprar."
    ],
    howTo: [
      "Introduce las dimensiones interiores en centímetros y el espesor final deseado.",
      "Comprueba en la ficha técnica la profundidad máxima por vertido a 20 °C.",
      "Controla la temperatura de la sala (18–22 °C) para evitar amarilleo y retracción."
    ],
    mistakes: [
      "Mezclar demasiada cantidad de golpe en un cubo estrecho donde el calor no se disipa."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Ejemplo con límite de 4 L por tanda. Redondea por capa y confirma que se permiten 10,5 L por capa y que hay tiempo para tres tandas.", points: ["120 × 35 × 2,5 ÷ 1 000 = 10,5 L", "2 × ⌈10,5 ÷ 4⌉ = 6"] },
      { title: "Límites de la ficha técnica", body: "Anota la temperatura y la hora de inicio. Consulta el intervalo de repintado en la ficha. Si ya pasó, sigue la preparación indicada por el fabricante antes de continuar." }
    ],
    faq: [
      { q: "¿Cuánto tarda el curado?", a: "Distingue tiempo de trabajo, desmoldeo y curado total. Consulta los plazos de la ficha para la temperatura, el espesor y el volumen de tu proyecto." }
    ],
    formDefaults: { length: "120", width: "35", depth: "5", wastePct: "10" }
  },

  "table-top-epoxy-calculator": {
    calculatorType: "coating",
    title: "Mesa de Resina Epoxi: Calculadora de Recubrimiento en m², mm y Litros",
    h1: "Calculadora para Mesa de Resina Epoxi",
    description: "Calcula cuánta resina epoxi o epóxica necesitas para recubrir un tablero de mesa o barra. Ajusta el espesor en mm, los bordes y el margen de compra.",
    intro: "Introduce la superficie del tablero en m² (o largo y ancho en cm) y el espesor del recubrimiento en milímetros. Calcula litros, kilos aproximados y kits completos.",
    primaryKeyword: "mesa de resina epoxi",
    supportingKeywords: ["mesa de resina epoxica", "resina epoxi para mesas", "calcular resina para mesa"],
    searchAliases: ["mesas de resina epoxi calculo", "calculadora recubrimiento mesa epoxi"],
    answerHeading: "¿Cuánta resina epoxi necesito para recubrir una mesa de 2 m²?",
    answer: "Un tablero de 200 × 100 cm (2 m²) con una capa de acabado de 2 mm requiere 4,0 L brutos. Con un 10 % de margen y un 4 % de escurrido en cantos, prevé unos 4,56 L (~5,0 kg).",
    bullets: [
      "Aplica la regla exacta 1 m² × 1 mm = 1 L en recubrimientos planos.",
      "Añade porcentaje específico para goteo por los cantos del tablero.",
      "Permite comprobar al revés cuántos m² cubre el kit que ya tienes."
    ],
    howTo: [
      "Elige Superficie (m²) o Dimensiones (cm) y ajusta el espesor (2–3 mm típico en mesas).",
      "Nivela el tablero con nivel de burbuja antes de verter para evitar desniveles.",
      "Aplica una capa selladora fina previa si la madera es nueva o muy porosa."
    ],
    mistakes: [
      "Verter menos de 1 mm de resina de recubrimiento, lo que dificulta el autonivelado y deja zonas sin cubrir."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Los cantos de 4 cm pueden superar el 4 % reservado. Si sumas su superficie, pon a cero el suplemento de cantos y conserva la merma de aplicación.", points: ["2 × (2 + 1) × 0,04 = 0,24 m²", "(2 + 0,24) × 2 × 1,10 ≈ 4,93 L"] },
      { title: "Límites de la ficha técnica", body: "Antes de elegir el acabado verifica la resistencia térmica tras el curado completo y las restricciones de uso. Anota el resultado de una muestra sobre el mismo soporte." }
    ],
    faq: [
      { q: "¿Se puede aplicar resina epoxi sobre una mesa de madera barnizada?", a: "Sí, siempre que lijes toda la superficie con grano 120–180 para matizar el barniz antiguo y limpies bien el polvo con alcohol isopropílico." }
    ],
    formDefaults: { surfaceArea: "2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "countertop-epoxy-calculator": {
    calculatorType: "countertop",
    title: "Resina Epoxi para Encimeras de Cocina: Calculadora en L, Recortes y Cantos",
    h1: "Calculadora de Resina Epoxi para Encimeras",
    description: "Calcula cuánta resina epoxi comprar para encimeras de cocina rectas o en L, descontando el hueco del fregadero y sumando cantos frontales y copete.",
    intro: "Suma todos los tramos de la encimera, resta el hueco del fregadero o placa y añade los cantos vistos. Obtén la mezcla exacta con margen antes de empezar.",
    primaryKeyword: "resina epoxi para encimeras",
    supportingKeywords: ["resina epoxi para encimeras de cocina", "encimera de resina epoxi", "calculadora encimera epoxi"],
    searchAliases: ["encimera resina epoxi", "resina epoxi para encimera"],
    answerHeading: "¿Cuánta resina lleva una encimera de cocina de 3,2 m²?",
    answer: "Para 3,2 m² netos (descontando fregadero y placa) a 2 mm de espesor se necesitan 6,4 L brutos. Con un 10 % de margen para rodillo y bordes frontales, planifica entre 7,0 y 7,5 L (~8 kg).",
    bullets: [
      "Permite sumar un segundo tramo en L sin contar la esquina dos veces.",
      "Descuenta recortes de fregadero y vitrocerámica con precisión.",
      "Incluye el área vertical de cantos vistos y copete (salpicadero)."
    ],
    howTo: [
      "Introduce la superficie principal y despliega Tramos adicionales para añadir el segundo tramo y recortes.",
      "Protege electrodomésticos y muebles inferiores con plástico y cinta de carrocero.",
      "Retira el encintado de goteo cuando la resina esté en gel blando, no cuando haya endurecido del todo."
    ],
    mistakes: [
      "Olvidar descontar el hueco del fregadero o sumar la esquina de la L dos veces."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "En la encimera en L mide el segundo tramo desde el final del primero. Descuenta el fregadero solo si el hueco ya está abierto y añade 4 m de cantos vistos.", points: ["2,5 × 0,6 + 3 × 0,6 − 0,6 × 0,5 + 4 × 0,05 = 3,2 m²", "3,2 × 2 × 1,10 = 7,04 L"] },
      { title: "Límites de la ficha técnica", body: "Antes de elegir el acabado verifica la resistencia térmica tras el curado completo y las restricciones de uso. Anota el resultado de una muestra sobre el mismo soporte." }
    ],
    faq: [
      { q: "¿Se puede aplicar resina epoxi sobre una encimera de formica o granito?", a: "Sí, limpiando a fondo la grasa de cocina, lijando con grano 100–120 y aplicando imprimación epoxi adherente antes de la capa decorativa." }
    ],
    formDefaults: { surfaceArea: "3.2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "epoxy-flake-calculator": {
    calculatorType: "flake",
    title: "Calculadora de Escamas (Flakes) para Suelo Epoxi: Kilos y Cajas",
    h1: "Calculadora de Escamas para Suelo Epoxi",
    description: "Calcula cuántos kilos y bolsas de escamas decorativas (flakes o chips de vinilo) necesitas para suelos epoxi con cobertura parcial o saturación completa.",
    intro: "Introduce los m² del suelo y selecciona la densidad de espolvoreo deseada (ligera, media, densa o saturación completa) para calcular el peso total y las cajas necesarias.",
    primaryKeyword: "calculadora escamas suelo epoxi",
    supportingKeywords: ["flakes suelo epoxi consumo", "chips decorativos resina epoxi", "escamas resina garaje"],
    searchAliases: ["escamas suelo epoxi", "calculadora flakes epoxi"],
    answerHeading: "¿Cuántos kilos de escamas necesito para un suelo de 36 m²?",
    answer: "Con el consumo de ejemplo para escamas de ¼ de pulgada sobran casi 6 kg. Comprueba el peso del envase antes de poner el precio y ajusta el consumo con una muestra.",
    bullets: [
      "Compara espolvoreo decorativo parcial frente a saturación completa antideslizante.",
      "Incluye reserva de material y redondeo a envases comerciales.",
      "Aplica a garajes, talleres y locales comerciales."
    ],
    howTo: [
      "Elige m² e introduce la superficie útil del suelo.",
      "Lanza las escamas hacia arriba para que caigan en lluvia uniforme sin formar montones.",
      "Raspa y aspira las escamas sueltas antes de aplicar el barniz de poliuretano o capa transparente."
    ],
    mistakes: [
      "Espolvorear cuando la capa base ya ha empezado a endurecer y no atrapa las escamas."
    ],
    sections: [
      { title: "Ejemplo de cálculo", points: ["36 m² × 0,6103 kg/m² × 1,10 ≈ 24,17 kg", "3 × 10 kg − 24,17 kg ≈ 5,83 kg"] },
      { title: "Ventajas del sistema con escamas en garajes", body: "Las escamas ocultan pequeñas imperfecciones del hormigón, aportan agarre antideslizante y mejoran la resistencia a los arañazos diarios." }
    ],
    faq: [
      { q: "¿Es obligatorio aplicar capa transparente sobre las escamas?", a: "Sí, una capa de sellado transparente (poliuretano alifático o poliaspártico) fija las escamas y facilita la limpieza." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", wastePct: "10" }
  },

  "void-fill-epoxy-calculator": {
    calculatorType: "void-fill",
    title: "Relleno de Grietas y Nudos en Madera con Resina Epoxi (Calculadora mL)",
    h1: "Calculadora de Resina para Grietas y Nudos en Madera",
    description: "Calcula los mL exactos de resina epoxi necesarios para rellenar grietas, fisuras y nudos en tablones de madera con margen para lijado.",
    intro: "Mide largo, ancho medio y profundidad de la grieta en centímetros. Incluye margen de sobrante para lijado y pequeñas pérdidas en el vaso de mezcla.",
    primaryKeyword: "relleno grietas madera resina epoxi",
    supportingKeywords: ["tapar grietas madera con resina", "resina epoxi para nudos madera", "reparar fisuras madera epoxi"],
    searchAliases: ["grietas madera resina epoxi", "calculadora relleno grietas madera"],
    answerHeading: "¿Cuánta resina hace falta para una grieta de 60 cm?",
    answer: "Reserva un 15 % de merma y un 8 % para lijado. Desactiva el exceso si la medida ya incluye el material que retirarás. Consulta cuándo se puede lijar.",
    bullets: [
      "Pensada para pequeños lotes en mL sin desperdiciar resina pigmentada.",
      "Incluye opción de sobrellenado para compensar la merma y dejar a ras al lijar.",
      "Sirve para vigas, mesas rústicas, tablas y restauración de carpintería."
    ],
    howTo: [
      "Aspira bien el serrín y el polvo del interior de la fisura.",
      "Sella el reverso con cinta de embalar o aluminio para evitar fugas.",
      "Rellena 1–2 mm por encima de la cara superior y lija cuando cure por completo."
    ],
    mistakes: [
      "No sellar grietas pasantes por debajo del tablón."
    ],
    sections: [
      { title: "Ejemplo de cálculo", points: ["60 × 3 × 2 = 360 mL", "360 × (1 + 0,15 + 0,08) = 442,8 mL"] },
    ],
    formDefaults: { length: "60", width: "3", depth: "2", wastePct: "15" }
  },

  "epoxy-mixing-ratio-guide": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "mix-ratio" },
    title: "Cómo Mezclar Resina Epoxi: Calculadora de Proporción 1:1, 2:1 y 3:1",
    h1: "Calculadora y Guía de Proporción de Mezcla de Resina Epoxi",
    description: "Calcula los gramos o mL exactos de resina (A) y endurecedor o catalizador (B) en proporciones 1:1, 2:1, 3:1 o personalizadas (100:50, 100:60).",
    intro: "Introduce la cantidad total que quieres preparar y selecciona la proporción del fabricante. Comprueba siempre si tu ficha técnica dosifica por peso (gramos) o por volumen (mL).",
    primaryKeyword: "como mezclar resina epoxi",
    supportingKeywords: ["proporcion resina epoxi", "calculadora de resina 2 1", "como mezclar resina y catalizador"],
    searchAliases: ["proporcion mezcla resina epoxi", "calculadora resina epoxica 2 a 1", "como medir resina y catalizador"],
    answerHeading: "¿Cómo calcular la mezcla 2:1 en resina epoxi?",
    answer: "En una proporción 2:1 (100:50), divide la cantidad total entre 3: para 300 g de mezcla necesitas 200 g de resina (Parte A) y 100 g de endurecedor (Parte B). En 1:1 divides entre 2 (150 + 150). Respeta siempre la base (peso o volumen) de la etiqueta.",
    bullets: [
      "Divide cualquier lote total en Parte A y Parte B en segundos.",
      "Admite proporciones 1:1, 2:1, 3:1 y personalizadas como 100:60 o 100:45.",
      "Aclara por qué una proporción en gramos nunca debe medirse en mililitros."
    ],
    howTo: [
      "Lee en el envase si la proporción es en peso (g) o en volumen (mL).",
      "Usa báscula digital con resolución de 0,1 g o 1 g y tara el vaso antes de pesar.",
      "Comprueba el procedimiento y el tiempo de mezcla en las instrucciones del conjunto A+B."
    ],
    mistakes: [
      "Añadir más catalizador para acelerar el secado: altera la estequiometría y deja la pieza blanda o pegajosa.",
      "Mezclar deprisa batiendo como un huevo e introducir miles de microburbujas."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Para dos tandas iguales tara el recipiente cada vez. La ficha de Fathom indica 100:44 en peso y 2:1 en volumen. Con báscula usa la primera proporción.", points: ["TotalBoat Fathom · 144 g × 100 ÷ 144 = 100 g", "144 g − 100 g = 44 g · 2 × (50 g + 22 g)"] },
    ],

  },

  "epoxy-cost-calculator": {
    calculatorType: "cost",
    title: "Precio de Resina Epoxi: Calculadora de Presupuesto y Kits en Euros",
    h1: "Calculadora de Precio de Resina Epoxi",
    description: "Calcula cuánto cuesta la resina epoxi para tu proyecto en euros. Compara precios de envases de 1 kg, 5 kg y 20 kg y estima el coste real por litro.",
    intro: "Introduce los litros de mezcla que necesitas y el precio de tu proveedor. Compara dos tamaños de envase para ver qué opción minimiza el gasto total.",
    primaryKeyword: "precio resina epoxi",
    supportingKeywords: ["precio de la resina epoxica", "cuanto cuesta la resina epoxica", "resina epoxi precios"],
    searchAliases: ["costo resina epoxi", "calculadora precio resina epoxi"],
    answerHeading: "¿Cuánto cuesta la resina epoxi para un proyecto de 5 litros?",
    answer: "A 28 €/L el coste sin pérdidas sería 140 €. Con un 8 % de margen sube a 151,20 €. Si solo venden kits de 3 L, pagarás 168 € al mismo precio por litro.",
    bullets: [
      "Convierte el volumen calculado en presupuesto claro en euros.",
      "Compara dos formatos de envase lado a lado incluyendo sobrante.",
      "Detecta si combinar dos tamaños del mismo producto ahorra dinero."
    ],
    howTo: [
      "Introduce el volumen total con margen ya incluido.",
      "Divide el precio del kit entre los litros totales de mezcla A+B.",
      "Compara los precios reales de tiendas locales (Leroy Merlin, Obramat, Nazza, Resin Pro)."
    ],
    mistakes: [
      "Comparar el precio por kg con el precio por litro sin aplicar la densidad (~1,1 kg/L)."
    ],
    sections: [
      { title: "Ejemplo de cálculo", points: ["5 L × 1,08 = 5,4 L", "5,4 × 28 = 151,20"] },
      { title: "Qué influye en el precio por kilo de la resina", body: "La transparencia cristalina, los filtros anti-UV y la capacidad de colada profunda encarecen el producto frente a pinturas epoxi pigmentadas para suelos." }
    ],
    faq: [
      { q: "¿Sale más barato comprar un kit grande o varios pequeños?", a: "Casi siempre resulta más económico el envase grande si vas a usar al menos el 75 % del volumen; si sobraría más de la mitad, compara el coste total de compra." }
    ],
    formDefaults: { costUnit: "liters", quantity: "5" }
  },

  "epoxy-unit-converter": {
    formDefaults: { quantity: "1", fromUnit: "kilograms", toUnit: "liters", unit: "metric" },
    category: "converter",
    calculatorType: "converter",
    title: "Densidad Resina Epoxi y Conversor: Litros, mL, Galones y Kilos",
    h1: "Conversor de Unidades y Densidad de Resina Epoxi",
    description: "Convierte litros, mililitros, galones americanos y onzas fluidas, y calcula cuántos litros son 1 kilo de resina epoxi según su densidad.",
    intro: "Pasa fácilmente entre unidades métricas (mL, L, cm³) y medidas americanas (galones, quarts, fl oz), y aprende a convertir kg a litros con la densidad de la ficha técnica.",
    primaryKeyword: "densidad resina epoxi",
    supportingKeywords: ["cuanto pesa 1 litro de resina epoxi", "1 kilo de resina cuantos litros son", "conversor unidades resina"],
    searchAliases: ["densidad de la resina epoxica", "conversor resina epoxi"],
    answerHeading: "¿Cuánto pesa 1 litro de resina epoxi y cuántos litros es 1 kg?",
    answer: "Una resina transparente sin cargas tiene una densidad aproximada de 1,10 kg/L: 1 litro pesa ~1,10 kg y 1 kg equivale a ~0,91 L (910 mL). Las resinas pigmentadas para suelo (como Sikafloor-264) rondan 1,40 kg/L (1 kg ≈ 0,71 L).",
    bullets: [
      "Convierte al instante entre litros, mL, galones US, quarts y fl oz.",
      "Imprescindible para seguir guías o calculadoras en medidas imperiales.",
      "Explica la conversión exacta masa ↔ volumen mediante la densidad A+B."
    ],
    howTo: [
      "Introduce la cantidad y elige unidad de entrada y salida.",
      "Para convertir kilos a litros, divide los kg entre la densidad (kg/L) indicada en la hoja técnica.",
      "Recuerda que 1 cm³ = 1 mL y 1.000 mL = 1 L."
    ],
    mistakes: [
      "Suponer que 1 kg de resina equivale exactamente a 1 litro."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Comprueba temperatura y densidad de A+B. El segundo valor procede de la ficha francesa de Sikafloor-151 a 23 °C. Para volver a kg multiplica los litros por la misma densidad.", points: ["1 kg ÷ 1,10 kg/L ≈ 909 mL", "1 kg ÷ 1,47 kg/L ≈ 680 mL"] },
      { title: "Equivalencias útiles para tus cálculos", body: "1 galón US = 3,785 L | 1 quart US = 0,946 L | 1 fl oz US = 29,57 mL | 1 m² × 1 mm de espesor = 1 L." }
    ],
    faq: [
      { q: "¿Dónde encuentro la densidad de mi resina?", a: "En la ficha técnica (TDS) bajo el apartado 'Densidad de la mezcla' o 'Peso específico a 20 °C' en g/cm³ o kg/L." }
    ]
  },

  "epoxy-seal-coat-calculator": {
    calculatorType: "seal-coat",
    title: "Calculadora de Capa de Sellado e Imprimación Epoxi (Seal Coat)",
    h1: "Calculadora de Capa de Sellado Epoxi",
    description: "Calcula los mL o litros exactos de resina para la capa de sellado fina (seal coat) sobre madera o soporte poroso antes de la colada principal.",
    intro: "La capa de sellado cierra los poros de la madera o del soporte para frenar la salida de aire durante el curado. Calcula la cantidad justa sin excesos.",
    primaryKeyword: "capa de sellado resina epoxi",
    supportingKeywords: ["imprimacion epoxi madera", "sellar madera antes de resina", "consumo capa sellado"],
    searchAliases: ["calculadora capa sellado epoxi", "seal coat resina epoxi"],
    answerHeading: "¿Cuánta resina usar para la capa de sellado?",
    answer: "Para 3 m² de madera con una capa fina de 0,3 mm se requieren 0,9 L brutos (~1,0 L con 10 % de margen). En maderas muy abiertas conviene aplicar dos manos muy finas a brocha o espátula.",
    bullets: [
      "Calcula capas finas de 0,2 a 0,5 mm específicas para tapaporos.",
      "Reduce de forma notable las burbujas en la capa final de acabado.",
      "Permite trabajar por espesor en mm o por rendimiento de imprimación (m²/L)."
    ],
    howTo: [
      "Mide la superficie total incluyendo los cantos porosos de la madera.",
      "Extiende una película muy fina con espátula o brocha de cerda corta.",
    ],
    mistakes: [
      "Saltarse la capa de sellado en madera seca y esperar eliminar todo el aire solo con soplete."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Compara el espesor teórico con un rendimiento supuesto de 4 m²/L. Usa un solo método por mano. El intervalo de repintado depende del sistema y la temperatura.", points: ["3 × 0,3 × 1,10 = 0,99 L", "3 ÷ 4 × 1,10 = 0,825 L"] },
    ],
    formDefaults: { surfaceArea: "3", thickness: "0.3", coats: "1", wastePct: "10" }
  },

  "resin-mold-calculator": {
    calculatorType: "mold",
    supportsCount: true,
    title: "Moldes para Resina Epoxi: Calculadora de Volumen en mL y Series",
    h1: "Calculadora de Resina para Moldes de Silicona",
    description: "Calcula los mL de resina epoxi para moldes de silicona rectangulares, redondos o de capacidad medida. Suma múltiples cavidades y grupos de piezas.",
    intro: "Calcula por dimensiones interiores en centímetros o introduce la capacidad exacta medida con agua en mL. Ideal para manualidades, llaveros, bandejas y joyería.",
    primaryKeyword: "moldes para resina epoxi",
    supportingKeywords: ["moldes de silicona para resina epoxi", "resina epoxi para moldes", "manualidades resina epoxi"],
    searchAliases: ["calculadora moldes resina epoxi", "molde resina epoxi calculo"],
    answerHeading: "¿Cómo calcular cuánta resina cabe en un molde de silicona?",
    answer: "En moldes geométricos multiplica largo × ancho × profundidad en cm (= mL). En moldes con formas irregulares, llena el molde con agua y pésala en báscula digital (1 g de agua = 1 mL). Seca completamente el molde antes de verter resina.",
    bullets: [
      "Permite elegir entre dimensiones interiores en cm o capacidad conocida en mL.",
      "Suma series de piezas iguales y hasta tres tamaños distintos en un solo lote.",
      "Añade margen de pérdida en vasos y separa Parte A y Parte B."
    ],
    howTo: [
      "Mide el interior útil del molde en cm y el número de cavidades.",
      "Para figuras irregulares, usa Capacidad conocida del molde tras medir con agua.",
      "Añade un 10 % de margen en lotes pequeños para compensar el residuo en el vaso."
    ],
    mistakes: [
      "Dejar restos de humedad en el molde tras medir con agua: la humedad provoca velado blanco y fallos de curado."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "En moldes de esquinas redondeadas sustituye el volumen rectangular por los 110 mL medidos. Suma los dos moldes pequeños antes de aplicar el 10 %.", points: ["6 × 10 × 10 × 1,2 = 720 mL", "(6 × 110 + 2 × 35) × 1,10 = 803 mL"] },
      { title: "Pasar de mL a gramos en manualidades", body: "Multiplica los mL totales por la densidad de la mezcla (~1,10 g/mL). Para 100 mL prepara aproximadamente 110 g en báscula." }
    ],
    faq: [
      { q: "¿Qué resina es mejor para moldes de silicona?", a: "Una resina transparente de baja viscosidad para piezas de hasta 1–2 cm; para bloques de mayor grosor usa resina de colada profunda." }
    ],
    formDefaults: { length: "10", width: "10", depth: "1.2", count: "6", wastePct: "10" }
  },

  "resin-coaster-calculator": {
    calculatorType: "coaster",
    supportsCount: true,
    title: "Calculadora de Resina para Posavasos: mL por Pieza y Juegos Completos",
    h1: "Calculadora de Resina para Posavasos",
    description: "Calcula los mL exactos de resina epoxi para posavasos redondos o cuadrados en juegos de 4, 6 u 8 unidades, con mezcla A+B y margen.",
    intro: "Elige formato redondo o cuadrado, introduce el diámetro o lado en centímetros, el grosor y el número de posavasos para mezclar la cantidad justa.",
    primaryKeyword: "calculadora posavasos resina epoxi",
    supportingKeywords: ["cuanta resina para posavasos", "posavasos resina epoxi ml", "molde posavasos resina"],
    searchAliases: ["posavasos resina calculo", "resina para posavasos"],
    answerHeading: "¿Cuántos mL de resina lleva un juego de 6 posavasos?",
    answer: "Un posavasos redondo de 10 cm de diámetro y 0,5 cm de grosor ocupa 39,27 mL. Para 6 unidades son 235,62 mL brutos; con un 8 % de margen prepara 254,5 mL (~280 g).",
    bullets: [
      "Calcula series completas en mL sin desperdiciar resina teñida.",
      "Compatible con moldes redondos, cuadrados y hexagonales aproximados.",
      "Separa Parte A y Parte B y estima el coste del juego."
    ],
    howTo: [
      "Mide el diámetro interior del molde en cm y la altura de llenado (0,5–0,8 cm).",
      "Indica el número total de posavasos del juego.",
      "Añade un 8–10 % de margen para vasos y pigmentación."
    ],
    mistakes: [
      "Preparar lotes demasiado pequeños (menos de 30 g) donde una desviación de 1 g altera la proporción."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Pasar a cuadrados de lado igual al diámetro añade 69,53 mL. Un kit de 250 mL cubre seis círculos solo si reduces el margen.", points: ["6 × π × 5² × 0,5 × 1,08 ≈ 254,47 mL", "6 × 10² × 0,5 × 1,08 = 324 mL"] },
      { title: "Límites de la ficha técnica", body: "Antes de elegir el acabado verifica la resistencia térmica tras el curado completo y las restricciones de uso. Anota el resultado de una muestra sobre el mismo soporte." }
    ],
    faq: [
      { q: "¿Cuánto grosor debe tener un posavasos de resina?", a: "Entre 5 y 8 mm para mantener rigidez y no doblarse con tazas calientes." }
    ],
    formDefaults: { diameter: "10", depth: "0.5", count: "6", wastePct: "8" }
  },

  "resin-dice-calculator": {
    calculatorType: "dice",
    supportsCount: true,
    title: "Calculadora de Resina para Dados de Rol: Volumen de Moldes en mL",
    h1: "Calculadora de Resina para Dados de Rol",
    description: "Calcula cuántos mL de resina epoxi preparar para juegos de 7 dados poliédricos o dados cúbicos, con margen para tapa y pérdidas en vaso.",
    intro: "Usa la capacidad medida de tu molde de set de rol o calcula dados cúbicos. Ajusta el número de juegos para aprovechar cada mezcla.",
    primaryKeyword: "calculadora dados resina epoxi",
    supportingKeywords: ["dados rol resina ml", "cuanta resina para dados", "molde dados resina volumen"],
    searchAliases: ["dados de resina calculo", "resina dados rol"],
    answerHeading: "¿Cuánta resina lleva un set de 7 dados de rol?",
    answer: "El primer cálculo es para dos cubos. El segundo usa dos juegos con una capacidad medida de 35 mL por juego. Comprueba si la medición incluye los canales.",
    bullets: [
      "Calcula juegos múltiples en un mismo lote para mejorar la precisión del pesaje.",
      "Alterna entre bloque cúbico y capacidad medida del molde.",
      "Incluye margen extra para lotes pequeños en mL."
    ],
    howTo: [
      "Introduce la capacidad real de tu molde de 7 dados en mL.",
      "Añade un 15–20 % de margen para evitar huecos en las caras superiores.",
      "Vierte despacio en hilo fino desde un lateral para reducir aire atrapado."
    ],
    mistakes: [
      "Cerrar la tapa del molde demasiado rápido sin llenar ligeramente el borde de rebose."
    ],
    sections: [
      { title: "Ejemplo de cálculo", points: ["2 × 1,6³ × 1,15 ≈ 9,42 mL", "2 × 35 × 1,15 = 80,5 mL"] },
      { title: "Eliminar burbujas en dados transparentes", body: "Una olla a presión (2–3 bar) elimina por completo las microburbujas; si no tienes, atempera la resina A en baño maría templado antes de mezclar." }
    ],
    faq: [
      { q: "¿Por qué conviene hacer 2 juegos de dados a la vez?", a: "Un lote de 70–80 mL reduce el error relativo de la báscula y aprovecha mejor la resina restante." }
    ],
    formDefaults: { count: "2", wastePct: "15" }
  },

  "resin-art-pricing-calculator": {
    calculatorType: "pricing",
    title: "Calculadora de Precio para Artesanías en Resina: Margen, Mano de Obra y Comisiones",
    h1: "Calculadora de Precio de Artesanías en Resina",
    description: "Calcula el precio de venta rentable para tus piezas de resina epoxi (joyería, posavasos, bandejas) incluyendo resina, mano de obra, fallos y comisiones.",
    intro: "Introduce consumo en mL, precio de la resina, pigmentos, embalaje, horas de trabajo, porcentaje de piezas defectuosas y comisión de venta para calcular un precio rentable.",
    primaryKeyword: "calculadora precio artesanias resina",
    supportingKeywords: ["como poner precio a piezas de resina", "cuanto cobrar artesanias resina epoxi", "margen piezas resina"],
    searchAliases: ["precio venta piezas resina", "calcular precio artesanias resina"],
    answerHeading: "¿Cómo calcular el precio de venta de una artesanía en resina?",
    answer: "Suma coste directo (resina, pigmentos, desgaste de moldes, embalaje y tu mano de obra), ajusta por la tasa de piezas fallidas y divide entre (1 − comisión − margen). Así obtienes margen neto real y no un simple multiplicador.",
    bullets: [
      "Contabiliza tu tiempo de lijado, desmolde y acabado como coste real.",
      "Ajusta automáticamente el coste por piezas con defectos o burbujas.",
      "Descuenta comisiones de Etsy, Wallapop, Amazon Handmade o pasarelas de pago."
    ],
    howTo: [
      "Introduce el volumen de resina por pieza y el precio real por litro.",
      "Asigna una parte del coste del molde y tus horas reales de trabajo.",
      "Añade comisiones de plataforma y tu objetivo de beneficio neto."
    ],
    mistakes: [
      "Fijar precios multiplicando solo el coste de la resina por 3 sin cobrar horas de acabado ni comisiones."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Con coste directo de 18 € y un 10 % de descartes, cada pieza vendible cuesta 20 €. De 30 € resta 1 € fijo y 3 € de comisión. Quedan 6 € de beneficio.", points: ["18 ÷ (1 − 0,10) = 20", "(20 + 1) ÷ (1 − 0,10 − 0,20) = 30"] },
      { title: "Amortización de moldes de silicona", body: "Divide el precio del molde entre las 15–25 coladas útiles que soporta antes de perder brillo y suma ese importe a Suministros." }
    ],
    faq: [
      { q: "¿Incluye IVA o gastos de envío?", a: "Solo si los añades en tus costes fijos o aplicas el impuesto correspondiente sobre el precio calculado." }
    ]
  },

  "epoxy-cost-per-square-foot": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "area-cost" },
    title: "Coste de Resina Epoxi por m²: Tableros, Encimeras y Barras en Euros",
    h1: "Coste de Resina Epoxi por m²",
    description: "Calcula cuánto cuesta el metro cuadrado de resina epoxi según el espesor en milímetros y el precio por litro en euros para mesas, barras y encimeras.",
    intro: "Compara rápidamente el coste de material por m² a 0,5 mm, 1 mm, 2 mm y 3 mm y añade otros costes por superficie si deseas estimar el proyecto completo.",
    primaryKeyword: "coste resina epoxi por m2",
    supportingKeywords: ["precio m2 resina epoxi", "resina epoxi precio m2", "cuanto cuesta el m2 de resina"],
    searchAliases: ["costo por m2 resina epoxi", "precio metro cuadrado resina epoxi"],
    answerHeading: "¿Cuánto cuesta el m² solo en resina epoxi?",
    answer: "Como 1 m² a 1 mm consume 1 litro (1,1 L con 10 % de margen), con una resina a 28 €/L el material cuesta 30,80 €/m² a 1 mm y 61,60 €/m² a 2 mm. En pintura fina de 0,3 mm baja a unos 9,20 €/m².",
    bullets: [
      "Relaciona de forma directa espesor (mm) y coste por metro cuadrado (€/m²).",
      "Separa el material de costes adicionales opcionales por m².",
      "Ideal para presupuestar barras de bar, encimeras y mesas a medida."
    ],
    howTo: [
      "Introduce la superficie en m² y el espesor por capa en mm.",
      "Pon el precio real por litro mezclado de tu proveedor.",
      "Comprueba cómo cambia el €/m² al pasar de 1 mm a 2 mm o 3 mm."
    ],
    mistakes: [
      "Mezclar precios de pintura fina de suelo con presupuestos de recubrimiento grueso de 2–3 mm."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Reparte el alquiler fijo por superficie. En 2,5 m², 100 € añaden 40 €/m². En 10 m² el mismo alquiler añade solo 10 €/m².", points: ["2,5 × 2 × 1,10 = 5,5 L", "5,5 × 28 ÷ 2,5 = 61,60"] },
      { title: "Efecto directo del espesor sobre el presupuesto", body: "Cada milímetro adicional añade exactamente 1 L/m² (antes de margen). Comprueba siempre qué espesor real incluye cada presupuesto." }
    ],
    faq: [
      { q: "¿El cálculo incluye mano de obra?", a: "Por defecto muestra solo el coste de resina; puedes añadir mano de obra en Otros costes por superficie." }
    ],
    formDefaults: { surfaceArea: "2.5", thickness: "2", wastePct: "10" }
  },

  "epoxy-floor-thickness": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "film-thickness" },
    title: "Espesor de Suelo de Resina Epoxi: mm, Mils y Sistemas Interior/Exterior",
    h1: "Guía y Calculadora de Espesor de Suelo de Resina Epoxi",
    description: "Descubre qué espesor en mm necesita un suelo de resina epoxi interior, garaje o nave industrial y convierte película húmeda en película seca.",
    intro: "Calcula el espesor seco real a partir de la película húmeda y el porcentaje de sólidos en volumen de tu producto. Los sistemas 100 % sólidos no merman al secar.",
    primaryKeyword: "suelo de resina epoxi interior",
    supportingKeywords: ["espesor suelo resina epoxi", "grosor resina epoxi suelo", "suelos de resina epoxi para viviendas"],
    searchAliases: ["espesor pavimento epoxi", "cuantos mm tiene un suelo epoxi"],
    answerHeading: "¿Qué espesor debe tener un suelo de resina epoxi?",
    answer: "Con un 80 % de sólidos en volumen, dos manos húmedas de 10 mil dan unos 0,406 mm secos. Comprueba la unidad. Un mil es una milésima de pulgada.",
    bullets: [
      "Convierte espesor húmedo en seco teniendo en cuenta el porcentaje de sólidos.",
      "Distingue entre pintura fina, autonivelante decorativo y mortero industrial.",
      "Vincula el espesor elegido con los litros o kilos por m² necesarios."
    ],
    howTo: [
      "Elige m² e introduce la superficie total.",
      "Comprueba el porcentaje de sólidos en volumen en la ficha (100 % para epoxi puro; 45–65 % para pinturas al agua).",
      "Verifica si el espesor final cubre la rugosidad de tu hormigón."
    ],
    mistakes: [
      "Confundir una pintura de 0,3 mm con un pavimento autonivelante continuo de 2 mm."
    ],
    sections: [
      { title: "Ejemplo de cálculo", points: ["10 mil × 0,0254 = 0,254 mm", "0,254 × 0,80 × 2 = 0,4064 mm"] },
      { title: "Suelos interiores de vivienda vs exteriores antideslizantes", body: "En vivienda interior se busca un autonivelante liso de 2 mm con sellado mate o satinado anti-UV; en terrazas y exteriores conviene añadir árido de cuarzo fino antideslizante y capa final alifática." }
    ],
    faq: [
      { q: "¿Cuánto espesor aporta una capa de 0,25 kg/m²?", a: "En una resina 100 % sólidos de 1,40 kg/L, 0,25 kg/m² equivalen a unos 0,18 mm por mano (0,36 mm en dos manos)." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "totalboat-epoxy-kit-calculator": {
    calculatorType: "totalboat-kits",
    title: "Calculadora de Kits TotalBoat TableTop: Envases y Comparativa",
    h1: "Calculadora de Kits TotalBoat TableTop",
    description: "TotalBoat TableTop · 2 US qt, 1 US gal, 2 US gal. Compara tres formatos de mezcla A+B. Un kit de 2 galones reduce los envases pero deja unos 2,39 L. Introduce los tres precios para comparar el coste total.",
    intro: "Planifica proyectos que utilizan la resina TotalBoat TableTop a partir de medidas métricas en m² y mm, comparando menor sobrante y menor número de envases.",
    primaryKeyword: "calculadora kits totalboat",
    supportingKeywords: ["totalboat tabletop rendimiento", "kits totalboat epoxi", "cuanto cubre totalboat"],
    searchAliases: ["totalboat calculadora epoxi", "kit totalboat resina"],
    answerHeading: "¿Cuántos m² cubre un kit TotalBoat TableTop de 1 galón?",
    answer: "Un kit mezclado de 1 galón americano (3,785 L) cubre aproximadamente 1,89 m² a 2 mm de espesor o 1,26 m² a 3 mm antes de aplicar el margen de seguridad.",
    bullets: [
      "2 US qt · 1 US gal · 2 US gal (A+B)",
      "Compara la opción con menos envases y la opción con menos desperdicio.",
      "Acepta entradas en m² y mm con conversión exacta a litros."
    ],
    howTo: [
      "Introduce tu superficie en m² y el espesor deseado en mm.",
      "Ajusta el margen de desperdicio y los bordes.",
      "Añade precios reales en el desplegable opcional para comparar el coste total."
    ],
    mistakes: [
      "Usar TableTop en coladas gruesas de mesa río en lugar de una resina de colada profunda."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "Compara tres formatos de mezcla A+B. Un kit de 2 galones reduce los envases pero deja unos 2,39 L. Introduce los tres precios para comparar el coste total.", points: ["2,4 × 2 × 1,08 = 5,184 L", "1 US gal + 2 US qt ≈ 5,678 L → +0,494 L"] },
    ],
    formDefaults: { surfaceArea: "2.4", thickness: "2", wastePct: "8" }
  },

  "basement-epoxy-floor-cost": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "local-price" },
    title: "Precio Suelo Epoxi Sótano: Coste por m², Humedad e Imprimación",
    h1: "Precio de Suelo Epoxi para Sótano y Planta Baja",
    description: "Calcula el precio por m² de revestir un sótano con resina epoxi en euros, incluyendo imprimación antihumedad, preparación del hormigón e instalación.",
    intro: "Estima el presupuesto real de un sótano separando material, preparación del soporte, barrera de vapor e instalación para comparar presupuestos de aplicadores.",
    primaryKeyword: "precio suelo epoxi sotano",
    supportingKeywords: ["suelo resina epoxi sotano", "epoxi sotano humedad", "coste suelo epoxi sotano m2"],
    searchAliases: ["suelo epoxi sotano precio", "resina epoxi para sotano"],
    answerHeading: "¿Cuánto cuesta poner resina epoxi en un sótano de 24 m²?",
    answer: "Para 24 m², el presupuesto de ejemplo suma 652 € o 27,17 €/m². Incluye 10,56 L de mezcla, 288 € de mano de obra y 100 € de preparación.",
    bullets: [
      "Separa material, preparación fija y mano de obra para auditar ofertas.",
      "Recuerda incluir barrera de vapor en soleras en contacto con el terreno.",
      "Permite calcular por m²/L, kg/m² o espesor húmedo en mm."
    ],
    howTo: [
      "Introduce los m² netos del sótano y comprueba primero la humedad de la losa.",
      "Si el hormigón presenta humedad ascendente, añade una imprimación epoxi tolerante a humedad.",
      "Compara el total con un presupuesto cerrado del instalador."
    ],
    mistakes: [
      "Aplicar epoxi estándar sobre un sótano con presión freática sin prueba de humedad, provocando ampollas."
    ],
    sections: [
      { title: "Ejemplo de cálculo", body: "En el sótano separa el coste de medir la humedad. Suma la barrera aprobada, si procede, a la preparación fija. En este ejemplo añadir 240 € aumenta el precio 10 €/m².", points: ["24 × 2 ÷ 5 × 1,10 = 10,56 L", "10,56 × 25 + 24 × 12 + 100 = 652"] },
    ],
    formDefaults: { surfaceArea: "24" }
  }
};
