/**
 * Guia do teste Bridgerton (mesmo formato de GUIA_TESTES, em testes.ts): pontos fortes, desafios, dia a dia e,
 * quando é seguro dizer, quem é o personagem na série. Textos originais.
 */

import type { GuiaResultado } from "./testes";

const g = (fortes: string[], desafios: string[], diaADia: string, historia?: string): GuiaResultado => ({ fortes, desafios, diaADia, ...(historia ? { historia } : {}) });

export const GUIA_BRIDGERTON: Record<string, GuiaResultado> = {
  // Os Bridgerton
  daphne: g(["Elegância", "Vontade firme", "Charme"], ["Se preocupar demais com aparências", "Esconder o que sente"], "Encanta qualquer pessoa, sabe exatamente o que quer e não aceita menos do que um amor de verdade.", "Daphne é a primeira filha Bridgerton a debutar, protagonista da primeira temporada."),
  simon: g(["Intensidade", "Lealdade", "Coragem para mudar"], ["Fechar-se por causa do passado", "Orgulho"], "Fala pouco, observa muito e, quando confia em alguém, se entrega por inteiro.", "Simon é o Duque de Hastings, par de Daphne na primeira temporada."),
  anthony: g(["Responsabilidade", "Proteção", "Amor pela família"], ["Querer controlar tudo", "Medo de perder quem ama"], "Cuida de todos, leva tudo a sério e só baixa a guarda com quem conquista a sua confiança.", "Anthony é o visconde e o irmão mais velho, que assumiu a família cedo demais."),
  kate: g(["Independência", "Competitividade", "Lealdade à família"], ["Esquecer de cuidar de si", "Orgulho"], "Ganha qualquer jogo, responde à altura e se sacrifica pelos irmãos sem reclamar.", "Kate Sharma chega a Londres para ajudar a irmã a se casar e acaba no centro da segunda temporada."),
  benedict: g(["Criatividade", "Liberdade", "Curiosidade"], ["Fugir de compromissos", "Não saber o que quer"], "Prefere um ateliê a um baile, desenha todo mundo e procura o que faz se sentir viv{a}.", "Benedict é o segundo irmão Bridgerton, o artista da família, que não se encaixa nas regras da sociedade."),
  colin: g(["Gentileza", "Sociabilidade", "Curiosidade pelo mundo"], ["Demorar a perceber o que sente", "Buscar aprovação"], "Faz amizade com todo mundo, sonha com viagens e é a companhia mais gentil da festa.", "Colin é o terceiro irmão Bridgerton, viajante e melhor amigo de Penelope."),
  eloise: g(["Inteligência", "Coragem de questionar", "Sinceridade"], ["Falar sem filtro", "Teimosia"], "Lê tudo, discute ideias com qualquer um e não aceita que decidam a sua vida.", "Eloise é a irmã Bridgerton que quer mais do que um casamento e vive investigando quem é Lady Whistledown."),
  francesca: g(["Calma", "Sensibilidade", "Talento musical"], ["Guardar o que sente", "Se sentir fora do lugar no barulho"], "Prefere poucas pessoas e muito silêncio, toca piano para se encontrar e ama de um jeito tranquilo e profundo.", "Francesca é a sexta filha Bridgerton, a mais reservada da família."),
  gregory: g(["Energia", "Humor", "Espírito aventureiro"], ["Não parar quiet{a}", "Exagerar nas brincadeiras"], "Inventa uma brincadeira por minuto, provoca os irmãos e deixa qualquer casa mais viva.", "Gregory é o sétimo filho, o caçula dos meninos Bridgerton."),
  hyacinth: g(["Esperteza", "Sinceridade", "Língua afiada"], ["Falar sem pensar", "Curiosidade demais"], "Sabe tudo o que acontece na casa, faz as perguntas mais diretas e conquista com uma resposta rápida.", "Hyacinth é a caçula dos oito irmãos Bridgerton."),
  violet: g(["Carinho", "Sabedoria", "Paciência"], ["Esquecer de si", "Querer arrumar a vida de todos"], "Junta a família na mesa, dá o conselho certo na hora certa e lembra a todos que o amor vale a pena.", "Violet é a viscondessa viúva e mãe dos oito irmãos Bridgerton."),

  // Os Featherington
  penelope: g(["Observação", "Talento com as palavras", "Força escondida"], ["Guardar coisas demais", "Se subestimar"], "Fica num canto, percebe tudo e escreve como ninguém. Quando aparece, surpreende todo mundo.", "Penelope Featherington é a vizinha e amiga dos Bridgerton, com um grande segredo sobre a sociedade."),
  portia: g(["Estratégia", "Determinação", "Amor pela família"], ["Exagerar nos planos", "Passar do ponto para conseguir o que quer"], "Tem sempre um plano B, um plano C e um vestido chamativo para cada um deles.", "Portia é a mãe das irmãs Featherington, sempre tramando o futuro das filhas."),
  prudence: g(["Confiança", "Presença", "Saber o que quer"], ["Drama", "Competir com as irmãs"], "Faz questão de ser notad{a}, tem opinião sobre tudo e não aceita ficar em segundo plano.", "Prudence é a filha mais velha das Featherington."),
  philippa: g(["Sinceridade", "Humor espontâneo", "Lealdade"], ["Falar sem filtro", "Gafes"], "Diz a primeira coisa que vem à cabeça, ri das próprias gafes e alegra qualquer conversa.", "Philippa é a filha do meio das Featherington."),
  archibald: g(["Otimismo", "Charme", "Boas intenções"], ["Gostar demais de risco", "Esconder problemas"], "Confia que a sorte vai virar e enfrenta tudo com um sorriso, mesmo quando deveria se preocupar.", "Archibald é o Lorde Featherington da primeira temporada, pai de Prudence, Philippa e Penelope."),
  "jack-featherington": g(["Carisma", "Lábia", "Criatividade"], ["Prometer mais do que pode cumprir", "Fugir das consequências"], "Chega com um sorriso e uma história tão boa que todo mundo quer acreditar.", "Jack é o primo que herda o título Featherington na segunda temporada."),
  finch: g(["Gentileza", "Honestidade", "Simplicidade"], ["Ingenuidade", "Ser subestimad{a}"], "Não liga para pose, gosta das coisas como são e trata todo mundo com carinho.", "Albion Finch é o pretendente que conquista Philippa Featherington."),
  dankworth: g(["Calma", "Paciência", "Bom ouvinte"], ["Falar pouco demais", "Deixar os outros decidirem"], "Prefere ouvir a falar e é a pessoa mais tranquila de qualquer sala.", "Harry Dankworth é o marido de Prudence Featherington."),
  marina: g(["Coragem", "Determinação", "Instinto de sobrevivência"], ["Esconder segredos", "Confiar em pouca gente"], "Enfrenta o que a vida traz, toma decisões difíceis e encontra força onde ninguém imagina.", "Marina Thompson é a prima que chega à casa das Featherington na primeira temporada."),
  edwina: g(["Doçura", "Romantismo", "Força para recomeçar"], ["Idealizar as pessoas", "Demorar a ouvir a própria voz"], "Acredita no amor de verdade, trata todos com gentileza e aprende a se colocar em primeiro lugar.", "Edwina Sharma é a irmã caçula de Kate, o diamante da segunda temporada."),

  // A corte
  "queen-charlotte": g(["Autoridade", "Estilo", "Amor intenso"], ["Tédio fácil", "Querer controlar tudo"], "Decide o que está na moda, não aceita ser contrariad{a} e protege com unhas e dentes quem ama.", "Charlotte é a rainha que comanda a temporada social e protagoniza a série Rainha Charlotte."),
  "king-george": g(["Sensibilidade", "Curiosidade científica", "Amor profundo"], ["Sentir tudo com muita intensidade", "Se isolar"], "Olha para o céu, cuida das plantas e ama de um jeito que atravessa a vida inteira.", "George é o rei, marido de Charlotte, apaixonado por astronomia e botânica."),
  brimsley: g(["Eficiência", "Lealdade", "Discrição"], ["Engolir o que sente", "Perfeccionismo"], "Antecipa o que os outros precisam, mantém a postura em qualquer situação e esconde um coração romântico.", "Brimsley é o secretário fiel da Rainha Charlotte."),
  danbury: g(["Sabedoria", "Presença", "Comentários certeiros"], ["Se meter na vida de todos", "Exigência"], "Dá os melhores conselhos sem pedir licença e protege, do seu jeito exigente, quem escolheu apoiar.", "Lady Danbury é a dama mais respeitada (e temida) da alta sociedade, madrinha de muita gente."),

  // Os Mondrich
  "will-mondrich": g(["Força", "Lealdade", "Trabalho duro"], ["Desconfiar de mundos novos", "Carregar tudo sozinho"], "Protege a família acima de tudo e não esquece de onde veio.", "Will Mondrich é o boxeador e amigo de Simon, que abre um clube em Londres."),
  "alice-mondrich": g(["Simpatia", "Adaptação", "Bom humor"], ["Se cobrar demais", "Querer agradar a todos"], "Faz qualquer pessoa se sentir em casa e entra em qualquer salão de cabeça erguida.", "Alice é a esposa de Will Mondrich, que entra para a alta sociedade."),
  "nicholas-mondrich": g(["Curiosidade", "Aprendizado rápido", "Educação"], ["Ansiedade com tanta novidade", "Querer crescer depressa"], "Faz mil perguntas, aprende as regras novas rápido e leva o melhor de dois mundos.", "Nicholas é o filho de Will e Alice Mondrich."),

  // A temporada social
  cressida: g(["Ambição", "Elegância", "Resiliência"], ["Frieza com os outros", "Medo de errar"], "Sabe que a aparência abre portas, está sempre impecável e nunca sai de cena.", "Cressida Cowper é a rival das moças da temporada, presente desde a primeira temporada."),
  theo: g(["Idealismo", "Inteligência", "Senso de justiça"], ["Impaciência com quem pensa diferente", "Desprezo por títulos"], "Fala de política, defende ideias novas e acredita que as palavras podem mudar o mundo.", "Theo Sharpe trabalha numa gráfica e se aproxima de Eloise na segunda temporada."),
  "prince-friedrich": g(["Educação", "Gentileza", "Boas intenções"], ["Não entender o que o outro sente", "Formalidade demais"], "Trata todos com respeito, sabe se comportar em qualquer lugar e chega sempre com um presente.", "Friedrich é o príncipe prussiano que corteja Daphne na primeira temporada."),
  "lord-berbrooke": g(["Persistência", "Autoconfiança", "Energia"], ["Não saber ouvir um não", "Achar que sabe tudo"], "Insiste até o fim e tem certeza de tudo, mesmo quando deveria escutar mais.", "Nigel Berbrooke é um dos pretendentes insistentes de Daphne na primeira temporada."),
  siena: g(["Talento", "Amor-próprio", "Independência"], ["Desconfiar de promessas", "Fechar portas rápido demais"], "Sobe ao palco, brilha por conta própria e não aceita ser segredo de ninguém.", "Siena Rosso é a cantora de ópera envolvida com Anthony na primeira temporada."),
  "lady-tilley": g(["Liberdade", "Segurança", "Boa conversa"], ["Não gostar de compromissos", "Fugir do que é tradicional"], "Recebe gente interessante, faz as próprias regras e não deve explicação a ninguém.", "Lady Tilley Arnold é a viúva que se aproxima de Benedict na terceira temporada."),
  "lord-debling": g(["Honestidade", "Amor pela natureza", "Clareza"], ["Ficar longe por muito tempo", "Franqueza demais"], "Prefere uma expedição a um baile, fala com franqueza e sabe o que quer da vida.", "Lorde Debling é o naturalista que corteja Penelope na terceira temporada."),
  "michaela-stirling": g(["Ousadia", "Humor", "Liberdade"], ["Exagerar", "Não pensar nas consequências"], "Chega fazendo barulho, diz o que pensa e deixa tudo mais divertido.", "Michaela é prima de John Stirling e aparece no fim da terceira temporada."),
  "john-stirling": g(["Tranquilidade", "Carinho", "Respeito"], ["Falar pouco do que sente", "Evitar conflitos"], "Entende o silêncio de quem ama, gosta das coisas calmas e torna tudo mais leve.", "John Stirling é o conde escocês que se casa com Francesca na terceira temporada."),
  "marcus-anderson": g(["Charme", "Confiança", "Experiência de vida"], ["Esconder o passado", "Charme que disfarça a vulnerabilidade"], "Faz qualquer pessoa se sentir especial e mostra que nunca é tarde para recomeçar.", "Marcus Anderson é o irmão de Lady Danbury, que se aproxima de Violet na terceira temporada."),

  // A história de Sophie
  sophie: g(["Gentileza", "Força", "Esperança"], ["Se colocar sempre em último lugar", "Esconder quem é"], "Trabalha duro, ajuda todos sem chamar atenção e guarda um brilho que ninguém consegue apagar.", "Sophie Baek é a moça misteriosa do baile de máscaras que encanta Benedict na quarta temporada."),
  araminta: g(["Ambição", "Organização", "Firmeza"], ["Frieza", "Não perdoar quem atrapalha"], "Planeja cada passo, controla cada detalhe e não aceita nada abaixo do impecável.", "Araminta Gun é a madrasta de Sophie na quarta temporada."),
  rosamund: g(["Determinação", "Confiança", "Saber o que quer"], ["Vaidade", "Competitividade demais"], "Sabe quem é o melhor partido da noite e vai atrás sem hesitar.", "Rosamund é a filha mais velha de Araminta na quarta temporada."),
  posy: g(["Bondade", "Sinceridade", "Empatia"], ["Se sentir deixad{a} de lado", "Não se impor"], "Defende quem ninguém está defendendo e trata todos com carinho.", "Posy é a filha mais nova de Araminta, a irmã de coração mole, na quarta temporada."),
  "mrs-crabtree": g(["Acolhimento", "Praticidade", "Carinho"], ["Se preocupar demais com os outros", "Não descansar"], "Coloca a chaleira no fogo, faz todo mundo comer e transforma qualquer lugar num lar.", "A Sra. Crabtree cuida, com o marido, da casa de campo de Benedict."),
  "mr-crabtree": g(["Confiabilidade", "Habilidade manual", "Calma"], ["Falar pouco", "Guardar o cansaço para si"], "Resolve o problema com as próprias mãos enquanto os outros ainda estão discutindo.", "O Sr. Crabtree cuida, com a esposa, da casa de campo de Benedict."),

  // Os bastidores
  alfie: g(["Engenhosidade", "Generosidade", "Coragem"], ["Arriscar o próprio emprego pelos outros", "Agir sem pensar nas consequências"], "Dá um jeito em tudo e arranja o impossível para quem merece uma chance.", "Alfie é criado da casa Penwood e consegue vestido e carruagem para Sophie ir ao baile."),
  "footman-john": g(["Lealdade", "Discrição", "Coragem"], ["Se arriscar pelos outros", "Guardar segredos pesados"], "Cumpre o seu papel com cuidado e, quando alguém precisa, entra no plano sem pensar duas vezes.", "John é lacaio da casa Bridgerton e ajuda Eloise."),
  hazel: g(["Simplicidade", "Sinceridade", "Adaptação"], ["Estranhar tudo no começo", "Se sentir fora do lugar"], "Chega a lugares novos de olhos arregalados, aprende rápido e não perde o jeito verdadeiro.", "Hazel é a criada do interior que vai trabalhar com os Bridgerton."),
  irma: g(["Cuidado", "Proteção", "Firmeza"], ["Se preocupar demais", "Não conseguir mudar o que é injusto"], "Coloca um prato quente na mesa, protege quem ama e está sempre lá quando o mundo parece injusto.", "Irma Gibbons é a cozinheira da casa Penwood, que cuida de Sophie como uma mãe."),
  celia: g(["Dedicação", "Simpatia", "Bom humor"], ["Trabalhar sem parar", "Saber de coisas demais"], "Chega antes de alguém chamar, sabe de tudo o que acontece nos corredores e deixa a rotina mais leve.", "Celia é criada da casa Bridgerton."),
  varley: g(["Praticidade", "Sangue-frio", "Experiência"], ["Parecer fria", "Não demonstrar o que sente"], "Responde a qualquer crise com uma cara séria e uma solução pronta.", "A Sra. Varley é a governanta da casa Featherington."),
  "mrs-wilson": g(["Organização", "Cuidado", "Constância"], ["Não descansar", "Se preocupar demais"], "Sabe onde está cada coisa, conhece os gostos de cada um e mantém tudo funcionando.", "A Sra. Wilson é a governanta da casa Bridgerton."),
  humboldt: g(["Compostura", "Discrição", "Respeito às regras"], ["Rigidez", "Formalidade demais"], "Anuncia cada visita sem errar um nome e mantém a calma em qualquer situação.", "Humboldt é o mordomo da casa Bridgerton."),
  jeffries: g(["Lealdade", "Paciência", "Discrição"], ["Guardar segredos demais", "Resistir a mudanças"], "Cuida da casa com dedicação e guarda os assuntos da família como ninguém.", "Jeffries é o mordomo da casa de Simon, o Duque de Hastings."),
  "mrs-colson": g(["Firmeza", "Cuidado", "Organização"], ["Exigência", "Pouca paciência com bagunça"], "Faz a casa funcionar como um relógio e cuida de quem mora ali como se fosse da família.", "A Sra. Colson é a governanta da casa do Duque de Hastings."),
  rose: g(["Agilidade", "Cuidado", "Talento com penteados"], ["Pressa", "Esquecer de si"], "Deixa todo mundo pronto a tempo para o baile e acredita que todos merecem se sentir bonitos."),
};
