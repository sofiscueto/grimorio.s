/**
 * Guia dos testes da Onda 5 (mesmo formato de GUIA_TESTES, em testes.ts): pontos fortes, desafios, dia a dia e quem é o
 * personagem na história. Textos originais, em linguagem neutra.
 */

import type { TesteId } from "../testes";
import type { GuiaResultado } from "./testes";

type Onda5 = Extract<TesteId, "ursinhos" | "wandinha" | "cyberpunk">;

const g = (fortes: string[], desafios: string[], diaADia: string, historia: string): GuiaResultado => ({ fortes, desafios, diaADia, historia });

export const GUIA_ONDA5: Record<Onda5, Record<string, GuiaResultado>> = {
  ursinhos: {
    "ternura": g(["Escuta de verdade", "Acolhe sem julgar", "Coragem para falar de sentimentos"], ["Esquecer de cuidar de si", "Carregar a dor dos outros"], "É quem pergunta \"mas e você, como está?\" e espera a resposta.", "Ursinho que cuida dos sentimentos de todos e ajuda as pessoas a expressarem o que sentem."),
    "animada": g(["Otimismo", "Energia", "Levanta o astral do grupo"], ["Disfarçar quando está mal", "Cansar quem precisa de silêncio"], "Manda áudio animado logo cedo e inventa uma comemoração para qualquer coisa.", "Ursinha cheia de alegria, que espalha ânimo e torcida por onde passa."),
    "zangadinho": g(["Sinceridade", "Resolve na prática", "Coração bom escondido"], ["Mau humor contagiante", "Dificuldade de admitir carinho"], "Diz \"que preguiça\" e depois aparece com a ferramenta certa para consertar tudo.", "Ursinho rabugento e sincero, que reclama de tudo mas tem um coração enorme."),
    "soneca": g(["Calma", "Sabe descansar", "Não se estressa à toa"], ["Deixar para depois", "Perder a hora"], "Dorme em qualquer lugar e acorda de bom humor, desde que não seja cedo demais.", "Ursinho sonolento, que ajuda todos a terem bons sonhos."),
    "amorosa": g(["Carinho sem medo", "Faz as pessoas se sentirem amadas", "Romantismo"], ["Idealizar demais", "Sofrer muito com desencontros"], "Lembra do aniversário de namoro dos amigos e manda coração em toda mensagem.", "Ursinha que espalha amor e ajuda as pessoas a se gostarem mais."),
    "boa-sorte": g(["Otimismo", "Coragem de tentar", "Leveza com erros"], ["Contar demais com a sorte", "Pular o planejamento"], "Joga na brincadeira do sorteio, acha a moeda no chão e ainda divide o prêmio.", "Ursinho do trevo de quatro folhas, que traz sorte para quem precisa."),
    "desejos": g(["Imaginação", "Esperança", "Incentiva os outros"], ["Viver mais no amanhã do que no hoje", "Frustração quando o sonho demora"], "Tem quadro de metas, faz pedido para a estrela cadente e lembra os amigos dos sonhos deles.", "Ursinha da estrela, que ajuda os desejos a se realizarem."),
    "aniversario": g(["Organização", "Atenção às datas", "Faz os outros se sentirem lembrados"], ["Se magoar quando esquecem de você", "Querer tudo perfeito"], "Tem os aniversários de todo mundo no calendário e chega com o bolo.", "Ursinho do bolo, que garante que todo aniversário seja lembrado."),
    "melhor-amigo": g(["Lealdade", "Inclui todo mundo", "Fácil de conversar"], ["Dificuldade de dizer não", "Se dividir demais"], "Está em todos os grupos e sempre lembra de chamar quem ficou de fora.", "Primo que é sinônimo de amizade e companheirismo."),
    "campeao": g(["Disciplina", "Garra", "Espírito de equipe"], ["Levar o jogo a sério demais", "Ficar mal com derrotas"], "Transforma qualquer brincadeira em campeonato e conhece as regras de todos os esportes.", "Ursinho do troféu, esportista e incentivador do time."),
    "raio-de-sol": g(["Bom humor", "Criatividade", "Alivia o clima"], ["Não levar nada a sério", "Fugir de conversas difíceis"], "Faz piada até no velório do peixinho e, de algum jeito, todo mundo acaba rindo.", "Ursinho do sol sorridente, que traz diversão e brincadeira."),
    "compartilha": g(["Generosidade", "Senso de justiça", "Cuida dos outros"], ["Ficar sem nada para si", "Se magoar com egoísmo"], "Leva doce para a turma toda e sempre tem um carregador para emprestar.", "Ursinha dos pirulitos, que ensina que dividir é cuidar."),
    "harmonia": g(["Mediação", "Sensibilidade artística", "Aceita as diferenças"], ["Evitar conflitos necessários", "Sofrer com brigas"], "Monta a playlist da viagem e acalma a discussão antes que ela cresça.", "Ursinha das notas musicais, que celebra as diferenças e a convivência."),
    "fiel": g(["Confiabilidade", "Liderança cuidadosa", "Proteção"], ["Assumir responsabilidade demais", "Dificuldade de pedir ajuda"], "É quem confere se todo mundo chegou em casa e guarda a chave reserva dos amigos.", "Uma das primeiras ursinhas, que cuida dos pequenos e guia o grupo com o coração."),
    "vovo": g(["Sabedoria", "Paciência", "Acolhimento"], ["Ser um pouco antiquad{a}", "Preocupar-se demais com os outros"], "Faz bolo para receber visita e sempre tem um conselho na manga.", "A avó da turma, sábia e acolhedora, sempre com uma história para contar."),
    "coracao-gelado": g(["Determinação", "Planejamento", "Não desiste"], ["Desconfiar de demonstrações de afeto", "Planos complicados demais"], "Tem um plano B, C e D e não chora em filme (ou diz que não chora).", "O vilão que quer acabar com os sentimentos do mundo e vive inventando planos contra os ursinhos."),
  },
  wandinha: {
    "wandinha": g(["Inteligência afiada", "Independência", "Lealdade discreta"], ["Frieza aparente", "Dificuldade de pedir ajuda"], "Responde com ironia, escreve à noite e descobre o mistério antes da polícia.", "A filha mais velha da Família Addams, que vai para a Escola Nevermore e investiga mistérios por conta própria."),
    "enid": g(["Carinho", "Alegria", "Lealdade"], ["Insegurança", "Precisar de aprovação"], "Manda mensagem com mil emojis, decora tudo e defende os amigos com unhas e dentes.", "Colega de quarto da Wandinha em Nevermore, alegre e colorida, que aprende a confiar no próprio poder."),
    "xavier": g(["Criatividade", "Sensibilidade", "Lealdade"], ["Guardar demais", "Ficar na defensiva"], "Some no ateliê por horas e aparece com algo incrível.", "Aluno de Nevermore que desenha o que vê de um jeito especial."),
    "tyler": g(["Charme", "Adaptação", "Sabe ouvir"], ["Esconder quem é", "Lado sombrio"], "Puxa conversa no café, é simpátic{a} com todo mundo e quase ninguém sabe o que pensa de verdade.", "Filho do xerife da cidade, simpático com a Wandinha, mas com um segredo perigoso."),
    "bianca": g(["Liderança", "Persuasão", "Foco"], ["Competir até com amigos", "Dificuldade de mostrar fragilidade"], "Lidera o grupo, ganha a eleição da turma e ainda está impecável.", "Aluna popular de Nevermore, competitiva e persuasiva, rival e depois aliada da Wandinha."),
    "eugene": g(["Lealdade", "Coragem discreta", "Paixão pelos seus interesses"], ["Ser subestimad{a}", "Se arriscar demais pelos outros"], "Cuida das suas plantas (ou abelhas) e topa qualquer investigação dos amigos.", "Aluno de Nevermore que cuida de abelhas e vira o maior parceiro de investigação da Wandinha."),
    "ajax": g(["Tranquilidade", "Bom humor", "Gentileza"], ["Distração", "Fugir de responsabilidade"], "Esquece o horário, aparece com um gorro e deixa todo mundo de bom humor.", "Aluno de Nevermore, de gorro sempre, tranquilo e apaixonado pela Enid."),
    "morticia": g(["Elegância", "Calma", "Amor profundo"], ["Parecer distante", "Expectativas altas"], "Resolve uma crise sem levantar a voz e ainda está impecável.", "Mãe da Wandinha, elegante e serena, ex-aluna de Nevermore."),
    "gomez": g(["Paixão", "Entusiasmo", "Dedicação à família"], ["Exagero", "Impulsividade"], "Declara amor em público, dança no meio da sala e chora no final do filme.", "Pai da Wandinha, apaixonado pela Mortícia e pela família."),
    "feioso": g(["Coragem", "Diversão", "Criatividade"], ["Bagunça", "Impaciência"], "Monta armadilha para o irmão, testa os limites e se diverte com o caos.", "Irmão mais novo da Wandinha, travesso e fã de explosões."),
    "tropeco": g(["Lealdade", "Presença", "Sensibilidade escondida"], ["Ser mal interpretad{a}", "Guardar o que sente"], "Responde com um olhar, toca piano no fim do dia e sempre chega na hora certa.", "O mordomo da Família Addams, silencioso e fiel, que toca piano."),
    "maozinha": g(["Agilidade", "Lealdade", "Resolve na prática"], ["Se meter onde não chamam", "Fazer tudo sozinh{a}"], "Busca o que falta, conserta o que quebrou e é o parceiro de toda aventura.", "A mão da Família Addams, que acompanha a Wandinha em Nevermore."),
    "tio-chico": g(["Espontaneidade", "Bom humor", "Coragem"], ["Imprevisibilidade", "Se meter em encrenca"], "Aparece sem avisar, conta uma história absurda e propõe uma viagem para amanhã.", "Tio da Wandinha, excêntrico e aventureiro, que vive cheio de histórias."),
    "weems": g(["Liderança", "Diplomacia", "Visão do todo"], ["Querer controlar demais", "Rigidez"], "Coordena o evento, apaga o incêndio e ainda faz o discurso.", "Diretora de Nevermore, estratégica e protetora da escola."),
    "thornhill": g(["Paciência", "Planejamento", "Cuida das coisas com carinho"], ["Esconder intenções", "Fazer tudo pelo próprio objetivo"], "Cuida das plantas com calma e é sempre gentil, mas tem uma agenda própria.", "Professora de Nevermore e responsável pela estufa, com uma gentileza que esconde segredos."),
    "agnes": g(["Observação", "Discrição", "Dedicação"], ["Admirar demais", "Invadir o espaço dos outros"], "Sabe da vida de todo mundo e só conta quando é a hora.", "Aluna de Nevermore que consegue ficar invisível e é fã da Wandinha."),
  },
  cyberpunk: {
    "v": g(["Adaptação", "Determinação", "Independência"], ["Arriscar demais", "Carregar o peso sozinh{a}"], "Aceita o trabalho difícil, resolve do seu jeito e ainda tem tempo para os amigos.", "Mercenário ou mercenária de Night City, protagonista de Cyberpunk 2077."),
    "johnny": g(["Coragem", "Carisma", "Convicção"], ["Impulsividade", "Ego grande"], "Discute com o chefe, toca alto e não pede desculpa.", "Roqueiro lendário e rebelde contra as corporações, em Cyberpunk 2077."),
    "judy": g(["Talento técnico", "Empatia", "Idealismo"], ["Se decepcionar fácil", "Carregar o mundo nas costas"], "Monta e conserta tudo e acolhe quem chega perdido.", "Técnica de braindance em Cyberpunk 2077, idealista e protetora dos amigos."),
    "panam": g(["Lealdade", "Coragem", "Senso de família"], ["Pavio curto", "Teimosia"], "Briga primeiro, pensa depois e nunca abandona um amigo.", "Nômade do deserto em Cyberpunk 2077, leal ao clã e de pavio curto."),
    "river": g(["Integridade", "Senso de justiça", "Cuidado com a família"], ["Rigidez", "Se culpar demais"], "Ajuda os vizinhos, cuida da família e não aceita injustiça.", "Policial honesto em Cyberpunk 2077, dedicado à família."),
    "kerry": g(["Criatividade", "Carisma", "Sensibilidade"], ["Inseguranças", "Drama"], "Compõe às três da manhã e faz um show até na cozinha.", "Astro do rock em crise em Cyberpunk 2077, ex-integrante da banda do Johnny."),
    "jackie": g(["Lealdade", "Alegria", "Generosidade"], ["Sonhar alto demais", "Correr riscos"], "Paga a rodada, abraça forte e conta os planos de virar lenda.", "Parceiro de V em Cyberpunk 2077, alegre e leal, que sonha em virar lenda."),
    "takemura": g(["Disciplina", "Lealdade", "Honra"], ["Rigidez", "Dificuldade de mudar de ideia"], "Chega antes da hora, cumpre o combinado e não aceita atalho.", "Guarda-costas disciplinado em Cyberpunk 2077, guiado pela honra."),
    "rogue": g(["Visão de negócio", "Pragmatismo", "Experiência"], ["Frieza", "Desconfiança"], "Conhece todo mundo, cobra todo favor e sempre tem uma saída.", "A mais poderosa intermediária de Night City em Cyberpunk 2077."),
    "alt": g(["Inteligência", "Visão", "Independência"], ["Distância emocional", "Difícil de entender"], "Resolve o problema impossível e some antes de explicar como.", "Hacker genial de Cyberpunk 2077 que deixou o corpo para viver na rede."),
    "david": g(["Determinação", "Coragem", "Lealdade"], ["Impulsividade", "Ir longe demais"], "Aceita o desafio antes de terminar de ouvir e não abandona ninguém.", "Protagonista de Cyberpunk: Edgerunners, um garoto que entra no mundo dos mercenários."),
    "lucy": g(["Força silenciosa", "Imaginação", "Lealdade"], ["Fechar-se", "Carregar segredos"], "Some para ver o céu e só conta o que sente para quem confia.", "Hacker de Cyberpunk: Edgerunners que sonha em ir para a lua."),
    "rebecca": g(["Coragem", "Energia", "Lealdade"], ["Impulsividade", "Pavio curto"], "Fala alto, ri alto e chega na festa dançando.", "Integrante da equipe de Cyberpunk: Edgerunners, pequena, explosiva e leal."),
    "maine": g(["Liderança", "Proteção", "Coragem"], ["Carregar peso demais", "Esconder o cansaço"], "Organiza o grupo, divide o trabalho e garante que todo mundo volte.", "Líder da equipe de mercenários em Cyberpunk: Edgerunners."),
    "kiwi": g(["Experiência", "Autoproteção", "Habilidade"], ["Desconfiança", "Frieza"], "Ensina o truque mas guarda o melhor para si.", "Hacker experiente e desconfiada de Cyberpunk: Edgerunners."),
    "pilar": g(["Humor", "Energia", "Descontrai o grupo"], ["Não levar nada a sério", "Exagero"], "Faz piada no pior momento e, de algum jeito, alivia o clima.", "Irmão da Rebecca em Cyberpunk: Edgerunners, piadista e exagerado."),
    "dorio": g(["Força", "Cuidado", "Calma"], ["Guardar preocupações", "Colocar-se por último"], "Faz o jantar da turma e ainda segura a porta na hora da confusão.", "Parceira do Maine em Cyberpunk: Edgerunners, forte e protetora."),
    "falco": g(["Confiabilidade", "Calma", "Habilidade"], ["Falar pouco do que sente", "Ficar em segundo plano"], "Leva todo mundo para casa e nunca perde a calma no trânsito.", "Motorista da equipe em Cyberpunk: Edgerunners, calmo e confiável."),
    "adam-smasher": g(["Força", "Determinação", "Sem medo"], ["Frieza total", "Falta de empatia"], "Resolve tudo do jeito mais direto possível e não volta atrás.", "Vilão de Cyberpunk, um mercenário quase totalmente máquina."),
    "weak": g(["Experiência", "Humildade aprendida", "Resistência"], ["Viver do passado", "Desconfiar da própria força"], "Conta histórias de quando era o melhor e, aos poucos, volta a treinar.", "Protagonista da 2ª temporada de Cyberpunk: Edgerunners. Um ex-campeão que perdeu a fama (antes chamado King)."),
    "d": g(["Mistério", "Observação", "Autocontrole"], ["Distância", "Difícil de conhecer"], "Aparece na hora certa, fala o necessário e some.", "Protagonista da 2ª temporada de Cyberpunk: Edgerunners. Uma figura misteriosa."),
    "roman": g(["Profissionalismo", "Atenção", "Calma sob pressão"], ["Desconfiança", "Frieza"], "Lê o contrato inteiro, chega preparad{a} e cobra o combinado.", "Protagonista da 2ª temporada de Cyberpunk: Edgerunners. Um mercenário."),
    "talia": g(["Coragem", "Curiosidade", "Autenticidade"], ["Ingenuidade com o mundo novo", "Impulsividade"], "Larga o emprego estável por um sonho e não se arrepende.", "Protagonista da 2ª temporada de Cyberpunk: Edgerunners. Moça vinda das torres corporativas que escolheu o cromo."),
  },
};
