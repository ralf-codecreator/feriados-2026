export interface Faq {
  pergunta: string
  resposta: string
}

export interface Appliance {
  slug: string
  nome: string
  titulo: string
  categoria: string
  /** Potência média em Watts */
  watts: number
  /** Potência de uma versão mais eficiente (para simulação de economia) */
  wattsEficiente: number
  /** Horas de uso por dia (média) */
  hoursPerDay: number
  /** Dias de uso por mês (média) */
  daysPerMonth: number
  resumo: string
  descricao: string
  dicas: string[]
  faqs: Faq[]
}

export const appliances: Appliance[] = [
  {
    slug: "consumo-geladeira",
    nome: "Geladeira",
    titulo: "Consumo de Energia da Geladeira",
    categoria: "Cozinha",
    watts: 150,
    wattsEficiente: 90,
    hoursPerDay: 8,
    daysPerMonth: 30,
    resumo:
      "A geladeira funciona 24 horas por dia, mas o compressor só liga em ciclos. Em média equivale a 8 horas de funcionamento contínuo por dia.",
    descricao:
      "A geladeira é um dos eletrodomésticos que mais consomem energia em uma residência, pois fica ligada o tempo todo. Modelos antigos podem consumir o dobro de um modelo moderno com selo Procel A. A potência efetiva considera os ciclos do compressor, que não fica ligado 24 horas ininterruptas.",
    dicas: [
      "Não coloque alimentos quentes dentro da geladeira.",
      "Mantenha a borracha de vedação em bom estado para evitar perda de frio.",
      "Evite abrir a porta com frequência ou deixá-la aberta por muito tempo.",
      "Regule o termostato de acordo com a estação do ano.",
      "Instale a geladeira longe do fogão e de fontes de calor.",
    ],
    faqs: [
      {
        pergunta: "Quanto uma geladeira consome por mês?",
        resposta:
          "Uma geladeira comum de 150W, considerando o funcionamento em ciclos equivalente a 8 horas por dia, consome cerca de 36 kWh por mês.",
      },
      {
        pergunta: "Vale a pena trocar minha geladeira antiga?",
        resposta:
          "Sim. Modelos com selo Procel A podem consumir até 40% menos energia, o que se paga em economia na conta de luz ao longo do tempo.",
      },
      {
        pergunta: "A geladeira gasta mais no verão?",
        resposta:
          "Sim, no verão o compressor precisa trabalhar mais para manter a temperatura interna, aumentando o consumo.",
      },
    ],
  },
  {
    slug: "consumo-ar-condicionado",
    nome: "Ar-condicionado",
    titulo: "Consumo de Energia do Ar-condicionado",
    categoria: "Climatização",
    watts: 1400,
    wattsEficiente: 900,
    hoursPerDay: 8,
    daysPerMonth: 30,
    resumo:
      "O ar-condicionado é um dos maiores vilões da conta de luz. Um split de 12.000 BTUs consome em média 1.400W ligado.",
    descricao:
      "O ar-condicionado tem alto consumo por transformar energia elétrica em climatização. Modelos com tecnologia Inverter consomem significativamente menos, pois ajustam a rotação do compressor em vez de ligar e desligar. Escolher o BTU correto para o ambiente também é essencial para evitar desperdício.",
    dicas: [
      "Prefira modelos com tecnologia Inverter e selo Procel A.",
      "Mantenha portas e janelas fechadas enquanto o aparelho estiver ligado.",
      "Limpe os filtros regularmente para manter a eficiência.",
      "Use o modo econômico ou timer para desligar durante a madrugada.",
      "Regule a temperatura entre 23°C e 24°C para equilibrar conforto e economia.",
    ],
    faqs: [
      {
        pergunta: "Quanto custa deixar o ar-condicionado ligado a noite toda?",
        resposta:
          "Um split de 12.000 BTUs (1.400W) ligado por 8 horas consome cerca de 11,2 kWh por noite. O custo depende da tarifa da sua região.",
      },
      {
        pergunta: "Ar-condicionado Inverter economiza mesmo?",
        resposta:
          "Sim, a tecnologia Inverter pode reduzir o consumo em até 40% em comparação com modelos convencionais.",
      },
      {
        pergunta: "Qual temperatura gasta menos energia?",
        resposta:
          "Temperaturas mais altas gastam menos. Manter o aparelho em 23°C consome bem menos do que em 18°C.",
      },
    ],
  },
  {
    slug: "consumo-chuveiro",
    nome: "Chuveiro elétrico",
    titulo: "Consumo de Energia do Chuveiro Elétrico",
    categoria: "Banheiro",
    watts: 5500,
    wattsEficiente: 4400,
    hoursPerDay: 0.67,
    daysPerMonth: 30,
    resumo:
      "O chuveiro elétrico tem a maior potência da casa. Mesmo usado por pouco tempo, pesa bastante na conta de luz.",
    descricao:
      "O chuveiro elétrico é o aparelho com maior potência instantânea de uma residência, podendo chegar a 5.500W no modo inverno. Como o uso é curto (em média 40 minutos por dia somando todos os banhos), o impacto vem da alta potência. Usar o modo verão sempre que possível reduz muito o consumo.",
    dicas: [
      "Use o modo verão sempre que a temperatura permitir.",
      "Reduza o tempo de banho para economizar energia e água.",
      "Evite banhos longos nos horários de pico (18h às 21h).",
      "Considere aquecimento solar para grande economia a longo prazo.",
      "Verifique se a resistência não está desregulada, o que aumenta o consumo.",
    ],
    faqs: [
      {
        pergunta: "Quanto o chuveiro elétrico consome por mês?",
        resposta:
          "Um chuveiro de 5.500W usado 40 minutos por dia consome cerca de 110 kWh por mês, um dos maiores gastos da residência.",
      },
      {
        pergunta: "Modo verão economiza quanto?",
        resposta:
          "O modo verão pode reduzir o consumo em até 30% em relação ao modo inverno, pois usa menos potência da resistência.",
      },
      {
        pergunta: "Vale a pena aquecimento solar?",
        resposta:
          "Sim, o aquecimento solar praticamente elimina o gasto do chuveiro elétrico, com retorno do investimento em alguns anos.",
      },
    ],
  },
  {
    slug: "consumo-microondas",
    nome: "Micro-ondas",
    titulo: "Consumo de Energia do Micro-ondas",
    categoria: "Cozinha",
    watts: 1200,
    wattsEficiente: 900,
    hoursPerDay: 0.5,
    daysPerMonth: 30,
    resumo:
      "O micro-ondas tem potência considerável, mas o uso curto faz o consumo mensal ser relativamente baixo.",
    descricao:
      "O micro-ondas consome em média 1.200W quando está aquecendo, mas como o uso diário costuma ser de apenas 30 minutos, o impacto na conta é moderado. É uma opção mais econômica que o forno elétrico para aquecer pequenas porções.",
    dicas: [
      "Use o micro-ondas para aquecer pequenas porções em vez do forno elétrico.",
      "Descongele alimentos na geladeira antes, reduzindo o tempo de uso.",
      "Mantenha a porta bem vedada e o interior limpo.",
      "Evite abrir a porta durante o funcionamento.",
    ],
    faqs: [
      {
        pergunta: "Quanto o micro-ondas gasta por mês?",
        resposta:
          "Um micro-ondas de 1.200W usado 30 minutos por dia consome cerca de 18 kWh por mês.",
      },
      {
        pergunta: "Micro-ondas gasta mais que o forno elétrico?",
        resposta:
          "Não. Para aquecer pequenas quantidades, o micro-ondas é mais eficiente porque aquece mais rápido e por menos tempo.",
      },
    ],
  },
  {
    slug: "consumo-maquina-lavar",
    nome: "Máquina de lavar",
    titulo: "Consumo de Energia da Máquina de Lavar Roupas",
    categoria: "Lavanderia",
    watts: 500,
    wattsEficiente: 350,
    hoursPerDay: 1,
    daysPerMonth: 12,
    resumo:
      "A máquina de lavar consome energia principalmente na centrifugação. O gasto depende da frequência de uso.",
    descricao:
      "A máquina de lavar roupas consome em média 500W por ciclo, sendo a centrifugação a etapa mais intensa. Modelos com selo Procel A e função de meia carga ajudam a reduzir o consumo. Lavar com água fria também economiza, já que aquecer a água aumenta muito o gasto.",
    dicas: [
      "Junte roupas suficientes para lavar a capacidade máxima de cada vez.",
      "Prefira lavagens com água fria.",
      "Use a função de meia carga quando houver poucas peças.",
      "Escolha modelos com selo Procel A.",
    ],
    faqs: [
      {
        pergunta: "Quanto a máquina de lavar consome por mês?",
        resposta:
          "Uma máquina de 500W usada cerca de 12 vezes por mês, 1 hora por ciclo, consome aproximadamente 6 kWh por mês.",
      },
      {
        pergunta: "Lavar com água quente gasta mais?",
        resposta:
          "Sim, muito mais. O aquecimento da água pode multiplicar o consumo por vários. Prefira água fria sempre que possível.",
      },
    ],
  },
  {
    slug: "consumo-forno-eletrico",
    nome: "Forno elétrico",
    titulo: "Consumo de Energia do Forno Elétrico",
    categoria: "Cozinha",
    watts: 1500,
    wattsEficiente: 1200,
    hoursPerDay: 1,
    daysPerMonth: 15,
    resumo:
      "O forno elétrico tem alta potência e, quando usado com frequência, representa um gasto relevante na conta.",
    descricao:
      "O forno elétrico consome em média 1.500W e mantém consumo alto durante todo o tempo de uso para manter a temperatura. Diferente do micro-ondas, ele é indicado para preparos maiores. Pré-aquecer apenas o necessário e evitar abrir a porta ajudam a economizar.",
    dicas: [
      "Evite abrir a porta do forno durante o preparo.",
      "Aproveite o calor residual desligando alguns minutos antes.",
      "Cozinhe vários pratos de uma vez para aproveitar o aquecimento.",
      "Faça o pré-aquecimento apenas pelo tempo necessário.",
    ],
    faqs: [
      {
        pergunta: "Quanto o forno elétrico consome por mês?",
        resposta:
          "Um forno de 1.500W usado 1 hora por dia, 15 dias no mês, consome cerca de 22,5 kWh por mês.",
      },
      {
        pergunta: "Forno elétrico ou a gás, qual é mais econômico?",
        resposta:
          "O forno a gás costuma ser mais barato para o uso frequente, mas o elétrico oferece controle de temperatura mais preciso.",
      },
    ],
  },
  {
    slug: "consumo-tv",
    nome: "Televisão",
    titulo: "Consumo de Energia da TV",
    categoria: "Eletrônicos",
    watts: 100,
    wattsEficiente: 60,
    hoursPerDay: 6,
    daysPerMonth: 30,
    resumo:
      "TVs modernas de LED consomem pouco, mas o uso prolongado ao longo do mês soma na conta.",
    descricao:
      "Uma TV LED de 42 a 50 polegadas consome em média 100W. Modelos LED e OLED mais novos são bem mais eficientes que os antigos de plasma. O consumo em modo standby (stand-by) também existe, então desligar da tomada ajuda a economizar.",
    dicas: [
      "Desligue a TV da tomada quando não estiver em uso por longos períodos.",
      "Reduza o brilho da tela para diminuir o consumo.",
      "Ative o modo de economia de energia disponível no aparelho.",
      "Prefira modelos LED ou OLED com selo Procel A.",
    ],
    faqs: [
      {
        pergunta: "Quanto uma TV consome por mês?",
        resposta:
          "Uma TV LED de 100W usada 6 horas por dia consome cerca de 18 kWh por mês.",
      },
      {
        pergunta: "A TV gasta energia em standby?",
        resposta:
          "Sim, mesmo desligada pelo controle a TV consome uma pequena quantidade de energia. Desligá-la da tomada elimina esse consumo.",
      },
    ],
  },
  {
    slug: "consumo-computador",
    nome: "Computador",
    titulo: "Consumo de Energia do Computador",
    categoria: "Eletrônicos",
    watts: 200,
    wattsEficiente: 120,
    hoursPerDay: 8,
    daysPerMonth: 22,
    resumo:
      "O consumo de um computador varia muito entre notebooks (econômicos) e desktops gamers (mais potentes).",
    descricao:
      "Um computador desktop comum com monitor consome em média 200W, enquanto notebooks ficam entre 60W e 100W. PCs gamers com placas de vídeo dedicadas podem passar de 400W. O uso profissional de 8 horas por dia torna o consumo relevante ao longo do mês.",
    dicas: [
      "Ative o modo de suspensão quando se ausentar.",
      "Prefira notebooks a desktops para tarefas leves.",
      "Reduza o brilho do monitor.",
      "Desligue o computador ao final do dia em vez de deixá-lo em espera.",
    ],
    faqs: [
      {
        pergunta: "Quanto um computador consome por mês?",
        resposta:
          "Um desktop de 200W usado 8 horas por dia, 22 dias no mês, consome cerca de 35 kWh por mês.",
      },
      {
        pergunta: "Notebook consome menos que desktop?",
        resposta:
          "Sim, notebooks são projetados para eficiência energética e consomem bem menos que desktops de desempenho equivalente.",
      },
    ],
  },
]

export function getApplianceBySlug(slug: string): Appliance | undefined {
  return appliances.find((a) => a.slug === slug)
}

export function getAllApplianceSlugs(): string[] {
  return appliances.map((a) => a.slug)
}
