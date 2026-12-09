/**
 * Textos do guia dos testes: para cada resultado possível, pontos fortes, desafios, como aparece no dia a dia
 * e (nos testes de universo) quem é esse resultado na história. Textos originais, em linguagem neutra.
 */

import type { TesteId } from "../testes";

export interface GuiaResultado {
  fortes: string[];
  desafios: string[];
  /** Como esse resultado aparece na vida real, na turma, no trabalho. */
  diaADia: string;
  /** Testes de universo: quem é esse resultado na história. */
  historia?: string;
}

export const GUIA_TESTES: Record<TesteId, Record<string, GuiaResultado>> = {
  narnia: {
    pedro: {
      fortes: ["Assume a responsabilidade sem precisar que peçam", "Protege quem está em volta", "Decide rápido quando ninguém decide"],
      desafios: ["Carregar peso demais sozinho", "Ficar mandão quando está com medo"],
      diaADia: "É quem organiza o rolê, confere se todo mundo chegou em casa e toma a frente quando o plano dá errado.",
      historia: "O irmão mais velho, que vira o Grande Rei de Nárnia. Aprende que liderar é servir, não só comandar.",
    },
    susana: {
      fortes: ["Pensa nos riscos antes de agir", "Tem os pés no chão", "Cuida da parte prática que ninguém quer cuidar"],
      desafios: ["Desconfiar do que não dá para explicar", "Abafar a própria vontade de sonhar"],
      diaADia: "É quem lembra de levar o carregador, faz as contas da viagem e pergunta \"mas e se chover?\".",
      historia: "A irmã sensata e arqueira certeira, coroada Rainha Susana, a Gentil. Prefere a razão à fantasia.",
    },
    edmundo: {
      fortes: ["Percebe o que os outros escondem", "Aprende com os próprios erros", "Leal depois que escolhe um lado"],
      desafios: ["Guardar mágoa e ciúme em silêncio", "Testar as pessoas antes de confiar"],
      diaADia: "É quem nota o clima estranho no grupo antes de todo mundo e dá o conselho mais honesto da noite.",
      historia: "O irmão que trai os outros e depois se redime. Vira o Rei Edmundo, o Justo, justamente por saber o que é errar.",
    },
    lucia: {
      fortes: ["Acredita mesmo quando ninguém mais acredita", "Curiosidade sem medo", "Enxerga o bem nas pessoas"],
      desafios: ["Ser desacreditada e ficar magoada", "Confiar rápido demais"],
      diaADia: "É quem topa a aventura antes de ouvir o plano inteiro e anima o grupo quando o ânimo acaba.",
      historia: "A caçula, a primeira a entrar em Nárnia pelo guarda-roupa. A mais próxima de Aslan, coroada Rainha Lúcia, a Destemida.",
    },
  },
  avatar: {
    agua: {
      fortes: ["Se adapta a qualquer situação", "Cuida e cura quem está em volta", "Sente o que os outros sentem"],
      desafios: ["Guardar sentimentos até transbordar", "Mudar demais para agradar"],
      diaADia: "É quem acalma a briga, percebe quem está triste e encontra outro caminho quando o primeiro fecha.",
      historia: "As Tribos da Água valorizam a comunidade e a mudança. A dobra de água vem do movimento da lua e pode curar.",
    },
    terra: {
      fortes: ["Firmeza e constância", "Paciência para resistir", "Confiabilidade total"],
      desafios: ["Teimosia para mudar de ideia", "Resistir até ao que faz bem"],
      diaADia: "É quem segura as pontas, não falta no compromisso e continua de pé quando tudo balança.",
      historia: "O Reino da Terra é o maior das quatro nações, e seus dobradores esperam o momento certo para agir, firmes como a pedra.",
    },
    fogo: {
      fortes: ["Paixão e energia", "Determinação para ir até o fim", "Coragem de mudar o rumo"],
      desafios: ["Raiva que queima rápido", "Passar por cima dos outros sem perceber"],
      diaADia: "É quem anima o grupo, puxa os projetos e não deixa a ideia morrer no papel.",
      historia: "A Nação do Fogo tira força da vontade e da respiração. O fogo destrói, mas também aquece e dá vida.",
    },
    ar: {
      fortes: ["Liberdade e leveza", "Criatividade para fugir do óbvio", "Paz e bom humor"],
      desafios: ["Fugir de conflito e de responsabilidade", "Ter dificuldade de se prender a planos"],
      diaADia: "É quem muda o clima com uma piada, inventa o rolê diferente e não se prende ao que já passou.",
      historia: "Os Nômades do Ar vivem em templos nas montanhas e valorizam o desapego. A dobra de ar é a arte da evasão.",
    },
    avatar: {
      fortes: ["Equilíbrio entre opostos", "Entende pessoas muito diferentes", "Faz ponte entre grupos"],
      desafios: ["Sentir que precisa resolver tudo", "Ficar dividido entre caminhos"],
      diaADia: "É quem se dá bem com todas as panelinhas e consegue ver os dois lados de qualquer discussão.",
      historia: "O Avatar domina os quatro elementos e mantém o equilíbrio do mundo. Renasce em cada nação, em ciclo.",
    },
  },
  fadas: {
    artesa: {
      fortes: ["Inventa solução com o que tem", "Mão na massa e curiosidade", "Não desiste de um problema"],
      desafios: ["Impaciência com regras", "Se meter em encrenca por querer testar"],
      diaADia: "É quem conserta o que quebrou, adapta o que não serve e sempre tem uma ideia meio maluca que funciona.",
      historia: "Fadas artesãs constroem as ferramentas do Refúgio das Fadas. Tinker Bell é a mais famosa, e a mais teimosa.",
    },
    agua: {
      fortes: ["Calma contagiante", "Intuição e sensibilidade", "Flexibilidade"],
      desafios: ["Indecisão", "Evitar falar do que incomoda"],
      diaADia: "É quem tranquiliza a turma no meio do caos e sabe a hora certa de deixar as coisas fluírem.",
      historia: "Fadas da água cuidam do orvalho, dos rios e das gotas. Silvermist é a mais serena do grupo.",
    },
    luz: {
      fortes: ["Otimismo", "Faz o ambiente brilhar", "Atenção aos detalhes bonitos"],
      desafios: ["Preocupação demais com o que pode dar errado", "Perfeccionismo"],
      diaADia: "É quem arruma a decoração, escolhe a luz da foto e traz alegria para os dias cinzas.",
      historia: "Fadas da luz guardam a luz do sol e dos vaga-lumes. Iridessa é a mais cuidadosa e um pouco ansiosa.",
    },
    jardim: {
      fortes: ["Cuidado com tudo o que é vivo", "Elegância e capricho", "Paciência para ver as coisas crescerem"],
      desafios: ["Não gostar de bagunça e sujeira", "Vaidade"],
      diaADia: "É quem mantém as plantas vivas, lembra dos detalhes e transforma qualquer lugar num cantinho bonito.",
      historia: "Fadas do jardim ajudam as flores a desabrochar. Rosetta é charmosa e adora tudo arrumadinho.",
    },
    animais: {
      fortes: ["Empatia enorme", "Coragem para defender quem não tem voz", "Espírito livre e brincalhão"],
      desafios: ["Seguir o coração e esquecer a regra", "Se arriscar demais por outros"],
      diaADia: "É quem para na rua para fazer carinho em todo bicho e adota as causas perdidas da turma.",
      historia: "Fadas dos animais cuidam das criaturas da floresta. Fawn é a mais destemida e se aproxima até de bichos perigosos.",
    },
    voo: {
      fortes: ["Velocidade e eficiência", "Independência", "Confiança no próprio talento"],
      desafios: ["Orgulho", "Dificuldade de trabalhar em equipe"],
      diaADia: "É quem resolve tudo antes de os outros começarem e não gosta de esperar por ninguém.",
      historia: "Fadas de voo veloz trazem os ventos e as brisas. Vidia é a mais rápida, e tem fama de difícil.",
    },
    gelo: {
      fortes: ["Coragem para ir onde ninguém foi", "Curiosidade pelo diferente", "Calma no frio da situação"],
      desafios: ["Sentir que não pertence", "Se fechar quando está insegura"],
      diaADia: "É quem se dá bem com o inverno, com o silêncio e com as pessoas que os outros acham difíceis.",
      historia: "Fadas do gelo vivem na Floresta do Inverno. Periwinkle é a irmã gêmea de Tinker Bell, separada pela fronteira do frio.",
    },
    po: {
      fortes: ["Responsabilidade com o que é precioso", "Cuidado e organização", "Quem segura o grupo nos bastidores"],
      desafios: ["Medo de errar", "Pouco reconhecimento pelo próprio trabalho"],
      diaADia: "É quem guarda a senha do Wi-Fi, a chave reserva e os segredos da turma, sem deixar nada se perder.",
      historia: "Os guardiões cuidam do pó de fada, que dá a todas o poder de voar. Sem eles, ninguém sai do chão.",
    },
  },
  vorazes: {
    d1: {
      fortes: ["Presença e bom gosto", "Sabe se apresentar", "Ambição sem vergonha"],
      desafios: ["Se preocupar demais com aparência", "Subestimar quem é mais simples"],
      diaADia: "É quem sabe a roupa certa para cada ocasião e transforma qualquer evento num acontecimento.",
      historia: "Produz joias e artigos de luxo para a Capital. É um dos distritos \"carreiristas\", que treinam tributos em segredo.",
    },
    d2: {
      fortes: ["Disciplina e treino", "Lealdade ao grupo", "Força física e mental"],
      desafios: ["Seguir regras sem questionar", "Dificuldade de mostrar fraqueza"],
      diaADia: "É quem não falta no treino, cumpre os prazos e espera o mesmo dos outros.",
      historia: "Trabalha nas pedreiras e forma os Pacificadores. É o distrito mais próximo da Capital.",
    },
    d3: {
      fortes: ["Raciocínio técnico", "Soluções criativas", "Calma para pensar"],
      desafios: ["Parecer frio ou distante", "Esquecer o lado humano do problema"],
      diaADia: "É quem arruma o computador de todo mundo e acha o atalho que ninguém viu.",
      historia: "Produz eletrônicos e tecnologia. Seus tributos vencem pela inteligência, não pela força.",
    },
    d4: {
      fortes: ["Charme e adaptação", "Paciência", "Habilidade com as mãos"],
      desafios: ["Esconder o que sente atrás do charme", "Ser visto só pela aparência"],
      diaADia: "É quem se dá bem com todo mundo, lê o clima da sala e se adapta ao que vier.",
      historia: "O distrito da pesca, à beira-mar, também carreirista. Finnick Odair é o tributo mais famoso de lá.",
    },
    d5: {
      fortes: ["Raciocínio rápido", "Mil ideias", "Esperteza no lugar da força"],
      desafios: ["Ansiedade", "Começar tudo e terminar pouco"],
      diaADia: "É quem resolve tudo no improviso e tem energia para três rolês no mesmo dia.",
      historia: "Gera energia para Panem. A tributo apelidada de Cara de Raposa chegou longe só com esperteza.",
    },
    d6: {
      fortes: ["Senso de direção", "Pontualidade", "Gosta de movimento"],
      desafios: ["Inquietação", "Dificuldade de parar e descansar"],
      diaADia: "É quem sabe o caminho, o horário do ônibus e leva todo mundo aonde precisa.",
      historia: "Cuida dos trens, aerodeslizadores e transportes de Panem.",
    },
    d7: {
      fortes: ["Resistência", "Franqueza", "Força para o trabalho pesado"],
      desafios: ["Falar sem filtro", "Não pedir ajuda"],
      diaADia: "É quem fala a verdade que ninguém quer ouvir e aguenta o tranco sem reclamar.",
      historia: "O distrito das florestas e da madeira. Johanna Mason, com seu machado e sua língua afiada, é de lá.",
    },
    d8: {
      fortes: ["Criatividade com as mãos", "Atenção aos detalhes", "Transforma o simples em especial"],
      desafios: ["Perfeccionismo", "Se cobrar demais"],
      diaADia: "É quem customiza a roupa, faz o presente à mão e nota quando alguém mudou o cabelo.",
      historia: "Produz tecidos e roupas, inclusive os uniformes dos Pacificadores. Foi um dos primeiros a se rebelar.",
    },
    d9: {
      fortes: ["Generosidade", "Pés no chão", "Valoriza o essencial"],
      desafios: ["Esquecer de si mesmo cuidando dos outros", "Resistência a mudanças"],
      diaADia: "É quem leva lanche para todo mundo e garante que ninguém passe vontade.",
      historia: "Planta e processa os grãos que alimentam Panem.",
    },
    d10: {
      fortes: ["Paciência para cuidar", "Firmeza para conduzir", "Lealdade"],
      desafios: ["Ser fechado com quem não conhece", "Teimosia"],
      diaADia: "É quem cuida dos bichos da casa, conduz a conversa difícil com calma e protege os seus.",
      historia: "Cria o gado de Panem, em campos abertos.",
    },
    d11: {
      fortes: ["Senso de comunidade", "Força silenciosa", "Generosidade"],
      desafios: ["Guardar a revolta para si", "Desconfiar de quem tem poder"],
      diaADia: "É quem divide o que tem, canta junto e defende quem é tratado com injustiça.",
      historia: "O distrito da agricultura, onde moram Rue e Thresh. Foi o primeiro a se levantar depois da morte de Rue.",
    },
    d12: {
      fortes: ["Sobrevive a tudo", "Protege os seus", "Se vira com pouco"],
      desafios: ["Desconfiança", "Dificuldade de baixar a guarda"],
      diaADia: "É quem resolve com o que tem, segura a família nas costas e não se deixa vencer.",
      historia: "O distrito mais pobre, das minas de carvão. É o lar de Katniss Everdeen e Peeta Mellark, e onde a faísca da revolução acende.",
    },
  },
  divergente: {
    abnegacao: {
      fortes: ["Pensa nos outros primeiro", "Humildade", "Serviço sem esperar troca"],
      desafios: ["Se apagar demais", "Dificuldade de aceitar ajuda"],
      diaADia: "É quem cede o lugar, divide o lanche e ajuda sem fazer barulho.",
      historia: "A facção que acredita que o egoísmo é a raiz dos males. Usam cinza e governam a cidade.",
    },
    amizade: {
      fortes: ["Paz e bondade", "Acolhimento", "Alegria simples"],
      desafios: ["Fugir de conflito a qualquer custo", "Concordar para não brigar"],
      diaADia: "É quem faz a turma rir, cuida das plantas e transforma briga em abraço.",
      historia: "A facção que acredita que a agressividade é o problema. Usam vermelho e amarelo e cuidam das plantações.",
    },
    audacia: {
      fortes: ["Coragem para agir", "Gosto pelo desafio", "Protege os outros"],
      desafios: ["Confundir coragem com imprudência", "Esconder o medo"],
      diaADia: "É quem topa o brinquedo mais radical e defende a turma quando o clima esquenta.",
      historia: "A facção que acredita que a covardia é a raiz dos males. Usam preto e protegem a cidade.",
    },
    franqueza: {
      fortes: ["Honestidade total", "Senso de justiça", "Coragem de falar"],
      desafios: ["Falta de tato", "Pouca paciência com quem esconde as coisas"],
      diaADia: "É quem dá a opinião sincera sobre a roupa e não deixa mentira passar.",
      historia: "A facção que acredita que a mentira é o problema. Usam preto e branco e cuidam das leis.",
    },
    erudicao: {
      fortes: ["Conhecimento", "Lógica", "Curiosidade"],
      desafios: ["Arrogância intelectual", "Achar que tudo se resolve com a cabeça"],
      diaADia: "É quem pesquisa tudo antes de decidir e ganha qualquer quiz.",
      historia: "A facção que acredita que a ignorância é o problema. Usam azul e cuidam da ciência e da educação.",
    },
    divergente: {
      fortes: ["Pensa de várias formas", "Não se encaixa em caixinhas", "Adaptação"],
      desafios: ["Sentir que não pertence a lugar nenhum", "Ter de esconder partes de si"],
      diaADia: "É quem circula entre todos os grupos e não aceita ser resumido a uma coisa só.",
      historia: "Quem tem aptidão para mais de uma facção. O sistema vê isso como perigo, porque não dá para controlar.",
    },
  },
  amor: {
    afeto: {
      fortes: ["Demonstra carinho de um jeito que todo mundo entende", "Cria segurança com presença física", "Conforto sem precisar de palavras"],
      desafios: ["Sentir rejeição quando falta toque", "Estranhar quem é menos físico"],
      diaADia: "Abraça na chegada, encosta no sofá e segura a mão sem pensar. A distância física pesa mais para essa pessoa.",
    },
    tempo: {
      fortes: ["Presença de verdade", "Faz cada encontro valer", "Escuta com atenção"],
      desafios: ["Se magoar com celular na mesa", "Sentir falta quando a agenda aperta"],
      diaADia: "Prefere um café sem pressa a um presente caro. Atenção dividida soa como desinteresse.",
    },
    conexao: {
      fortes: ["Conversas profundas", "Intimidade emocional", "Entende o que o outro sente"],
      desafios: ["Achar superficial quem não se abre", "Precisar de muito diálogo"],
      diaADia: "Quer saber como o outro está de verdade e se sente amado quando o outro se abre também.",
    },
    palavras: {
      fortes: ["Elogia e reconhece", "Fala o que sente", "Deixa as pessoas mais confiantes"],
      desafios: ["Críticas machucam muito", "Silêncio parece frieza"],
      diaADia: "Guarda bilhetes, prints e mensagens. Um \"tenho orgulho de você\" vale o dia inteiro.",
    },
    presentes: {
      fortes: ["Lembra dos detalhes", "Transforma objetos em memórias", "Cuidado concreto"],
      desafios: ["Ser visto como interesseiro", "Se magoar com datas esquecidas"],
      diaADia: "Não é o preço, é o \"lembrei de você\". Guarda ingressos, flores secas e lembrancinhas.",
    },
    acoes: {
      fortes: ["Resolve na prática", "Ajuda sem precisar pedir", "Confiável"],
      desafios: ["Achar que palavras valem pouco", "Se sobrecarregar ajudando"],
      diaADia: "Se sente amado quando alguém lava a louça, busca no aeroporto ou resolve aquele problema chato.",
    },
    crescimento: {
      fortes: ["Torce pelo outro", "Apoia sonhos e projetos", "Motiva a melhorar"],
      desafios: ["Cobrar demais do outro", "Sentir falta de apoio nos próprios planos"],
      diaADia: "Ama quem vai na apresentação, revisa o currículo e diz \"você consegue\" antes da prova.",
    },
    intelecto: {
      fortes: ["Conversas que fazem pensar", "Troca de ideias", "Curiosidade a dois"],
      desafios: ["Se entediar com papo raso", "Parecer mais racional do que é"],
      diaADia: "Se apaixona por uma boa discussão, um livro indicado e alguém que pensa diferente com respeito.",
    },
  },
  mbti: {
    INTJ: {
      fortes: ["Visão de longo prazo", "Independência", "Transforma ideias em planos"],
      desafios: ["Impaciência com ineficiência", "Parecer frio ou arrogante"],
      diaADia: "Planeja a viagem com planilha, enxerga o problema antes de todo mundo e prefere poucos amigos, mas bons.",
    },
    INTP: {
      fortes: ["Curiosidade sem fim", "Raciocínio lógico", "Originalidade"],
      desafios: ["Procrastinar a parte prática", "Esquecer o lado emocional"],
      diaADia: "Abre 40 abas sobre um assunto aleatório e explica a teoria com empolgação às duas da manhã.",
    },
    ENTJ: {
      fortes: ["Liderança natural", "Decisão rápida", "Foco em resultado"],
      desafios: ["Atropelar sentimentos", "Dificuldade de delegar sem controlar"],
      diaADia: "Organiza o grupo, divide as tarefas e cobra o prazo. Se ninguém decide, decide.",
    },
    ENTP: {
      fortes: ["Criatividade e debate", "Raciocínio rápido", "Adapta-se a tudo"],
      desafios: ["Discutir só por discutir", "Largar projetos quando perdem a graça"],
      diaADia: "Defende o lado contrário só para ver no que dá e tem uma ideia nova a cada conversa.",
    },
    INFJ: {
      fortes: ["Entende as pessoas por dentro", "Convicções fortes", "Visão de um mundo melhor"],
      desafios: ["Se esgotar absorvendo os outros", "Perfeccionismo"],
      diaADia: "É quem a turma procura para conversar sério e percebe o que ninguém disse.",
    },
    INFP: {
      fortes: ["Valores firmes", "Criatividade e imaginação", "Empatia profunda"],
      desafios: ["Se magoar fácil", "Ficar preso no mundo interior"],
      diaADia: "Escreve, desenha ou cria playlists para cada sentimento, e defende o que acredita até o fim.",
    },
    ENFJ: {
      fortes: ["Une pessoas", "Inspira os outros", "Comunicação calorosa"],
      desafios: ["Esquecer das próprias necessidades", "Querer agradar todo mundo"],
      diaADia: "Organiza o encontro, apresenta os amigos entre si e lembra de cada detalhe da vida de cada um.",
    },
    ENFP: {
      fortes: ["Entusiasmo contagiante", "Criatividade", "Facilidade com gente"],
      desafios: ["Começar mil coisas", "Se distrair com a próxima novidade"],
      diaADia: "Faz amigos na fila, inventa o plano do fim de semana e transforma o dia comum em aventura.",
    },
    ISTJ: {
      fortes: ["Responsabilidade", "Organização", "Confiabilidade"],
      desafios: ["Resistência a mudanças", "Rigidez com regras"],
      diaADia: "Chega no horário, cumpre o que promete e tem a pasta certa com o documento certo.",
    },
    ISFJ: {
      fortes: ["Cuidado silencioso", "Memória para o que importa aos outros", "Lealdade"],
      desafios: ["Dificuldade de dizer não", "Guardar mágoa"],
      diaADia: "Lembra do aniversário, do remédio e do pedido de comida de cada um, sem precisar anotar.",
    },
    ESTJ: {
      fortes: ["Organização prática", "Decisão e direção", "Senso de dever"],
      desafios: ["Inflexibilidade", "Impaciência com quem faz diferente"],
      diaADia: "Põe ordem na bagunça, cria o grupo da viagem e garante que tudo saia como combinado.",
    },
    ESFJ: {
      fortes: ["Acolhimento", "Atenção às pessoas", "Cria harmonia no grupo"],
      desafios: ["Se importar demais com a opinião alheia", "Se magoar com críticas"],
      diaADia: "Prepara a festa, chama quem estava de fora e garante que todo mundo se sinta em casa.",
    },
    ISTP: {
      fortes: ["Calma sob pressão", "Resolve na prática", "Habilidade técnica"],
      desafios: ["Parecer distante", "Evitar conversas sobre sentimentos"],
      diaADia: "Conserta a bicicleta, monta o móvel sem manual e age rápido quando dá problema.",
    },
    ISFP: {
      fortes: ["Sensibilidade estética", "Gentileza", "Vive o presente"],
      desafios: ["Evitar conflito", "Dificuldade com planejamento"],
      diaADia: "Tem um estilo próprio, uma playlist perfeita e respeita o espaço de cada um.",
    },
    ESTP: {
      fortes: ["Ação rápida", "Ótimo em crise", "Energia e humor"],
      desafios: ["Impulsividade", "Pouca paciência para teoria"],
      diaADia: "Topa tudo, resolve na hora e transforma qualquer imprevisto numa história engraçada.",
    },
    ESFP: {
      fortes: ["Alegria contagiante", "Generosidade", "Espontaneidade"],
      desafios: ["Fugir de problemas sérios", "Planejar o futuro"],
      diaADia: "Liga a música, puxa a dança e faz todo mundo esquecer o dia ruim.",
    },
  },
  "terra-media": {
    hobbit: {
      fortes: ["Coragem que surpreende até a si mesmo", "Valoriza as coisas simples", "Resistência e lealdade aos amigos"],
      desafios: ["Apego demais ao conforto", "Subestimar a própria força"],
      diaADia: "É quem organiza o almoço de domingo, lembra do aniversário de todo mundo e topa a aventura depois de reclamar um pouquinho.",
      historia: "Os hobbits vivem no Condado, longe das grandes guerras. Mesmo assim, foram dois deles que carregaram o destino da Terra-média.",
    },
    elfo: {
      fortes: ["Sabedoria e visão de longo prazo", "Senso de beleza e de arte", "Calma diante do caos"],
      desafios: ["Parecer distante ou superior", "Viver preso às memórias do passado"],
      diaADia: "É quem dá o conselho mais sensato, tem a playlist mais bonita e percebe o que vai acontecer antes de todo mundo.",
      historia: "Os elfos são imortais e vivem em florestas e cidades cheias de luz, como Valfenda e Lothlórien. São os mais antigos povos falantes da Terra-média.",
    },
    anao: {
      fortes: ["Trabalho bem feito e persistência", "Lealdade de pedra", "Franqueza"],
      desafios: ["Teimosia e orgulho", "Guardar rancor por muito tempo"],
      diaADia: "É quem monta o móvel sem manual, defende a turma em qualquer discussão e não esquece uma promessa.",
      historia: "Os anões vivem em reinos escavados nas montanhas, como Erebor e Moria. São mestres ferreiros e mineiros, orgulhosos da sua história.",
    },
    homem: {
      fortes: ["Coragem nas horas difíceis", "Capacidade de mudar e se reerguer", "Senso de responsabilidade com os outros"],
      desafios: ["Ceder ao orgulho ou à tentação do poder", "Duvidar de si mesmo"],
      diaADia: "É quem assume o problema quando ninguém mais assume e aprende com cada erro.",
      historia: "Os homens vivem pouco comparados a elfos e anões, mas por isso mesmo fazem escolhas que mudam a história. Aragorn, Boromir, Éowyn e Faramir são deles.",
    },
    mago: {
      fortes: ["Orienta e inspira os outros", "Paciência e conhecimento", "Aparece na hora certa"],
      desafios: ["Guardar segredos demais", "Ficar impaciente com quem não ouve conselhos"],
      diaADia: "É quem todo mundo procura para pedir opinião, sempre tem uma história para contar e às vezes some sem avisar.",
      historia: "Os magos (os Istari) foram enviados para guiar os povos da Terra-média contra a escuridão. Gandalf é o mais conhecido.",
    },
  },
  winx: {
    bloom: {
      fortes: ["Coragem e iniciativa", "Coração enorme", "Puxa o grupo para a frente"],
      desafios: ["Impulsividade", "Se cobrar demais por tudo"],
      diaADia: "É quem resolve defender o colega que está sendo injustiçado antes de pensar nas consequências.",
      historia: "Bloom cresceu na Terra sem saber que era fada, até descobrir que guarda a Chama do Dragão, o poder que criou o universo mágico.",
    },
    stella: {
      fortes: ["Alegria contagiante", "Estilo e autoconfiança", "Lealdade às amigas"],
      desafios: ["Vaidade", "Dramatizar pequenas coisas"],
      diaADia: "É quem monta o look de todo mundo, anima a festa e defende os amigos com toda a energia.",
      historia: "Princesa de Solaria, Stella tira o poder do Sol e da Lua. Foi ela quem levou Bloom para Alfea.",
    },
    flora: {
      fortes: ["Gentileza", "Paciência", "Cuidado com tudo o que é vivo"],
      desafios: ["Dificuldade de se impor", "Evitar conflitos a qualquer custo"],
      diaADia: "É quem cuida das plantas, acalma a turma e percebe quando alguém não está bem.",
      historia: "Flora vem de Linphea, um planeta coberto de natureza, e conversa com as plantas.",
    },
    musa: {
      fortes: ["Sinceridade", "Sensibilidade artística", "Humor afiado"],
      desafios: ["Guardar o que sente", "Mudanças de humor"],
      diaADia: "É quem tem a música certa para cada momento e fala a verdade que ninguém quer dizer.",
      historia: "Musa é de Melody, o planeta da música, e usa o som como magia.",
    },
    tecna: {
      fortes: ["Lógica e organização", "Resolve problemas complexos", "Calma sob pressão"],
      desafios: ["Dificuldade com emoções", "Passar uma impressão fria"],
      diaADia: "É quem faz a planilha da viagem, conserta o celular de todo mundo e tem sempre um plano B.",
      historia: "Tecna vem de Zenith, um planeta de tecnologia, e controla a magia digital.",
    },
    aisha: {
      fortes: ["Energia e determinação", "Independência", "Adaptação"],
      desafios: ["Teimosia", "Impaciência com regras sem sentido"],
      diaADia: "É quem chama a turma para dançar, praticar esporte e sair da rotina.",
      historia: "Princesa de Andros, Aisha (também chamada de Layla) controla a Morphix, uma substância mágica que muda de forma como a água.",
    },
  },
  cacadores: {
    cacador: {
      fortes: ["Coragem e disciplina", "Senso de dever", "Lealdade ao parceiro"],
      desafios: ["Colocar a missão acima dos sentimentos", "Rigidez com regras"],
      diaADia: "É quem treina, protege os amigos e leva a sério cada compromisso.",
      historia: "Os Caçadores de Sombras (Nephilim) têm sangue de anjo e protegem o mundo dos demônios, marcando a pele com runas de poder.",
    },
    feiticeiro: {
      fortes: ["Inteligência e criatividade", "Charme e humor", "Sabedoria acumulada"],
      desafios: ["Esconder a dor atrás da piada", "Medo de se apegar"],
      diaADia: "É quem dá as melhores festas, tem a resposta mais criativa e o conselho mais sábio.",
      historia: "Os feiticeiros são filhos de humanos com demônios, imortais e com magia própria. Magnus Bane, o Alto Feiticeiro do Brooklyn, é o mais famoso.",
    },
    lobisomem: {
      fortes: ["Lealdade à matilha", "Instinto e franqueza", "Força para proteger"],
      desafios: ["Perder a paciência", "Desconfiar de quem é diferente"],
      diaADia: "É quem defende a turma sem pensar, fala o que sente e prefere uma pizza com os amigos a uma festa chique.",
      historia: "Os lobisomens vivem em matilhas com um líder. Luke Garroway, que cuidou de Clary como um pai, é um deles.",
    },
    vampiro: {
      fortes: ["Elegância e mistério", "Observação", "Intensidade"],
      desafios: ["Se isolar", "Dificuldade de confiar"],
      diaADia: "É quem prefere a noite, observa antes de falar e tem um magnetismo que atrai as pessoas.",
      historia: "Os vampiros vivem em clãs, como o do Hotel Dumort, em Nova York. Simon Lewis vira um deles e precisa reaprender a viver.",
    },
    fada: {
      fortes: ["Encanto e estratégia", "Amor pela natureza e pela beleza", "Domínio das palavras"],
      desafios: ["Fazer jogos demais", "Difícil de decifrar"],
      diaADia: "É quem nunca mente, mas também nunca conta tudo, e sempre sabe o que dizer.",
      historia: "As fadas vivem nas Cortes Seelie e Unseelie. Não conseguem mentir, mas são mestres em dizer meias-verdades.",
    },
  },
  dere: {
    deredere: {
      fortes: ["Carinho sem vergonha de mostrar", "Alegria contagiante", "Faz as pessoas se sentirem especiais"],
      desafios: ["Se magoar quando o carinho não é retribuído", "Parecer ingênuo"],
      diaADia: "Manda mensagem de bom dia, elogia sem motivo e abraça todo mundo na chegada.",
    },
    tsundere: {
      fortes: ["Lealdade escondida e enorme", "Cuida sem fazer alarde", "Sinceridade (quando escapa)"],
      desafios: ["Dificuldade de admitir o que sente", "Respostas atravessadas sem querer"],
      diaADia: "Diz que não liga, mas aparece com o remédio quando você está doente. E fica vermelho se você agradecer.",
    },
    kuudere: {
      fortes: ["Calma em qualquer situação", "Lealdade discreta", "Gestos que valem mais que palavras"],
      desafios: ["Parecer frio ou desinteressado", "Pouca expressão dos sentimentos"],
      diaADia: "Responde \"ok\", mas lembra exatamente do que você disse há três meses e resolve antes que você peça.",
    },
    dandere: {
      fortes: ["Gentileza", "Atenção aos detalhes", "Amizade profunda depois que confia"],
      desafios: ["Timidez que esconde quem é", "Medo de incomodar"],
      diaADia: "Fala pouco no grupo grande, mas no privado é a pessoa mais engraçada e carinhosa que existe.",
    },
    yandere: {
      fortes: ["Dedicação total", "Memória para cada detalhe", "Lealdade intensa"],
      desafios: ["Ciúme que precisa ser vigiado", "Colocar a pessoa amada acima de tudo, até de si"],
      diaADia: "Lembra da data de tudo, quer saber de tudo e defende quem ama como ninguém. No anime vai longe demais; na vida real, vale conversar sobre limites.",
    },
    himedere: {
      fortes: ["Autoestima", "Generosidade com quem ama", "Sabe o que merece"],
      desafios: ["Pedir atenção demais", "Dificuldade de ceder"],
      diaADia: "Gosta de ser mimado, mas também mima. Escolhe o melhor restaurante e o melhor presente.",
    },
    kamidere: {
      fortes: ["Confiança enorme", "Liderança", "Quer o melhor para quem ama"],
      desafios: ["Parecer arrogante", "Dificuldade de admitir erro"],
      diaADia: "Tem certeza do plano, dá conselho sem ninguém pedir e quase sempre está certo (e sabe disso).",
    },
    bakadere: {
      fortes: ["Bom humor", "Coração sem maldade", "Faz todo mundo rir"],
      desafios: ["Distração", "Trapalhadas nos momentos sérios"],
      diaADia: "Esquece a chave, troca o nome do filme e tropeça no meio do recado, mas deixa o dia de todo mundo mais leve.",
    },
  },
  poneis: {
    twilight: {
      fortes: ["Curiosidade sem fim", "Organização", "Lealdade aos amigos"],
      desafios: ["Ansiedade com prazos e listas", "Querer controlar tudo"],
      diaADia: "Tem uma lista para cada coisa, lê o manual antes de montar e é quem explica a matéria para o grupo na véspera da prova.",
      historia: "Twilight Sparkle começou estudando sozinha e aprendeu que a amizade também é uma forma de magia.",
    },
    rainbow: {
      fortes: ["Coragem", "Velocidade para agir", "Lealdade que não falha"],
      desafios: ["Competitividade", "Dificuldade de admitir que está com medo"],
      diaADia: "Transforma tudo em desafio, chega primeiro e defende os amigos antes de qualquer pergunta.",
      historia: "Rainbow Dash representa o Elemento da Lealdade e sonha em voar com os Wonderbolts.",
    },
    pinkie: {
      fortes: ["Alegria contagiante", "Memória para datas e festas", "Faz qualquer pessoa sorrir"],
      desafios: ["Medo de ficar de fora", "Exagero na empolgação"],
      diaADia: "Lembra do aniversário de todo mundo, organiza a festa surpresa e muda o clima de qualquer lugar em minutos.",
      historia: "Pinkie Pie cresceu numa fazenda de pedras cinzentas e descobriu a alegria na primeira vez que viu um arco-íris.",
    },
    rarity: {
      fortes: ["Generosidade", "Bom gosto", "Atenção aos detalhes"],
      desafios: ["Drama nos momentos difíceis", "Perfeccionismo com a aparência"],
      diaADia: "Dá o próprio tempo e o melhor tecido para ajudar quem ama, e ainda deixa tudo lindo no caminho.",
      historia: "Rarity é estilista em Ponyville e representa o Elemento da Generosidade.",
    },
    applejack: {
      fortes: ["Honestidade", "Trabalho duro", "Pé no chão"],
      desafios: ["Teimosia", "Dificuldade de pedir ajuda"],
      diaADia: "Fala a verdade mesmo quando é difícil, cumpre o que promete e resolve tudo com as próprias mãos.",
      historia: "Applejack cuida da fazenda Sweet Apple Acres com a família e representa o Elemento da Honestidade.",
    },
    fluttershy: {
      fortes: ["Bondade", "Paciência", "Cuidado com quem é frágil"],
      desafios: ["Timidez", "Dificuldade de dizer não"],
      diaADia: "Fala baixinho, cuida de todo bicho que encontra e, quando alguém que ama é ameaçado, mostra uma firmeza que ninguém esperava.",
      historia: "Fluttershy vive perto da floresta, cuida dos animais e representa o Elemento da Bondade.",
    },
  },
  pokemon: {
    fogo: {
      fortes: ["Paixão", "Energia", "Coragem para começar"],
      desafios: ["Pavio curto", "Perder o interesse quando esfria"],
      diaADia: "Entra de cabeça em tudo, anima o grupo e é a primeira pessoa a topar uma ideia nova.",
    },
    agua: {
      fortes: ["Adaptação", "Calma", "Acolhimento"],
      desafios: ["Ir com a maré demais", "Guardar as emoções no fundo"],
      diaADia: "Se encaixa em qualquer grupo, acalma as brigas e é com quem todo mundo desabafa.",
    },
    planta: {
      fortes: ["Paciência", "Constância", "Cuidado"],
      desafios: ["Resistência à mudança", "Demorar para reagir"],
      diaADia: "Cuida das plantas, dos amigos e das rotinas. Cresce devagar, mas cresce sempre.",
    },
    eletrico: {
      fortes: ["Rapidez", "Criatividade", "Carisma"],
      desafios: ["Inquietação", "Começar mil coisas ao mesmo tempo"],
      diaADia: "Fala rápido, pensa rápido e responde a mensagem antes de você terminar de digitar.",
    },
    psiquico: {
      fortes: ["Inteligência", "Intuição", "Visão de longo prazo"],
      desafios: ["Pensar demais", "Se isolar na própria cabeça"],
      diaADia: "Percebe o que ninguém disse, entende a situação antes de todo mundo e tem sempre uma teoria.",
    },
    fantasma: {
      fortes: ["Mistério", "Humor diferente", "Profundidade"],
      desafios: ["Sumir sem avisar", "Ser difícil de decifrar"],
      diaADia: "Aparece do nada com a piada mais estranha e certeira do grupo e some de novo por uns dias.",
    },
    dragao: {
      fortes: ["Força", "Ambição", "Presença"],
      desafios: ["Orgulho", "Exigir demais de si"],
      diaADia: "Tem metas grandes, demora para mostrar todo o potencial e, quando mostra, impressiona.",
    },
    fada: {
      fortes: ["Encanto", "Bondade com firmeza", "Proteção"],
      desafios: ["Ter a força subestimada pela doçura", "Esconder o que sente para não magoar"],
      diaADia: "Parece só fofura, mas é quem coloca limite quando alguém passa do ponto com um amigo.",
    },
  },
  eneagrama: {
    tipo1: {
      fortes: ["Ética", "Responsabilidade", "Busca por melhorar as coisas"],
      desafios: ["Crítica interna muito dura", "Rigidez com regras"],
      diaADia: "Percebe o erro de digitação, corrige com carinho e faz do jeito certo mesmo quando ninguém está olhando.",
      historia: "Tipo 1, Perfeccionista. Desejo central: ser bom e íntegro. Medo central: estar errado ou se corromper.",
    },
    tipo2: {
      fortes: ["Generosidade", "Empatia", "Calor humano"],
      desafios: ["Esquecer das próprias necessidades", "Esperar reconhecimento sem pedir"],
      diaADia: "Lembra do remédio da amiga, leva lanche para o grupo e percebe quem está triste antes de todo mundo.",
      historia: "Tipo 2, Ajudante. Desejo central: ser amado e necessário. Medo central: não ser querido.",
    },
    tipo3: {
      fortes: ["Foco em metas", "Energia", "Capacidade de inspirar"],
      desafios: ["Medir o próprio valor pelo resultado", "Dificuldade de desacelerar"],
      diaADia: "Tem planilha de metas, termina o projeto antes do prazo e motiva o grupo a ir mais longe.",
      historia: "Tipo 3, Realizador. Desejo central: ter valor e sucesso. Medo central: fracassar ou não valer nada.",
    },
    tipo4: {
      fortes: ["Sensibilidade", "Criatividade", "Autenticidade"],
      desafios: ["Melancolia", "Sentir que sempre falta algo"],
      diaADia: "Tem playlist para cada sentimento, escreve, desenha ou cria, e entende dores que outras pessoas nem notam.",
      historia: "Tipo 4, Individualista. Desejo central: ter uma identidade própria. Medo central: não ter significado.",
    },
    tipo5: {
      fortes: ["Curiosidade", "Análise profunda", "Independência"],
      desafios: ["Isolamento", "Guardar energia e afeto demais"],
      diaADia: "Pesquisa tudo antes de decidir, precisa de um tempo sozinho para recarregar e sabe um pouco de tudo.",
      historia: "Tipo 5, Investigador. Desejo central: entender o mundo e ser capaz. Medo central: ficar sem recursos.",
    },
    tipo6: {
      fortes: ["Lealdade", "Prevenção", "Senso de grupo"],
      desafios: ["Ansiedade", "Desconfiança nos começos"],
      diaADia: "Leva guarda-chuva, carregador e plano B, e fica do lado dos amigos até o fim.",
      historia: "Tipo 6, Leal. Desejo central: ter segurança e apoio. Medo central: ficar sem chão.",
    },
    tipo7: {
      fortes: ["Entusiasmo", "Otimismo", "Muitas ideias"],
      desafios: ["Fugir de sentimentos difíceis", "Dificuldade de terminar o que começa"],
      diaADia: "Tem três planos para o fim de semana, conhece o lugar novo da cidade e transforma o tédio em aventura.",
      historia: "Tipo 7, Entusiasta. Desejo central: ser feliz e livre. Medo central: ficar preso na dor ou na falta.",
    },
    tipo8: {
      fortes: ["Força", "Proteção", "Decisão rápida"],
      desafios: ["Intensidade que assusta", "Dificuldade de mostrar vulnerabilidade"],
      diaADia: "Fala o que pensa, resolve na hora e defende quem é mais fraco sem pensar duas vezes.",
      historia: "Tipo 8, Desafiador. Desejo central: ter controle da própria vida. Medo central: ser controlado ou ferido.",
    },
    tipo9: {
      fortes: ["Calma", "Escuta", "Capacidade de unir as pessoas"],
      desafios: ["Evitar conflitos a qualquer custo", "Esquecer das próprias vontades"],
      diaADia: "Vê todos os lados da briga, deixa o ambiente tranquilo e topa o que o grupo decidir.",
      historia: "Tipo 9, Pacificador. Desejo central: ter paz por dentro e por fora. Medo central: a separação e o conflito.",
    },
  },
  descendentes: {
    mal: {
      fortes: ["Criatividade", "Coragem para mudar de lado", "Proteção feroz dos amigos"],
      desafios: ["Guardar tudo até explodir", "Sentir que precisa escolher entre dois mundos"],
      diaADia: "Desenha nas margens do caderno, fala pouco sobre o que sente e encara qualquer um que mexa com a sua turma.",
      historia: "Filha da Malévola, Mal sai da Ilha dos Perdidos para Auradon e descobre que pode ser boa sem deixar de ser ela mesma.",
    },
    evie: {
      fortes: ["Estilo", "Inteligência", "Faz os outros brilharem"],
      desafios: ["Se preocupar demais com a aparência", "Achar que não é suficiente"],
      diaADia: "Arruma o cabelo de todo mundo antes da festa, tira nota alta em química e tem uma costura pronta para cada emergência.",
      historia: "Filha da Rainha Má, Evie cresceu ouvindo que só valia pela beleza e descobriu que o seu talento e a sua cabeça valem muito mais.",
    },
    jay: {
      fortes: ["Agilidade", "Espírito de equipe", "Lealdade"],
      desafios: ["Agir antes de pensar", "Querer resolver tudo na força"],
      diaADia: "É o primeiro a chegar no treino, o último a largar o jogo e sempre sabe onde está tudo, até o que não devia.",
      historia: "Filho de Jafar, Jay trocou os pequenos furtos da Ilha pelo campo de torneio e aprendeu a jogar em time.",
    },
    carlos: {
      fortes: ["Inteligência", "Humor", "Coração mole"],
      desafios: ["Medo que trava", "Insegurança"],
      diaADia: "Conserta o celular de todo mundo, faz piada no momento tenso e adota qualquer cachorro que aparecer.",
      historia: "Filho da Cruella, Carlos cresceu com medo de cachorros e descobriu em Auradon que eles podem ser os melhores amigos.",
    },
    ben: {
      fortes: ["Gentileza", "Justiça", "Fé nas segundas chances"],
      desafios: ["Confiar demais", "Carregar o peso das expectativas"],
      diaADia: "Conversa com todo mundo, media briga como ninguém e acredita no melhor das pessoas, mesmo quando elas ainda não acreditam.",
      historia: "Filho da Bela e da Fera, Ben é o rei de Auradon e foi quem convidou os filhos dos vilões para viver lá.",
    },
    uma: {
      fortes: ["Liderança", "Determinação", "Força de vontade"],
      desafios: ["Rancor", "Querer vencer a qualquer custo"],
      diaADia: "Junta a turma em minutos, não esquece uma promessa quebrada e luta pelos que ficaram para trás.",
      historia: "Filha da Úrsula, Uma ficou na Ilha dos Perdidos, comanda a própria tripulação e quer justiça para quem foi esquecido.",
    },
  },
  crepusculo: {
    bella: {
      fortes: ["Coragem silenciosa", "Lealdade", "Decisão firme"],
      desafios: ["Se colocar em segundo plano", "Esconder o que sente"],
      diaADia: "Prefere um livro a uma festa, cuida de quem ama sem alarde e, quando decide algo, ninguém tira da cabeça.",
      historia: "Bella se muda para Forks, conhece os Cullen e descobre um mundo de vampiros e lobos que muda a vida dela para sempre.",
    },
    edward: {
      fortes: ["Sensibilidade", "Proteção", "Profundidade"],
      desafios: ["Pensar demais", "Superproteção"],
      diaADia: "Escuta música clássica, analisa cada detalhe e se preocupa muito com quem ama.",
      historia: "Edward é um vampiro que lê pensamentos, vive com os Cullen e passou um século se sentindo sozinho até conhecer Bella.",
    },
    jacob: {
      fortes: ["Calor humano", "Lealdade de matilha", "Bom humor"],
      desafios: ["Impulsividade", "Ciúme"],
      diaADia: "Conserta motos, faz qualquer um rir e é a companhia certa para um dia de sol, mesmo no frio.",
      historia: "Jacob é um quileute de La Push que descobre que pode se transformar num lobo para proteger o seu povo.",
    },
    alice: {
      fortes: ["Otimismo", "Intuição", "Energia"],
      desafios: ["Se meter demais", "Ansiedade com o que vê pela frente"],
      diaADia: "Organiza a festa, escolhe a roupa de todo mundo e avisa antes que algo dê errado.",
      historia: "Alice é uma vampira dos Cullen que vê o futuro, sempre de acordo com as decisões que as pessoas tomam.",
    },
    rosalie: {
      fortes: ["Sinceridade", "Força", "Proteção da família"],
      desafios: ["Parecer fria", "Dificuldade com quem chega de fora"],
      diaADia: "Fala o que pensa, entende de carros mais do que todo mundo e defende a família sem pensar duas vezes.",
      historia: "Rosalie é uma vampira dos Cullen que, apesar da beleza e da força, sempre sonhou com a vida humana que perdeu.",
    },
    carlisle: {
      fortes: ["Compaixão", "Sabedoria", "Paciência"],
      desafios: ["Carregar o peso de todos", "Confiar demais"],
      diaADia: "É a voz calma do grupo, dá o conselho certo e acolhe quem não tem para onde ir.",
      historia: "Carlisle é o patriarca dos Cullen, um vampiro que escolheu não ferir humanos e trabalha como médico.",
    },
  },
  monster: {
    draculaura: {
      fortes: ["Carinho", "Otimismo", "Abraço para todos"],
      desafios: ["Ingenuidade", "Se magoar com facilidade"],
      diaADia: "Distribui doces e abraços, ama tudo que é rosa e lembra o aniversário de todo mundo.",
      historia: "Filha do Drácula, Draculaura é vegetariana, não suporta ver sangue e é uma das amigas mais carinhosas da escola.",
    },
    frankie: {
      fortes: ["Curiosidade", "Entusiasmo", "Luta pela aceitação"],
      desafios: ["Perder a linha quando se empolga", "Insegurança por estar começando em tudo"],
      diaADia: "Quer experimentar tudo, faz amizade com quem ninguém nota e defende que ser diferente é ser incrível.",
      historia: "Filha do Frankenstein, Frankie foi criada há pouco tempo e chega a Monster High querendo entender o mundo.",
    },
    clawdeen: {
      fortes: ["Confiança", "Estilo", "Lealdade"],
      desafios: ["Franqueza demais", "Pavio curto"],
      diaADia: "Dá a melhor dica de moda do grupo, fala o que pensa e protege as amigas como uma loba.",
      historia: "Filha do Lobisomem, Clawdeen vem de uma família grande e sonha em ser estilista.",
    },
    cleo: {
      fortes: ["Determinação", "Liderança", "Elegância"],
      desafios: ["Querer mandar em tudo", "Orgulho"],
      diaADia: "Capitã da torcida, organiza tudo, dá ordens e, quando uma amiga precisa, é a primeira a aparecer.",
      historia: "Filha da Múmia, Cleo é uma princesa egípcia de milhares de anos e a rainha da escola.",
    },
    lagoona: {
      fortes: ["Calma", "Amor pela natureza", "Leveza"],
      desafios: ["Relaxar demais", "Evitar conflitos"],
      diaADia: "Passa o intervalo na piscina, defende os oceanos e deixa todo mundo mais tranquilo.",
      historia: "Filha do Monstro do Mar, Lagoona veio da Austrália como estudante de intercâmbio e é a estrela da equipe de natação.",
    },
    ghoulia: {
      fortes: ["Inteligência", "Lealdade", "Raciocínio rápido"],
      desafios: ["Timidez", "Nem todo mundo entende o seu jeito"],
      diaADia: "Resolve o exercício antes da professora, lê quadrinhos no intervalo e é a amiga que salva o trabalho em grupo.",
      historia: "Filha dos Zumbis, Ghoulia fala a língua dos zumbis e é a aluna mais inteligente de Monster High.",
    },
  },
  temperamentos: {
    sanguineo: {
      fortes: ["Comunicação", "Alegria", "Facilidade para fazer amigos"],
      desafios: ["Começar e não terminar", "Esquecer compromissos"],
      diaADia: "Conhece todo mundo pelo nome, conta a história mais engraçada da mesa e é quem chama a turma para sair.",
      historia: "Na teoria antiga dos quatro temperamentos, o sanguíneo é ligado ao ar e ao sangue: quente, úmido e expansivo.",
    },
    colerico: {
      fortes: ["Liderança", "Foco", "Decisão"],
      desafios: ["Impaciência", "Falar de um jeito duro"],
      diaADia: "Assume o trabalho em grupo, define o prazo e cobra cada um, e o trabalho fica pronto.",
      historia: "Na teoria antiga dos quatro temperamentos, o colérico é ligado ao fogo e à bile amarela: quente, seco e enérgico.",
    },
    melancolico: {
      fortes: ["Profundidade", "Capricho", "Sensibilidade"],
      desafios: ["Perfeccionismo", "Demorar a superar uma mágoa"],
      diaADia: "Revisa tudo duas vezes, tem poucos amigos e muito próximos, e se emociona com uma música no ônibus.",
      historia: "Na teoria antiga dos quatro temperamentos, o melancólico é ligado à terra e à bile negra: frio, seco e reflexivo.",
    },
    fleumatico: {
      fortes: ["Calma", "Diplomacia", "Escuta"],
      desafios: ["Deixar para depois", "Esquecer das próprias vontades"],
      diaADia: "Nunca perde a cabeça, acalma a briga e topa o plano que o grupo escolher.",
      historia: "Na teoria antiga dos quatro temperamentos, o fleumático é ligado à água e à fleuma: frio, úmido e tranquilo.",
    },
  },
  emocoes: {
    alegria: {
      fortes: ["Otimismo", "Energia", "Faz os outros sorrirem"],
      desafios: ["Fugir da tristeza", "Querer que tudo dê certo sempre"],
      diaADia: "Acorda cantando, inventa programa para o fim de semana e transforma qualquer problema numa aventura.",
    },
    tristeza: {
      fortes: ["Empatia", "Escuta", "Profundidade"],
      desafios: ["Desânimo", "Pensar que nada vai dar certo"],
      diaADia: "É com quem todo mundo desabafa, porque sabe ficar junto sem tentar consertar tudo.",
    },
    raiva: {
      fortes: ["Senso de justiça", "Coragem", "Sinceridade"],
      desafios: ["Explodir rápido", "Dificuldade de deixar para lá"],
      diaADia: "Reclama da fila, do preço e do professor, mas é quem defende o amigo quando ninguém mais defende.",
    },
    medo: {
      fortes: ["Cuidado", "Prevenção", "Atenção ao perigo"],
      desafios: ["Travar diante do novo", "Imaginar o pior"],
      diaADia: "Confere se trancou a porta, lê o rótulo do remédio e sempre sabe onde fica a saída de emergência.",
    },
    nojinho: {
      fortes: ["Bom gosto", "Sinceridade", "Padrões altos"],
      desafios: ["Julgar rápido demais", "Torcer o nariz para o novo"],
      diaADia: "Sabe qual roupa não combina, qual restaurante não presta e quem não vale a pena, e avisa você antes.",
    },
    ansiedade: {
      fortes: ["Planejamento", "Dedicação", "Preparo"],
      desafios: ["Não conseguir desligar", "Sofrer antes da hora"],
      diaADia: "Tem lista, plano B e plano C, chega cedo e revisa tudo, mas precisa lembrar de respirar.",
    },
    inveja: {
      fortes: ["Admiração", "Ambição", "Olhar atento"],
      desafios: ["Se comparar demais", "Esquecer as próprias qualidades"],
      diaADia: "Repara no que os outros têm de incrível e usa isso como motivação para crescer.",
    },
    tedio: {
      fortes: ["Calma", "Humor irônico", "Opiniões certeiras"],
      desafios: ["Passar a impressão de desinteresse", "Preguiça de começar"],
      diaADia: "Responde com uma palavra, revira os olhos para a novidade e solta o comentário mais engraçado do dia.",
    },
  },
  vingadores: {
    ferro: {
      fortes: ["Criatividade", "Inteligência", "Humor afiado"],
      desafios: ["Orgulho", "Dificuldade de pedir ajuda"],
      diaADia: "Conserta qualquer aparelho, tem resposta para tudo e esconde o carinho atrás de uma piada.",
      historia: "Tony Stark é um gênio inventor que construiu a própria armadura e virou um dos fundadores dos Vingadores.",
    },
    capitao: {
      fortes: ["Integridade", "Lealdade", "Liderança"],
      desafios: ["Teimosia", "Dificuldade de se adaptar ao novo"],
      diaADia: "Cumpre o que promete, defende quem não pode se defender e é a voz que o grupo escuta na hora difícil.",
      historia: "Steve Rogers era um rapaz franzino de bom coração que virou supersoldado e acordou décadas depois num mundo que não conhecia.",
    },
    thor: {
      fortes: ["Força", "Entusiasmo", "Coração aberto"],
      desafios: ["Impulsividade", "Exagero"],
      diaADia: "Chega fazendo barulho, conta a história mais épica da mesa e defende os amigos com unhas e dentes.",
      historia: "Thor é o deus do trovão de Asgard, que aprendeu a ser digno do próprio martelo.",
    },
    viuva: {
      fortes: ["Estratégia", "Calma sob pressão", "Lealdade silenciosa"],
      desafios: ["Desconfiança", "Guardar o passado só para si"],
      diaADia: "Percebe tudo, fala pouco e aparece exatamente quando alguém precisa, sem fazer alarde.",
      historia: "Natasha Romanoff foi treinada como espiã desde criança e encontrou nos Vingadores a família que escolheu.",
    },
    hulk: {
      fortes: ["Inteligência", "Gentileza", "Força quando precisa"],
      desafios: ["Explosões de raiva", "Sentir que precisa se esconder"],
      diaADia: "É a pessoa mais calma do grupo, até alguém passar dos limites com quem ama.",
      historia: "Bruce Banner é um cientista que, depois de um acidente com radiação gama, se transforma no Hulk quando se irrita.",
    },
    gaviao: {
      fortes: ["Precisão", "Bom senso", "Amor pela família"],
      desafios: ["Se achar menos importante que os outros", "Humor seco que nem todo mundo entende"],
      diaADia: "É a voz sensata do grupo, acerta tudo de primeira e prefere um churrasco em família a qualquer festa chique.",
      historia: "Clint Barton é um arqueiro sem superpoderes que conquistou o seu lugar entre os Vingadores pela mira e pela coragem.",
    },
    aranha: {
      fortes: ["Bom humor", "Responsabilidade", "Coragem"],
      desafios: ["Se sobrecarregar", "Atrasos"],
      diaADia: "Concilia escola, trabalho e amigos, faz piada no aperto e ajuda até quem não pediu.",
      historia: "Peter Parker foi picado por uma aranha modificada e aprendeu que com grandes poderes vêm grandes responsabilidades.",
    },
    wanda: {
      fortes: ["Sensibilidade", "Poder interior", "Amor profundo"],
      desafios: ["Emoções intensas demais", "Dificuldade de lidar com a perda"],
      diaADia: "Sente o clima de qualquer lugar, ama com tudo e transforma o que sente em força.",
      historia: "Wanda Maximoff ganhou poderes que nascem das próprias emoções e virou a Feiticeira Escarlate.",
    },
  },
  xmen: {
    wolverine: {
      fortes: ["Lealdade", "Resistência", "Proteção de quem ama"],
      desafios: ["Isolamento", "Pavio curto"],
      diaADia: "Fala pouco, some de vez em quando, mas é o primeiro a aparecer quando alguém precisa de verdade.",
      historia: "Logan é um mutante com garras e um fator de cura que viveu muitas vidas e encontrou uma família nos X-Men.",
    },
    jean: {
      fortes: ["Empatia", "Inteligência", "Cuidado com todos"],
      desafios: ["Sentir demais o que os outros sentem", "Medo do próprio poder"],
      diaADia: "Percebe quando alguém está mal antes de qualquer palavra e sempre tem tempo para ouvir.",
      historia: "Jean Grey é uma mutante telepata e telecinética, uma das primeiras alunas do Professor X.",
    },
    ciclope: {
      fortes: ["Liderança", "Responsabilidade", "Foco"],
      desafios: ["Rigidez", "Levar tudo a sério demais"],
      diaADia: "Faz o cronograma, chega no horário e carrega o grupo nas costas sem reclamar.",
      historia: "Scott Summers solta rajadas pelos olhos, usa um visor para controlá-las e é o líder de campo dos X-Men.",
    },
    tempestade: {
      fortes: ["Calma", "Presença", "Força interior"],
      desafios: ["Guardar o que sente", "Peso de ser sempre a pessoa forte"],
      diaADia: "Mantém a cabeça fria quando todo mundo entra em pânico e passa segurança só de estar por perto.",
      historia: "Ororo Munroe controla o clima, foi venerada como deusa quando jovem e se tornou uma das líderes dos X-Men.",
    },
    vampira: {
      fortes: ["Coragem", "Bom humor", "Lealdade"],
      desafios: ["Desconfiança", "Medo de se aproximar"],
      diaADia: "Parece durona, mas valoriza cada abraço e cada amizade como um tesouro.",
      historia: "Vampira absorve as memórias e os poderes de quem toca, e por isso passou anos sem poder encostar em ninguém.",
    },
    noturno: {
      fortes: ["Gentileza", "Fé", "Bom humor"],
      desafios: ["Insegurança com a aparência", "Confiar em quem não merece"],
      diaADia: "Faz piada, acolhe quem está sozinho e responde ao preconceito com bondade.",
      historia: "Kurt Wagner se teletransporta, tem aparência de demônio e um coração enorme cheio de fé.",
    },
    professor: {
      fortes: ["Sabedoria", "Paciência", "Esperança"],
      desafios: ["Achar que sabe o que é melhor para todos", "Carregar segredos"],
      diaADia: "É quem dá o melhor conselho, enxerga potencial em todo mundo e acredita no diálogo acima de tudo.",
      historia: "Charles Xavier é o telepata mais poderoso do mundo e fundou uma escola para jovens mutantes.",
    },
    magneto: {
      fortes: ["Convicção", "Força", "Proteção dos seus"],
      desafios: ["Não saber perdoar", "Achar que os fins justificam os meios"],
      diaADia: "Defende o grupo com unhas e dentes, não aceita injustiça e não muda de ideia fácil.",
      historia: "Erik Lehnsherr controla o metal, sobreviveu a uma tragédia na infância e jurou que os mutantes nunca mais seriam perseguidos.",
    },
  },
  liga: {
    superman: {
      fortes: ["Bondade", "Esperança", "Humildade"],
      desafios: ["Querer salvar todo mundo", "Carregar tudo nas costas"],
      diaADia: "Ajuda sem pedir nada em troca, acredita no melhor das pessoas e inspira quem está por perto.",
      historia: "Clark Kent veio de Krypton, cresceu numa fazenda no Kansas e usa os poderes para proteger a Terra.",
    },
    batman: {
      fortes: ["Estratégia", "Disciplina", "Determinação"],
      desafios: ["Desconfiança", "Fechar-se nos próprios problemas"],
      diaADia: "Tem um plano para tudo, prefere a noite e trabalha em silêncio até resolver.",
      historia: "Bruce Wayne perdeu os pais ainda criança e decidiu proteger Gotham como Batman.",
    },
    maravilha: {
      fortes: ["Coragem", "Justiça", "Compaixão"],
      desafios: ["Rigidez com a verdade", "Confiar demais na bondade dos outros"],
      diaADia: "Fala a verdade com carinho, defende quem precisa e une o grupo pelo que é certo.",
      historia: "Diana é uma princesa amazona da ilha de Themyscira, que deixou o lar para lutar pela paz no mundo.",
    },
    flash: {
      fortes: ["Rapidez", "Bom humor", "Otimismo"],
      desafios: ["Atrasos", "Ansiedade"],
      diaADia: "Fala rápido, faz tudo correndo e ainda assim chega em cima da hora, mas sempre chega.",
      historia: "Barry Allen é um cientista forense que, atingido por um raio, virou o homem mais rápido do mundo.",
    },
    lanterna: {
      fortes: ["Força de vontade", "Imaginação", "Coragem"],
      desafios: ["Confiança em excesso", "Discutir com quem manda"],
      diaADia: "Não desiste fácil, inventa um jeito novo de resolver e não deixa o medo decidir.",
      historia: "Hal Jordan é um piloto de testes escolhido por um anel que transforma a força de vontade em luz verde.",
    },
    aquaman: {
      fortes: ["Força", "Lealdade", "Espírito livre"],
      desafios: ["Impaciência com regras", "Sentir que não pertence"],
      diaADia: "Ama o mar, dispensa formalidades e é quem resolve com coragem o que os outros adiam.",
      historia: "Arthur Curry é filho de um faroleiro e de uma rainha de Atlântida, e se tornou o rei entre os dois mundos.",
    },
    ciborgue: {
      fortes: ["Inteligência", "Resiliência", "Conexão com as pessoas"],
      desafios: ["Se sentir diferente demais", "Se fechar quando está mal"],
      diaADia: "Conserta qualquer computador, joga videogame como ninguém e conecta o grupo inteiro.",
      historia: "Victor Stone era um atleta que, depois de um acidente, teve o corpo reconstruído com tecnologia e virou o Ciborgue.",
    },
    cacador: {
      fortes: ["Empatia", "Calma", "Sabedoria"],
      desafios: ["Demorar para se abrir", "Se sentir de outro planeta"],
      diaADia: "Observa tudo em silêncio, entende o que cada um sente e adora uma caixa de biscoitos.",
      historia: "J'onn J'onzz é o último marciano, lê mentes, muda de forma e encontrou na Terra e na Liga uma nova casa.",
    },
  },
  gotham: {
    coringa: {
      fortes: ["Humor", "Criatividade", "Imprevisibilidade"],
      desafios: ["Não levar nada a sério", "Precisar de plateia"],
      diaADia: "Transforma qualquer momento sério numa piada e ninguém nunca sabe o que vai fazer em seguida.",
      historia: "O Coringa é o maior inimigo do Batman, um vilão que vê graça no caos.",
    },
    arlequina: {
      fortes: ["Criatividade", "Humor", "Inteligência"],
      desafios: ["Impulsividade", "Intensidade sem freio"],
      diaADia: "Ninguém sabe o que ela vai fazer, mas todo mundo quer estar por perto para ver.",
      historia: "Harleen Quinzel era psiquiatra em Gotham, virou Arlequina e aprendeu a se libertar e seguir o próprio caminho.",
    },
    hera: {
      fortes: ["Independência", "Charme", "Amor pela natureza"],
      desafios: ["Pouca paciência com as pessoas", "Radicalismo"],
      diaADia: "Tem mais plantas do que amigos, defende o planeta com unhas e dentes e não deixa ninguém mandar na sua vida.",
      historia: "Pamela Isley é uma cientista que ganhou poder sobre as plantas e virou a Hera Venenosa.",
    },
    gata: {
      fortes: ["Independência", "Agilidade", "Elegância"],
      desafios: ["Desconfiança", "Seguir só as próprias regras"],
      diaADia: "Faz tudo do seu jeito, não deve nada a ninguém e, quando decide ajudar, ajuda melhor do que qualquer um.",
      historia: "Selina Kyle é uma ladra elegante de Gotham que vive entre o crime e o heroísmo.",
    },
    charada: {
      fortes: ["Inteligência", "Lógica", "Criatividade"],
      desafios: ["Precisar de reconhecimento", "Se achar mais esperto que todos"],
      diaADia: "Resolve qualquer quebra-cabeça, ama jogos de investigação e adora quando alguém pergunta como fez.",
      historia: "Edward Nygma é um vilão de Gotham obcecado por enigmas, que sempre deixa pistas dos seus planos.",
    },
    pinguim: {
      fortes: ["Estratégia", "Negociação", "Ambição"],
      desafios: ["Guardar rancor", "Querer vencer a qualquer custo"],
      diaADia: "Conhece todo mundo que importa, consegue o melhor preço e nunca esquece quem duvidou.",
      historia: "Oswald Cobblepot foi zombado a vida toda e virou um dos chefes mais elegantes e espertos do crime de Gotham.",
    },
    "duas-caras": {
      fortes: ["Senso de justiça", "Profundidade", "Honestidade"],
      desafios: ["Indecisão", "Lados muito opostos"],
      diaADia: "Pensa nos dois lados de tudo, defende o que é justo e às vezes deixa a moeda decidir.",
      historia: "Harvey Dent era o promotor mais honesto de Gotham até um ataque deixar metade do seu rosto marcada e despertar o seu outro lado.",
    },
    espantalho: {
      fortes: ["Observação", "Calma", "Entende as pessoas"],
      desafios: ["Assustar sem querer", "Frieza"],
      diaADia: "Ama filmes de terror, percebe o medo de cada um e é a pessoa mais calma da casa assombrada.",
      historia: "Jonathan Crane é um psicólogo que estuda o medo e virou o Espantalho de Gotham.",
    },
  },
};
