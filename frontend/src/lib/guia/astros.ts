/**
 * Guia dos Astros: o que aparece na página de cada signo (/astros/signos/<key>) e de cada ponto do mapa
 * (/astros/posicoes/<key>). Textos escritos para o site, em linguagem simples, sem prometer nada: astrologia
 * aqui é para se conhecer e brincar com os amigos.
 */

import type { PointKey } from "../astro";

export interface GuiaSigno {
  essencia: string;
  fortes: string[];
  desafios: string[];
  amor: string;
  amizade: string;
  trabalho: string;
  /** Signos que costumam combinar (chaves de lib/signos). */
  combina: string[];
}

export const GUIA_SIGNOS: Record<string, GuiaSigno> = {
  aries: {
    essencia: "Áries é o primeiro signo do zodíaco e tem energia de começo. Age por instinto, gosta de desafio e prefere errar tentando a ficar parado esperando. É direto, competitivo e tem uma honestidade que às vezes chega antes da delicadeza.",
    fortes: ["Coragem para começar", "Energia contagiante", "Sinceridade", "Não guarda rancor por muito tempo"],
    desafios: ["Impaciência", "Explosões de raiva", "Perder o interesse no meio do caminho"],
    amor: "Gosta de conquista, de intensidade e de sentir que a relação está viva. Precisa de alguém que acompanhe o ritmo e não leve tudo para o lado pessoal.",
    amizade: "É a pessoa que puxa o rolê, defende os amigos na hora e chama todo mundo para alguma aventura.",
    trabalho: "Brilha onde dá para liderar, começar projetos e resolver coisas rápido. Sofre com rotina lenta e burocracia.",
    combina: ["leao", "sagitario", "gemeos", "aquario"],
  },
  touro: {
    essencia: "Touro busca segurança, conforto e prazer nas coisas simples. Vai no próprio ritmo, constrói devagar e não larga o que conquistou. É fiel, sensorial e muito, muito difícil de convencer a mudar de ideia.",
    fortes: ["Constância", "Paciência", "Lealdade", "Senso prático"],
    desafios: ["Teimosia", "Resistência a mudanças", "Apego"],
    amor: "Demonstra carinho com presença, toque e cuidado. Quer estabilidade e alguém em quem possa confiar de olhos fechados.",
    amizade: "É o amigo que sempre aparece, lembra da sua comida favorita e está lá há anos.",
    trabalho: "Rende muito em tarefas que pedem persistência e qualidade. Gosta de ver o resultado concreto do esforço.",
    combina: ["virgem", "capricornio", "cancer", "peixes"],
  },
  gemeos: {
    essencia: "Gêmeos vive de curiosidade. Quer saber de tudo, conversar com todo mundo e experimentar várias coisas ao mesmo tempo. É rápido, divertido e se adapta a qualquer ambiente, mas se entedia fácil.",
    fortes: ["Comunicação", "Curiosidade", "Bom humor", "Adaptação"],
    desafios: ["Inconstância", "Ansiedade", "Dificuldade de aprofundar"],
    amor: "Precisa de conversa, leveza e novidade. Se apaixona pela mente antes de qualquer coisa.",
    amizade: "Conhece gente de todos os grupos, sabe as novidades primeiro e nunca deixa a conversa morrer.",
    trabalho: "Vai bem com comunicação, ideias e tarefas variadas. Rotina repetitiva apaga o brilho.",
    combina: ["libra", "aquario", "aries", "leao"],
  },
  cancer: {
    essencia: "Câncer é o signo do acolhimento. Sente tudo com profundidade, guarda memórias com carinho e transforma pessoas queridas em família. Por fora pode parecer reservado; por dentro é puro coração.",
    fortes: ["Empatia", "Cuidado", "Intuição", "Lealdade à família"],
    desafios: ["Melindre", "Mudanças de humor", "Dificuldade de soltar o passado"],
    amor: "Quer se sentir em casa com alguém. Demonstra amor cuidando, lembrando dos detalhes e protegendo.",
    amizade: "É quem percebe que você está mal antes de você falar e aparece com um abraço (ou comida).",
    trabalho: "Rende onde pode cuidar de pessoas ou criar um ambiente acolhedor. Precisa sentir que é valorizado.",
    combina: ["escorpiao", "peixes", "touro", "virgem"],
  },
  leao: {
    essencia: "Leão tem brilho próprio. É generoso, caloroso e gosta de ser visto e reconhecido pelo que faz. Defende os seus com orgulho e transforma qualquer momento em algo especial.",
    fortes: ["Generosidade", "Confiança", "Criatividade", "Proteção dos seus"],
    desafios: ["Orgulho", "Necessidade de aprovação", "Dificuldade com críticas"],
    amor: "Ama de forma grandiosa e espera ser admirado de volta. Gosta de gestos, declarações e lealdade.",
    amizade: "É o centro da festa e o primeiro a comemorar as suas conquistas como se fossem dele.",
    trabalho: "Nasceu para liderar, criar e se apresentar. Precisa de reconhecimento para continuar motivado.",
    combina: ["aries", "sagitario", "gemeos", "libra"],
  },
  virgem: {
    essencia: "Virgem repara nos detalhes que ninguém vê. É prático, observador e gosta de ser útil. Ajuda resolvendo, organizando e melhorando as coisas, e é bem mais exigente consigo mesmo do que com os outros.",
    fortes: ["Organização", "Senso crítico", "Prestatividade", "Dedicação"],
    desafios: ["Perfeccionismo", "Preocupação excessiva", "Autocrítica"],
    amor: "Demonstra amor em atitudes: resolve seus problemas, lembra dos seus horários, cuida da sua saúde.",
    amizade: "É quem dá o conselho mais sensato e ajuda a planejar tudo, do trabalho à viagem.",
    trabalho: "Excelente em tarefas que exigem precisão, análise e método. Odeia desleixo.",
    combina: ["touro", "capricornio", "cancer", "escorpiao"],
  },
  libra: {
    essencia: "Libra busca harmonia, beleza e justiça. Sabe se colocar no lugar do outro, tem charme natural e detesta conflito. Pensa em todos os lados antes de decidir, às vezes até demais.",
    fortes: ["Diplomacia", "Senso estético", "Justiça", "Sociabilidade"],
    desafios: ["Indecisão", "Evitar conflitos", "Depender da aprovação dos outros"],
    amor: "É romântico e valoriza parceria de verdade. Quer equilíbrio, gentileza e alguém para dividir a vida.",
    amizade: "Faz a ponte entre as pessoas, acalma as brigas e sempre tem uma boa ideia de programa.",
    trabalho: "Vai bem em funções de mediação, arte, design e relação com pessoas.",
    combina: ["gemeos", "aquario", "leao", "sagitario"],
  },
  escorpiao: {
    essencia: "Escorpião sente tudo em dobro. É intenso, observador e enxerga o que está por trás das aparências. Confia em poucos, mas quando confia é para sempre, e não esquece uma traição.",
    fortes: ["Intensidade", "Lealdade", "Intuição", "Capacidade de se transformar"],
    desafios: ["Ciúme", "Rancor", "Desconfiança"],
    amor: "Não aceita nada raso: quer entrega, verdade e profundidade. Ama com tudo o que tem.",
    amizade: "Guarda seus segredos a sete chaves e fica do seu lado em qualquer situação.",
    trabalho: "Brilha em investigação, estratégia e tudo que exige ir fundo num assunto.",
    combina: ["cancer", "peixes", "virgem", "capricornio"],
  },
  sagitario: {
    essencia: "Sagitário é o signo da liberdade e da busca por sentido. Otimista, aventureiro e engraçado, está sempre de olho no próximo horizonte, seja uma viagem, uma ideia ou uma filosofia nova.",
    fortes: ["Otimismo", "Senso de humor", "Curiosidade pelo mundo", "Generosidade"],
    desafios: ["Impaciência", "Sinceridade sem filtro", "Dificuldade com compromissos"],
    amor: "Precisa de espaço e de alguém que seja também companheiro de aventura. Se sentir preso, foge.",
    amizade: "É o amigo que topa tudo, conta as melhores histórias e anima qualquer dia ruim.",
    trabalho: "Rende com liberdade, viagens, ensino e projetos que tenham um propósito maior.",
    combina: ["aries", "leao", "libra", "aquario"],
  },
  capricornio: {
    essencia: "Capricórnio pensa a longo prazo. É ambicioso, responsável e disciplinado, e sobe a montanha passo a passo. Por trás da seriedade, tem um humor seco e um coração muito leal.",
    fortes: ["Disciplina", "Responsabilidade", "Ambição", "Confiabilidade"],
    desafios: ["Rigidez", "Pessimismo", "Dificuldade de relaxar"],
    amor: "Leva o amor a sério e mostra afeto construindo um futuro junto. Precisa de tempo para se abrir.",
    amizade: "Poucos e bons: é o amigo com quem você pode contar em qualquer emergência.",
    trabalho: "Nasceu para metas, gestão e carreiras sólidas. Não desiste até chegar lá.",
    combina: ["touro", "virgem", "escorpiao", "peixes"],
  },
  aquario: {
    essencia: "Aquário pensa diferente. É original, independente e se importa com causas coletivas. Valoriza a amizade acima de tudo e não abre mão de ser quem é, mesmo que isso pareça estranho para os outros.",
    fortes: ["Originalidade", "Visão de futuro", "Senso de comunidade", "Mente aberta"],
    desafios: ["Distanciamento emocional", "Teimosia nas ideias", "Rebeldia sem causa"],
    amor: "Quer, antes de tudo, um melhor amigo. Precisa de liberdade e de conversas que expandam a cabeça.",
    amizade: "É fiel ao grupo, aceita todo mundo como é e sempre traz uma ideia inesperada.",
    trabalho: "Brilha com inovação, tecnologia, causas sociais e liberdade para criar.",
    combina: ["gemeos", "libra", "aries", "sagitario"],
  },
  peixes: {
    essencia: "Peixes é o último signo do zodíaco e carrega um pouco de todos. É sensível, imaginativo e sente o que os outros sentem. Vive entre o sonho e a realidade, e acredita no melhor das pessoas.",
    fortes: ["Empatia", "Criatividade", "Intuição", "Compaixão"],
    desafios: ["Fugir da realidade", "Dificuldade de impor limites", "Absorver os problemas dos outros"],
    amor: "Ama de forma romântica e devota. Precisa de alguém gentil, que cuide também dos sonhos dele.",
    amizade: "É quem escuta sem julgar e entende sem você precisar explicar.",
    trabalho: "Rende em arte, cuidado, música e tudo que envolva sensibilidade e imaginação.",
    combina: ["cancer", "escorpiao", "touro", "capricornio"],
  },
};

export type GrupoPonto = "luminares" | "pessoais" | "sociais" | "geracionais" | "pontos";

export const GRUPOS_PONTOS: { key: GrupoPonto; titulo: string; texto: string }[] = [
  { key: "luminares", titulo: "Os luminares e o Ascendente", texto: "O trio principal do mapa: a essência, as emoções e o jeito de chegar." },
  { key: "pessoais", titulo: "Planetas pessoais", texto: "Movem-se rápido e falam do dia a dia: como você pensa, ama e age." },
  { key: "sociais", titulo: "Planetas sociais", texto: "Mostram como você cresce e lida com regras, sorte e responsabilidade." },
  { key: "geracionais", titulo: "Planetas geracionais", texto: "Ficam anos no mesmo signo: marcam a sua geração e as grandes transformações." },
  { key: "pontos", titulo: "Pontos especiais", texto: "Não são planetas, mas contam muito: feridas, desejos, caminho e sorte." },
];

export interface GuiaPonto {
  grupo: GrupoPonto;
  /** Resumo em poucas palavras (ex.: "a sua essência"). */
  resumo: string;
  oque: string;
  influencia: string;
  /** A pergunta que esse ponto responde no mapa. */
  pergunta: string;
  palavras: [string, string, string];
  /** Como ler a combinação com um signo: "<ponto> em <signo>" mostra … */
  comoLer: string;
}

export const GUIA_PONTOS: Record<PointKey, GuiaPonto> = {
  sol: {
    grupo: "luminares",
    resumo: "a sua essência",
    oque: "O Sol é o centro do mapa, e é dele que vem o famoso \"qual é o seu signo?\". Mostra a sua identidade, o que dá energia e o que você veio brilhar fazendo.",
    influencia: "Personalidade, vontade, autoestima, propósito e o jeito de se expressar no mundo.",
    pergunta: "Quem eu sou e o que me faz brilhar?",
    palavras: ["identidade", "vontade", "propósito"],
    comoLer: "O signo do Sol mostra o estilo da sua essência: o que você valoriza e como quer ser reconhecido.",
  },
  asc: {
    grupo: "luminares",
    resumo: "o seu jeito de chegar",
    oque: "O Ascendente é o signo que estava nascendo no horizonte na hora exata do seu nascimento. Por isso ele depende do horário: muda a cada duas horas, mais ou menos.",
    influencia: "Primeira impressão, aparência, estilo, a forma de começar as coisas e de reagir ao novo.",
    pergunta: "Como as pessoas me veem quando me conhecem?",
    palavras: ["primeira impressão", "estilo", "começos"],
    comoLer: "O signo do Ascendente é a \"roupa\" que você veste para o mundo, o jeito como você chega nos lugares.",
  },
  lua: {
    grupo: "luminares",
    resumo: "as suas emoções",
    oque: "A Lua mostra o seu mundo emocional: o que você sente, do que precisa para se sentir seguro e como reage quando está cansado ou triste.",
    influencia: "Emoções, memória afetiva, intimidade, a relação com a família e o que dá conforto.",
    pergunta: "Do que eu preciso para me sentir em casa?",
    palavras: ["emoção", "acolhimento", "intimidade"],
    comoLer: "O signo da Lua mostra o jeito que você sente e o tipo de cuidado que te acalma.",
  },
  mercurio: {
    grupo: "pessoais",
    resumo: "o seu jeito de pensar",
    oque: "Mercúrio é o planeta da mente e da comunicação. Mostra como você raciocina, aprende, conversa e organiza as ideias.",
    influencia: "Pensamento, fala, escrita, estudo, curiosidade e a forma de resolver problemas.",
    pergunta: "Como eu penso e me comunico?",
    palavras: ["mente", "comunicação", "aprendizado"],
    comoLer: "O signo de Mercúrio mostra o seu estilo de pensar: rápido ou profundo, lógico ou intuitivo.",
  },
  venus: {
    grupo: "pessoais",
    resumo: "o seu jeito de amar",
    oque: "Vênus é o planeta do amor, da beleza e do prazer. Mostra o que você acha bonito, como demonstra carinho e o que te atrai.",
    influencia: "Amor, atração, gosto estético, amizades, prazer e a relação com dinheiro.",
    pergunta: "Como eu amo e o que me encanta?",
    palavras: ["amor", "beleza", "prazer"],
    comoLer: "O signo de Vênus mostra a sua linguagem de afeto e o que você procura numa relação.",
  },
  marte: {
    grupo: "pessoais",
    resumo: "o seu jeito de agir",
    oque: "Marte é o planeta da ação, da coragem e do desejo. Mostra como você vai atrás do que quer, como compete e como lida com a raiva.",
    influencia: "Energia, iniciativa, desejo, coragem, raiva e a forma de enfrentar conflitos.",
    pergunta: "Como eu luto pelo que quero?",
    palavras: ["ação", "coragem", "desejo"],
    comoLer: "O signo de Marte mostra o seu motor: o que te faz agir e como você reage quando é provocado.",
  },
  jupiter: {
    grupo: "sociais",
    resumo: "a sua sorte e expansão",
    oque: "Júpiter é o maior planeta e fala de crescimento. Mostra onde você tem sorte, fé e vontade de ir além.",
    influencia: "Otimismo, oportunidades, estudos, viagens, crenças e generosidade.",
    pergunta: "Onde eu cresço e encontro sorte?",
    palavras: ["expansão", "fé", "oportunidade"],
    comoLer: "O signo de Júpiter mostra o caminho por onde as coisas boas costumam chegar para você.",
  },
  saturno: {
    grupo: "sociais",
    resumo: "as suas lições",
    oque: "Saturno é o planeta da disciplina e do tempo. Mostra onde você sente mais cobrança e onde, com esforço, constrói algo sólido.",
    influencia: "Responsabilidade, limites, medos, maturidade, carreira e as conquistas que levam tempo.",
    pergunta: "O que eu preciso aprender com paciência?",
    palavras: ["disciplina", "limites", "maturidade"],
    comoLer: "O signo de Saturno mostra a área em que você é mais exigente consigo e onde vai amadurecer.",
  },
  urano: {
    grupo: "geracionais",
    resumo: "a sua liberdade",
    oque: "Urano é o planeta das surpresas e das revoluções. Fica uns sete anos em cada signo, então fala muito da sua geração.",
    influencia: "Originalidade, rebeldia, tecnologia, mudanças repentinas e a necessidade de ser livre.",
    pergunta: "Onde eu quero quebrar as regras?",
    palavras: ["liberdade", "originalidade", "mudança"],
    comoLer: "O signo de Urano mostra como a sua geração quer mudar o mundo.",
  },
  netuno: {
    grupo: "geracionais",
    resumo: "os seus sonhos",
    oque: "Netuno é o planeta da imaginação, da espiritualidade e da sensibilidade. Fica cerca de catorze anos em cada signo.",
    influencia: "Sonhos, intuição, arte, compaixão, ideais e também ilusões e fugas.",
    pergunta: "Com o que eu sonho?",
    palavras: ["sonho", "intuição", "inspiração"],
    comoLer: "O signo de Netuno mostra os ideais e as fantasias que a sua geração compartilha.",
  },
  plutao: {
    grupo: "geracionais",
    resumo: "as suas transformações",
    oque: "Plutão é o planeta da transformação profunda. É lento: pode passar mais de vinte anos num só signo.",
    influencia: "Poder, intensidade, crises que transformam, renascimento e tudo o que está escondido.",
    pergunta: "O que em mim precisa morrer para renascer?",
    palavras: ["transformação", "poder", "renascimento"],
    comoLer: "O signo de Plutão mostra onde a sua geração passa pelas maiores transformações.",
  },
  quiron: {
    grupo: "pontos",
    resumo: "a ferida que cura",
    oque: "Quíron é um pequeno corpo celeste com nome de centauro: um curador que não conseguia curar a própria ferida. No mapa, mostra uma dor antiga que vira sabedoria.",
    influencia: "Inseguranças profundas, feridas emocionais e o dom de ajudar outras pessoas com aquilo que doeu em você.",
    pergunta: "Qual dor eu transformo em ajuda para os outros?",
    palavras: ["ferida", "cura", "sabedoria"],
    comoLer: "O signo de Quíron mostra o tema da sua ferida e, ao mesmo tempo, o seu dom de cura.",
  },
  lilith: {
    grupo: "pontos",
    resumo: "o seu lado selvagem",
    oque: "Lilith (ou Lua Negra) não é um planeta: é um ponto da órbita da Lua. Leva o nome de uma figura que se recusou a obedecer, e por isso fala do que você não negocia.",
    influencia: "Desejos escondidos, rebeldia, o que você sente que precisa esconder, e onde você se recusa a se submeter.",
    pergunta: "O que em mim não aceita ser domado?",
    palavras: ["autonomia", "desejo", "sombra"],
    comoLer: "O signo de Lilith mostra a área em que você não abre mão de ser quem é, mesmo quando isso incomoda.",
  },
  nodo: {
    grupo: "pontos",
    resumo: "o seu caminho",
    oque: "O Nodo Norte é um ponto onde a órbita da Lua cruza o caminho do Sol. Na astrologia, aponta a direção de crescimento desta vida.",
    influencia: "Propósito, aprendizado, o que parece difícil mas traz realização, e o que é hora de deixar para trás.",
    pergunta: "Para onde eu devo crescer?",
    palavras: ["propósito", "crescimento", "destino"],
    comoLer: "O signo do Nodo Norte mostra as qualidades que você veio desenvolver (mesmo que sejam desconfortáveis no começo).",
  },
  fortuna: {
    grupo: "pontos",
    resumo: "a sua alegria",
    oque: "A Parte da Fortuna é um ponto calculado com o Sol, a Lua e o Ascendente. Mostra onde a vida flui com mais facilidade e onde você encontra contentamento.",
    influencia: "Bem-estar, sorte no dia a dia, prosperidade e aquilo que faz você se sentir realizado.",
    pergunta: "Onde eu encontro alegria e fluidez?",
    palavras: ["alegria", "prosperidade", "fluidez"],
    comoLer: "O signo da Parte da Fortuna mostra o tipo de experiência que te deixa feliz de verdade.",
  },
  mc: {
    grupo: "pontos",
    resumo: "a sua vocação",
    oque: "O Meio do Céu é o ponto mais alto do mapa, como o sol do meio-dia. Também depende da hora de nascimento e fala do seu lugar no mundo.",
    influencia: "Carreira, vocação, reputação, objetivos de vida e como você quer ser lembrado.",
    pergunta: "Qual é o meu lugar no mundo?",
    palavras: ["vocação", "carreira", "reputação"],
    comoLer: "O signo do Meio do Céu mostra o tipo de trabalho e de reconhecimento que combina com você.",
  },
};
