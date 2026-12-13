// 15 guides + 8 hub/info/legal pages = 23 pages for Spanish (es).

export const esGuidesInfo = {
  "epoxy-coverage-chart": {
    pageType: "guide",
    category: "guide",
    title: "Tabla de Rendimiento de Resina Epoxi por m² (1 Litro, 1 kg y Espesores)",
    h1: "Tabla de Rendimiento de Resina Epoxi por m²",
    description: "Consulta cuántos m² cubre 1 litro, 1 kilo, 5 kg y 20 L de resina epoxi o epóxica desde 0,3 mm hasta 3 mm de espesor húmedo.",
    intro: "Tabla de referencia rápida para convertir espesor en mm, litros por m² y kilos por m² antes de pedir tu resina epoxi.",
    primaryKeyword: "tabla rendimiento resina epoxi",
    supportingKeywords: ["tabla consumo resina epoxi m2", "cuanto cubre 1 kg de resina epoxi", "rendimiento pintura epoxica por m2"],
    searchAliases: ["tabla consumo resina epoxi", "cuanto rinde 1 kilo de resina epoxi"],
    answerHeading: "¿Cuántos m² cubre 1 litro y 1 kg de resina epoxi?",
    answer: "A 1 mm de espesor, 1 litro cubre exactamente 1 m² neto (0,91 m² con 10 % de margen). Con densidad de 1,10 kg/L, 1 kg (~0,91 L) cubre 0,91 m² a 1 mm o 0,45 m² a 2 mm. En pintura fina para suelo (0,25 kg/m² por mano), 1 kg rinde hasta 4 m² en una capa.",
    sections: [
      { title: "Ejemplo de cálculo", body: "¿Qué cambia al sustituir el producto? El primer divisor convierte el peso total en litros. El último añade un 10 % de margen. Comprueba la densidad de A+B antes de copiar el rendimiento.", points: ["5 kg ÷ 1,10 kg/L ÷ 2 mm ÷ 1,10 ≈ 2,07 m²", "5 kg ÷ 1,47 kg/L ÷ 2 mm ÷ 1,10 ≈ 1,55 m²"] },
      {
        title: "Tabla completa por espesor (densidad típica 1,10 kg/L)",
        table: {
          headers: ["Espesor húmedo", "Litros / m²", "Kg / m²", "m² por 1 L", "m² por 1 kg"],
          rows: [
            ["0,3 mm (sellado / pintura)", "0,30 L", "0,33 kg", "3,33 m²", "3,03 m²"],
            ["0,5 mm (pintura gruesa)", "0,50 L", "0,55 kg", "2,00 m²", "1,82 m²"],
            ["1,0 mm (revestimiento fino)", "1,00 L", "1,10 kg", "1,00 m²", "0,91 m²"],
            ["2,0 mm (autonivelante / mesa)", "2,00 L", "2,20 kg", "0,50 m²", "0,45 m²"],
            ["3,0 mm (recubrimiento grueso)", "3,00 L", "3,30 kg", "0,33 m²", "0,30 m²"]
          ],
          note: "Valores geométricos netos sin margen (añade 8–12 %). Para sistemas pigmentados de suelo (~1,40 kg/L), multiplica L/m² por 1,40."
        }
      },
      { title: "¿Cuánto cubre un kit de 5 kg o 20 litros?", body: "Un envase de 20 L a 1 mm cubre 20 m² netos (18,18 m² con 10 % de margen) o 9,09 m² a 2 mm. Si aplicas dos manos de pintura epoxi a 0,25 kg/m², un kit de 5 kg cubre 10 m² completos antes de margen." }
    ],
    faq: [
      { q: "¿Por qué en obra real necesito más resina que en la tabla?", a: "La porosidad del hormigón, los pequeños desniveles y el residuo en rodillos y cubos suelen absorber entre un 8 % y un 15 % adicional." }
    ]
  },

  "how-to-measure-a-river-table-for-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Cómo Medir una Mesa de Madera y Resina Epoxi (River Table) sin Errores",
    h1: "Cómo Medir una Mesa de Madera y Resina Epoxi",
    description: "Aprende el método por secciones para medir canales irregulares de borde vivo en mesas de resina epoxi y calcular el volumen exacto.",
    intro: "Los bordes naturales de la madera cambian de ancho a lo largo de la mesa. Medir por secciones te evita quedarte corto en mitad de una colada profunda.",
    primaryKeyword: "como medir mesa resina epoxi",
    supportingKeywords: ["medir mesa rio resina", "calcular ancho medio mesa madera", "medir canal resina epoxica"],
    searchAliases: ["medir river table resina", "como medir mesa rio"],
    answerHeading: "¿Cómo se mide correctamente un canal irregular de madera?",
    answer: "Divide el largo total de la mesa en 4 a 6 tramos iguales, mide el ancho interior en el centro de cada tramo y calcula la media. Multiplica largo × ancho medio × grosor en cm y divide entre 1.000 para obtener litros.",
    comparisonColumn: "Tramo",
    sections: [
      { title: "Ejemplo de cálculo", body: "Divide los 180 cm en tres tramos iguales y mide el ancho medio de cada uno a la altura del vertido. Usar solo el mayor sumaría 2,052 L. Si cambia la profundidad, calcula cada tramo por separado.", points: ["60 × (12 + 15 + 18) × 3,8 ÷ 1 000 = 10,26 L", "180 × 18 × 3,8 ÷ 1 000 = 12,312 L"] },
      { title: "Pasos recomendados antes de comprar", body: "1) Coloca los tablones ya cepillados dentro del molde en su posición final. 2) Marca secciones cada 30 cm. 3) Anota cada ancho interior y el grosor real de llenado. 4) Añade entre un 10 % y un 15 % para absorción y desperdicio." }
    ],
    faq: [
      { q: "¿Conviene quitar la corteza antes de medir?", a: "Sí, retira toda corteza suelta y cepilla los bordes antes de tomar las medidas definitivas." }
    ]
  },

  "deep-pour-vs-table-top-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Resina de Colada Profunda vs Resina de Recubrimiento: Cuál Elegir",
    h1: "Resina de Colada Profunda vs Recubrimiento (Table Top)",
    description: "Cómo leer el límite de una resina de colada · La ficha de FlowCast indica de 13 a 38 mm para hasta 30 L en las condiciones descritas.",
    intro: "¿Cómo se distribuyen los mismos 3 L en un tablero fino y un canal estrecho?",
    primaryKeyword: "resina colada profunda vs recubrimiento",
    supportingKeywords: ["resina alto espesor vs revestimiento", "que resina usar para mesa", "diferencia resina colada y recubrimiento"],
    searchAliases: ["colada profunda vs recubrimiento", "deep pour vs table top epoxi"],
    answerHeading: "¿Cuándo usar resina de recubrimiento y cuándo de colada profunda?",
    answer: "Ambos proyectos usan 3 L. Para la encimera comprueba la nivelación y el espesor mínimo. Para el canal revisa juntos los límites de altura y volumen, el material del molde y la temperatura de ensayo.",
    comparisonColumn: "Área",
    sections: [
      { title: "Ejemplo de cálculo", body: "1,5 m² × 2 mm = 3 L", points: ["0,10 m² × 30 mm = 3 L"] },
      { title: "Cómo comprobarlo en obra", body: "La altura admisible depende de la formulación. Busca la tabla del fabricante para la geometría de la pieza y anota las restricciones por capa y por mezcla." },
      { title: "Cómo leer el límite de una resina de colada", body: "La ficha de FlowCast indica de 13 a 38 mm para hasta 30 L en las condiciones descritas. El canal de 30 mm supera este primer filtro. La película de 2 mm queda por debajo. Confirma la versión del producto antes de elegir." }
    ]
  },

  "epoxy-waste-factor-guide": {
    pageType: "guide",
    category: "guide",
    title: "Margen de Desperdicio en Resina Epoxi: Qué Porcentaje Añadir",
    h1: "Guía de Margen de Desperdicio para Resina Epoxi",
    description: "Cómo aislar la pérdida fija · Si quedan 20 mL en el vaso por tanda, cuatro tandas pierden 80 mL.",
    intro: "Comprueba cómo cambia el pedido de kits de 5 L al variar la merma sobre 8,8 L netos.",
    primaryKeyword: "margen desperdicio resina epoxi",
    supportingKeywords: ["cuanta resina extra comprar", "merma resina epoxi", "margen seguridad resina"],
    searchAliases: ["porcentaje sobrante resina epoxi", "factor desperdicio resina"],
    answerHeading: "¿Cuánto margen de seguridad debo sumar?",
    answer: "El tercer kit entra al superar aproximadamente el 13,64 % de margen. Compara el gasto de un tramo de prueba con su volumen teórico. Descuenta los cantos ya medidos antes de atribuir la diferencia a pérdidas.",
    comparisonColumn: "Margen",
    sections: [
      { title: "Ejemplo de cálculo", body: "8,8 L × 1,08 = 9,504 L → 2 × 5 L", points: ["8,8 L × 1,15 = 10,12 L → 3 × 5 L"] },
      { title: "Cómo comprobarlo en obra", body: "Pesa el material antes y después de la prueba. Si calculaste 500 g y gastaste 560 g, el exceso es del 12 %. Repite sobre el mismo tipo de superficie." },
      { title: "Cómo aislar la pérdida fija", body: "Si quedan 20 mL en el vaso por tanda, cuatro tandas pierden 80 mL. Es el 8 % de 1 L y solo el 1 % de 8 L. Repite la prueba con el mismo vaso y el número de tandas previsto." }
    ]
  },

  "polyaspartic-vs-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Poliaspártico vs Epoxi: Precio, Resistencia UV y Durabilidad en Suelos",
    h1: "Suelo Poliaspártico vs Epoxi: Comparativa Real",
    description: "¿Se compara la misma protección? · Solicita la referencia de cada capa y el ensayo de variación de color.",
    intro: "¿Compensa el acabado el cierre del garaje? Compara dos sistemas con la misma base y precios hipotéticos por litro.",
    primaryKeyword: "poliaspartico vs epoxi",
    supportingKeywords: ["resina poliaspartica o epoxi", "epoxi exterior sol amarillea", "suelo garaje poliaspartico"],
    searchAliases: ["poliaspartico o epoxi", "diferencia epoxi poliaspartico"],
    answerHeading: "¿Qué diferencia a un suelo poliaspártico de uno epoxi?",
    answer: "Compara dos manos de epoxi con una base y un acabado poliaspártico compatible. En este presupuesto ficticio en euros la diferencia es 1 €/m². Pide datos de cambio de color al sol, intervalo de repintado y apertura al tráfico.",
    comparisonColumn: "Área",
    sections: [
      { title: "Ejemplo de cálculo", body: "36 m² × 2 × 0,20 L/m² × 25 = 360", points: ["36 m² × (0,20 L/m² × 25 + 0,15 L/m² × 40) = 396"] },
      { title: "Cómo comprobarlo en obra", body: "Valora el cierre del garaje. Si ahorrar un día vale 50 y el suplemento es 36, la ventaja es 14. Confirma el plazo por escrito para las condiciones de la obra." },
      { title: "¿Se compara la misma protección?", body: "Solicita la referencia de cada capa y el ensayo de variación de color. Compara espesor seco, preparación, textura y mantenimiento. Si una oferta omite la preparación del hormigón, pide ese importe antes de calcular el suplemento por m²." }
    ]
  },

  "epoxy-floor-pros-and-cons": {
    pageType: "guide",
    category: "guide",
    title: "Suelo de Resina Epoxi: Ventajas, Desventajas y Durabilidad Real",
    h1: "Suelo de Resina Epoxi: Ventajas y Desventajas",
    description: "¿Cuánto cuesta un parche pequeño? · Si el envase mínimo es de 2 kg, un parche de 0,5 kg usa solo un cuarto de la compra.",
    intro: "Compara un parche con la renovación completa usando 0,25 kg/m² y envases de 2 kg.",
    primaryKeyword: "suelo resina epoxi ventajas y desventajas",
    supportingKeywords: ["problemas suelo resina epoxi", "durabilidad suelo epoxi", "suelo resina epoxi opiniones"],
    searchAliases: ["ventajas desventajas suelo epoxi", "inconvenientes resina epoxi suelo"],
    answerHeading: "¿Merece la pena un suelo de resina epoxi y cuánto dura?",
    answer: "Un suelo continuo facilita la limpieza, pero un parche puede quedar a la vista. Compara renovar todo con reparar la zona de rodadura. Anota color, lote y textura y prueba la limpieza de una muestra antideslizante.",
    comparisonColumn: "Reparación",
    sections: [
      { title: "Ejemplo de cálculo", body: "24 m² × 0,25 kg/m² = 6 kg", points: ["2 m² × 0,25 kg/m² = 0,5 kg"] },
      { title: "Cómo comprobarlo en obra", body: "La vida útil depende de cargas, agua y mantenimiento. Pide las exclusiones de garantía por neumáticos, arañazos y humedad. Incluye la renovación del acabado al comparar con gres." },
      { title: "¿Cuánto cuesta un parche pequeño?", body: "Si el envase mínimo es de 2 kg, un parche de 0,5 kg usa solo un cuarto de la compra. Revisa el mínimo de mezcla y si aún se vende la textura original." }
    ]
  },

  "how-to-epoxy-a-garage-floor": {
    pageType: "guide",
    category: "guide",
    title: "Cómo Aplicar Resina Epoxi en Suelos y Garajes Paso a Paso",
    h1: "Cómo Aplicar Resina Epoxi en Suelos Paso a Paso",
    description: "Cuándo revisar el consumo · Si la primera franja gasta 2,7 kg, mide el ancho real.",
    intro: "Planifica el suelo por franjas de 9 m². Compara el consumo acumulado por mano con el previsto antes de abrir otro envase.",
    primaryKeyword: "como aplicar resina epoxi en suelos",
    supportingKeywords: ["como aplicar resina epoxi", "aplicar resina epoxi garaje", "como aplicar resina epoxica"],
    searchAliases: ["como poner resina epoxi en el suelo", "pasos aplicar suelo epoxi"],
    answerHeading: "¿Cuáles son los pasos para aplicar resina epoxi en un suelo?",
    answer: "Antes de comprar, comprueba humedad, resistencia del hormigón y preparación exigida. Marca cuatro franjas para controlar el gasto. Aquí cada una consume 2,25 kg por mano. Anota la hora de inicio y sigue los plazos de repintado y tráfico de la ficha.",
    comparisonColumn: "Franjas",
    sections: [
      { title: "Ejemplo de cálculo", body: "6 × 6 m = 36 m² → 4 × 9 m²", points: ["9 m² × 0,25 kg/m² × 2 = 4,5 kg"] },
      { title: "Cómo comprobarlo en obra", body: "Registra las mediciones de la losa y contrástalas con la ficha. Planifica reparaciones, preparación mecánica, limpieza, imprimación y acabado por separado. Consulta la ficha de seguridad antes de empezar." },
      { title: "Cuándo revisar el consumo", body: "Si la primera franja gasta 2,7 kg, mide el ancho real. A ese ritmo una mano consumirá 10,8 kg en vez de 9 kg. Comprueba espesor, absorción y producto antes de extrapolar a la segunda mano." }
    ]
  },

  "epoxy-resin-calculators-by-brand": {
    pageType: "guide",
    category: "guide",
    allowAds: false,
    title: "Rendimiento de Resina Epoxi por Marca: Densidades y Fichas Técnicas",
    h1: "Comparativa de Kits, Densidad y Proporciones por Marca",
    description: "Consulta las fichas de 14 productos y compara proporciones A:B en peso y volumen y densidades en kg/L para TotalBoat, EcoPoxy y Sikafloor.",
    intro: "Comprueba siempre la densidad de la mezcla (kg/L) y el ratio A/B directamente en la hoja técnica (TDS) de tu fabricante antes de comprar.",
    primaryKeyword: "rendimiento resina epoxi por marca",
    supportingKeywords: ["sikafloor 264 ficha tecnica", "nazza resina epoxi", "TotalBoat calculadora"],
    searchAliases: ["marcas resina epoxi rendimiento", "fichas tecnicas resina epoxi"],
    answerHeading: "¿Por qué cambia el rendimiento entre marcas?",
    answer: "Varía según la densidad (1,10 kg/L en transparente frente a 1,40 kg/L en suelos pigmentados con carga mineral), el contenido en sólidos y la viscosidad de cada formulación.",
    sections: [
      { title: "Ejemplo de cálculo", body: "TableTop indica 1:1 en volumen y 1,2:1 en peso. En la báscula divide 660 g entre 2,2 partes. Son dos ejemplos independientes. Verifica el endurecedor, la versión de la ficha y el país antes de usar la tabla.", points: ["TotalBoat TableTop · 600 mL → 300 + 300 mL", "TotalBoat TableTop · 660 g → 360 + 300 g"] },
      { title: "Qué tres datos leer en toda ficha técnica (TDS)", body: "1) Relación de mezcla A:B (en peso o en volumen); 2) Densidad de la mezcla en kg/L; 3) Consumo recomendado por capa (kg/m² o m²/L) y espesor máximo por vertido." }
    ],
    faq: [
      { q: "¿Sustituyen estos datos a la etiqueta de mi envase?", a: "No, consulta siempre la hoja técnica vigente del lote exacto que vayas a aplicar." }
    ]
  },

  "river-table-epoxy-cost": {
    pageType: "guide",
    category: "guide",
    title: "Precio de Mesa de Resina Epoxi y Madera: Presupuesto Real de Materiales",
    h1: "Cuánto Cuesta Hacer una Mesa de Resina Epoxi",
    description: "¿Y si se vende por peso? · Para 11,49 L a 1,10 kg/L hacen falta 12,64 kg.",
    intro: "Vuelve a medir antes de pedir. Con 180 cm de largo y 3,8 cm de fondo, un centímetro más de ancho puede cambiar el número de kits de 4 L.",
    primaryKeyword: "precio mesa resina epoxi",
    supportingKeywords: ["mesa de resina epoxica precio", "mesas de resina epoxica y madera precio", "coste hacer mesa resina"],
    searchAliases: ["cuanto cuesta hacer mesa resina", "presupuesto river table"],
    answerHeading: "¿Cuánto cuesta el material para una mesa de 180 cm?",
    answer: "Presupuesto hipotético en euros para una mesa de río. Con kits de 4 L a 30 €/L compra 12 L. Suma 180 € de madera y 45 € de molde y acabado. Si el ancho medio crece 1 cm, subes a 12,26 L y necesitas otro kit.",
    comparisonColumn: "Ancho",
    sections: [
      { title: "Ejemplo de cálculo", body: "180 × 15 × 3,8 cm³ ÷ 1 000 × 1,12 ≈ 11,49 L", points: ["3 × 4 L × 30 + 180 + 45 = 585"] },
      { title: "Cómo comprobarlo en obra", body: "Con 11,49 L a 30 €/L consumes 344,70 €, pero desembolsas 360 €. Descuenta sobrantes solo si puedes conservarlos y usarlos en otro encargo." },
      { title: "¿Y si se vende por peso?", body: "Para 11,49 L a 1,10 kg/L hacen falta 12,64 kg. Tres kits de 4 kg se quedan cortos. Divide el importe ofertado entre el volumen útil de A+B antes de sustituir el precio del ejemplo." }
    ]
  },

  "epoxy-countertop-cost": {
    pageType: "guide",
    category: "guide",
    title: "Precio Encimera de Resina Epoxi: Coste en Euros (DIY vs Profesional)",
    h1: "Guía de Precio para Encimera de Resina Epoxi",
    description: "¿Qué sobra del segundo kit? · Con cantos el consumo sube a 7,04 L.",
    intro: "Compara tres espesores para una encimera de 3 m² con margen del 10 %. El coste de resina cuenta envases enteros de 4 L.",
    primaryKeyword: "precio encimera resina epoxi",
    supportingKeywords: ["cuanto cuesta encimera resina", "renovar encimera cocina resina epoxi", "coste encimera epoxi m2"],
    searchAliases: ["encimera resina epoxi precio", "presupuesto encimera epoxi"],
    answerHeading: "¿Cuánto cuesta revestir una encimera de 3 m² con resina?",
    answer: "Ejemplo para una encimera en euros. La compra incluye 36 € de imprimación y consumibles. Añadir seis horas de trabajo a 35 € eleva el total a 470 €. Compara presupuestos con los mismos recortes, cantos y desmontaje del fregadero.",
    comparisonColumn: "Espesor",
    sections: [
      { title: "Ejemplo de cálculo", body: "3 m² × 2 mm × 1,10 = 6,6 L → 2 × 4 L", points: ["8 L × 28 + 36 = 260 → 260 + 6 × 35 = 470"] },
      { title: "Cómo comprobarlo en obra", body: "Mide los cantos vistos. Con 5 m de largo y 4 cm de alto suman 0,20 m², otros 0,44 L con el mismo margen. Los dos kits aún bastan." },
      { title: "¿Qué sobra del segundo kit?", body: "Con cantos el consumo sube a 7,04 L. Quedan 0,96 L. Si otra pieza requiere 1,2 L, añade un kit o un formato menor compatible al presupuesto." }
    ]
  },

  "epoxy-pour-depth-guide": {
    pageType: "guide",
    category: "guide",
    title: "Cuánto Tarda en Secar la Resina Epoxi y Espesor Máximo por Colada",
    h1: "Cuánto Tarda en Secar la Resina Epoxi y Límites de Espesor",
    description: "¿Por qué evitar una última capa fina? · Dos capas de 25 mm dejarían 10 mm.",
    intro: "Planifica el tiempo según las capas. Para 0,20 m² compara divisiones iguales con límites hipotéticos de 15 y 25 mm por capa.",
    primaryKeyword: "cuanto tarda en secar la resina epoxi",
    supportingKeywords: ["resina epoxi tiempo secado", "tiempo curado resina epoxi", "espesor maximo colada resina"],
    searchAliases: ["cuánto tarda en secar la resina epoxi", "secado resina epoxi horas"],
    answerHeading: "¿Cuánto tarda en secar y curar totalmente la resina epoxi?",
    answer: "Con un máximo hipotético de 25 mm verifica que 20 mm y 4 L por capa cumplan también los mínimos y límites térmicos. Anota por separado vida útil de la mezcla, intervalo de repintado, desmoldeo y curado total a la temperatura medida.",
    comparisonColumn: "Profundidad",
    sections: [
      { title: "Ejemplo de cálculo", body: "60 mm ÷ 25 mm → 3 × 20 mm", points: ["0,20 m² × 20 mm = 4 L"] },
      { title: "Cómo comprobarlo en obra", body: "Una superficie seca al tacto puede seguir sin admitir cargas. Si la ficha solo indica tiempos a 23 °C y el taller está a 16 °C, pide la curva correspondiente." },
      { title: "¿Por qué evitar una última capa fina?", body: "Dos capas de 25 mm dejarían 10 mm. Si la ficha exige al menos 15 mm, el resto queda por debajo. Tres capas iguales de 20 mm respetan ambos límites geométricos del ejemplo." }
    ]
  },

  "seal-coat-vs-flood-coat": {
    pageType: "guide",
    category: "guide",
    title: "Capa de Sellado vs Capa de Acabado (Flood Coat) en Resina Epoxi",
    h1: "Capa de Sellado vs Capa de Acabado en Resina Epoxi",
    description: "¿Cambia la compra de imprimación? · Con latas de 1 L, la medición eleva la compra de una a dos latas.",
    intro: "Usa una muestra de 0,25 m² para estimar la imprimación de 3 m². La compra incluye un 10 % de margen y envases de 1 L.",
    primaryKeyword: "capa de sellado vs capa de acabado epoxi",
    supportingKeywords: ["seal coat y flood coat resina", "cuantas capas resina mesa", "sellado previo madera epoxi"],
    searchAliases: ["seal coat vs flood coat epoxi", "sellado vs acabado resina"],
    answerHeading: "¿Por qué aplicar una capa de sellado antes de la capa final?",
    answer: "La primera mano sella los poros y la segunda forma el acabado. Si son productos distintos, redondea cada compra por separado. Prueba la absorción y confirma el intervalo de repintado y la preparación entre capas.",
    comparisonColumn: "Muestra",
    sections: [
      { title: "Ejemplo de cálculo", body: "3 m² × 0,3 mm × 1,10 = 0,99 L", points: ["3 m² × 2 mm × 1,10 = 6,60 L"] },
      { title: "Cómo comprobarlo en obra", body: "Una prueba de 0,25 m² gastó 100 mL de imprimación. Equivale a 0,40 L/m². Para 3 m² con un 10 % de margen revisa el pedido a 1,32 L." },
      { title: "¿Cambia la compra de imprimación?", body: "Con latas de 1 L, la medición eleva la compra de una a dos latas. La cantidad de acabado se mantiene. Registra por separado lotes y plazos de cada producto." }
    ]
  },

  "how-to-prevent-epoxy-leaks": {
    pageType: "guide",
    category: "guide",
    title: "Cómo Evitar Fugas de Resina Epoxi en el Molde o Encofrado",
    h1: "Cómo Evitar Fugas de Resina Epoxi Antes de Verter",
    description: "Dónde revisar antes de cerrar el molde · Fotografía juntas de fondo, esquinas y fijaciones que quedarán ocultas.",
    intro: "Distingue una fuga de una deformación. La tabla mide el volumen adicional cuando el fondo de 180 × 60 cm cede entre 0,5 y 2 mm de media.",
    primaryKeyword: "como evitar fugas resina epoxi",
    supportingKeywords: ["sellar molde madera resina", "encofrado mesa resina epoxi", "silicona molde resina"],
    searchAliases: ["evitar fugas molde resina", "como sellar encofrado epoxi"],
    answerHeading: "¿Cómo sellar un encofrado de madera para que no pierda resina?",
    answer: "En un molde de 180 × 60 cm revisa también las cuatro juntas verticales de 5 cm. Marca cada unión inspeccionada. Prueba la compatibilidad del sellador con el desmoldeante en una muestra y corrige las holguras antes de mezclar.",
    comparisonColumn: "Desnivel medio",
    sections: [
      { title: "Ejemplo de cálculo", body: "2 × (180 + 60) = 480 cm", points: ["480 + 4 × 5 = 500 cm"] },
      { title: "Cómo comprobarlo en obra", body: "Comprueba el nivel con el molde apoyado. Sobre 1,08 m² cada milímetro adicional de espesor medio consume 1,08 L. Una bajada aparente puede deberse a la flexión de la base." },
      { title: "Dónde revisar antes de cerrar el molde", body: "Fotografía juntas de fondo, esquinas y fijaciones que quedarán ocultas. Comprueba la continuidad del sellador y su tiempo de curado. Si dudas, ensaya primero una unión idéntica a pequeña escala." }
    ]
  },

  "how-to-calculate-epoxy-pour": {
    pageType: "guide",
    category: "guide",
    title: "Cómo Calcular la Cantidad de Resina Epoxi: Fórmulas en cm, m² y kg",
    h1: "Cómo Calcular la Cantidad de Resina Epoxi Paso a Paso",
    description: "Aprende las tres fórmulas clave para calcular resina epoxi o epóxica en mL, litros y kilos para suelos, mesas, cilindros y moldes.",
    intro: "Domina las fórmulas básicas para calcular cualquier proyecto a mano o verificar rápidamente el resultado de una calculadora.",
    primaryKeyword: "como calcular cantidad de resina epoxi",
    supportingKeywords: ["como calcular la resina epoxica", "como calcular resina epoxi", "formula calculo resina epoxi"],
    searchAliases: ["calcular cantidad de resina", "calculo resina epoxi formula"],
    answerHeading: "¿Cuáles son las fórmulas rápidas para calcular resina epoxi?",
    answer: "1) Superficie: Área (m²) × Espesor (mm) = Litros. 2) Molde rectangular: Largo × Ancho × Alto (en cm) = mL (divide entre 1.000 para Litros). 3) Peso en kg: Litros × Densidad (~1,10 kg/L). Suma siempre 8–12 % de margen.",
    comparisonColumn: "Espesor",
    sections: [
      { title: "Ejemplo de cálculo", body: "Ambas cuentas deben coincidir. Si difieren por un factor de diez, comprueba que convertiste 5 mm en 0,5 cm. Para comprar por peso multiplica los litros por la densidad de la mezcla y añade el margen una vez.", points: ["80 × 40 × 0,5 cm³ = 1 600 mL", "0,8 × 0,4 m² × 5 mm = 1,60 L"] },
      { title: "Ejemplo paso a paso", body: "Una encimera de 2,5 m² con 2 mm de espesor necesita 2,5 × 2 = 5,0 L netos. Con un 10 % de margen: 5,5 L. Multiplicado por 1,10 kg/L: unos 6,05 kg de mezcla A+B." }
    ],
    faq: [
      { q: "¿1 cm³ equivale siempre a 1 mL?", a: "Sí, en el sistema métrico 1 cm³ = 1 mL y 1.000 cm³ = 1 litro exacto." }
    ]
  },

  "epoxy-kit-size-guide": {
    pageType: "guide",
    category: "guide",
    title: "Kits de Resina Epoxi: Guía de Formatos (1 kg, 5 kg, 10 kg y 20 kg)",
    h1: "Guía de Tamaños de Kits de Resina Epoxi",
    description: "¿Basta el precio por kilo? · Si 10 kg cuestan 300 € y 20 kg cuestan 480 €, el precio baja de 30 a 24 €/kg.",
    intro: "Compara kits de 5 kg para 8 L útiles con un 10 % de margen. La densidad cambia el número de envases.",
    primaryKeyword: "kit resina epoxi",
    supportingKeywords: ["kits resina epoxi", "resina epoxica 5 litros", "donde comprar resina epoxi"],
    searchAliases: ["tamanos kit resina epoxi", "que kit resina epoxi comprar"],
    answerHeading: "¿Qué tamaño de kit elegir según el proyecto?",
    answer: "Compara diez kits de 1 kg, dos de 5 kg y uno de 10 kg. Comprueba el peso neto de A+B. Verifica si se permite fraccionar el kit y cuánto dura cada componente una vez abierto.",
    comparisonColumn: "Densidad",
    sections: [
      { title: "Ejemplo de cálculo", body: "8 L × 1,10 kg/L × 1,10 = 9,68 kg", points: ["2 × 5 kg → +0,32 kg · 1 × 20 kg → +10,32 kg"] },
      { title: "Cómo comprobarlo en obra", body: "Con una densidad de 1,20 kg/L el pedido sube a 10,56 kg. Compara dos kits de 5 kg y uno de 1 kg con tres de 5 kg." },
      { title: "¿Basta el precio por kilo?", body: "Si 10 kg cuestan 300 € y 20 kg cuestan 480 €, el precio baja de 30 a 24 €/kg. Para un único proyecto de 9,68 kg, el envase pequeño ahorra 180 €." }
    ]
  },

  // --- 8 Hub, Info & Legal Pages ---
  guides: {
    pageType: "info",
    category: "info",
    title: "Guías de Resina Epoxi: Suelos, Mezclas, Espesores y Secado",
    h1: "Guías Prácticas de Resina Epoxi",
    description: "Todas las guías de Epoxy Planner en español sobre suelos de resina epoxi, proporciones de mezcla, tiempos de secado, espesores y presupuestos en euros.",
    intro: "Explora nuestras guías técnicas en sistema métrico (m², mm, L, kg) para planificar suelos, garajes, mesas de madera, encimeras y moldes con precisión.",
    primaryKeyword: "guias resina epoxi",
    supportingKeywords: ["manual resina epoxi", "como trabajar con resina epoxica", "tutoriales resina epoxi"],
    searchAliases: ["guias resina epoxica", "articulos resina epoxi"],
    cardSummaries: {
      "how-to-epoxy-a-garage-floor": "Preparación del hormigón, imprimación, aplicación y curado paso a paso.",
      "how-to-measure-a-river-table-for-epoxy": "Mide canales irregulares por secciones para acertar el volumen.",
      "epoxy-mixing-ratio-guide": "Cómo calcular proporciones 1:1, 2:1 y 3:1 en peso vs volumen.",
      "epoxy-resin-calculators-by-brand": "Densidades, formatos y fichas técnicas de referencia.",
      "polyaspartic-vs-epoxy": "Diferencias en resistencia UV, secado rápido y precio por m².",
      "epoxy-floor-pros-and-cons": "Durabilidad real, arañazos y mantenimiento en viviendas y garajes.",
      "basement-epoxy-floor-cost": "Presupuesto por m² en sótanos y control de humedad freática.",
      "epoxy-floor-thickness": "Espesor en mm de pinturas, autonivelantes y sistemas multicapa.",
      "seal-coat-vs-flood-coat": "Diferencia entre capa selladora fina y vertido de acabado.",
      "epoxy-coverage-chart": "Cuántos m² cubre 1 litro y 1 kg de 0,3 mm a 3 mm.",
      "how-to-calculate-epoxy-pour": "Fórmulas rápidas de volumen, área y conversión a kilos.",
      "epoxy-waste-factor-guide": "Qué porcentaje extra añadir para no quedarte sin mezcla.",
      "epoxy-kit-size-guide": "Cómo elegir entre formatos de 1 kg, 5 kg, 10 kg y 20 kg.",
      "epoxy-cost-per-square-foot": "Cómo influye cada milímetro de espesor en el coste por m².",
      "deep-pour-vs-table-top-epoxy": "Cuándo usar resina de colada profunda o recubrimiento.",
      "epoxy-pour-depth-guide": "Tiempos de secado, curado total y espesor máximo por vertido.",
      "how-to-prevent-epoxy-leaks": "Cómo sellar moldes y encofrados para evitar fugas.",
      "river-table-epoxy-cost": "Presupuesto detallado para fabricar una mesa de madera y resina.",
      "epoxy-countertop-cost": "Coste real de renovar una encimera DIY vs profesional."
    }
  },

  faq: {
    pageType: "info",
    category: "info",
    title: "Preguntas Frecuentes sobre Calculadoras de Resina Epoxi (FAQ)",
    h1: "Preguntas Frecuentes sobre Resina Epoxi",
    description: "Respuestas claras sobre rendimiento por m², densidad kg a litros, proporción de mezcla, tiempos de secado y elección de kits.",
    intro: "Resolvemos las dudas técnicas más habituales antes de comprar resina epoxi o preparar la mezcla A+B.",
    primaryKeyword: "preguntas frecuentes resina epoxi",
    supportingKeywords: ["dudas resina epoxi", "faq calculadora resina", "dudas resina epoxica"],
    searchAliases: ["faq resina epoxi", "preguntas resina epoxi"],
    faq: [
      { q: "¿Cuánto cubre 1 litro de resina epoxi?", a: "En recubrimiento por espesor, 1 litro cubre exactamente 1 m² a 1 mm o 0,5 m² a 2 mm antes del margen. Con 10 % de margen son ~0,91 m² a 1 mm." },
      { q: "¿Puedo medir una proporción en peso usando mililitros?", a: "No. Resina y catalizador tienen densidades distintas; si la ficha indica proporción en peso, usa siempre báscula." },
      { q: "¿Es lo mismo resina epoxi que resina epóxica?", a: "Sí, ambos términos describen exactamente la misma resina termoestable bicomponente ('epoxi' predomina en España y 'epóxica' en Latinoamérica)." },
      { q: "¿Por qué conviene añadir margen de desperdicio?", a: "Entre el 7 % y el 15 % se queda en vasos, rodillos, poros y bordes; sin margen es fácil quedarse corto al final." }
    ],
    sections: [
      { title: "¿Buscas una calculadora concreta?", body: "Usa el buscador superior o selecciona tu proyecto en el menú (Suelos, Mesas, Moldes o Volumen y mezcla)." }
    ]
  },

  methodology: {
    pageType: "info",
    category: "info",
    title: "Metodología de Cálculo de Epoxy Planner: Fórmulas y Fuentes Técnicas",
    h1: "Metodología de las Calculadoras Epoxy Planner",
    description: "Descubre las fórmulas geométricas, conversiones de densidad kg/L, redondeo de envases y fuentes de fichas técnicas que sustentan Epoxy Planner.",
    intro: "Cada resultado sigue fórmulas geométricas verificables que separan volumen neto, margen de seguridad y redondeo a envases completos.",
    primaryKeyword: "metodologia calculadora resina epoxi",
    supportingKeywords: ["formulas epoxy planner", "fuentes tecnicas resina"],
    searchAliases: ["metodologia epoxy planner"],
    sections: [
      { title: "Cómo comprobar la unidad", body: "Comprueba la escala con 1 m² × 1 mm = 1 L. Un galón estadounidense equivale a 3,785411784 L. Si la ficha indica m² por galón, divide el rendimiento entre ese factor para introducir m²/L." },
      { title: "Fórmulas aplicadas", body: "Rectángulo = L × A × P (1 cm³ = 1 mL). Cilindro = π × r² × h. Esfera = (4/3) × π × r³. Recubrimiento = Superficie (m²) × Espesor (mm) = Litros. Conversión masa ↔ volumen = kg ÷ densidad (kg/L)." },
      { title: "Redondeo realista de kits", body: "El margen se aplica una sola vez antes de redondear hacia arriba en kits enteros; imprimación y acabado se redondean siempre por separado." }
    ],
    faq: [
      { q: "¿De dónde salen los consumos de ejemplo?", a: "De fichas técnicas públicas (como Sikafloor-264) claramente marcadas como ejemplos que puedes sustituir por los valores de tu producto." }
    ]
  },

  about: {
    pageType: "info",
    category: "info",
    title: "Acerca de Epoxy Project Planner",
    h1: "Acerca de Epoxy Project Planner",
    description: "Conoce Epoxy Planner: calculadoras gratuitas, precisas y transparentes en sistema métrico e imperial para proyectos de resina epoxi.",
    intro: "Epoxy Project Planner ayuda a instaladores, carpinteros, artesanos y aficionados al bricolaje a planificar volúmenes, mezclas y presupuestos de resina epoxi sin imprevistos.",
    primaryKeyword: "acerca de epoxy project planner",
    supportingKeywords: ["sobre epoxy planner", "quienes somos epoxy planner"],
    searchAliases: ["acerca de epoxy planner"],
    sections: [
      { title: "Por qué difieren dos presupuestos", body: "El coste por m² estima el material consumido. La hoja de suelo redondea imprimación y acabado por envase. Compara la misma superficie, merma y mano de obra. Los precios iniciales son ejemplos editables en euros." },
      { title: "Nuestra misión", body: "Ofrecer calculadoras limpias, auditables y adaptadas a las unidades métricas y monedas locales sin suposiciones ocultas de densidad ni proporción." }
    ]
  },

  authors: {
    pageType: "info",
    category: "info",
    title: "Equipo Editorial, Verificación y Fuentes TDS — Epoxy Planner",
    h1: "Equipo Editorial y Proceso de Verificación",
    description: "Cómo verificamos las fórmulas matemáticas, las pruebas automatizadas y las fichas técnicas (TDS) utilizadas en Epoxy Planner.",
    intro: "El equipo de Epoxy Planner prepara las fórmulas y los ejemplos.",
    primaryKeyword: "autores epoxy planner",
    supportingKeywords: ["equipo editorial epoxy planner", "verificacion tecnica tds"],
    searchAliases: ["equipo epoxy planner"],
    sections: [
      { title: "Responsabilidad editorial", body: "El fabricante publica los límites de aplicación. En la tabla de marcas cada nombre lleva a la fuente consultada. Un guion indica que no ofrecemos un valor verificado para esa base." },
      { title: "Control de calidad técnico", body: "Comprobamos límites de redondeo de kits, separación peso/volumen y conversiones entre unidades antes de cada actualización del sitio." }
    ]
  },

  contact: {
    pageType: "info",
    category: "info",
    title: "Contacto — Epoxy Project Planner",
    h1: "Contacto",
    description: "Contacta con Epoxy Planner para sugerir nuevas calculadoras, enviar correcciones de fichas técnicas o informar errores.",
    intro: "¿Has detectado un error en un cálculo, quieres proponer una herramienta o compartir una ficha técnica? Escríbenos.",
    primaryKeyword: "contacto epoxy planner",
    supportingKeywords: ["contactar epoxy planner", "soporte epoxy planner"],
    searchAliases: ["correo epoxy planner"],
    sections: [
      { title: "Cómo comunicar una discrepancia", body: "Incluye unidades, resultado esperado y valor mostrado. Para datos de producto indica nombre completo, país, revisión y página de la ficha. Oculta nombres de clientes, direcciones y precios confidenciales de archivos o capturas.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Correo de contacto", body: "Escríbenos a hello@epoxyplanner.com indicando la URL de la página y el detalle de tu consulta o corrección." }
    ]
  },

  privacy: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Política de Privacidad — Epoxy Project Planner",
    h1: "Política de Privacidad",
    description: "Los cálculos se hacen en el navegador. Revisa la dirección antes de compartirla. Quien tenga el enlace podrá leer las medidas y opciones incluidas.",
    intro: "Los cálculos se hacen en el navegador. Revisa la dirección antes de compartirla. Quien tenga el enlace podrá leer las medidas y opciones incluidas.",
    primaryKeyword: "politica de privacidad epoxy planner",
    supportingKeywords: ["privacidad epoxy planner", "cookies epoxy planner"],
    searchAliases: ["privacidad epoxy planner"],
    sections: [
      { title: "Datos en el dispositivo", body: "Al guardar, los nombres de proyectos y zonas, medidas, resultados observados y fechas pueden quedar en localStorage, visibles para quien use el mismo perfil. Borra los registros o los datos del sitio en el navegador. Elimina aparte los CSV descargados." },
      { title: "Direcciones y correo", body: "El historial puede guardar la URL completa. El servidor puede registrar IP, hora, ruta y parámetros. El fragmento tras # queda fuera de la petición HTTP, aunque los scripts de la página pueden leerlo. Recibimos tu dirección y mensaje para responder a tu correo. Usamos PVUV.ai para contar las visitas y saber qué páginas se consultan.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Publicidad y preferencias", body: "En páginas con Google AdSense, Google y otros proveedores pueden usar cookies, identificadores de dispositivo, dirección IP y píxeles de seguimiento para mostrar, personalizar y medir anuncios según visitas anteriores a este y otros sitios. Según la región, abre las opciones de privacidad al pie de una calculadora para consultar proveedores, modificar o retirar el consentimiento. Mi centro de anuncios permite ajustar la personalización de Google.", links: [
        { label: "Google · Cómo se usan los datos", url: "https://policies.google.com/technologies/partner-sites?hl=es" },
        { label: "Google My Ad Center", url: "https://myadcenter.google.com/" },
        { label: "YourAdChoices", url: "https://optout.aboutads.info/" }
      ] }
    ]
  },

  terms: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Términos de Uso — Epoxy Project Planner",
    h1: "Términos de Uso",
    description: "Condiciones de uso de las calculadoras, tablas de rendimiento y guías técnicas de Epoxy Project Planner.",
    intro: "Al usar Epoxy Project Planner aceptas que los cálculos son estimaciones de planificación y no sustituyen la hoja técnica oficial del fabricante.",
    primaryKeyword: "terminos de uso epoxy planner",
    supportingKeywords: ["condiciones de uso epoxy planner"],
    searchAliases: ["terminos epoxy planner"],
    sections: [
      { title: "Uso del presupuesto", body: "Antes de pedir, confirma moneda, impuestos, envío, cantidad A+B y servicios incluidos. Cambiar los precios de ejemplo no genera una oferta comercial ni reserva material." },
      { title: "Alcance de las estimaciones", body: "Los resultados dependen de los datos introducidos y de las condiciones reales de temperatura, porosidad del soporte y especificaciones de cada producto." },
      { title: "Seguridad química", body: "Sigue siempre las fichas de datos de seguridad (FDS/SDS), ventilación y equipos de protección individual indicados por tu fabricante de resina." }
    ]
  }
};
