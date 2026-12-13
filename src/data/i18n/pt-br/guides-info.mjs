// 15 guides + 8 hub/info/legal pages = 23 pages for Brazilian Portuguese (pt-BR).

export const ptBrGuidesInfo = {
  // --- 15 Pure Guides ---
  "epoxy-coverage-chart": {
    pageType: "guide",
    category: "guide",
    title: "Tabela de Rendimento de Resina Epóxi e Porcelanato Líquido por m² (1 kg e 1 L)",
    h1: "Tabela de Rendimento de Resina Epóxi por m²",
    description: "Consulte quantos m² rendem 1 kg, 1 litro, 5 kg e 18 L de resina epóxi ou porcelanato líquido de 0,3 mm a 5 mm de espessura.",
    intro: "Use esta tabela rápida para converter espessura em mm, litros por m² e quilos por m² antes de comprar seus kits de resina epóxi ou porcelanato líquido.",
    primaryKeyword: "tabela rendimento resina epoxi",
    supportingKeywords: ["1 kg de porcelanato liquido faz quantos metros", "rendimento porcelanato liquido", "quantos m2 rende 1 litro resina"],
    searchAliases: ["tabela consumo resina epoxi", "rendimento resina epoxi m2"],
    answerHeading: "1 kg de porcelanato líquido ou resina epóxi faz quantos metros?",
    answer: "A 1 mm de espessura e densidade típica de 1,10 kg/L, 1 kg (~0,91 L) cobre cerca de 0,91 m² brutos (ou ~0,82 m² com 10% de sobra). A 2 mm (padrão autonivelante), 1 kg rende ~0,45 m². Em pintura epóxi fina (0,25 kg/m² por demão), 1 kg rende 4 m² em uma demão.",
    sections: [
      { title: "Exemplo de cálculo", body: "Quanto muda ao trocar de produto? A primeira divisão converte a massa total em litros. O último fator inclui 10% de sobra. Verifique a densidade de A+B antes de reutilizar o rendimento.", points: ["5 kg ÷ 1,10 kg/L ÷ 2 mm ÷ 1,10 ≈ 2,07 m²", "5 kg ÷ 1,47 kg/L ÷ 2 mm ÷ 1,10 ≈ 1,55 m²"] },
      {
        title: "Tabela completa por espessura (densidade 1,10 kg/L)",
        table: {
          headers: ["Espessura úmida", "Litros / m²", "Kg / m²", "m² por 1 L", "m² por 1 kg"],
          rows: [
            ["0,3 mm (selagem/pintura)", "0,30 L", "0,33 kg", "3,33 m²", "3,03 m²"],
            ["0,5 mm (pintura espessa)", "0,50 L", "0,55 kg", "2,00 m²", "1,82 m²"],
            ["1,0 mm (revestimento fino)", "1,00 L", "1,10 kg", "1,00 m²", "0,91 m²"],
            ["2,0 mm (autonivelante / tampo)", "2,00 L", "2,20 kg", "0,50 m²", "0,45 m²"],
            ["3,0 mm (vidro líquido espesso)", "3,00 L", "3,30 kg", "0,33 m²", "0,30 m²"]
          ],
          note: "Valores teóricos antes de 8–12% de sobra. Para tintas pigmentadas com carga mineral (~1,40 kg/L), multiplique L/m² por 1,40."
        }
      },
      { title: "Como usar o balde de 18 litros de porcelanato líquido", body: "Um conjunto de 18 L aplicados a 2 mm rende teoricamente 9 m² (cerca de 8,1 m² já descontando 10% de perdas em rodo, balde e nivelamento do contrapiso)." }
    ],
    faq: [
      { q: "Por que o rendimento real na obra é menor que a tabela?", a: "Contrapisos porosos ou desnivelados consomem mais resina para preencher depressões, além da perda inevitável em baldes, rolos e espátulas." }
    ]
  },

  "how-to-measure-a-river-table-for-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Como Medir uma Mesa de Resina Epóxi (River Table) sem Errar o Volume",
    h1: "Como Medir uma Mesa de Madeira e Resina Epóxi",
    description: "Aprenda a medir canais irregulares de borda viva em mesas de madeira com resina epóxi usando o método de seções e evitando falta ou excesso de material.",
    intro: "Bordas naturais de madeira raramente são retas. Medir corretamente antes de comprar a resina economiza centenas de reais em kits sobrando ou paradas no meio da cura.",
    primaryKeyword: "como medir mesa resina epoxi",
    supportingKeywords: ["medir river table resina", "calculo canal mesa madeira resina", "largura media mesa rio"],
    searchAliases: ["medir mesa madeira resina", "como medir river table"],
    answerHeading: "Qual o método mais preciso para medir um canal irregular?",
    answer: "Divida o comprimento total da mesa em 4 a 6 segmentos iguais, meça a largura interna da madeira no centro de cada segmento e tire a média. Multiplique comprimento × largura média × profundidade em cm e divida por 1.000 para obter litros.",
    comparisonColumn: "Trecho",
    sections: [
      { title: "Exemplo de cálculo", body: "Divida o canal de 180 cm em três trechos iguais. Meça a largura média de cada trecho na altura da resina. Usar só o ponto mais largo acrescentaria 2,052 L. Se a profundidade variar, calcule cada trecho à parte.", points: ["60 × (12 + 15 + 18) × 3,8 ÷ 1 000 = 10,26 L", "180 × 18 × 3,8 ÷ 1 000 = 12,312 L"] },
      { title: "Passo a passo da medição em trechos", body: "1) Posicione as pranchas já aplainadas dentro da forma com a abertura definitiva. 2) Marque divisões a cada 30 cm ao longo do comprimento. 3) Meça o ponto mais largo e o mais estreito de cada faixa. 4) Adicione 10–15% para absorção da madeira e nivelamento." },
      { title: "Atenção à espessura real após aplainar", body: "Se a madeira tem 4,5 cm brutos, mas você vai deixar 2 mm acima ou abaixo, meça a altura real de enchimento da resina — cada 5 mm extras em uma mesa grande adicionam litros inteiros." }
    ],
    faq: [
      { q: "Devo descontar cascas removidas da borda viva?", a: "Sim, remova toda a casca solta e limpe com escova de aço antes de medir a largura real do canal." }
    ]
  },

  "deep-pour-vs-table-top-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Resina Epóxi Baixa Viscosidade vs Alta Espessura: Qual Escolher?",
    h1: "Resina Baixa Viscosidade vs Alta Espessura: Diferenças e Uso",
    description: "Como ler o limite de uma resina de fundição · A ficha da FlowCast indica de 13 a 38 mm para até 30 L nas condições descritas.",
    intro: "Como a mesma quantidade de 3 L se distribui entre um tampo fino e um canal estreito?",
    primaryKeyword: "resina epoxi baixa viscosidade",
    supportingKeywords: ["resina baixa viscosidade vs alta espessura", "resina epoxi baixa espessura", "qual resina usar mesa madeira"],
    searchAliases: ["baixa viscosidade ou alta espessura", "diferenca resina epoxi viscosidade"],
    answerHeading: "Quando usar baixa viscosidade e quando usar alta espessura?",
    answer: "Os dois projetos usam 3 L. Para a bancada, confira nivelamento e espessura mínima. Para o canal, procure na ficha os limites simultâneos de altura e volume, o material da forma e a temperatura do ensaio.",
    comparisonColumn: "Área",
    sections: [
      { title: "Exemplo de cálculo", body: "1,5 m² × 2 mm = 3 L", points: ["0,10 m² × 30 mm = 3 L"] },
      { title: "Como conferir na prática", body: "A altura permitida depende da formulação. Procure a tabela do fabricante para a geometria da peça e anote as restrições por camada e por mistura." },
      { title: "Como ler o limite de uma resina de fundição", body: "A ficha da FlowCast indica de 13 a 38 mm para até 30 L nas condições descritas. O canal de 30 mm passa nessa primeira triagem. Já a película de 2 mm fica abaixo da faixa. Confirme a versão da resina antes de escolher." }
    ]
  },

  "epoxy-waste-factor-guide": {
    pageType: "guide",
    category: "guide",
    title: "Margem de Sobra para Resina Epóxi: Quantos % Comprar a Mais?",
    h1: "Guia de Margem de Sobra para Resina Epóxi",
    description: "Como separar a perda fixa · Se sobram 20 mL no copo a cada mistura, quatro misturas perdem 80 mL.",
    intro: "Veja como pequenas mudanças na perda afetam a compra de kits de 5 L para um volume inicial de 8,8 L.",
    primaryKeyword: "margem sobra resina epoxi",
    supportingKeywords: ["quanto comprar a mais resina epoxi", "perda resina epoxi calculo", "sobra porcelanato liquido"],
    searchAliases: ["fator de perda resina epoxi", "margem de seguranca resina"],
    answerHeading: "Qual a margem de sobra recomendada por projeto?",
    answer: "O terceiro kit entra quando a margem passa de 13,64% aproximadamente. Para estimar a perda, compare o consumo de um trecho de teste com seu volume teórico. Desconte antes os cantos já medidos.",
    comparisonColumn: "Margem",
    sections: [
      { title: "Exemplo de cálculo", body: "8,8 L × 1,08 = 9,504 L → 2 × 5 L", points: ["8,8 L × 1,15 = 10,12 L → 3 × 5 L"] },
      { title: "Como conferir na prática", body: "Pese o material antes e depois do teste. Se o consumo previsto era 500 g e o real foi 560 g, a perda adicional é de 12%. Repita no mesmo tipo de superfície." },
      { title: "Como separar a perda fixa", body: "Se sobram 20 mL no copo a cada mistura, quatro misturas perdem 80 mL. Isso pesa 8% em um lote de 1 L e só 1% em 8 L. Repita o teste com o mesmo copo e o número de misturas previsto." }
    ]
  },

  "polyaspartic-vs-epoxy": {
    pageType: "guide",
    category: "guide",
    title: "Poliaspártico vs Epóxi: Preço, Cura UV e Qual Piso Dura Mais",
    h1: "Piso Poliaspártico vs Epóxi: Comparativo Completo",
    description: "A comparação inclui a mesma proteção? · Solicite a referência exata de cada camada e o ensaio de variação de cor.",
    intro: "Um acabamento diferente compensa o tempo de garagem parada? Compare os dois sistemas com a mesma base e preços hipotéticos por litro.",
    primaryKeyword: "poliaspartico vs epoxi",
    supportingKeywords: ["resina poliaspartica ou epoxi", "piso poliaspartico vantagens", "epoxi amarela no sol"],
    searchAliases: ["poliaspartico ou epoxi", "diferenca epoxi poliaspartico"],
    answerHeading: "Qual a principal diferença entre piso epóxi e poliaspártico?",
    answer: "Compare duas demãos de epóxi com uma base e um acabamento poliaspártico compatível. Neste orçamento fictício em R$, a diferença é de R$ 1/m². Peça dados sobre alteração de cor ao sol, intervalo entre demãos e liberação para veículos.",
    comparisonColumn: "Área",
    sections: [
      { title: "Exemplo de cálculo", body: "36 m² × 2 × 0,20 L/m² × 25 = 360", points: ["36 m² × (0,20 L/m² × 25 + 0,15 L/m² × 40) = 396"] },
      { title: "Como conferir na prática", body: "Calcule o custo de manter a garagem fechada. Se um dia a menos economiza 50 e o acréscimo é 36, sobram 14. Confirme o prazo por escrito nas condições da obra." },
      { title: "A comparação inclui a mesma proteção?", body: "Solicite a referência exata de cada camada e o ensaio de variação de cor. Compare espessura seca, preparo, textura e manutenção. Se uma proposta omitir a preparação do concreto, peça esse valor antes de calcular o adicional por m²." }
    ]
  },

  "epoxy-floor-pros-and-cons": {
    pageType: "guide",
    category: "guide",
    title: "Porcelanato Líquido: Vantagens e Desvantagens, Durabilidade e Cuidados",
    h1: "Porcelanato Líquido e Piso Epóxi: Vantagens e Desvantagens",
    description: "Quanto custa um reparo pequeno? · Se a menor embalagem tiver 2 kg, um reparo de 0,5 kg usa só um quarto da compra.",
    intro: "Para comparar uma faixa de reparo com a renovação completa, mantenha o consumo em 0,25 kg/m² e considere embalagens de 2 kg.",
    primaryKeyword: "porcelanato liquido vantagens e desvantagens",
    supportingKeywords: ["porcelanato liquido e bom", "porcelanato liquido desvantagens", "durabilidade porcelanato liquido"],
    searchAliases: ["piso epoxi vantagens e desvantagens", "porcelanato liquido durabilidade"],
    answerHeading: "Porcelanato líquido é bom mesmo? Quanto tempo dura?",
    answer: "Um piso contínuo facilita a limpeza, mas um remendo pode ficar visível. Compare renovar tudo e reparar apenas a faixa de rodagem. Registre cor, lote e textura e teste a limpeza do acabamento antiderrapante em uma amostra.",
    comparisonColumn: "Reparo",
    sections: [
      { title: "Exemplo de cálculo", body: "24 m² × 0,25 kg/m² = 6 kg", points: ["2 m² × 0,25 kg/m² = 0,5 kg"] },
      { title: "Como conferir na prática", body: "A vida útil varia com carga, água e manutenção. Peça ao instalador os limites da garantia para pneus, riscos e umidade. Calcule o custo de uma nova demão antes de comparar com porcelanato." },
      { title: "Quanto custa um reparo pequeno?", body: "Se a menor embalagem tiver 2 kg, um reparo de 0,5 kg usa só um quarto da compra. Verifique a quantidade mínima que pode ser misturada e se a textura antiga ainda está disponível." }
    ]
  },

  "how-to-epoxy-a-garage-floor": {
    pageType: "guide",
    category: "guide",
    title: "Como Aplicar Porcelanato Líquido e Piso Epóxi Passo a Passo",
    h1: "Como Aplicar Porcelanato Líquido e Piso Epóxi no Chão",
    description: "Quando parar e revisar o consumo · Se a primeira faixa gastar 2,7 kg, meça a largura real.",
    intro: "Planeje o piso por faixas de 9 m². Compare o consumo acumulado por demão com o previsto antes de abrir outra embalagem.",
    primaryKeyword: "como aplicar porcelanato liquido",
    supportingKeywords: ["como aplicar porcelanato liquido no piso", "como aplicar resina epoxi no piso", "aplicacao porcelanato liquido"],
    searchAliases: ["como aplicar piso epoxi", "como aplicar porcelanato liquido em piso de cimento"],
    answerHeading: "Quais são as etapas para aplicar porcelanato líquido no piso?",
    answer: "Antes de comprar, confira umidade, resistência do concreto e preparo exigido. Marque quatro faixas para controlar o consumo por demão. Cada faixa exige 2,25 kg por demão neste exemplo. Registre o início e siga os prazos de repintura e tráfego da ficha.",
    comparisonColumn: "Faixas",
    sections: [
      { title: "Exemplo de cálculo", body: "6 × 6 m = 36 m² → 4 × 9 m²", points: ["9 m² × 0,25 kg/m² × 2 = 4,5 kg"] },
      { title: "Como conferir na prática", body: "Registre as medições da laje e compare com a ficha. Defina reparos, preparo mecânico, limpeza, fundo e acabamento como etapas separadas. Confira ventilação e proteção na ficha de segurança antes de começar." },
      { title: "Quando parar e revisar o consumo", body: "Se a primeira faixa gastar 2,7 kg, meça a largura real. Mantido esse ritmo, uma demão exigirá 10,8 kg em vez de 9 kg. Confira a espessura, a absorção e a camada prevista antes de extrapolar para a segunda demão." }
    ]
  },

  "epoxy-resin-calculators-by-brand": {
    pageType: "guide",
    category: "guide",
    allowAds: false,
    title: "Rendimento de Resina Epóxi por Marca: Proporções, Densidade e Fichas TDS",
    h1: "Comparativo de Rendimento, Densidade e Proporções por Marca",
    description: "Compare proporções A:B em peso e volume, densidades em kg/L e fichas de 14 produtos, incluindo TotalBoat, EcoPoxy e Sikafloor.",
    intro: "Antes de usar qualquer calculadora, valide a densidade da mistura (kg/L) e a proporção A/B diretamente na ficha técnica (TDS) da marca escolhida.",
    primaryKeyword: "rendimento resina epoxi por marca",
    supportingKeywords: ["ficha tecnica resina epoxi", "densidade sikafloor 264", "proporcao marcas resina epoxi"],
    searchAliases: ["marcas resina epoxi rendimento", "tabela fichas tecnicas epoxi"],
    answerHeading: "Por que o rendimento muda entre marcas de resina epóxi?",
    answer: "A diferença está na densidade (1,08 kg/L em resinas cristalinas vs 1,40–1,50 kg/L em pisos pigmentados), no teor de sólidos (100% vs tintas diluídas) e no limite térmico de espessura de cada endurecedor.",
    sections: [
      { title: "Exemplo de cálculo", body: "Na ficha da TableTop, 1:1 em volume muda para 1,2:1 em massa. Na balança, divida 660 g por 2,2 partes. Os dois exemplos são independentes. Confira o endurecedor, a revisão da ficha e o país antes de usar a tabela.", points: ["TotalBoat TableTop · 600 mL → 300 + 300 mL", "TotalBoat TableTop · 660 g → 360 + 300 g"] },
      { title: "Como conferir os dados de marcas brasileiras (Redelease, Ohana, Epoxi Color, Sika Brasil)", body: "Sempre procure no boletim técnico três dados: 1) Relação de mistura em peso (ex.: 100:50 ou 100:45); 2) Densidade da mistura em g/cm³ (= kg/L); 3) Espessura máxima por camada a 25 °C." }
    ],
    faq: [
      { q: "Os valores da tabela substituem a ficha técnica da minha lata?", a: "Não. Fabricantes atualizam formulações e endurecedores periodicamente — confirme sempre no lote que está em mãos." }
    ]
  },

  "river-table-epoxy-cost": {
    pageType: "guide",
    category: "guide",
    title: "Quanto Custa uma Mesa de Resina Epóxi e Madeira? Orçamento de Materiais",
    h1: "Quanto Custa Fazer uma Mesa de Resina Epóxi",
    description: "E se a loja vender por peso? · Para 11,49 L a 1,10 kg/L são necessários 12,64 kg.",
    intro: "Meça de novo antes de encomendar. Neste canal de 180 cm por 3,8 cm de profundidade, um centímetro a mais pode mudar o número de kits de 4 L.",
    primaryKeyword: "quanto custa mesa resina epoxi",
    supportingKeywords: ["mesa de resina com madeira preco", "custo fazer mesa resina epoxi", "orcamento river table"],
    searchAliases: ["preco fazer mesa resina", "custo mesa rio epoxi"],
    answerHeading: "Quanto se gasta de resina em uma mesa de jantar de 1,80 m?",
    answer: "Orçamento fictício em reais para uma mesa rio. Com kits de 4 L a R$ 30/L, compre 12 L. Some R$ 180 de madeira e R$ 45 de molde e acabamento. Se o canal médio crescer 1 cm, o consumo sobe a 12,26 L e exige outro kit.",
    comparisonColumn: "Largura",
    sections: [
      { title: "Exemplo de cálculo", body: "180 × 15 × 3,8 cm³ ÷ 1 000 × 1,12 ≈ 11,49 L", points: ["3 × 4 L × 30 + 180 + 45 = 585"] },
      { title: "Como conferir na prática", body: "Com 11,49 L a R$ 30/L, o consumo custa R$ 344,70. O caixa exige R$ 360. Só desconte sobras que possam ser armazenadas e usadas em outro pedido." },
      { title: "E se a loja vender por peso?", body: "Para 11,49 L a 1,10 kg/L são necessários 12,64 kg. Três kits de 4 kg ficam curtos. Divida o valor da oferta pelo volume útil de A+B antes de substituir o preço do exemplo." }
    ]
  },

  "epoxy-countertop-cost": {
    pageType: "guide",
    category: "guide",
    title: "Preço de Bancada de Resina Epóxi e Porcelanato Líquido em Reais",
    h1: "Guia de Preço para Bancada de Resina Epóxi",
    description: "O que sobra do segundo kit? · Com bordas, o consumo sobe para 7,04 L.",
    intro: "Compare três espessuras em uma bancada de 3 m² com margem de 10%. O custo da resina considera embalagens fechadas de 4 L.",
    primaryKeyword: "preco bancada resina epoxi",
    supportingKeywords: ["custo bancada porcelanato liquido", "quanto custa bancada resina cozinha", "renovar bancada resina preco"],
    searchAliases: ["bancada resina epoxi preco", "orcamento bancada epoxi"],
    answerHeading: "Quanto custa revestir uma bancada de 3 m² com resina epóxi?",
    answer: "Exemplo de bancada em reais. A compra inclui R$ 36 de fundo e consumíveis. Com seis horas de mão de obra a R$ 35, o total sobe para R$ 470. Peça o mesmo escopo para comparar propostas, incluindo recortes, bordas e remoção da pia.",
    comparisonColumn: "Espessura",
    sections: [
      { title: "Exemplo de cálculo", body: "3 m² × 2 mm × 1,10 = 6,6 L → 2 × 4 L", points: ["8 L × 28 + 36 = 260 → 260 + 6 × 35 = 470"] },
      { title: "Como conferir na prática", body: "Meça as bordas expostas. Com 5 m de comprimento e 4 cm de altura, elas somam 0,20 m², ou 0,44 L extras com a mesma margem. Os dois kits ainda bastam." },
      { title: "O que sobra do segundo kit?", body: "Com bordas, o consumo sobe para 7,04 L. Sobram 0,96 L. Se outra peça exigir 1,2 L, o orçamento deve incluir um kit adicional ou um formato menor compatível." }
    ]
  },

  "epoxy-pour-depth-guide": {
    pageType: "guide",
    category: "guide",
    title: "Tempo de Secagem da Resina Epóxi e Espessura Máxima por Camada",
    h1: "Tempo de Secagem, Cura e Espessura Máxima da Resina Epóxi",
    description: "Por que evitar uma última camada fina? · Duas camadas de 25 mm deixariam 10 mm.",
    intro: "Planeje o tempo em função do número de camadas. Para uma área de 0,20 m², compare divisões iguais entre 15 e 25 mm por camada, como hipótese de cálculo.",
    primaryKeyword: "tempo de secagem resina epoxi",
    supportingKeywords: ["resina epoxi tempo de cura", "quanto tempo seca resina epoxi", "espessura maxima camada resina"],
    searchAliases: ["tempo de cura resina epoxi", "secagem resina epoxi horas"],
    answerHeading: "Quanto tempo leva para a resina epóxi secar completamente?",
    answer: "Com limite hipotético de 25 mm, verifique se 20 mm e 4 L por camada também atendem aos limites mínimos e térmicos. Registre separadamente tempo de uso no pote, intervalo de repintura, desmolde e cura total na temperatura medida.",
    comparisonColumn: "Profundidade",
    sections: [
      { title: "Exemplo de cálculo", body: "60 mm ÷ 25 mm → 3 × 20 mm", points: ["0,20 m² × 20 mm = 4 L"] },
      { title: "Como conferir na prática", body: "A superfície seca ao toque pode ainda não suportar carga. Se a ficha só informar o tempo a 23 °C e a oficina estiver a 16 °C, peça ao fabricante a curva correspondente." },
      { title: "Por que evitar uma última camada fina?", body: "Duas camadas de 25 mm deixariam 10 mm. Se a ficha exigir pelo menos 15 mm, o resto fica abaixo do mínimo. Três camadas iguais de 20 mm atendem aos dois limites geométricos do exemplo." }
    ]
  },

  "seal-coat-vs-flood-coat": {
    pageType: "guide",
    category: "guide",
    title: "Camada de Selagem (Seal Coat) vs Camada de Acabamento (Flood Coat)",
    h1: "Camada de Selagem vs Camada de Acabamento em Resina Epóxi",
    description: "O fundo muda a compra? · Se o fundo for vendido em latas de 1 L, a medição aumenta a compra de uma para duas latas.",
    intro: "Use uma amostra de 0,25 m² para estimar o fundo de uma peça de 3 m². A compra abaixo inclui 10% de margem e embalagens de 1 L.",
    primaryKeyword: "camada de selagem vs acabamento epoxi",
    supportingKeywords: ["seal coat e flood coat resina", "quantas demaos resina mesa", "selagem madeira resina epoxi"],
    searchAliases: ["camada selagem vs acabamento", "selagem vs acabamento resina"],
    answerHeading: "Qual a diferença entre seal coat e flood coat?",
    answer: "A primeira demão sela os poros. A segunda forma a película de acabamento. Se forem produtos diferentes, compre e arredonde cada um separadamente. Teste a absorção e confirme a janela de repintura e o preparo entre camadas.",
    comparisonColumn: "Amostra",
    sections: [
      { title: "Exemplo de cálculo", body: "3 m² × 0,3 mm × 1,10 = 0,99 L", points: ["3 m² × 2 mm × 1,10 = 6,60 L"] },
      { title: "Como conferir na prática", body: "Uma placa de teste de 0,25 m² consumiu 100 mL de fundo. Isso dá 0,40 L/m². Em 3 m², com 10% de margem, revise a compra para 1,32 L." },
      { title: "O fundo muda a compra?", body: "Se o fundo for vendido em latas de 1 L, a medição aumenta a compra de uma para duas latas. A quantidade de acabamento permanece igual. Registre separadamente os lotes e prazos de cada produto." }
    ]
  },

  "how-to-prevent-epoxy-leaks": {
    pageType: "guide",
    category: "guide",
    title: "Como Evitar Vazamento de Resina Epóxi na Forma e no Coffrage",
    h1: "Como Evitar Vazamentos de Resina Epóxi Antes de Despejar",
    description: "Onde conferir antes de fechar a forma · Fotografe as emendas do fundo, os cantos e os pontos de fixação que ficarão ocultos.",
    intro: "Diferencie vazamento e deformação do molde. A tabela mede o volume extra quando o fundo inteiro de 180 × 60 cm cede em média de 0,5 a 2 mm.",
    primaryKeyword: "como evitar vazamento resina epoxi",
    supportingKeywords: ["vedar forma mesa resina", "molde mdf resina nao vazar", "silicone forma resina epoxi"],
    searchAliases: ["evitar vazamento forma resina", "como vedar molde resina"],
    answerHeading: "Como vedar corretamente uma forma de MDF para resina epóxi?",
    answer: "Em um molde de 180 × 60 cm, confira também as quatro juntas verticais de 5 cm. Marque cada junta inspecionada. Teste a compatibilidade do vedante com o desmoldante em uma amostra e elimine folgas antes da mistura.",
    comparisonColumn: "Desnível médio",
    sections: [
      { title: "Exemplo de cálculo", body: "2 × (180 + 60) = 480 cm", points: ["480 + 4 × 5 = 500 cm"] },
      { title: "Como conferir na prática", body: "Confira o nível com o molde apoiado. Em 1,08 m², 1 mm a mais de espessura média consome 1,08 L. Uma queda aparente de nível pode indicar deformação da base." },
      { title: "Onde conferir antes de fechar a forma", body: "Fotografe as emendas do fundo, os cantos e os pontos de fixação que ficarão ocultos. Confira a continuidade do vedante e seu tempo de cura. Se houver dúvida, teste primeiro uma junta idêntica em pequena escala." }
    ]
  },

  "how-to-calculate-epoxy-pour": {
    pageType: "guide",
    category: "guide",
    title: "Como Calcular a Quantidade de Resina Epóxi: Fórmulas Simples em cm, m² e kg",
    h1: "Como Calcular a Quantidade de Resina Epóxi Passo a Passo",
    description: "Aprenda todas as fórmulas simples para calcular resina epóxi em mL, litros e quilos para pisos, mesas retangulares, redondas e moldes.",
    intro: "Domine as três fórmulas essenciais (área × espessura, volume geométrico e conversão por densidade) para conferir qualquer orçamento de cabeça.",
    primaryKeyword: "como calcular quantidade de resina epoxi",
    supportingKeywords: ["como calcular resina epoxi", "formula calculo resina epoxi", "como calcular porcelanato liquido"],
    searchAliases: ["calculo quantidade resina epoxi", "formula resina epoxi m2"],
    answerHeading: "Quais são as fórmulas básicas para calcular resina epóxi?",
    answer: "1) Superfície plana: Área (m²) × Espessura (mm) = Litros. 2) Peça retangular: Comprimento × Largura × Altura (em cm) = mL (divida por 1.000 para Litros). 3) Peso em kg: Litros × Densidade (~1,10 kg/L). Sempre adicione 8–12% de sobra.",
    comparisonColumn: "Espessura",
    sections: [
      { title: "Exemplo de cálculo", body: "As duas contas devem bater. Se a diferença for dez vezes, confira se converteu os 5 mm em 0,5 cm. Para comprar por peso, multiplique os litros pela densidade da mistura e acrescente a margem uma vez.", points: ["80 × 40 × 0,5 cm³ = 1 600 mL", "0,8 × 0,4 m² × 5 mm = 1,60 L"] },
      { title: "Exemplo resolvido em 10 segundos", body: "Uma bancada de 2,5 m² com 2 mm de espessura precisa de 2,5 × 2 = 5,0 L brutos. Com 10% de sobra: 5,5 L. Multiplicando por 1,10 kg/L: cerca de 6,05 kg de mistura A+B." }
    ],
    faq: [
      { q: "1 cm³ de resina é sempre igual a 1 mL?", a: "Sim, por definição métrica 1 cm³ = 1 mL e 1.000 cm³ = 1 litro." }
    ]
  },

  "epoxy-kit-size-guide": {
    pageType: "guide",
    category: "guide",
    title: "Kit de Resina Epóxi: Guia de Tamanhos (1 kg, 5 kg, 10 kg e 18 L)",
    h1: "Guia de Tamanhos de Kit de Resina Epóxi",
    description: "O preço por quilo engana? · Se 10 kg custarem R$ 300 e 20 kg custarem R$ 480, o preço cai de R$ 30 para R$ 24/kg.",
    intro: "Compare a compra de kits de 5 kg para 8 L úteis com 10% de margem. A densidade transforma os mesmos litros em pedidos diferentes.",
    primaryKeyword: "kit resina epoxi",
    supportingKeywords: ["kit resina epoxi artesanato iniciante", "kit porcelanato liquido", "resina epoxi 5 litros"],
    searchAliases: ["tamanhos kit resina epoxi", "qual kit resina comprar"],
    answerHeading: "Qual tamanho de kit escolher para cada tipo de projeto?",
    answer: "Compare o preço de dez kits de 1 kg, dois de 5 kg e um de 10 kg. Confira o peso líquido de A+B. Verifique se é permitido fracionar o kit e por quanto tempo cada componente se conserva depois de aberto.",
    comparisonColumn: "Densidade",
    sections: [
      { title: "Exemplo de cálculo", body: "8 L × 1,10 kg/L × 1,10 = 9,68 kg", points: ["2 × 5 kg → +0,32 kg · 1 × 20 kg → +10,32 kg"] },
      { title: "Como conferir na prática", body: "Com kits de 5 kg, o segundo kit basta até 10 kg. Se a densidade passar para 1,20 kg/L, serão 10,56 kg. Compare dois kits grandes mais um de 1 kg com três de 5 kg." },
      { title: "O preço por quilo engana?", body: "Se 10 kg custarem R$ 300 e 20 kg custarem R$ 480, o preço cai de R$ 30 para R$ 24/kg. Mesmo assim, para um único projeto de 9,68 kg o pacote menor economiza R$ 180." }
    ]
  },

  // --- 8 Hub, Info & Legal Pages ---
  guides: {
    pageType: "info",
    category: "info",
    title: "Guias de Resina Epóxi e Porcelanato Líquido: Pisos, Proporções e Cura",
    h1: "Guias Práticos de Resina Epóxi",
    description: "Todos os guias práticos do Epoxy Planner em português sobre pisos epóxi, porcelanato líquido, proporção resina e endurecedor, espessuras, cura e custos.",
    intro: "Consulte nossos guias técnicos passo a passo em sistema métrico (m², mm, L, kg) e reais para planejar pisos, mesas de madeira, bancadas e moldes sem erro.",
    primaryKeyword: "guias resina epoxi",
    supportingKeywords: ["como usar resina epoxi", "manual porcelanato liquido", "dicas resina epoxi"],
    searchAliases: ["guias porcelanato liquido", "tutoriais resina epoxi"],
    cardSummaries: {
      "how-to-epoxy-a-garage-floor": "Preparo do contrapiso, primer, rodo dentado e tempos de cura passo a passo.",
      "how-to-measure-a-river-table-for-epoxy": "Como medir canais irregulares de madeira por seções sem desperdiçar resina.",
      "epoxy-mixing-ratio-guide": "Proporção 100:50 (2:1), 1:1 e 3:1 em peso vs volume com calculadora.",
      "epoxy-resin-calculators-by-brand": "Densidades (kg/L), rendimentos e fichas técnicas de referência.",
      "polyaspartic-vs-epoxy": "Resistência solar UV, tempo de cura e custo comparados.",
      "epoxy-floor-pros-and-cons": "Durabilidade real, riscos, brilho e cuidados com porcelanato líquido.",
      "basement-epoxy-floor-cost": "Orçamento por m² em áreas internas e teste simples de umidade.",
      "epoxy-floor-thickness": "Espessura em mm de pintura epóxi, autonivelante e piso industrial.",
      "seal-coat-vs-flood-coat": "Quando aplicar selagem fina antes da camada espessa espelhada.",
      "epoxy-coverage-chart": "Tabela direta de quantos m² rendem 1 kg e 1 litro de 0,3 a 3 mm.",
      "how-to-calculate-epoxy-pour": "As três fórmulas fundamentais em cm, m², litros e quilos.",
      "epoxy-waste-factor-guide": "Quantos % de margem adicionar em pisos, mesas e moldes pequenos.",
      "epoxy-kit-size-guide": "Qual embalagem escolher entre 1 kg, 5 kg, 10 kg e baldes de 18 L.",
      "epoxy-cost-per-square-foot": "Quanto a espessura em mm multiplica o custo da resina por m².",
      "deep-pour-vs-table-top-epoxy": "Diferença prática entre resina baixa viscosidade e alta espessura.",
      "epoxy-pour-depth-guide": "Tempos de secagem, cura total e limite de altura por camada.",
      "how-to-prevent-epoxy-leaks": "Checklist de montagem e vedação de formas com fita PP e silicone.",
      "river-table-epoxy-cost": "Composição real de custos para fabricar uma mesa de madeira e resina.",
      "epoxy-countertop-cost": "Quanto custa renovar bancadas de cozinha em DIY vs aplicador."
    }
  },

  faq: {
    pageType: "info",
    category: "info",
    title: "Perguntas Frequentes sobre Calculadoras de Resina Epóxi (FAQ)",
    h1: "Perguntas Frequentes sobre Resina Epóxi",
    description: "Respostas diretas sobre cálculo de consumo por m², densidade kg para litros, proporção de endurecedor, tempo de secagem e compra de kits.",
    intro: "Reunimos as dúvidas mais comuns antes de misturar resina epóxi e endurecedor ou fechar o orçamento de um piso.",
    primaryKeyword: "perguntas frequentes resina epoxi",
    supportingKeywords: ["duvidas resina epoxi", "faq calculadora resina", "duvidas porcelanato liquido"],
    searchAliases: ["faq resina epoxi", "duvidas comuns resina"],
    faq: [
      { q: "1 kg de resina epóxi rende quantos metros quadrados?", a: "A 1 mm de espessura e densidade 1,10 kg/L, 1 kg (~0,91 L) cobre ~0,91 m² brutos ou ~0,82 m² com 10% de sobra. Em pintura roletada de 0,25 kg/m², 1 kg rende até 4 m² por demão." },
      { q: "Posso medir uma proporção em peso usando copo em mL?", a: "Não. Como resina e endurecedor têm densidades diferentes, proporções em peso (ex.: 100:50) exigem balança digital." },
      { q: "Qual a diferença entre piso epóxi e porcelanato líquido?", a: "No Brasil, 'porcelanato líquido' é o nome popular do revestimento epóxi (ou PU) autonivelante monolítico de 1,5 a 3 mm com acabamento vitrificado." },
      { q: "Por que a calculadora pede margem de sobra?", a: "Parte da mistura fica retida nas paredes do balde, no rolo e nas irregularidades da superfície. Sem 8–12% de folga, é comum faltar resina no final." }
    ],
    sections: [
      { title: "Precisa de um cálculo específico?", body: "Use a barra de busca no topo ou escolha sua ferramenta por projeto (Pisos, Mesas, Moldes ou Volume e mistura) para ajustar medidas, preços e densidades reais." }
    ]
  },

  methodology: {
    pageType: "info",
    category: "info",
    title: "Metodologia de Cálculo do Epoxy Planner: Fórmulas, Densidade e Fontes",
    h1: "Metodologia das Calculadoras Epoxy Planner",
    description: "Conheça as fórmulas geométricas, conversões de densidade kg/L, arredondamento de kits e referências de fichas técnicas usadas no Epoxy Planner.",
    intro: "Transparência total em cada número: todas as calculadoras aplicam geometria exata e separam volume líquido, margem de segurança e arredondamento de embalagens.",
    primaryKeyword: "metodologia calculadora resina epoxi",
    supportingKeywords: ["formulas calculo resina epoxi", "fontes tecnicas epoxy planner"],
    searchAliases: ["metodologia epoxy planner"],
    sections: [
      { title: "Como conferir a unidade", body: "Confira a ordem de grandeza com 1 m² × 1 mm = 1 L. Para converter 1 galão americano use 3,785411784 L. Se a ficha indicar m² por galão, divida o rendimento por esse fator antes de inserir m²/L." },
      { title: "Fórmulas geométricas e de superfície", body: "Volume retangular = C × L × H (1 cm³ = 1 mL). Cilindro = π × r² × h. Esfera = (4/3) × π × r³. Revestimento por espessura = Área (m²) × Espessura (mm) = Litros. Conversão massa ↔ volume = Massa (kg) ÷ Densidade (kg/L)." },
      { title: "Arredondamento realista para compras", body: "Margens de sobra são aplicadas uma única vez sobre o volume necessário, e cada produto (primer vs acabamento) é arredondado separadamente para kits inteiros." },
      { title: "Limites de produto nunca são inventados", body: "Não presumimos proporções ou espessuras máximas por categoria: o usuário sempre pode informar o dado exato da ficha técnica (TDS) do seu fabricante." }
    ],
    faq: [
      { q: "De onde vêm os dados de referência de consumo?", a: "De fichas técnicas públicas de fabricantes (como Sikafloor-264 e linhas de revestimento 100% sólidos), sempre claramente identificadas como exemplos substituíveis." }
    ]
  },

  about: {
    pageType: "info",
    category: "info",
    title: "Sobre o Epoxy Project Planner",
    h1: "Sobre o Epoxy Project Planner",
    description: "Conheça a missão do Epoxy Planner: oferecer calculadoras gratuitas, transparentes e baseadas em fichas técnicas reais para projetos com resina epóxi.",
    intro: "O Epoxy Project Planner ajuda marceneiros, artesãos, aplicadores e proprietários a calcular volumes, proporções e custos de resina epóxi sem surpresas na obra.",
    primaryKeyword: "sobre epoxy project planner",
    supportingKeywords: ["quem somos epoxy planner"],
    searchAliases: ["sobre epoxy planner"],
    sections: [
      { title: "Por que dois orçamentos podem divergir", body: "O cálculo por m² estima material consumido. A planilha de piso arredonda fundo e acabamento por embalagem. Compare a mesma área, perdas e mão de obra. Os preços de partida são exemplos editáveis em reais." },
      { title: "Por que criamos esta plataforma", body: "Muitas calculadoras online escondem suposições de densidade ou misturam galões americanos com quilos. Construímos ferramentas abertas, auditáveis e adaptadas às medidas métricas e moedas de cada país." },
      { title: "Independência editorial", body: "Nossos exemplos usam preços ilustrativos editáveis e citam fichas técnicas públicas. O objetivo é ajudar você a comprar a quantidade correta de qualquer marca." }
    ]
  },

  authors: {
    pageType: "info",
    category: "info",
    title: "Equipe Editorial, Processo de Verificação e Fontes Técnicas (TDS)",
    h1: "Equipe Editorial e Processo de Verificação",
    description: "Saiba como revisamos fórmulas matemáticas, testes automatizados e boletins técnicos (TDS) publicados nas calculadoras do Epoxy Planner.",
    intro: "A equipe do Epoxy Planner organiza as fórmulas e os exemplos.",
    primaryKeyword: "autores epoxy planner",
    supportingKeywords: ["revisao tecnica epoxy planner", "fontes tds resina"],
    searchAliases: ["equipe epoxy planner"],
    sections: [
      { title: "Responsabilidade editorial", body: "O fabricante publica os limites de aplicação. Na tabela de marcas, cada nome leva à fonte consultada. Um traço indica que não oferecemos valor verificado para aquela base." },
      { title: "Padrão de revisão técnica", body: "Verificamos fronteiras de arredondamento de kits, separação entre proporção em peso e volume e consistência de unidades (m², mm, L, kg) antes de cada publicação." },
      { title: "Correções e atualizações", body: "Encontrou divergência em alguma ficha técnica ou sugestão de melhoria? Envie sua mensagem pela página de Contato." }
    ]
  },

  contact: {
    pageType: "info",
    category: "info",
    title: "Contato — Epoxy Project Planner",
    h1: "Contato",
    description: "Fale com a equipe do Epoxy Planner para enviar correções técnicas, sugerir novas calculadoras ou relatar problemas no site.",
    intro: "Tem uma dúvida sobre alguma fórmula, quer sugerir uma nova calculadora ou reportar um erro de tradução? Escreva para nossa equipe.",
    primaryKeyword: "contato epoxy planner",
    supportingKeywords: ["fale conosco epoxy planner", "suporte epoxy planner"],
    searchAliases: ["email epoxy planner"],
    sections: [
      { title: "Como relatar uma divergência", body: "Inclua unidades, resultado esperado e valor exibido. Para dados de produto, indique nome completo, país, revisão e página da ficha. Remova nomes de clientes, endereços e preços confidenciais das capturas ou arquivos.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Canal de atendimento por e-mail", body: "Escreva para hello@epoxyplanner.com indicando o link da página e os dados do seu cálculo ou ficha técnica. Respondemos correções técnicas prioritariamente." },
      { title: "Aviso sobre recomendações de marca", body: "Para dúvidas sobre garantia ou compatibilidade química de um lote específico, consulte sempre o suporte técnico do fabricante da resina." }
    ]
  },

  privacy: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Política de Privacidade — Epoxy Project Planner",
    h1: "Política de Privacidade",
    description: "Os cálculos rodam no navegador. Ao seguir um link, confira o endereço antes de compartilhá-lo. Quem tiver o link poderá ler as medidas e opções incluídas nele.",
    intro: "Os cálculos rodam no navegador. Ao seguir um link, confira o endereço antes de compartilhá-lo. Quem tiver o link poderá ler as medidas e opções incluídas nele.",
    primaryKeyword: "politica de privacidade epoxy planner",
    supportingKeywords: ["privacidade epoxy planner", "cookies epoxy planner"],
    searchAliases: ["privacidade epoxy planner"],
    sections: [
      { title: "Dados no aparelho", body: "Ao salvar, nomes de projetos e áreas, medidas, resultados observados e datas podem ficar no localStorage, visíveis a quem usa o mesmo perfil. Exclua os registros ou limpe os dados do site no navegador. Remova os arquivos CSV baixados separadamente." },
      { title: "Endereços e e-mail", body: "O histórico pode guardar o endereço completo. O servidor pode registrar IP, horário, caminho e parâmetros da URL. O trecho após # não vai na requisição HTTP, mas scripts da página podem lê-lo. Por e-mail recebemos seu endereço e o conteúdo enviado para responder. Usamos o PVUV.ai para contar as visitas e identificar as páginas acessadas.", contactEmail: "hello@epoxyplanner.com" },
      { title: "Publicidade e escolhas", body: "Nas páginas com Google AdSense, o Google e outros fornecedores podem usar cookies, identificadores de dispositivo, endereço IP e pixels de rastreamento para exibir, personalizar e medir anúncios, inclusive com base em visitas anteriores a este e a outros sites. Conforme a região, abra as opções de privacidade no rodapé de uma calculadora para consultar fornecedores, alterar ou retirar o consentimento. O Minha central de anúncios permite ajustar a personalização do Google.", links: [
        { label: "Google · Como os dados circulam", url: "https://policies.google.com/technologies/partner-sites?hl=pt-br" },
        { label: "Google My Ad Center", url: "https://myadcenter.google.com/" },
        { label: "YourAdChoices", url: "https://optout.aboutads.info/" }
      ] }
    ]
  },

  terms: {
    pageType: "info",
    category: "info",
    allowAds: false,
    title: "Termos de Uso — Epoxy Project Planner",
    h1: "Termos de Uso",
    description: "Termos e condições de uso das calculadoras, tabelas de consumo e guias técnicos do Epoxy Project Planner.",
    intro: "Ao utilizar o Epoxy Project Planner, você concorda que as estimativas servem como apoio ao planejamento e não substituem a ficha técnica oficial do fabricante.",
    primaryKeyword: "termos de uso epoxy planner",
    supportingKeywords: ["condicoes de uso epoxy planner"],
    searchAliases: ["termos epoxy planner"],
    sections: [
      { title: "Como usar o orçamento", body: "Antes de fazer um pedido, confira a moeda, o preço com impostos, o frete, a quantidade de A+B e os serviços incluídos. Alterações no preço de exemplo não geram uma oferta comercial nem reservam material." },
      { title: "Natureza informativa das estimativas", body: "As calculadoras fornecem estimativas matemáticas baseadas nos valores informados por você. Condições de substrato, temperatura, umidade e especificações de cada lote podem alterar o consumo real." },
      { title: "Segurança e fichas técnicas (FISPQ / TDS)", body: "Leia sempre as instruções de segurança, ventilação e uso de EPIs fornecidas pelo fabricante da resina antes de misturar ou aplicar qualquer produto químico." }
    ]
  }
};
