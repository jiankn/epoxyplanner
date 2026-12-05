const waveLastmod = "2026-12-06";

export const wave1LocaleOrder = ["pt-BR", "es", "fr"];

const coverageThicknesses = [0.5, 1, 2, 3];
const typicalDensity = 1.1;

const numberIn = (numberLocale) => (value, digits = 2) =>
  new Intl.NumberFormat(numberLocale, { maximumFractionDigits: digits }).format(value);

function kgCoverageTable(numberLocale, headers, note) {
  const format = numberIn(numberLocale);
  return {
    headers,
    rows: coverageThicknesses.map((mm) => [
      `${format(mm, 1)} mm`,
      `${format(1 / (typicalDensity * mm), 2)} m²`,
      `${format(typicalDensity * mm, 2)} kg`
    ]),
    note
  };
}

function thicknessCoverageTable(numberLocale, headers, note) {
  const format = numberIn(numberLocale);
  return {
    headers,
    rows: coverageThicknesses.map((mm) => [
      `${format(mm, 1)} mm`,
      `${format(mm, 1)} L`,
      `${format(mm * typicalDensity, 2)} kg`,
      `${format(1 / mm, 2)} m²`
    ]),
    note
  };
}

const sikaSources = {
  "pt-BR": {
    label: "Sika Brasil · Sikafloor-264: consumo por demão e densidade da mistura",
    url: "https://bra.sika.com/pt/construcao/pisos-industriais/revestimento-epoxi/pinturas-altos-solidos/sikafloor-264.html"
  },
  es: {
    label: "Sika España · Sikafloor-264: hoja de datos técnicos (consumo y densidad)",
    url: "https://esp.sika.com/content/dam/dms/es01/p/sikafloor_-264.pdf"
  },
  fr: {
    label: "Sika France · Sikafloor-264 : consommation par couche et masse volumique",
    url: "https://fra.sika.com/fr/construction/sols-coules/sols-resine-decoratifs/finition-mouchete/sikafloor-264.html"
  }
};

const activeLocales = {
  "pt-BR": {
    code: "pt-BR",
    slug: "pt-br/consumo-resina-epoxi-por-m2",
    htmlLang: "pt-BR",
    name: "Português (Brasil)",
    numberLocale: "pt-BR",
    currency: "BRL",
    priceUnit: "liter",
    defaultUnit: "metric",
    brandTagline: "Consumo e custo de resina epóxi em m² e litros",
    nav: [
      { label: "Consumo por m²", slug: "pt-br/consumo-resina-epoxi-por-m2" },
      { label: "English Calculators", slug: "epoxy-calculator" }
    ],
    footerNav: [
      { label: "Consumo por m²", slug: "pt-br/consumo-resina-epoxi-por-m2" },
      { label: "Epoxy Planner (EN)", slug: "" },
      { label: "Metodologia (EN)", slug: "methodology" }
    ],
    ui: {
      home: "Início",
      site: "Site",
      calculators: "Calculadoras",
      guides: "Guias",
      menu: "Menu",
      faqEyebrow: "Perguntas frequentes",
      faqHeading: "Dúvidas comuns sobre rendimento e compra de resina epóxi",
      relatedHeading: "Outras calculadoras em inglês (EN)",
      whyTitle: "O que esta calculadora resolve",
      howToTitle: "Como informar área, rendimento ou espessura",
      mistakesTitle: "Erros que fazem faltar resina na obra",
      calculatorEyebrow: "Calculadora",
      calculatorHeading: "Calcule litros, kg aproximados e custo por m²",
      fieldNote:
        "Os valores atualizam em tempo real. Alterne entre espessura úmida (mm) e rendimento da ficha técnica (m²/L) conforme o seu produto.",
      resultEyebrow: "Quantidade recomendada",
      resultFallback: "Informe a área e a espessura ou o rendimento para calcular.",
      rawVolume: "Volume bruto",
      split: "Parte A / Parte B",
      cost: "Custo estimado do material",
      layers: "Camadas e demãos",
      whyChangedEyebrow: "Detalhamento do cálculo",
      whyChangedHeading: "O que compõe a quantidade final",
      breakdownFallback: "Preencha os campos para ver volume bruto, margem e recomendação.",
      compareEyebrow: "Comparar cenários",
      standard: "Padrão",
      conservative: "Conservador",
      productFit: "Tipo de aplicação",
      nextStepEyebrow: "Resumo rápido",
      nextStepHeading: "Conferiu a ficha técnica do produto?",
      nextStepCopy:
        "Antes de comprar os kits, confirme no rótulo se a proporção A/B é por peso ou volume, a densidade da mistura (kg/L) e se o primer é comprado à parte.",
      currentRecommendation: "Compra recomendada",
      estimatedCost: "Custo",
      viewDetails: "Ver detalhes",
      languages: "Idiomas",
      privacy: "Privacidade (EN)",
      terms: "Termos (EN)",
      privacyChoices: "Preferências de privacidade",
      allRightsReserved: "Todos os direitos reservados.",
      privacyModalEyebrow: "Privacidade",
      privacyModalTitle: "Gerenciar privacidade de anúncios",
      privacyModalIntro:
        "Quando uma mensagem de consentimento do Google se aplica à sua região, você pode reabri-la para revisar provedores ou alterar sua escolha. Também é possível ajustar anúncios personalizados nas Configurações de anúncios do Google.",
      privacyModalChange: "Alterar consentimento neste site",
      privacyModalAdsSettings: "Configurações de anúncios do Google",
      privacyModalPolicy: "Política de Privacidade (EN)",
      privacyModalDisclosure:
        "A disponibilidade dos controles depende da sua região e das mensagens do Google.",
      privacyModalClose: "Fechar preferências de privacidade",
      formReplacements: {
        "Unit system": "Unidades",
        Imperial: "Imperial",
        Metric: "Métrico",
        Shape: "Formato",
        Rectangle: "Retângulo",
        Round: "Redondo",
        "Waste buffer (%)": "Sobra (%)",
        Length: "Comprimento",
        Width: "Largura",
        Depth: "Profundidade",
        Diameter: "Diâmetro",
        Thickness: "Espessura",
        "Price / gallon": "Preço / L",
        Coats: "Demãos",
        "Coverage / gallon (sq ft)": "Rendimento por L (m²)",
        "Quantity unit": "Unidade",
        Gallons: "Galões",
        Liters: "Litros",
        "Quantity needed": "Quantidade necessária"
      }
    },
    title: "Consumo de Resina Epóxi por m²: 1 kg, Litros e Custo (Calculadora)",
    h1: "Calculadora de Consumo de Resina Epóxi por m²",
    description:
      "Calcule quantos litros e quilos de resina epóxi comprar por m² em pisos, mesas e revestimentos. Inclui tabela de rendimento de 1 kg, exemplo Sikafloor-264 e custo em reais.",
    intro:
      "Informe a área em m², escolha entre espessura em mm ou rendimento da ficha técnica (m²/L) e adicione o preço por litro em reais. A ferramenta calcula o volume bruto, a margem de segurança, a divisão A/B e o custo estimado do material.",
    primaryKeyword: "consumo resina epoxi por m2",
    supportingKeywords: [
      "1 kg de resina epoxi rende quantos m2",
      "calculadora de resina epoxi",
      "preco piso epoxi m2",
      "calculadora piso epoxi"
    ],
    answerHeading: "1 kg e 1 litro de resina epóxi rendem quantos m²?",
    answer:
      "Em revestimento pela espessura, 1 litro cobre exatamente 1 m² a 1 mm (ou 2 m² a 0,5 mm). Com densidade típica de 1,1 kg/L em resinas transparentes, 1 kg equivale a ~0,91 L e cobre cerca de 0,91 m² a 1 mm. Já em pintura lisa de piso com Sikafloor-264 (0,25 a 0,30 kg/m² por demão), 1 kg rende cerca de 3,3 a 4,0 m² em uma demão ou 1,7 a 2,0 m² em duas demãos, antes de perdas e primer.",
    answerTable: thicknessCoverageTable(
      "pt-BR",
      ["Espessura", "Litros por m²", "Kg por m² (≈1,1 kg/L)", "m² por litro"],
      "Valores geométricos brutos sem sobra. Para tintas e pisos industriais, use sempre o consumo em kg/m² ou m²/L publicado na ficha técnica."
    ),
    bullets: [
      "Calcula por espessura úmida (1 m² × 1 mm = 1 L) ou direto pelo rendimento da ficha técnica (m²/L) para pisos epóxi.",
      "Separa volume bruto, perda em rolo/copos e bordas para evitar falta de resina no meio da aplicação.",
      "Estima o custo de material em R$ e por m² com o preço real do seu fornecedor, sem misturar mão de obra."
    ],
    howTo: [
      "Meça a área real em m² (ou mude para Dimensões se quiser informar comprimento e largura em centímetros).",
      "Para mesas e revestimentos autonivelantes, use Espessura (mm). Para pintura de piso epóxi, selecione Rendimento do produto (m²/L).",
      "Se a ficha técnica informar consumo em kg/m², divida pela densidade da mistura (kg/L) para obter L/m² e inverta para achar m²/L.",
      "Informe o preço real por litro em reais e confira se a embalagem do fornecedor vende por quilo ou por litro misturado."
    ],
    mistakes: [
      "Usar 1 kg como se fosse igual a 1 litro: resinas pigmentadas para piso podem chegar a 1,40 kg/L, onde 1 kg equivale a apenas 0,71 L.",
      "Esquecer de calcular o primer selador separadamente em concreto poroso ou contrapiso sem preparo.",
      "Misturar no orçamento o custo do material com preparo mecânico (politriz/lixamento) e mão de obra sem separar os itens."
    ],
    nextStepLinks: [
      { label: "Voltar à calculadora", slug: "pt-br/consumo-resina-epoxi-por-m2#calculator" },
      { label: "Epoxy Floor Cost Calculator (EN)", slug: "garage-floor-epoxy-calculator" }
    ],
    sections: [
      {
        title: "Rendimento de 1 kg por espessura (resina transparente ≈1,1 kg/L)",
        body:
          "Quando a embalagem é vendida por quilo e o trabalho é medido por espessura em milímetros, converta primeiro o peso em litros dividindo pela densidade publicada na ficha técnica. Para uma resina de baixa viscosidade com 1,1 kg/L:",
        table: kgCoverageTable(
          "pt-BR",
          ["Espessura", "m² por kg (≈1,1 kg/L)", "kg por m²"],
          "Valores brutos, sem sobra. Resinas com carga mineral ou pigmentadas para piso são mais densas (1,3–1,6 kg/L)."
        )
      },
      {
        title: "Exemplo real de ficha técnica: do kg/m² ao custo em R$/m² (Sikafloor-264)",
        body:
          "Para pintura lisa de piso com Sikafloor-264, a Sika Brasil informa consumo de 0,25 a 0,30 kg/m² por demão e densidade da mistura de cerca de 1,40 kg/L. Tomando 0,28 kg/m² como ponto intermediário, o consumo volumétrico é 0,28 ÷ 1,40 = 0,20 L/m² por demão (equivalente a 5 m²/L).",
        table: {
          headers: ["Área do piso", "2 demãos a 5 m²/L (bruto)", "Com 10% de sobra", "Material a R$ 85/L (exemplo)"],
          rows: [
            ["20 m² (garagem pequena)", "8,0 L (~11,2 kg)", "8,8 L (~12,3 kg)", "R$ 748 (R$ 37,40/m²)"],
            ["36 m² (garagem 2 carros)", "14,4 L (~20,2 kg)", "15,8 L (~22,2 kg)", "R$ 1.346 (R$ 37,40/m²)"],
            ["50 m² (salão / oficina)", "20,0 L (~28,0 kg)", "22,0 L (~30,8 kg)", "R$ 1.870 (R$ 37,40/m²)"]
          ],
          note: "Consumo e densidade extraídos da ficha técnica da Sika Brasil (verificada em dezembro de 2026). O valor de R$ 85/L é ilustrativo: substitua pelo orçamento real do seu kit. Primer e preparo do concreto devem ser calculados à parte."
        },
        links: [sikaSources["pt-BR"]]
      }
    ],
    faq: [
      {
        q: "1 kg de resina epóxi rende quantos m² em piso?",
        a: "Depende do sistema. Em pintura lisa de 2 demãos (0,25–0,30 kg/m² por demão, como no Sikafloor-264), 1 kg rende de 1,7 a 2,0 m² no total das duas demãos. Em revestimento autonivelante de 2 mm com densidade de 1,4 kg/L, 1 kg cobre cerca de 0,36 m²."
      },
      {
        q: "Como converter rendimento em kg/m² para usar a calculadora em litros?",
        a: "Divida o consumo em kg/m² pela densidade da mistura (kg/L) informada na ficha técnica para achar L/m². Depois faça 1 ÷ (L/m²) para obter m²/L e digite esse valor no modo Rendimento do produto."
      },
      {
        q: "O valor estimado por m² inclui mão de obra e preparo do piso?",
        a: "Não. A calculadora estima apenas o material de resina epóxi. Lixamento ou fresagem do concreto, correção de trincas, primer e mão de obra devem ser orçados separadamente ou inseridos apenas com cotações reais."
      }
    ],
    related: ["epoxy-coverage-calculator", "epoxy-floor-coverage-calculator"],
    visual: {
      src: "/assets/images/coverage-thickness-comparison.png",
      width: 1200,
      height: 675,
      alt: "Comparação visual de espessura de resina epóxi: pintura de piso (0,25 mm), revestimento de 1 mm (1 L/m²), mesa de 3 mm e derramamento profundo",
      caption: "Relação entre espessura úmida e consumo: 1 mm em 1 m² equivale sempre a 1 litro geométrico antes de perdas e absorção."
    }
  },
  es: {
    code: "es",
    slug: "es/consumo-resina-epoxi-por-m2",
    htmlLang: "es",
    name: "Español",
    numberLocale: "es-ES",
    currency: "EUR",
    priceUnit: "liter",
    defaultUnit: "metric",
    brandTagline: "Consumo y coste de resina epoxi por m² en litros",
    nav: [
      { label: "Consumo por m²", slug: "es/consumo-resina-epoxi-por-m2" },
      { label: "English Calculators", slug: "epoxy-calculator" }
    ],
    footerNav: [
      { label: "Consumo por m²", slug: "es/consumo-resina-epoxi-por-m2" },
      { label: "Epoxy Planner (EN)", slug: "" },
      { label: "Metodología (EN)", slug: "methodology" }
    ],
    ui: {
      home: "Inicio",
      site: "Sitio",
      calculators: "Calculadoras",
      guides: "Guías",
      menu: "Menú",
      faqEyebrow: "Preguntas frecuentes",
      faqHeading: "Dudas habituales sobre consumo y rendimiento de resina epoxi",
      relatedHeading: "Otras calculadoras en inglés (EN)",
      whyTitle: "Qué resuelve esta calculadora",
      howToTitle: "Cómo introducir superficie, espesor o rendimiento",
      mistakesTitle: "Errores habituales al calcular resina por m²",
      calculatorEyebrow: "Calculadora",
      calculatorHeading: "Calcula litros, kg aproximados y coste por m²",
      fieldNote:
        "Los resultados se actualizan al escribir. Alterna entre espesor húmedo (mm) y rendimiento de la ficha técnica (m²/L).",
      resultEyebrow: "Cantidad recomendada",
      resultFallback: "Introduce la superficie y el espesor o rendimiento para calcular.",
      rawVolume: "Volumen bruto",
      split: "Parte A / Parte B",
      cost: "Coste estimado del material",
      layers: "Capas",
      whyChangedEyebrow: "Desglose del cálculo",
      whyChangedHeading: "Qué compone la cantidad final",
      breakdownFallback: "Introduce tus datos para ver volumen bruto, margen y recomendación.",
      compareEyebrow: "Comparar escenarios",
      standard: "Estándar",
      conservative: "Conservador",
      productFit: "Tipo de aplicación",
      nextStepEyebrow: "Comprobación previa",
      nextStepHeading: "¿Has verificado la ficha técnica del producto?",
      nextStepCopy:
        "Antes de pedir los kits, confirma en la etiqueta si la mezcla A/B es en peso o en volumen, la densidad (kg/L) y si necesitas imprimación aparte.",
      currentRecommendation: "Compra recomendada",
      estimatedCost: "Coste",
      viewDetails: "Ver detalles",
      languages: "Idiomas",
      privacy: "Privacidad (EN)",
      terms: "Términos (EN)",
      privacyChoices: "Opciones de privacidad",
      allRightsReserved: "Todos los derechos reservados.",
      privacyModalEyebrow: "Privacidad",
      privacyModalTitle: "Gestionar privacidad de anuncios",
      privacyModalIntro:
        "Cuando un mensaje de consentimiento de Google aplica en tu región, puedes reabrirlo aquí para revisar proveedores o modificar tu decisión. También puedes gestionar anuncios personalizados en Configuración de anuncios de Google.",
      privacyModalChange: "Cambiar consentimiento en este sitio",
      privacyModalAdsSettings: "Configuración de anuncios de Google",
      privacyModalPolicy: "Política de privacidad (EN)",
      privacyModalDisclosure:
        "La disponibilidad de los controles depende de tu región y de los mensajes de Google.",
      privacyModalClose: "Cerrar opciones de privacidad",
      formReplacements: {
        "Unit system": "Unidades",
        Imperial: "Imperial",
        Metric: "Métrico",
        Shape: "Forma",
        Rectangle: "Rectángulo",
        Round: "Redondo",
        "Waste buffer (%)": "Margen (%)",
        Length: "Largo",
        Width: "Ancho",
        Depth: "Profundidad",
        Diameter: "Diámetro",
        Thickness: "Espesor",
        "Price / gallon": "Precio / L",
        Coats: "Capas",
        "Coverage / gallon (sq ft)": "Rendimiento por L (m²)",
        "Quantity unit": "Unidad",
        Gallons: "Galones",
        Liters: "Litros",
        "Quantity needed": "Cantidad necesaria"
      }
    },
    title: "Consumo de Resina Epoxi por m²: Litros, kg y Coste (Calculadora)",
    h1: "Calculadora de Consumo de Resina Epoxi por m²",
    description:
      "1 litro de resina epoxi cubre 2 m² a 0,5 mm, 1 m² a 1 mm y 0,5 m² a 2 mm. Calcula litros, kilos aproximados y presupuesto en euros para suelos y recubrimientos.",
    intro:
      "Introduce los m² de tu proyecto, elige entre espesor en mm o rendimiento por capa de la ficha técnica (m²/L) y añade tu precio por litro en euros. Obtendrás volumen bruto, cantidad con margen, reparto A/B y coste del material.",
    primaryKeyword: "consumo resina epoxi por m2",
    supportingKeywords: [
      "cuanto cubre 1 litro de resina epoxi",
      "calculadora resina epoxi",
      "precio suelo epoxi m2",
      "calculadora suelo epoxi"
    ],
    answerHeading: "¿Cuántos metros cuadrados cubre 1 litro y 1 kg de resina epoxi?",
    answer:
      "En una capa uniforme, 1 litro de resina epoxi cubre exactamente 2 m² a 0,5 mm, 1 m² a 1 mm o 0,5 m² a 2 mm antes de pérdidas. Con una densidad habitual de 1,1 kg/L en resinas transparentes, 1 kg rinde unos 0,91 m² a 1 mm. En pintura lisa para suelos como Sikafloor-264 (0,25–0,30 kg/m² por capa, densidad 1,40 kg/L), 1 litro cubre alrededor de 5 m² por capa.",
    answerTable: thicknessCoverageTable(
      "es-ES",
      ["Espesor", "Litros por m²", "Kg por m² (≈1,1 kg/L)", "m² por litro"],
      "Valores geométricos brutos sin margen. Para suelos epoxi o pinturas, usa siempre el consumo por capa de la ficha técnica."
    ),
    bullets: [
      "Calcula recubrimientos por espesor (m² × mm = litros) o suelos epoxi mediante el rendimiento del fabricante (m²/L).",
      "Separa volumen teórico, margen por rodillo/vasos y bordes para comprar el número correcto de envases.",
      "Permite estimar el coste en euros del material por m² introduciendo el precio real de tu proveedor."
    ],
    howTo: [
      "Mide la superficie neta en m² o cambia a Dimensiones para introducir largo y ancho en centímetros.",
      "Elige Espesor si vas a verter una capa autonivelante o recubrimiento de mesa; elige Rendimiento del producto si aplicas pintura epoxi de suelo.",
      "Si la ficha técnica indica consumo en kg/m², divide por la densidad de la mezcla (kg/L) para pasar a L/m² y calcula su inversa para m²/L.",
      "Añade al menos un 10 % de margen para absorción del soporte, residuos en cubos y redondeo a envases completos."
    ],
    mistakes: [
      "Confundir kilos con litros: una resina pigmentada de suelo con densidad 1,40 kg/L aporta solo 0,71 litros por cada kilo.",
      "Aplicar la regla de 1 L/m² a una pintura de suelo que realmente consume 0,20 L/m² por capa (o viceversa).",
      "Omitir la imprimación epoxi en hormigón poroso o húmedo al calcular el presupuesto total."
    ],
    nextStepLinks: [
      { label: "Volver a la calculadora", slug: "es/consumo-resina-epoxi-por-m2#calculator" },
      { label: "Epoxy Floor Cost Calculator (EN)", slug: "garage-floor-epoxy-calculator" }
    ],
    sections: [
      {
        title: "Rendimiento de 1 kg según espesor (resina transparente ≈1,1 kg/L)",
        body:
          "Muchos kits de resina epoxi en España y Latinoamérica se comercializan por kilogramos. Con una densidad típica de 1,1 kg/L, cada kilo equivale a ~0,91 L:",
        table: kgCoverageTable(
          "es-ES",
          ["Espesor", "m² por kg (≈1,1 kg/L)", "kg por m²"],
          "Valores brutos sin margen. Consulta siempre la densidad exacta de la mezcla A+B en la hoja técnica."
        )
      },
      {
        title: "Ejemplo con ficha técnica real: de kg/m² a litros y coste (Sikafloor-264)",
        body:
          "Para sellado liso en suelo, la ficha técnica española de Sikafloor-264 indica un consumo de 0,25 a 0,30 kg/m² por capa y una densidad de mezcla de 1,40 kg/L. Tomando 0,28 kg/m², el consumo equivale a 0,20 L/m² (5 m²/L por capa).",
        table: {
          headers: ["Superficie de suelo", "2 capas a 5 m²/L (bruto)", "Con 10 % de margen", "Material a 28 €/L (ejemplo)"],
          rows: [
            ["20 m² (garaje 1 plaza)", "8,0 L (~11,2 kg)", "8,8 L (~12,3 kg)", "246,40 € (12,32 €/m²)"],
            ["36 m² (garaje 2 plazas)", "14,4 L (~20,2 kg)", "15,8 L (~22,2 kg)", "443,52 € (12,32 €/m²)"],
            ["50 m² (nave / taller)", "20,0 L (~28,0 kg)", "22,0 L (~30,8 kg)", "616,00 € (12,32 €/m²)"]
          ],
          note: "Datos de consumo y densidad según ficha técnica de Sika España (verificada en diciembre de 2026). El precio de 28 €/L es solo ilustrativo; calcula la imprimación por separado."
        },
        links: [sikaSources.es]
      }
    ],
    faq: [
      {
        q: "¿Sirve igual para resina epoxi y resina epóxica?",
        a: "Sí, ambos términos describen el mismo sistema bicomponente de resina (A) y endurecedor (B). Lo determinante para el cálculo es el espesor o rendimiento del producto concreto."
      },
      {
        q: "¿Cuánto pesa 1 litro de resina epoxi?",
        a: "Las resinas transparentes suelen pesar entre 1,10 y 1,18 kg por litro. Las resinas pigmentadas o con cargas minerales para suelos suelen situarse entre 1,35 y 1,60 kg/L."
      },
      {
        q: "¿El presupuesto por m² incluye preparación del hormigón y mano de obra?",
        a: "No. Esta herramienta calcula el coste del material de resina según el precio por litro que introduzcas. Diamantado, reparación de fisuras, imprimación y aplicación profesional van aparte."
      }
    ],
    related: ["epoxy-coverage-calculator", "epoxy-floor-coverage-calculator"],
    visual: {
      src: "/assets/images/coverage-thickness-comparison.png",
      width: 1200,
      height: 675,
      alt: "Comparativa visual de espesor de resina epoxi desde pintura de suelo de 0,25 mm hasta colada profunda",
      caption: "Equivalencia geométrica: 1 mm de espesor sobre 1 m² consume 1 litro antes de pérdidas y absorción."
    }
  },
  fr: {
    code: "fr",
    slug: "fr/quantite-resine-epoxy-par-m2",
    htmlLang: "fr",
    name: "Français",
    numberLocale: "fr-FR",
    currency: "EUR",
    priceUnit: "liter",
    defaultUnit: "metric",
    brandTagline: "Quantité, dosage A/B et prix de résine époxy au m²",
    nav: [
      { label: "Quantité par m²", slug: "fr/quantite-resine-epoxy-par-m2" },
      { label: "English Calculators", slug: "epoxy-calculator" }
    ],
    footerNav: [
      { label: "Quantité par m²", slug: "fr/quantite-resine-epoxy-par-m2" },
      { label: "Epoxy Planner (EN)", slug: "" },
      { label: "Méthode (EN)", slug: "methodology" }
    ],
    ui: {
      home: "Accueil",
      site: "Site",
      calculators: "Calculateurs",
      guides: "Guides",
      menu: "Menu",
      faqEyebrow: "Questions fréquentes",
      faqHeading: "Questions courantes avant d’acheter de la résine époxy",
      relatedHeading: "Autres calculateurs en anglais (EN)",
      whyTitle: "Ce que ce calculateur permet de planifier",
      howToTitle: "Comment saisir surface, épaisseur ou rendement",
      mistakesTitle: "Erreurs courantes qui faussent la commande",
      calculatorEyebrow: "Calculateur",
      calculatorHeading: "Calculez litres, kg estimés et budget au m²",
      fieldNote:
        "Les valeurs se mettent à jour en direct. Choisissez entre l’épaisseur humide (mm) et le rendement fabricant (m²/L).",
      resultEyebrow: "Quantité recommandée",
      resultFallback: "Saisissez la surface et l’épaisseur ou le rendement pour calculer.",
      rawVolume: "Volume brut",
      split: "Partie A / Partie B",
      cost: "Coût estimé du matériau",
      layers: "Couches",
      whyChangedEyebrow: "Détail du calcul",
      whyChangedHeading: "Ce qui influence la quantité finale",
      breakdownFallback: "Saisissez vos mesures pour voir volume brut, marge et recommandation.",
      compareEyebrow: "Comparer les scénarios",
      standard: "Standard",
      conservative: "Prudent",
      productFit: "Type d’application",
      nextStepEyebrow: "Vérification avant achat",
      nextStepHeading: "Vérifiez la fiche technique avant de commander",
      nextStepCopy:
        "Confirmez sur l’emballage si le rapport A/B s’exprime en poids ou en volume, la masse volumique (kg/L) et la nécessité d’un primaire d’accrochage.",
      currentRecommendation: "Commande recommandée",
      estimatedCost: "Coût",
      viewDetails: "Voir le détail",
      languages: "Langues",
      privacy: "Confidentialité (EN)",
      terms: "Conditions (EN)",
      privacyChoices: "Choix de confidentialité",
      allRightsReserved: "Tous droits réservés.",
      privacyModalEyebrow: "Confidentialité",
      privacyModalTitle: "Gérer la confidentialité publicitaire",
      privacyModalIntro:
        "Lorsqu’un message de consentement Google s’applique à votre région, vous pouvez le rouvrir ici pour consulter les fournisseurs ou modifier votre choix. Vous pouvez aussi gérer la personnalisation dans les Paramètres des annonces Google.",
      privacyModalChange: "Modifier mon consentement sur ce site",
      privacyModalAdsSettings: "Paramètres des annonces Google",
      privacyModalPolicy: "Politique de confidentialité (EN)",
      privacyModalDisclosure:
        "La disponibilité des commandes dépend de votre région et des messages Google.",
      privacyModalClose: "Fermer les choix de confidentialité",
      formReplacements: {
        "Unit system": "Unités",
        Imperial: "Impérial",
        Metric: "Métrique",
        Shape: "Forme",
        Rectangle: "Rectangle",
        Round: "Rond",
        "Waste buffer (%)": "Marge (%)",
        Length: "Longueur",
        Width: "Largeur",
        Depth: "Profondeur",
        Diameter: "Diamètre",
        Thickness: "Épaisseur",
        "Price / gallon": "Prix / L",
        Coats: "Couches",
        "Coverage / gallon (sq ft)": "Rendement par L (m²)",
        "Quantity unit": "Unité",
        Gallons: "Gallons",
        Liters: "Litres",
        "Quantity needed": "Quantité nécessaire"
      }
    },
    title: "Quantité de Résine Époxy par m² : Litres, kg, Dosage & Prix",
    h1: "Calculateur de Quantité de Résine Époxy par m²",
    description:
      "1 litre de résine époxy (≈1,1 kg) couvre 1 m² sur 1 mm d’épaisseur. Calculez les litres, le poids, le dosage A/B en ml et le coût au m² pour sols et plateaux.",
    intro:
      "Indiquez la surface en m², choisissez l’épaisseur en mm ou le rendement de la fiche technique (m²/L) et saisissez le prix au litre en euros. Vous obtenez le volume brut, la quantité avec marge, le partage résine/durcisseur et le coût estimé.",
    primaryKeyword: "quantite resine epoxy par m2",
    supportingKeywords: [
      "calculateur resine epoxy",
      "consommation resine epoxy m2",
      "prix resine epoxy m2",
      "calculateur sol epoxy"
    ],
    answerHeading: "Quelle quantité de résine époxy prévoir par m² ?",
    answer:
      "Chaque millimètre d’épaisseur consomme exactement 1 litre par m² (environ 1,1 kg pour une résine transparente de densité 1,1 kg/L). Ainsi, 1 litre couvre 2 m² à 0,5 mm, 1 m² à 1 mm ou 0,5 m² à 2 mm avant pertes. Pour un sol filmogène comme le Sikafloor-264 (0,25 à 0,30 kg/m² par couche, densité 1,40 kg/L), prévoyez environ 0,20 L/m² par couche, soit 5 m²/L.",
    answerTable: thicknessCoverageTable(
      "fr-FR",
      ["Épaisseur", "Litres par m²", "kg par m² (≈1,1 kg/L)", "m² par litre"],
      "Valeurs géométriques brutes, sans marge. Pour les peintures et revêtements de sol époxy, suivez la consommation indiquée sur la fiche technique."
    ),
    bullets: [
      "Calcule un revêtement par épaisseur (m² × mm = litres) ou un sol époxy selon le rendement fabricant (m²/L).",
      "Intègre la conversion kg/L, le nombre de couches et la marge de sécurité pour éviter toute rupture en cours de pose.",
      "Estime le budget matériau en euros par m² à partir de votre propre prix au litre."
    ],
    howTo: [
      "Saisissez la surface réelle en m² ou basculez sur Dimensions pour entrer longueur et largeur en centimètres.",
      "Utilisez l’épaisseur (mm) pour un plateau ou un autolissant ; choisissez le rendement fabricant (m²/L) pour une peinture de sol.",
      "Si la fiche indique une consommation en kg/m², divisez par la masse volumique (kg/L) pour obtenir des L/m², puis prenez l’inverse pour avoir les m²/L.",
      "Ajoutez 10 à 15 % de marge selon la porosité du support et arrondissez au conditionnement supérieur."
    ],
    mistakes: [
      "Confondre kilogrammes et litres : une résine de sol chargée à 1,40 kg/L ne donne que 0,71 L par kilo.",
      "Couler une résine de finition au-delà de l’épaisseur maximale autorisée par couche (risque de surchauffe exothermique).",
      "Oublier de compter séparément le primaire époxy sur béton brut ou bois poreux."
    ],
    nextStepLinks: [
      { label: "Revenir au calculateur", slug: "fr/quantite-resine-epoxy-par-m2#calculator" },
      { label: "Epoxy Floor Cost Calculator (EN)", slug: "garage-floor-epoxy-calculator" }
    ],
    sections: [
      {
        title: "Densité et rendement d’un kilo selon l’épaisseur",
        body:
          "La plupart des résines époxy transparentes ont une masse volumique comprise entre 1,1 et 1,2 kg/L. À 1,1 kg/L, 1 kg correspond à environ 0,91 L :",
        table: kgCoverageTable(
          "fr-FR",
          ["Épaisseur", "m² par kg (≈1,1 kg/L)", "kg par m²"],
          "Valeurs brutes, sans marge. Les résines chargées ou pigmentées pour sols sont plus denses : référez-vous à la fiche technique."
        )
      },
      {
        title: "Passer des kg/m² de la fiche technique aux litres (exemple Sikafloor-264)",
        body:
          "Pour un revêtement filmogène en Sikafloor-264, Sika France indique 0,25 à 0,30 kg/m² par couche et une masse volumique d’environ 1,40 kg/L à 23 °C. Avec 0,28 kg/m², on obtient 0,20 L/m² par couche, soit un rendement de 5 m²/L.",
        table: {
          headers: ["Surface de sol", "2 couches à 5 m²/L (brut)", "Avec 10 % de marge", "Matériau à 28 €/L (exemple)"],
          rows: [
            ["20 m² (garage 1 voiture)", "8,0 L (~11,2 kg)", "8,8 L (~12,3 kg)", "246,40 € (12,32 €/m²)"],
            ["36 m² (garage 2 voitures)", "14,4 L (~20,2 kg)", "15,8 L (~22,2 kg)", "443,52 € (12,32 €/m²)"],
            ["50 m² (atelier)", "20,0 L (~28,0 kg)", "22,0 L (~30,8 kg)", "616,00 € (12,32 €/m²)"]
          ],
          note: "Consommation et masse volumique issues de Sika France (vérifiées en décembre 2026). Le tarif de 28 €/L est illustratif ; chiffrez le primaire séparément."
        },
        links: [sikaSources.fr]
      },
      {
        title: "Tableau de dosage résine / durcisseur en ml (rapports en volume)",
        body:
          "Lorsque la fiche technique donne un rapport en volume (1:1, 2:1 ou 3:1), utilisez ce repère pour préparer vos gobelets. Si le rapport est exprimé en poids (ex. 100:45), pesez toujours les deux composants sur une balance précise.",
        table: {
          headers: ["Mélange total", "1:1 (A + B)", "2:1 (A + B)", "3:1 (A + B)"],
          rows: [100, 250, 500, 1000].map((total) => {
            const fmt = numberIn("fr-FR");
            return [
              `${fmt(total, 0)} ml`,
              `${fmt(total / 2, 1)} + ${fmt(total / 2, 1)} ml`,
              `${fmt((total * 2) / 3, 1)} + ${fmt(total / 3, 1)} ml`,
              `${fmt((total * 3) / 4, 1)} + ${fmt(total / 4, 1)} ml`
            ];
          }),
          note: "Valeurs arrondies au dixième de ml. Ne dépassez jamais la masse maximale par gâchée indiquée par le fabricant."
        }
      }
    ],
    faq: [
      {
        q: "Combien de couches de résine époxy faut-il pour un sol ou un plateau ?",
        a: "Pour un sol filmogène, la plupart des fabricants prescrivent un primaire puis 2 couches de finition. Pour un plateau épais, divisez l’épaisseur totale par l’épaisseur maximale autorisée par couche sur la fiche technique (souvent 1,5 à 3 mm pour une résine de glaçage)."
      },
      {
        q: "Pourquoi 1 kg de résine ne donne-t-il pas 1 litre ?",
        a: "La résine époxy est plus dense que l’eau : 1,1 à 1,2 kg/L pour une résine transparente, et jusqu’à 1,4–1,6 kg/L pour une résine de sol pigmentée. Divisez toujours la masse en kg par la densité pour obtenir le volume réel en litres."
      },
      {
        q: "Le coût affiché comprend-il la préparation du support et la pose ?",
        a: "Non. L’estimation porte uniquement sur la quantité de résine multipliée par le prix au litre saisi. Le ponçage diamant, le ragréage, le primaire et la main-d’œuvre doivent être chiffrés à part."
      }
    ],
    related: ["epoxy-coverage-calculator", "epoxy-floor-coverage-calculator"],
    visual: {
      src: "/assets/images/coverage-thickness-comparison.png",
      width: 1200,
      height: 675,
      alt: "Comparaison visuelle des épaisseurs de résine époxy : peinture de sol (0,25 mm), 1 mm (1 L/m²), glaçage 3 mm et coulée profonde",
      caption: "Repère géométrique : 1 mm d’épaisseur sur 1 m² consomme 1 litre brut avant pertes et absorption."
    }
  }
};

// All retired multilingual URLs redirect in ONE single hop to a live metric target.
const retiredMultilingualRedirects = {
  // pt-BR -> pt-br/consumo-resina-epoxi-por-m2
  "pt-br": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/calculadora-resina-epoxi": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/calculadora-volume-resina-epoxi": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/quanta-resina-epoxi-preciso": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/preco-piso-epoxi-m2": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/calculadora-piso-epoxi": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/piso-epoxi-garagem-preco": "pt-br/consumo-resina-epoxi-por-m2",
  "pt-br/quanta-resina-epoxi-para-garagem": "pt-br/consumo-resina-epoxi-por-m2",
  // es -> es/consumo-resina-epoxi-por-m2
  es: "es/consumo-resina-epoxi-por-m2",
  "es/calculadora-resina-epoxi": "es/consumo-resina-epoxi-por-m2",
  "es/calculadora-volumen-resina-epoxi": "es/consumo-resina-epoxi-por-m2",
  "es/cuanta-resina-epoxi-necesito": "es/consumo-resina-epoxi-por-m2",
  "es/precio-suelo-epoxi-m2": "es/consumo-resina-epoxi-por-m2",
  "es/calculadora-suelo-epoxi": "es/consumo-resina-epoxi-por-m2",
  "es/precio-epoxi-garaje": "es/consumo-resina-epoxi-por-m2",
  "es/cuanta-resina-epoxi-para-garaje": "es/consumo-resina-epoxi-por-m2",
  // fr -> fr/quantite-resine-epoxy-par-m2
  fr: "fr/quantite-resine-epoxy-par-m2",
  "fr/calculateur-resine-epoxy": "fr/quantite-resine-epoxy-par-m2",
  "fr/calculateur-volume-resine-epoxy": "fr/quantite-resine-epoxy-par-m2",
  "fr/combien-de-resine-epoxy-faut-il": "fr/quantite-resine-epoxy-par-m2",
  "fr/prix-resine-epoxy-m2": "fr/quantite-resine-epoxy-par-m2",
  "fr/calculateur-sol-epoxy": "fr/quantite-resine-epoxy-par-m2",
  "fr/prix-sol-garage-epoxy": "fr/quantite-resine-epoxy-par-m2",
  "fr/combien-de-resine-epoxy-pour-un-garage": "fr/quantite-resine-epoxy-par-m2",
  // de -> metric English calculators (zero thin doorway pages)
  de: "epoxy-calculator",
  "de/epoxidharz-rechner": "epoxy-calculator",
  "de/epoxidharz-volumen-rechner": "epoxy-calculator",
  "de/wie-viel-epoxidharz-brauche-ich": "epoxy-calculator",
  "de/epoxidharz-verbrauch-pro-m2": "epoxy-coverage-calculator",
  "de/epoxidharz-kosten-pro-m2": "epoxy-coverage-calculator",
  "de/epoxidboden-rechner": "epoxy-floor-coverage-calculator",
  "de/garagenboden-epoxidharz-kosten": "epoxy-coverage-calculator",
  "de/wie-viel-epoxidharz-fuer-garage": "epoxy-floor-coverage-calculator",
  // it -> metric English calculators
  it: "epoxy-calculator",
  "it/calcolatore-resina-epossidica": "epoxy-calculator",
  "it/calcolatore-volume-resina-epossidica": "epoxy-calculator",
  "it/quanta-resina-epossidica-serve": "epoxy-calculator",
  "it/consumo-resina-epossidica-m2": "epoxy-coverage-calculator",
  "it/prezzo-pavimento-resina-epossidica-m2": "epoxy-coverage-calculator",
  "it/calcolatore-pavimento-epossidico": "epoxy-floor-coverage-calculator",
  "it/costo-pavimento-epossidico-garage": "epoxy-coverage-calculator",
  "it/quanta-resina-epossidica-per-garage": "epoxy-floor-coverage-calculator"
};

const retiredMultilingualPresets = Object.fromEntries(
  Object.keys(retiredMultilingualRedirects)
    .filter((slug) => slug === "de" || slug.startsWith("de/") || slug === "it" || slug.startsWith("it/"))
    .map((slug) => [slug, { unit: "metric" }])
);

export function createMultilingualRedirects() {
  return { ...retiredMultilingualRedirects };
}

export function createMultilingualRedirectPresets() {
  return { ...retiredMultilingualPresets };
}

export function createMultilingualWave1Pages({ calculatorPage }) {
  return wave1LocaleOrder.map((localeCode) => {
    const loc = activeLocales[localeCode];
    return calculatorPage({
      slug: loc.slug,
      title: loc.title,
      h1: loc.h1,
      description: loc.description,
      eyebrow: loc.name,
      intro: loc.intro,
      primaryKeyword: loc.primaryKeyword,
      supportingKeywords: loc.supportingKeywords,
      calculatorType: "coating",
      answerHeading: loc.answerHeading,
      answer: loc.answer,
      answerTable: loc.answerTable,
      bullets: loc.bullets,
      howTo: loc.howTo,
      mistakes: loc.mistakes,
      sections: loc.sections,
      faq: loc.faq,
      generalFaq: [],
      checklist: [],
      related: loc.related,
      nextStepLinks: loc.nextStepLinks,
      visual: loc.visual,
      note: loc.ui.fieldNote,
      compareLabel: loc.ui.compareEyebrow,
      resultEyebrow: loc.ui.resultEyebrow,
      locale: loc.code,
      htmlLang: loc.htmlLang,
      languageName: loc.name,
      defaultUnit: loc.defaultUnit,
      currency: loc.currency,
      numberLocale: loc.numberLocale,
      priceUnit: loc.priceUnit,
      ui: loc.ui,
      nav: loc.nav,
      footerNav: loc.footerNav,
      brandTagline: loc.brandTagline,
      localeRootSlug: loc.slug,
      lastmod: waveLastmod,
      reviewedOn: waveLastmod
    });
  });
}

export function createLanguageMarketCards() {
  return wave1LocaleOrder.map((localeCode) => {
    const loc = activeLocales[localeCode];
    return {
      title: `${loc.name} · ${loc.h1}`,
      text: loc.description,
      slug: loc.slug
    };
  });
}

const coverageAlternates = {
  en: "epoxy-coverage-calculator",
  "pt-BR": activeLocales["pt-BR"].slug,
  es: activeLocales.es.slug,
  fr: activeLocales.fr.slug,
  "x-default": "epoxy-coverage-calculator"
};

export function applyMultilingualAlternates(pages) {
  const coverageSlugs = new Set(Object.values(coverageAlternates));
  return pages.map((page) => (coverageSlugs.has(page.slug) ? { ...page, alternates: coverageAlternates } : page));
}
