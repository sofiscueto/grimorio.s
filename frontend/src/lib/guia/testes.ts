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
};
