// 19 specialized calculators for Brazilian Portuguese (pt-BR).
// Native Brazilian terminology (porcelanato líquido, alta espessura, endurecedor, R$, m², mm, kg).

export const ptBrCalculators = {
  "garage-floor-epoxy-calculator": {
    calculatorType: "local-floor",
    title: "Preço de Piso Epóxi para Garagem: Kits, Primer e Orçamento em Reais",
    h1: "Calculadora de Piso Epóxi para Garagem",
    description: "Calcule o custo de revestir uma garagem de 1 ou 2 carros com piso epóxi ou resina autonivelante em reais. Separa primer, demãos de acabamento e mão de obra.",
    intro: "Informe a área real da garagem em m² e o consumo por demão do primer e do acabamento. A ferramenta calcula quantos kits inteiros comprar e quanto custa o m² aplicado em reais.",
    primaryKeyword: "piso epoxi garagem preco",
    supportingKeywords: ["resina autonivelante para piso", "quanto custa piso epoxi garagem", "orcamento garagem piso epoxi"],
    searchAliases: ["preco piso epoxi garagem", "calculadora piso garagem epoxi"],
    answerHeading: "Quanto custa fazer piso epóxi em uma garagem de 36 m²?",
    answer: "36 m² · 5,94 kg + 19,8 kg → 2 × 5 kg + 2 × 10 kg. R$ 2.510 (R$ 69,72/m²).",
    bullets: [
      "Separa o consumo de primer selador das demãos de acabamento de alta resistência mecânica.",
      "Arredonda cada produto para kits inteiros (5 kg, 10 kg ou balde de 18 L) evitando sobras ilusórias.",
      "Permite zerar mão de obra para comparar aplicação própria (DIY) com orçamento de aplicador."
    ],
    howTo: [
      "Meça o comprimento e a largura livres da garagem em metros e multiplique para obter a área em m².",
      "Consulte na ficha técnica do fabricante o consumo por demão em kg/m² (não o consumo total do sistema).",
      "Adicione o valor de lixamento mecânico ou correção de trincas no campo de preparo fixo."
    ],
    mistakes: [
      "Aplicar tinta ou resina de piso sem primer sobre concreto poroso ou contaminado com óleo de motor.",
      "Esquecer que pneus quentes exigem resina epóxi bicomponente ou acabamento poliuretano de alta dureza."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Separe o piso da garagem da rampa externa. Um acréscimo de 1 m² já exige um terceiro kit de acabamento. Compare os orçamentos pelo custo dos kits inteiros e confirme quando a ficha permite estacionar.", points: ["36 × 0,15 × 1,10 = 5,94 kg", "36 × 2 × 0,25 × 1,10 = 19,8 kg → 2 × 10 kg · R$ 2.510 = 2 × 140 + 2 × 360 + 36 × 35 + 250"] },
    ],
    formDefaults: { primerPrice: "140", finishPrice: "360", laborRate: "35", prepTotal: "250", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "river-table-epoxy-calculator": {
    calculatorType: "river",
    title: "Resina Epóxi para Madeira e Mesa Rio: Calculadora em Litros e Camadas",
    h1: "Calculadora de Resina Epóxi para Mesa de Madeira",
    description: "Calcule quantos litros de resina epóxi comprar para mesa de madeira e mesa rio (river table). Inclui medição por trechos irregulares, margem de absorção e kits.",
    intro: "Meça o canal entre as pranchas de madeira em modo rápido ou por trechos ao longo do comprimento. O cálculo separa a absorção da madeira, a selagem prévia e o volume útil do preenchimento.",
    primaryKeyword: "resina epoxi para madeira",
    supportingKeywords: ["mesa de resina com madeira", "mesa rio resina epoxi", "resina epoxi para mesa de madeira"],
    searchAliases: ["calculadora mesa madeira resina", "calculo mesa rio epoxi"],
    answerHeading: "Quanta resina epóxi vai em uma mesa de madeira de 1,80 m?",
    answer: "A margem total de 12% já inclui as perdas previstas. Se medir o fundo e a absorção à parte, reduza essa margem para evitar duplicidade. Compare três trechos iguais de 12, 15 e 18 cm de largura.",
    bullets: [
      "Modo por trechos calcula canais orgânicos onde a borda viva da madeira varia de largura.",
      "Separa reserva de absorção na madeira porosa e camada de selagem (seal coat) para evitar bolhas.",
      "Mostra a quantidade de camadas seguras quando você informa a espessura máxima da resina."
    ],
    howTo: [
      "Meça o comprimento total do canal e a profundidade da prancha já aplainada em centímetros.",
      "Em bordas irregulares, alterne para o modo Por trechos e meça a largura em 3 a 6 pontos igualmente espaçados.",
      "Mantenha a margem de absorção ativa para madeiras abertas como imbuia, pequiá ou pinus."
    ],
    mistakes: [
      "Despejar resina de baixa viscosidade (para revestimento) em um canal de 4 cm de uma só vez, causando superaquecimento e trincas.",
      "Medir a largura apenas no ponto mais estreito da madeira e faltar resina antes de nivelar o tampo."
    ],
    sections: [
      { title: "Exemplo de cálculo", points: ["180 × 15 × 3,8 ÷ 1 000 = 10,26 L", "10,26 × 1,12 ≈ 11,49 L"] },
      { title: "Limites da ficha técnica", body: "Compare espessura por camada, volume máximo e temperatura indicada. Viscosidade baixa descreve a fluidez. Para saber se a resina serve para uma cavidade profunda, confirme também os limites para o seu tipo de molde." }
    ],
    faq: [
      { q: "Quando posso aplicar outra camada?", a: "Anote a temperatura e a hora de início. Consulte a janela de repintura na ficha do produto. Se o prazo passou, siga o preparo indicado pelo fabricante antes de continuar." }
    ],
    formDefaults: { segmentWidth1: "12", segmentWidth2: "15", segmentWidth3: "18", length: "180", avgWidth: "15", depth: "3.8", wastePct: "12" }
  },

  "deep-pour-epoxy-calculator": {
    calculatorType: "deep-pour",
    title: "Resina Epóxi Alta Espessura: Calculadora de Volume, Camadas e Kits",
    h1: "Calculadora de Resina Epóxi Alta Espessura",
    description: "Calcule o volume da cavidade em litros e divida a fundição em camadas e misturas com base nos limites da ficha técnica.",
    intro: "Informe comprimento, largura e profundidade total da peça em centímetros. Se o fabricante limitar a espessura por derramamento, informe o limite para planejar o número exato de camadas.",
    primaryKeyword: "resina epoxi alta espessura",
    supportingKeywords: ["resina epoxi altas espessuras", "resina epoxi de alta espessura", "calculo derramamento profundo"],
    searchAliases: ["calculadora resina alta espessura", "resina fundicao profunda"],
    answerHeading: "Quanto consome uma peça em resina de alta espessura?",
    answer: "Uma cavidade de 120 × 35 cm com 5 cm de profundidade consome exatamente 21,0 L brutos (120 × 35 × 5 ÷ 1.000). Com 10% de sobra, planeje 23,1 L (~25,4 kg a 1,10 kg/L). Se a resina suportar até 2,5 cm por camada, faça dois derramamentos controlados.",
    bullets: [
      "Calcula volume exato em litros e divide em camadas conforme o limite térmico da ficha técnica.",
      "Ajuda a comparar kits de 5 kg, 10 kg e 20 kg antes de iniciar a fundição.",
      "Previne efeito exotérmico (fervura e amarelamento) ao respeitar a altura máxima por lote."
    ],
    howTo: [
      "Meça o vão interno do molde em centímetros e informe a profundidade final desejada.",
      "Consulte na embalagem o limite máximo por derramamento (geralmente entre 2 cm e 5 cm em resinas de cura lenta).",
      "Mantenha o ambiente climatizado entre 20 °C e 24 °C durante a cura."
    ],
    mistakes: [
      "Usar resina de laminação ou artesanato fino em fundições acima de 1 cm.",
      "Misturar mais volume de uma vez do que o recomendado em baldes altos e estreitos."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Exemplo com limite de 4 L por mistura. Arredonde por camada. Confira na ficha se 10,5 L por camada são permitidos e se há tempo para as três misturas.", points: ["120 × 35 × 2,5 ÷ 1 000 = 10,5 L", "2 × ⌈10,5 ÷ 4⌉ = 6"] },
      { title: "Limites da ficha técnica", body: "Anote a temperatura e a hora de início. Consulte a janela de repintura na ficha do produto. Se o prazo passou, siga o preparo indicado pelo fabricante antes de continuar." }
    ],
    faq: [
      { q: "Quanto tempo leva a cura?", a: "Separe o tempo de trabalho, o desmolde e a cura total. Use os prazos da ficha para a temperatura, espessura e volume do seu projeto." }
    ],
    formDefaults: { length: "120", width: "35", depth: "5", wastePct: "10" }
  },

  "table-top-epoxy-calculator": {
    calculatorType: "coating",
    title: "Mesa de Resina Epóxi: Calculadora de Revestimento de Tampo em m² e Litros",
    h1: "Calculadora para Mesa de Resina Epóxi",
    description: "Calcule quantos litros e quilos de resina epóxi usar para revestir tampos de mesa de madeira ou MDF. Ajuste espessura em mm, bordas e sobra.",
    intro: "Informe a área do tampo em m² (ou comprimento e largura em centímetros) e a espessura da camada de vidro líquido em mm. Ideal para tampos planos, mesas de jantar e balcões.",
    primaryKeyword: "mesa de resina epoxi",
    supportingKeywords: ["revestimento de mesa resina epoxi", "resina epoxi tampo mesa", "quanta resina para mesa"],
    searchAliases: ["calculadora mesa de resina", "mesa resina epoxi calculo"],
    answerHeading: "Quanta resina epóxi vai para revestir uma mesa de 2 m²?",
    answer: "Para uma mesa de 200 × 100 cm (2 m²) com camada nivelante de 2 mm, o volume geométrico é de 4,0 L. Com 10% de sobra e 4% para escorrimento nas bordas, planeje cerca de 4,56 L (~5,0 kg a 1,10 kg/L).",
    bullets: [
      "Usa a relação direta 1 m² × 1 mm = 1 L com opção de medir por área ou por dimensões.",
      "Inclui reserva específica para escorrimento nas laterais e bordas vivas.",
      "Permite alternar para modo de estoque para saber quantos m² seu kit atual cobre."
    ],
    howTo: [
      "Escolha Área (m²) ou Dimensões (cm) e informe a medida real do tampo.",
      "Para efeito vidro líquido em tampos, utilize normalmente entre 1,5 mm e 3 mm por demão.",
      "Faça sempre uma camada seladora fina antes do acabamento final em madeira porosa."
    ],
    mistakes: [
      "Não nivelar a mesa com nível de bolha antes de derramar, acumulando toda a resina em uma ponta.",
      "Esquecer a margem de escorrimento quando o tampo não possui barreira de contenção lateral."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Bordas de 4 cm podem consumir mais que a reserva de 4%. Ao somá-las à área, zere a parcela de bordas e mantenha apenas as perdas de aplicação.", points: ["2 × (2 + 1) × 0,04 = 0,24 m²", "(2 + 0,24) × 2 × 1,10 ≈ 4,93 L"] },
      { title: "Limites da ficha técnica", body: "Antes de escolher o acabamento, verifique na ficha a resistência térmica após a cura completa e as restrições de uso. Registre o resultado de uma amostra no mesmo suporte." }
    ],
    faq: [
      { q: "1 kg de resina cobre uma mesa de quantos metros?", a: "A 1 mm de espessura e densidade 1,10 kg/L, 1 kg cobre cerca de 0,91 m² sem sobra (ou ~0,82 m² com 10% de margem). A 2 mm, cobre cerca de 0,41 m²." }
    ],
    formDefaults: { surfaceArea: "2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "countertop-epoxy-calculator": {
    calculatorType: "countertop",
    title: "Porcelanato Líquido em Bancada de Cozinha: Calculadora em L e Recortes",
    h1: "Calculadora de Resina para Bancada de Cozinha",
    description: "Calcule a quantidade de resina epóxi ou porcelanato líquido para bancadas retas ou em L, descontando recortes de pia/cooktop e somando bordas e frontão.",
    intro: "Some os trechos da bancada, subtraia a área do recorte da cuba ou fogão e inclua as faces verticais expostas. Evite falta de resina no meio da aplicação.",
    primaryKeyword: "porcelanato liquido bancada cozinha",
    supportingKeywords: ["resina epoxi bancada cozinha", "porcelanato liquido cozinha", "calculadora bancada epoxi"],
    searchAliases: ["resina para bancada", "porcelanato liquido na cozinha"],
    answerHeading: "Quanta resina vai em uma bancada de cozinha de 3,2 m²?",
    answer: "Uma bancada de 3,2 m² livres (já descontando a cuba) com camada de 2 mm exige 6,4 L brutos. Somando 10% de margem para rolo, copos e bordas verticais, reserve cerca de 7,0 L a 7,5 L (~8 kg).",
    bullets: [
      "Permite incluir o segundo trecho de bancadas em L sem duplicar o canto.",
      "Subtrai recortes de cuba e cooktop para não superestimar o pedido.",
      "Soma bordas frontais e frontão (espelho) em uma única conta."
    ],
    howTo: [
      "Meça o trecho principal em centímetros e abra a seção de trechos extras para bancadas em L.",
      "Informe o recorte exato da pia e a altura da saia frontal se for revestir as bordas.",
      "Use fita crepe reforçada sob a borda para conter gotas e remova antes da cura total."
    ],
    mistakes: [
      "Somar o canto da bancada em L duas vezes ao medir os dois comprimentos totais.",
      "Apoiar panelas quentes diretamente sobre a bancada epóxi sem protetor térmico."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Na bancada em L, meça o segundo trecho a partir do fim do primeiro. Desconte a cuba somente se o recorte existir antes da aplicação e inclua 4 m de bordas expostas.", points: ["2,5 × 0,6 + 3 × 0,6 − 0,6 × 0,5 + 4 × 0,05 = 3,2 m²", "3,2 × 2 × 1,10 = 7,04 L"] },
      { title: "Limites da ficha técnica", body: "Antes de escolher o acabamento, verifique na ficha a resistência térmica após a cura completa e as restrições de uso. Registre o resultado de uma amostra no mesmo suporte." }
    ],
    faq: [
      { q: "Resina epóxi na bancada da cozinha aguenta panela quente?", a: "A maioria das resinas epóxi amolece acima de 60–75 °C. Use sempre descanso de panela para evitar marcas." }
    ],
    formDefaults: { surfaceArea: "3.2", thickness: "2", coats: "1", wastePct: "10" }
  },

  "epoxy-flake-calculator": {
    calculatorType: "flake",
    title: "Calculadora de Flocos para Piso Epóxi: Peso, Caixas e Densidade",
    h1: "Calculadora de Flocos para Piso Epóxi",
    description: "Calcule quantos quilos e embalagens de flocos decorativos (chips) comprar para pisos epóxi em saturação total ou aspersão parcial.",
    intro: "Informe a área do piso em m² e o padrão de cobertura desejado (parcial leve, média, densa ou saturação total). Veja o peso total com reserva e o número de caixas.",
    primaryKeyword: "calculadora flocos piso epoxi",
    supportingKeywords: ["flocos decorativos piso epoxi", "piso epoxi com flocos", "chips piso epoxi consumo"],
    searchAliases: ["flocos piso epoxi", "chips resina epoxi piso"],
    answerHeading: "Quantos quilos de flocos usar em um piso de 36 m²?",
    answer: "Com o consumo de referência para flocos de ¼ de polegada, sobram quase 6 kg na compra. Confira o peso do pacote antes de inserir o preço e ajuste o consumo com uma placa de teste.",
    bullets: [
      "Compara cobertura parcial decorativa vs saturação total antiderrapante.",
      "Inclui margem para perdas e arredonda para embalagens fechadas.",
      "Ajuda a dimensionar o selador transparente (topcoat) após a raspagem dos flocos."
    ],
    howTo: [
      "Selecione m² como unidade de área e informe a metragem real do piso.",
      "Escolha a densidade de cobertura conforme o efeito visual e o nível antiderrapante desejado.",
      "Jogue os flocos para o alto em movimento suave para evitar acúmulos concentrados."
    ],
    mistakes: [
      "Aplicar flocos tarde demais, quando a camada base já começou a gelatinizar e não fixa os chips.",
      "Não raspar e aspirar os flocos soltos antes da camada de selagem transparente."
    ],
    sections: [
      { title: "Exemplo de cálculo", points: ["36 m² × 0,6103 kg/m² × 1,10 ≈ 24,17 kg", "3 × 10 kg − 24,17 kg ≈ 5,83 kg"] },
      { title: "Aspersão parcial vs saturação total", body: "A aspersão parcial deixa a cor da camada base visível e consome menos selador. A saturação total esconde imperfeições do concreto, cria textura antiderrapante e aumenta a espessura total do piso." }
    ],
    faq: [
      { q: "Os flocos soltos que sobram na varrição podem ser reaproveitados?", a: "Sim, se estiverem limpos e secos sobre o piso já curado, podem ser varridos, peneirados e guardados para outra obra." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", wastePct: "10" }
  },

  "void-fill-epoxy-calculator": {
    calculatorType: "void-fill",
    title: "Preenchimento de Fissuras e Nós em Madeira com Resina Epóxi (Calculadora)",
    h1: "Calculadora para Fissuras e Nós em Madeira",
    description: "Calcule quantos mL de resina epóxi preparar para preencher trincas, fendas e nós soltos em pranchas de madeira sem desperdício.",
    intro: "Meça comprimento, largura média e profundidade da fissura em centímetros. A ferramenta inclui sobrepreenchimento para lixamento e margem para pequenas perdas no copo.",
    primaryKeyword: "preenchimento fissuras madeira resina epoxi",
    supportingKeywords: ["tapar rachaduras madeira resina", "resina epoxi nos madeira", "como preencher trincas madeira"],
    searchAliases: ["fissuras madeira resina", "resina para rachaduras madeira"],
    answerHeading: "Quanta resina preparar para uma trinca de 60 cm na madeira?",
    answer: "Reserve 15% para perdas e 8% para lixamento. Desative a sobreespessura se a medição já incluir o material a remover. Confira o momento de lixar na ficha.",
    bullets: [
      "Ideal para lotes pequenos em mL onde cada erro de estimativa desperdiça produto caro.",
      "Inclui opção de excesso para compensar a retração e o posterior lixamento nivelador.",
      "Funciona para madeira maciça, tábuas de corte, pranchas rústicas e restauração."
    ],
    howTo: [
      "Limpe toda a serragem solta do interior da trinca com aspirador ou ar comprimido.",
      "Vede a parte inferior da fenda com fita adesiva resistente para impedir vazamento por baixo.",
      "Meça a largura média em centímetros e deixe 1–2 mm de sobra acima da face para lixar depois."
    ],
    mistakes: [
      "Esquecer de vedar furos passantes no verso da prancha e ver toda a resina vazar na bancada.",
      "Pigmentar em excesso (acima de 5% em peso) e comprometer a cura do epóxi."
    ],
    sections: [
      { title: "Exemplo de cálculo", points: ["60 × 3 × 2 = 360 mL", "360 × (1 + 0,15 + 0,08) = 442,8 mL"] },
    ],
    formDefaults: { length: "60", width: "3", depth: "2", wastePct: "15" }
  },

  "epoxy-mixing-ratio-guide": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "mix-ratio" },
    title: "Como Calcular Resina e Endurecedor: Proporção 2:1, 1:1 e 100:50",
    h1: "Calculadora de Proporção de Resina e Endurecedor",
    description: "Calcule exatamente quantos gramas ou mL de resina (A) e endurecedor (B) misturar nas proporções 100:50 (2:1), 100:45, 1:1 ou 3:1 sem errar a cura.",
    intro: "Informe a quantidade total da mistura e escolha a proporção publicada no rótulo do fabricante. Nunca use proporção em peso diretamente em mL (ou vice-versa).",
    primaryKeyword: "como calcular resina e endurecedor",
    supportingKeywords: ["resina epoxi e endurecedor", "proporcao resina epoxi", "quantidade de resina e endurecedor"],
    searchAliases: ["proporcao resina e endurecedor", "calculadora proporcao resina", "como misturar resina epoxi"],
    answerHeading: "Como calcular 100:50 (2:1) em gramas para resina epóxi?",
    answer: "Na proporção em peso 100:50 (equivalente a 2:1, muito comum em resinas brasileiras como 2004 + 3154), divida o peso total por 3: para 300 g de mistura são exatamente 200 g de resina (Parte A) e 100 g de endurecedor (Parte B).",
    bullets: [
      "Divide qualquer lote total em Parte A e Parte B com precisão decimal para balança digital.",
      "Aceita proporções padrão (1:1, 2:1, 3:1) e personalizadas (como 100:45 ou 100:35).",
      "Separa claramente dosagem em peso (gramas) de dosagem em volume (mL)."
    ],
    howTo: [
      "Confira no rótulo da embalagem se a proporção é em peso (g) ou em volume (mL).",
      "Para balança digital, zere o peso do copo (tara) antes de despejar a Parte A e novamente ao conferir a Parte B.",
      "Confira o procedimento e a duração da mistura nas instruções do conjunto A+B."
    ],
    mistakes: [
      "Medir em mL uma resina cuja ficha técnica especifica proporção em peso (o endurecedor costuma ser menos denso que a resina).",
      "Colocar 'um pouquinho a mais' de endurecedor achando que vai secar mais rápido — isso deixa a peça mole ou pegajosa."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Ao dividir em duas misturas iguais, tare o recipiente a cada vez. A ficha da Fathom indica 100:44 em peso e 2:1 em volume. Uma balança requer a primeira proporção.", points: ["TotalBoat Fathom · 144 g × 100 ÷ 144 = 100 g", "144 g − 100 g = 44 g · 2 × (50 g + 22 g)"] },
    ],

  },

  "epoxy-cost-calculator": {
    calculatorType: "cost",
    title: "Preço de Resina Epóxi: Calculadora de Orçamento de Material em Reais",
    h1: "Calculadora de Preço de Resina Epóxi",
    description: "Calcule quanto custa a resina epóxi para o seu projeto em reais. Compare embalagens de 1 kg, 5 kg e 18 L e veja o custo real por litro ou quilo.",
    intro: "Informe o volume necessário de mistura em litros e o preço por litro ou por kit do fornecedor. Compare o custo total do projeto antes de fechar a compra.",
    primaryKeyword: "resina epoxi preco",
    supportingKeywords: ["quanto custa resina epoxi", "valor resina epoxi", "preco da resina epoxi"],
    searchAliases: ["custo resina epoxi", "calculadora custo resina"],
    answerHeading: "Quanto custa a resina epóxi para um projeto de 5 litros?",
    answer: "A R$ 85/L, sem perdas seriam R$ 425. Com 8% de sobra, são R$ 459. Se só houver kits de 3 L, o desembolso sobe para R$ 510 ao mesmo preço por litro.",
    bullets: [
      "Estima o orçamento total de resina a partir do volume já calculado para sua obra.",
      "Compara duas opções de tamanho de kit lado a lado para achar o menor gasto total.",
      "Calcula a economia de combinar tamanhos diferentes do mesmo fabricante."
    ],
    howTo: [
      "Informe a quantidade total já com margem de sobra em litros.",
      "Divida o preço do kit pelo rendimento misturado (A+B) para descobrir o preço real por litro.",
      "Use o comparador abaixo para decidir entre vários kits pequenos ou um galão maior."
    ],
    mistakes: [
      "Comparar preço de 1 kg de Parte A isolada com preço de kit completo A+B.",
      "Esquecer o frete e os insumos (pigmentos, copos, rolos, lixas e EPIs) no orçamento."
    ],
    sections: [
      { title: "Exemplo de cálculo", points: ["5 L × 1,08 = 5,4 L", "5,4 × 85 = 459"] },
      { title: "Como comparar preços em kg vs litros no Brasil", body: "A maioria das lojas vende resina epóxi por quilo (ex.: 1,5 kg = 1 kg A + 0,5 kg B). Divida o peso total pela densidade (~1,10 kg/L) para obter os litros reais de mistura." }
    ],
    faq: [
      { q: "Por que o preço da resina epóxi varia tanto entre marcas?", a: "Resinas com proteção UV reforçada, baixa viscosidade cristalina ou formulação para alta espessura custam mais que resinas industriais opacas ou tintas epóxi com solvente." }
    ],
    formDefaults: { costUnit: "liters", quantity: "5" }
  },

  "epoxy-unit-converter": {
    formDefaults: { quantity: "1", fromUnit: "kilograms", toUnit: "liters", unit: "metric" },
    category: "converter",
    calculatorType: "converter",
    title: "Densidade da Resina Epóxi e Conversor: Litros, mL, Galões e Quilos",
    h1: "Conversor de Unidades e Densidade de Resina Epóxi",
    description: "Converta litros, mL, galões americanos, onças fluidas e entenda como passar 1 kg de resina epóxi para litros usando a densidade da mistura.",
    intro: "Converta medidas entre fichas técnicas internacionais (galões, oz, quarts) e o sistema métrico brasileiro (mL, litros e kg via densidade).",
    primaryKeyword: "densidade resina epoxi",
    supportingKeywords: ["converter litros para ml resina", "1 kg de resina quantos litros", "conversor unidades resina epoxi"],
    searchAliases: ["densidade da resina epoxi", "conversor resina epoxi"],
    answerHeading: "1 kg de resina epóxi equivale a quantos litros?",
    answer: "Resinas epóxi transparentes (sem carga mineral) têm densidade típica entre 1,08 e 1,15 kg/L: a 1,10 kg/L, 1 kg equivale a aproximadamente 0,909 L (909 mL). Já pisos pigmentados com carga mineral podem chegar a 1,40–1,50 kg/L (1 kg ≈ 0,67 a 0,71 L).",
    bullets: [
      "Converte instantaneamente entre litros, mililitros, centímetros cúbicos, galões US e fl oz.",
      "Elimina erros ao seguir tutoriais americanos que usam galões e onças fluidas.",
      "Esclarece a relação entre massa (kg) e volume (L) usando a densidade real da mistura A+B."
    ],
    howTo: [
      "Digite a quantidade e escolha a unidade de origem e a unidade de destino.",
      "Para passar de kg para litros, divida o peso (kg) pela densidade da mistura (kg/L) informada na ficha técnica.",
      "Lembre que 1 cm³ equivale exatamente a 1 mL e 1.000 mL equivalem a 1 litro."
    ],
    mistakes: [
      "Assumir que 1 kg de resina equivale sempre a 1 litro (isso só vale para água pura).",
      "Confundir galão americano (3,785 L) com o galão brasileiro de tintas (3,6 L)."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Confira a temperatura e a densidade de A+B. O segundo valor vem da ficha francesa Sikafloor-151 a 23 °C. Para converter de volta, multiplique os litros pela mesma densidade.", points: ["1 kg ÷ 1,10 kg/L ≈ 909 mL", "1 kg ÷ 1,47 kg/L ≈ 680 mL"] },
      { title: "Tabela prática de conversão para resina", body: "1 galão US = 3,785 L = 3.785 mL | 1 quart US = 0,946 L | 1 fl oz US = 29,57 mL | 1 L de resina transparente (~1,10 kg/L) pesa cerca de 1,10 kg." }
    ],
    faq: [
      { q: "1 litro de resina epóxi pesa quantos quilos?", a: "Em resinas cristalinas sem carga, cerca de 1,08 a 1,15 kg. Em revestimentos industriais pigmentados como Sikafloor-264, cerca de 1,40 kg." }
    ]
  },

  "epoxy-seal-coat-calculator": {
    calculatorType: "seal-coat",
    title: "Calculadora de Camada de Selagem (Seal Coat) e Primer para Resina Epóxi",
    h1: "Calculadora de Camada de Selagem e Primer Epóxi",
    description: "Calcule quantos mL ou litros de resina preparar para a demão seladora fina sobre madeira ou concreto antes do acabamento principal.",
    intro: "A camada de selagem (seal coat) fecha os poros da madeira ou do concreto para bloquear bolhas de ar antes da camada final. Calcule a dose fina exata sem excesso.",
    primaryKeyword: "camada de selagem resina epoxi",
    supportingKeywords: ["primer resina epoxi madeira", "selar madeira antes da resina", "consumo selador epoxi"],
    searchAliases: ["calculadora selagem epoxi", "seal coat resina epoxi"],
    answerHeading: "Quanta resina usar na camada de selagem da madeira?",
    answer: "Para selar 3 m² de madeira com filme fino de 0,3 mm, o consumo bruto é de 0,9 L (~1,0 L com 10% de sobra). Madeiras muito porosas podem pedir duas passadas leves com pincel ou espátula.",
    bullets: [
      "Dimensiona demãos finas de 0,2 a 0,5 mm específicas para vedação de poros.",
      "Reduz drasticamente bolhas de degasagem na camada de acabamento principal.",
      "Permite alternar entre espessura em mm e rendimento em m²/L do primer."
    ],
    howTo: [
      "Informe a área total incluindo bordas vivas expostas da madeira.",
      "Use espessura entre 0,2 mm e 0,4 mm para selagem raspada com espátula dentada fina ou pincel.",
    ],
    mistakes: [
      "Aplicar camada seladora grossa demais achando que já vai nivelar — ela escorre e ainda gera bolhas.",
      "Pular a selagem em madeira seca de poro aberto e tentar eliminar todas as bolhas apenas com maçarico."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Compare a espessura teórica com um rendimento hipotético de 4 m²/L. Escolha um único método por demão. O intervalo para repintura depende do sistema e da temperatura.", points: ["3 × 0,3 × 1,10 = 0,99 L", "3 ÷ 4 × 1,10 = 0,825 L"] },
    ],
    formDefaults: { surfaceArea: "3", thickness: "0.3", coats: "1", wastePct: "10" }
  },

  "resin-mold-calculator": {
    calculatorType: "mold",
    supportsCount: true,
    title: "Moldes para Resina Epóxi: Calculadora de Volume em mL e Lotes",
    h1: "Calculadora de Resina para Moldes de Silicone",
    description: "Calcule quantos mL de resina epóxi preparar para moldes de silicone retangulares, redondos ou de capacidade conhecida. Soma várias peças e grupos de moldes.",
    intro: "Escolha entre medir o interior do molde em centímetros ou informar a capacidade em mL medida com água. Some múltiplas cavidades iguais ou grupos diferentes em um único lote.",
    primaryKeyword: "moldes para resina epoxi",
    supportingKeywords: ["moldes de silicone para resina epoxi", "resina epoxi para moldes", "calculo resina molde silicone"],
    searchAliases: ["calculadora moldes resina", "molde para resina epoxi"],
    answerHeading: "Como saber quantos mL de resina cabem em um molde de silicone?",
    answer: "Para moldes geométricos, multiplique comprimento × largura × profundidade em cm (= mL). Para moldes irregulares (letras, chaveiros, joias), encha o molde com água e pese em uma balança digital: 1 g de água = 1 mL de resina. Seque 100% o molde antes de usar.",
    bullets: [
      "Aceita medidas internas em cm ou volume medido diretamente em mL (teste da água).",
      "Multiplica automaticamente pela quantidade de peças iguais e soma até 3 tamanhos diferentes.",
      "Separa Parte A e Parte B e inclui margem de sobra para o que fica preso no copo."
    ],
    howTo: [
      "Para moldes regulares, meça o vão interno em cm e informe o número de peças.",
      "Para moldes com curvas ou desenhos, use Capacidade conhecida do molde após medir com água.",
      "Adicione 8% a 12% de margem em lotes pequenos (abaixo de 100 mL) porque a perda no copo é proporcionalmente maior."
    ],
    mistakes: [
      "Deixar gotículas de água no molde de silicone após o teste de volume — água turva e estraga a cura da resina.",
      "Medir o molde pelo lado de fora incluindo a espessura da parede de silicone."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Para moldes com cantos arredondados, substitua o volume retangular pela capacidade medida de 110 mL. Some os dois moldes menores antes de aplicar os 10%.", points: ["6 × 10 × 10 × 1,2 = 720 mL", "(6 × 110 + 2 × 35) × 1,10 = 803 mL"] },
      { title: "Conversão de mL para gramas no artesanato", body: "Se o molde comporta 50 mL e sua resina tem densidade 1,10 g/mL, você vai preparar 55 g de mistura total (ou cerca de 60 g já com 10% de reserva)." }
    ],
    faq: [
      { q: "Qual a melhor resina para moldes de silicone pequenos?", a: "Resina epóxi cristal de baixa viscosidade, pois libera bolhas facilmente e preenche cantos finos sem travar ar." }
    ],
    formDefaults: { length: "10", width: "10", depth: "1.2", count: "6", wastePct: "10" }
  },

  "resin-coaster-calculator": {
    calculatorType: "coaster",
    supportsCount: true,
    title: "Calculadora de Resina para Porta-Copos: mL por Peça e Jogos Completos",
    h1: "Calculadora de Resina para Porta-Copos",
    description: "Calcule exatamente quantos mL de resina epóxi preparar para porta-copos redondos ou quadrados em conjuntos de 4, 6 ou mais unidades.",
    intro: "Informe o formato (redondo ou quadrado), o diâmetro ou lado em centímetros, a espessura da peça e quantos porta-copos vai produzir de uma vez.",
    primaryKeyword: "calculadora porta copos resina epoxi",
    supportingKeywords: ["quanta resina para porta copos", "porta copos resina epoxi ml", "molde porta copo resina"],
    searchAliases: ["porta copos resina calculo", "resina porta copo"],
    answerHeading: "Quantos mL de resina vai em um jogo de 6 porta-copos?",
    answer: "Um porta-copos redondo padrão de 10 cm de diâmetro por 0,5 cm (5 mm) de espessura consome 39,27 mL brutos. Para 6 unidades são 235,62 mL; com 8% de sobra, prepare 254,5 mL (~280 g).",
    bullets: [
      "Calcula em mL exatos para evitar sobra excessiva de resina já pigmentada.",
      "Suporta formatos redondos, quadrados e retangulares em centímetros.",
      "Inclui divisão A/B e custo estimado do conjunto completo."
    ],
    howTo: [
      "Escolha redondo ou quadrado e informe as medidas internas do molde em cm.",
      "Informe a espessura de preenchimento (geralmente 0,4 cm a 0,8 cm).",
      "Se incluir flores secas ou pedras que ocupam volume, reduza ligeiramente a altura estimada."
    ],
    mistakes: [
      "Misturar a quantidade exata de um único porta-copos pequeno — erros mínimos na balança ficam amplificados abaixo de 30 g."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Trocar o círculo por um quadrado com o mesmo lado do diâmetro exige mais 69,53 mL. Um kit de 250 mL cobre seis círculos apenas sem a margem integral.", points: ["6 × π × 5² × 0,5 × 1,08 ≈ 254,47 mL", "6 × 10² × 0,5 × 1,08 = 324 mL"] },
      { title: "Limites da ficha técnica", body: "Antes de escolher o acabamento, verifique na ficha a resistência térmica após a cura completa e as restrições de uso. Registre o resultado de uma amostra no mesmo suporte." }
    ],
    faq: [
      { q: "Qual espessura ideal para porta-copos de resina?", a: "Entre 5 mm e 8 mm (0,5 a 0,8 cm) para ficar rígido e resistir ao calor de xícaras sem empenar." }
    ],
    formDefaults: { diameter: "10", depth: "0.5", count: "6", wastePct: "8" }
  },

  "resin-dice-calculator": {
    calculatorType: "dice",
    supportsCount: true,
    title: "Calculadora de Resina para Dados de RPG: Volume de Moldes e Lotes em mL",
    h1: "Calculadora de Resina para Dados de RPG",
    description: "Calcule quantos mL de resina preparar para jogos de 7 dados poliédricos ou dados cúbicos, com margem para câmara de pressão e respiros.",
    intro: "Use a capacidade medida do seu molde de conjunto RPG (em mL) ou estime blocos cúbicos. Ideal para preparar lotes pequenos com precisão sem desperdiçar pigmento.",
    primaryKeyword: "calculadora dados de resina",
    supportingKeywords: ["dados rpg resina epoxi ml", "quanta resina para dados", "molde dados resina volume"],
    searchAliases: ["dados resina epoxi calculo", "volume dados rpg resina"],
    answerHeading: "Quantos mL de resina consome um jogo de 7 dados de RPG?",
    answer: "A primeira conta vale para dois cubos. A segunda usa dois jogos de dados com capacidade medida de 35 mL por jogo. Verifique se os canais já entraram na medição.",
    bullets: [
      "Alterna entre cálculo de cubos e capacidade real do molde de conjunto RPG.",
      "Dimensiona vários conjuntos simultâneos para aproveitar a mesma sessão na panela de pressão.",
      "Previne falhas de preenchimento nos cantos dos números."
    ],
    howTo: [
      "Para jogos poliédricos (d4, d6, d8, d10, d12, d20), selecione Capacidade medida e informe o volume do set em mL.",
      "Adicione 15% a 20% de margem para compensar a perda em copos pequenos e excesso na tampa.",
      "Confira o procedimento e a duração da mistura nas instruções do conjunto A+B."
    ],
    mistakes: [
      "Preparar menos de 20 g de resina em balança de 1 g de resolução, gerando erro na proporção A/B."
    ],
    sections: [
      { title: "Exemplo de cálculo", points: ["2 × 1,6³ × 1,15 ≈ 9,42 mL", "2 × 35 × 1,15 = 80,5 mL"] },
      { title: "Por que lotes de 2 jogos são mais fáceis de acertar?", body: "Em lotes maiores (~70 mL), a margem de erro da balança cai pela metade e o desperdício proporcional no copo diminui." }
    ],
    faq: [
      { q: "Preciso de câmara de pressão para dados de resina sem bolhas?", a: "Para transparência cristalina perfeita em moldes fechados, a panela de pressão (30–40 PSI) faz grande diferença; sem ela, aqueça levemente a resina em banho-maria antes de misturar." }
    ],
    formDefaults: { count: "2", wastePct: "15" }
  },

  "resin-art-pricing-calculator": {
    calculatorType: "pricing",
    title: "Calculadora de Preço para Artesanato em Resina: Lucro, Taxas e Mão de Obra",
    h1: "Calculadora de Preço de Artesanato em Resina",
    description: "Calcule por quanto vender peças de artesanato em resina epóxi (chaveiros, porta-copos, joias, tábuas) incluindo material, horas de trabalho, perdas e taxas de marketplace.",
    intro: "Informe o consumo em mL, o preço da resina, insumos, embalagem, tempo de trabalho, taxa de perdas e comissão da plataforma. A calculadora mostra o preço mínimo de venda para proteger sua margem real.",
    primaryKeyword: "calculadora preco artesanato resina",
    supportingKeywords: ["como precificar pecas de resina", "quanto cobrar artesanato resina epoxi", "margem lucro resina artesanato"],
    searchAliases: ["precificar resina epoxi", "preco venda artesanato resina"],
    answerHeading: "Como calcular o preço de venda de uma peça em resina?",
    answer: "Some o custo direto (resina, pigmentos, desgaste do molde, embalagem e mão de obra), ajuste pela taxa de peças perdidas e aplique a fórmula: Preço = (Custo ajustado + taxa fixa) ÷ (1 − comissão % − margem de lucro %). Assim a margem é real sobre o preço final, não apenas um markup simples.",
    bullets: [
      "Inclui sua hora de trabalho como custo real, separada do lucro líquido do negócio.",
      "Embute perdas técnicas (peças com bolha ou defeito) no custo unitário das peças aprovadas.",
      "Calcula comissões de marketplaces (Shopee, Mercado Livre, Elo7) sem corroer a margem."
    ],
    howTo: [
      "Informe quantos mL de mistura a peça usa e o preço por litro da sua resina.",
      "Adicione tempo real de preparo, desmolde, lixamento e acabamento em horas.",
      "Preencha a comissão percentual e taxa fixa do seu canal de venda antes de definir a margem desejada."
    ],
    mistakes: [
      "Multiplicar apenas o custo da resina por 3 e esquecer horas de lixamento, moldes desgastados e comissão de 18–20%.",
      "Confundir markup (acréscimo sobre o custo) com margem de lucro real sobre a venda."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Com custo direto de R$ 18 e 10% de perdas, cada peça vendável custa R$ 20. Dos R$ 30, desconte R$ 1 fixo e R$ 3 de comissão. Sobram R$ 6 de lucro.", points: ["18 ÷ (1 − 0,10) = 20", "(20 + 1) ÷ (1 − 0,10 − 0,20) = 30"] },
      { title: "Quanto alocar de desgaste dos moldes?", body: "Um molde de silicone de R$ 40 que dura cerca de 20 peças adiciona R$ 2,00 ao custo direto de cada unidade produzida." }
    ],
    faq: [
      { q: "Devo incluir frete grátis no preço da peça?", a: "Se você oferece frete grátis ao cliente, some o valor médio do envio em Embalagem ou Custos fixos por peça." }
    ]
  },

  "epoxy-cost-per-square-foot": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "area-cost" },
    title: "Custo de Resina Epóxi por m²: Mesas, Bancadas e Revestimentos em Reais",
    h1: "Custo de Resina Epóxi por m²",
    description: "Calcule o custo real por metro quadrado de resina epóxi para tampos, bancadas e pisos conforme a espessura em mm e o preço por litro em reais.",
    intro: "Compare rapidamente quanto a resina representa por m² em diferentes espessuras (0,5 mm, 1 mm, 2 mm e 3 mm) e inclua outros insumos por m² quando aplicável.",
    primaryKeyword: "custo resina epoxi por m2",
    supportingKeywords: ["valor resina epoxi m2", "preco resina por metro quadrado", "quanto custa m2 resina epoxi"],
    searchAliases: ["custo m2 resina", "preco por m2 resina epoxi"],
    answerHeading: "Quanto custa o metro quadrado só de resina epóxi?",
    answer: "Como 1 m² a 1 mm exige 1 litro (ou ~1,1 L com 10% de sobra), se sua resina custa R$ 85/L, o material sai a R$ 93,50/m² a 1 mm e R$ 187/m² a 2 mm. Em pintura roletada de 0,3 mm, cai para cerca de R$ 28/m².",
    bullets: [
      "Converte imediatamente o preço do litro em custo por m² para qualquer espessura.",
      "Separa o custo da resina de outros custos por m² (primer, pigmentos ou mão de obra).",
      "Evita subestimar projetos quando se aumenta a espessura de 1 mm para 3 mm."
    ],
    howTo: [
      "Informe a área em m² e a espessura desejada em mm.",
      "Insira o preço real por litro misturado do seu fornecedor.",
      "Adicione outros custos por m² apenas se tiver orçamento próprio."
    ],
    mistakes: [
      "Usar o custo por m² de pintura fina (0,3 mm) para orçar uma bancada ou porcelanato líquido de 2 mm."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Distribua o custo fixo do aluguel pela área. R$ 100 em 2,5 m² acrescentam R$ 40/m². Em 10 m², o mesmo aluguel acrescenta apenas R$ 10/m².", points: ["2,5 × 2 × 1,10 = 5,5 L", "5,5 × 85 ÷ 2,5 = 187"] },
      { title: "Como a espessura multiplica o preço do m²", body: "Dobrar a espessura de 1 mm para 2 mm dobra exatamente o gasto com resina. Sempre confirme no orçamento se a espessura prometida é de pintura ou autonivelante." }
    ],
    faq: [
      { q: "O custo por m² inclui mão de obra?", a: "Por padrão mostra o custo de material. Para incluir mão de obra, preencha o campo Outros custos por área." }
    ],
    formDefaults: { surfaceArea: "2.5", thickness: "2", wastePct: "10" }
  },

  "epoxy-floor-thickness": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "film-thickness" },
    title: "Espessura de Piso Epóxi e Porcelanato Líquido: mm, Mils e Sólidos",
    h1: "Guia e Calculadora de Espessura de Piso Epóxi",
    description: "Entenda a espessura ideal em mm para pintura epóxi, porcelanato líquido autonivelante e piso industrial, e converta filme úmido em filme seco.",
    intro: "Compare espessura úmida e espessura seca conforme o teor de sólidos por volume do produto. Sistemas 100% sólidos mantêm a mesma espessura após curar; tintas à base d’água ou solvente encolhem.",
    primaryKeyword: "espessura porcelanato liquido",
    supportingKeywords: ["espessura piso epoxi", "mm piso epoxi", "porcelanato liquido quantos mm"],
    searchAliases: ["espessura resina epoxi piso", "camada piso epoxi mm"],
    answerHeading: "Qual a espessura ideal de um piso epóxi ou porcelanato líquido?",
    answer: "Com 80% de sólidos em volume, duas demãos úmidas de 10 mil resultam em cerca de 0,406 mm secos. Verifique a unidade da ficha. Um mil é um milésimo de polegada.",
    bullets: [
      "Mostra a perda de espessura quando o produto tem menos de 100% de sólidos por volume.",
      "Relaciona espessura seca (mm e mils) diretamente ao consumo necessário por m².",
      "Ajuda a conferir se o orçamento contratado entrega realmente um sistema autonivelante."
    ],
    howTo: [
      "Selecione m² e informe a área do piso.",
      "Informe o teor de sólidos da ficha técnica (100% para resina pura; 45–65% para tintas epóxi com solvente/água).",
      "Compare a espessura final total após todas as demãos."
    ],
    mistakes: [
      "Achar que duas demãos de tinta epóxi de 50% de sólidos criam a mesma espessura de uma resina 100% sólidos."
    ],
    sections: [
      { title: "Exemplo de cálculo", points: ["10 mil × 0,0254 = 0,254 mm", "0,254 × 0,80 × 2 = 0,4064 mm"] },
      { title: "Tabela comparativa de espessuras de piso", body: "Pintura epóxi (0,25–0,5 mm): tráfego leve e garagens residenciais. Autonivelante / Porcelanato líquido (2–3 mm): acabamento espelhado contínuo. Multicamadas com quartzo (3–5 mm): indústrias e oficinas pesadas." }
    ],
    faq: [
      { q: "1 mil equivale a quantos milímetros?", a: "1 mil (milésimo de polegada) equivale a 0,0254 mm. Logo, 1 mm equivale a aproximadamente 39,4 mils." }
    ],
    formDefaults: { areaUnit: "sqm", surfaceArea: "36", coats: "2", wastePct: "10" }
  },

  "totalboat-epoxy-kit-calculator": {
    calculatorType: "totalboat-kits",
    title: "Calculadora de Kits TotalBoat TableTop: Quantidade e Comparação de Embalagens",
    h1: "Calculadora de Kits TotalBoat TableTop",
    description: "TotalBoat TableTop · 2 US qt, 1 US gal, 2 US gal. Compare três formatos de mistura A+B. Um único kit de 2 galões reduz o número de embalagens, mas deixa cerca de 2,39 L. Preencha os três preços para comparar o custo total.",
    intro: "Se você está importando ou acompanhando projetos americanos com resina TotalBoat TableTop, esta ferramenta calcula a combinação de kits oficiais com menor sobra ou menor custo.",
    primaryKeyword: "calculadora kits totalboat",
    supportingKeywords: ["totalboat tabletop resina", "kits totalboat calculo", "rendimento totalboat"],
    searchAliases: ["totalboat calculadora", "kits totalboat resina"],
    answerHeading: "Quanto rende um kit TotalBoat TableTop de 1 galão?",
    answer: "Um kit misturado de 1 galão americano (3,785 L) cobre cerca de 1,89 m² a 2 mm de espessura ou 1,26 m² a 3 mm, antes da margem de sobra e escorrimento de bordas.",
    bullets: [
      "2 US qt · 1 US gal · 2 US gal (A+B)",
      "Compara o plano com menor número de kits e o plano com menor desperdício.",
      "Funciona com medidas em m² e mm mesmo para kits vendidos em galões."
    ],
    howTo: [
      "Informe a área em m² e a espessura desejada em mm.",
      "Adicione margem de sobra e perdas nas bordas.",
      "Opcionalmente, insira os preços dos tamanhos disponíveis para ver o menor custo total."
    ],
    mistakes: [
      "Confundir o kit de 2 quarts (1,89 L misturado) com 2 galões (7,57 L)."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "Compare três formatos de mistura A+B. Um único kit de 2 galões reduz o número de embalagens, mas deixa cerca de 2,39 L. Preencha os três preços para comparar o custo total.", points: ["2,4 × 2 × 1,08 = 5,184 L", "1 US gal + 2 US qt ≈ 5,678 L → +0,494 L"] },
    ],
    formDefaults: { surfaceArea: "2.4", thickness: "2", wastePct: "8" }
  },

  "basement-epoxy-floor-cost": {
    pageType: "guide",
    category: "guide",
    embeddedCalculator: { calculatorType: "local-price" },
    title: "Preço de Piso Epóxi para Área Interna e Porão: Cálculo por m² e Umidade",
    h1: "Custo de Piso Epóxi para Áreas Internas e Subsolo",
    description: "Estime o custo por m² de aplicar piso epóxi ou porcelanato líquido em salas, porões, depósitos e áreas internas em reais, incluindo barreira contra umidade.",
    intro: "Calcule o investimento por m² separando resina, primer barreira de umidade, preparo do piso e mão de obra para áreas internas residenciais ou subsolos.",
    primaryKeyword: "piso epoxi area interna preco",
    supportingKeywords: ["porcelanato liquido sala preco", "piso epoxi porao custo", "custo piso epoxi interno m2"],
    searchAliases: ["preco piso epoxi interno", "porcelanato liquido area interna"],
    answerHeading: "Quanto custa aplicar piso epóxi em um cômodo interno de 24 m²?",
    answer: "Em 24 m², o orçamento ilustrativo é de R$ 1.987,60 ou R$ 82,82/m². São 10,56 L de mistura, R$ 840 de mão de obra e R$ 250 de preparo.",
    bullets: [
      "Separa material, preparo mecânico e mão de obra para comparar com propostas de aplicadores.",
      "Alerta para a necessidade de barreira de vapor em pisos térreos ou subsolos úmidos.",
      "Permite calcular por m²/L, kg/m² ou espessura em mm."
    ],
    howTo: [
      "Informe a área líquida do ambiente em m² descontando armários fixos.",
      "Para contrapisos em contato direto com o solo, inclua o custo de primer tolerante à umidade.",
      "Compare o valor total calculado com a proposta fechada do instalador."
    ],
    mistakes: [
      "Aplicar resina epóxi comum sobre laje úmida sem teste de plástico ou barreira de vapor, causando bolhas e desplacamento."
    ],
    sections: [
      { title: "Exemplo de cálculo", body: "No porão, separe o custo da avaliação de umidade. Some uma eventual barreira aprovada ao preparo fixo. Neste exemplo em reais, acrescentar R$ 240 ao preparo aumenta o preço em R$ 10/m².", points: ["24 × 2 ÷ 5 × 1,10 = 10,56 L", "10,56 × 85 + 24 × 35 + 250 = 1.987,60"] },
    ],
    formDefaults: { surfaceArea: "24" }
  }
};
