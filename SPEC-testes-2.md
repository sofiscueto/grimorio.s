# SPEC 2 – Novos testes do Grimório (em ondas)

Seguir os padrões que já existem (lib/testes/<id>.ts, TesteRunner, quiz_results, ids curtos ≤ 30 caracteres). Perguntas originais, sobre jeito de ser (quem não conhece o universo também consegue responder). Sem logos, sem desenhos oficiais de personagens. Resultados sem imagem usam cor + emoji até a imagem chegar.

## Catálogo: grupos novos
- **Universos** (já existe)
- **Personalidade** (já existe)
- **Esportes** (novo)
- **Emoções e relações** (novo)
- **Estética** (novo)
- **Místico** (novo)

## Formatos
- **categorias**: igual Nárnia (cada resposta +1; resultados aparecem o mesmo número de vezes).
- **escala**: igual MBTI (frases + 5 pontos), mostra % de cada item.
- **eixos**: 2 eixos com resultado combinado (como as letras do MBTI).

## Regras gerais
- Testes de **Emoções e relações**: aviso fixo "Teste só para diversão, não é diagnóstico." Resultados escritos com carinho, sem rótulos pesados.
- Futebol e basquete: no resultado, uma frase leve tipo "Seu jeito combina com X, mas pode continuar torcendo pro seu time!".
- Não repetir: Senhor dos Anéis = Terra-média (já existe). Constelação entra como parte extra do Astros, não como teste novo.

---

## Onda 1
| id | Teste | Grupo | Formato | Resultados |
|---|---|---|---|---|
| stranger | Stranger Things | Universos | categorias | Onze, Mike, Dustin, Lucas, Will, Max, Steve, Nancy, Robin, Eddie |
| tvd | The Vampire Diaries | Universos | categorias | Elena, Stefan, Damon, Caroline, Bonnie, Katherine, Alaric, Matt |
| originals | The Originals | Universos | categorias | Klaus, Elijah, Rebekah, Kol, Hayley, Marcel, Davina, Freya |
| bridgerton | Bridgerton | Universos | categorias | Daphne, Anthony, Kate, Benedict, Colin, Eloise, Penelope, Lady Danbury |
| disney | Princesas Disney | Universos | categorias | Branca de Neve, Cinderela, Aurora, Ariel, Bela, Jasmine, Pocahontas, Mulan, Tiana, Rapunzel, Merida, Moana |
| sanrio | Sanrio | Universos | categorias | Hello Kitty, My Melody, Kuromi, Cinnamoroll, Pompompurin, Keroppi, Pochacco, Badtz-Maru |
| fnaf | FNAF | Universos | categorias | Freddy, Bonnie, Chica, Foxy, Golden Freddy, Springtrap, Marionete, Circus Baby |
| alinhamento | Alinhamento moral | Personalidade | eixos | Leal / Neutro / Caótico × Bom / Neutro / Mau = 9 resultados (Leal e Bom … Caótico e Mau) |
| estetica | Qual sua estética | Estética | categorias | Dark Academia, Light Academia, Coquette, Cottagecore, Grunge, Y2K, Clean Girl, Fairycore, Old Money, Alt |
| tarot | Carta do Tarot | Místico | categorias | Os 22 Arcanos Maiores (O Louco … O Mundo) |

## Onda 1 — cálculos pela data de nascimento (não são testes de perguntas)
Usam os dados de nascimento que as pessoas do caderno já têm no Astros. Ficam no grupo **Místico**, aparecem no perfil de cada pessoa e na turma (todo mundo lado a lado). Textos de significado escritos por nós.

| id | Nome | Como calcular | Resultado |
|---|---|---|---|
| arcano | Arcano de nascimento | Somar todos os dígitos da data (dd/mm/aaaa) e reduzir somando os dígitos até dar entre 1 e 22 (22 = O Louco). | 1 dos 22 Arcanos Maiores. Usa as mesmas imagens do teste do Tarot. |
| numerologia | Numerologia | **Caminho de vida:** reduzir dia, mês e ano separadamente e depois somar e reduzir até 1–9, mantendo 11, 22 e 33 (números mestres). **Expressão:** letras do nome completo pela tabela pitagórica (A, J, S = 1 … I, R = 9), somar e reduzir. **Alma:** só as vogais. **Personalidade:** só as consoantes. | 4 números com significado. Pedir "nome completo de nascimento" (campo opcional novo na pessoa); sem ele, mostrar só o Caminho de vida. |
| chines | Astrologia chinesa | Animal pelo ano lunar: usar a data do Ano Novo Chinês de cada ano (quem nasceu antes dela é do ano anterior). Elemento pelo último dígito do ano lunar: 0–1 Metal, 2–3 Água, 4–5 Madeira, 6–7 Fogo, 8–9 Terra. | Animal + elemento (ex.: Cavalo de Fogo). 12 animais: Rato, Boi, Tigre, Coelho, Dragão, Serpente, Cavalo, Cabra, Macaco, Galo, Cão, Porco. |
| horas | Horas e datas iguais | Página de consulta: a pessoa digita ou escolhe uma hora (11:11, 22:22, 12:21, 00:00…) ou uma data repetida (11/11, 12/12…) e vê o significado. Destacar no perfil se a data de nascimento tiver números repetidos ou espelhados. | Lista com as horas iguais (00:00 a 23:23), as espelhadas (01:10, 12:21…) e as datas iguais, cada uma com uma frase curta. |

Obs.: o teste **tarot** (perguntas, "qual carta combina com você") continua na Onda 1. O **arcano** é diferente: sai da data de nascimento. Os dois usam as mesmas 22 imagens.

## Onda 2
| id | Teste | Grupo | Formato | Resultados |
|---|---|---|---|---|
| scream | Pânico (Scream) | Universos | categorias | Sidney, Gale, Dewey, Randy, Tara, Sam, Chad, Mindy |
| barbie | Barbie | Universos | categorias | Barbie Estereotipada, Barbie Presidente, Barbie Estranha, Ken, Allan, Gloria |
| mitologia | Criatura mitológica | Universos | categorias | Fênix, Dragão, Grifo, Pégaso, Sereia, Unicórnio, Minotauro, Esfinge, Kitsune, Hidra |
| nordica | Mitologia nórdica (patrono) | Universos | categorias | Odin, Thor, Loki, Freya, Frigg, Tyr, Baldr, Heimdall, Hel, Skadi |
| bigfive | Big Five | Personalidade | escala | Abertura, Conscienciosidade, Extroversão, Amabilidade, Neuroticismo (mostrar os 5 em %) |
| disc | DISC | Personalidade | eixos | Dominância, Influência, Estabilidade, Conformidade |
| arquetipos | Arquétipos de Jung | Personalidade | categorias | Inocente, Pessoa Comum, Herói, Cuidador, Explorador, Rebelde, Amante, Criador, Bobo da Corte, Sábio, Mago, Governante |
| inteligencias | Inteligências múltiplas | Personalidade | escala | Linguística, Lógico-matemática, Espacial, Musical, Corporal, Interpessoal, Intrapessoal, Naturalista |
| virtudes | Sua maior virtude | Personalidade | categorias | Prudência, Justiça, Coragem, Temperança, Fé, Esperança, Bondade |
| pecados | Sete pecados capitais | Personalidade | categorias | Orgulho, Avareza, Luxúria, Ira, Gula, Inveja, Preguiça (tom leve e divertido) |
| futebol | Time de futebol | Esportes | categorias | Flamengo, Corinthians, Palmeiras, São Paulo, Santos, Vasco, Grêmio, Internacional, Cruzeiro, Atlético-MG |
| basquete | Time da NBA | Esportes | categorias | Lakers, Celtics, Bulls, Warriors, Heat, Knicks, Spurs, Mavericks |

## Onda 3
| id | Teste | Grupo | Formato | Resultados |
|---|---|---|---|---|
| apego | Estilo de apego | Emoções e relações | escala | Seguro, Ansioso, Evitativo, Desorganizado |
| defesa | Mecanismos de defesa | Emoções e relações | categorias | Humor, Racionalização, Negação, Projeção, Sublimação, Deslocamento, Evitação, Intelectualização |
| sombra | Sombra psicológica | Emoções e relações | categorias | O Crítico, O Controlador, O Carente, O Orgulhoso, O Medroso, O Rebelde |
| comunicacao | Estilo de comunicação | Emoções e relações | categorias | Assertivo, Passivo, Agressivo, Passivo-agressivo |
| conflito | Estilo de conflito | Emoções e relações | categorias | Competir, Colaborar, Meio-termo, Evitar, Acomodar |
| necessidades | Necessidades emocionais | Emoções e relações | categorias | Segurança, Reconhecimento, Liberdade, Conexão, Propósito, Diversão, Afeto, Autonomia |
| papel | Papel no grupo de amigos | Emoções e relações | categorias | O Líder, O Conselheiro, O Palhaço, O Cuidador, O Organizador, O Aventureiro, O Ouvinte, O Caos |
| flags | Red flag e green flag | Emoções e relações | categorias (2 resultados) | Mostrar 1 red flag e 1 green flag, de listas de 8 cada |
| trope | Trope romântico | Emoções e relações | categorias | Enemies to lovers, Friends to lovers, Grumpy x Sunshine, Slow burn, Fake dating, Second chance, Amor proibido, Amor à primeira vista |
| romance | Dinâmica no romance | Emoções e relações | categorias | Golden retriever, Gato preto, Protetor, Sonhador, Brincalhão, Intenso |
| almagemea | Alma gêmea fictícia | Emoções e relações | categorias | 10 personagens dos universos do site (ex.: Damon, Stefan, Klaus, Edward, Jacob, Percy, Steve, Anthony Bridgerton, Colin, Eddie) |
| estacao | Estação do ano | Estética | categorias | Primavera, Verão, Outono, Inverno |
| flor | Flor | Estética | categorias | Rosa, Girassol, Lírio, Lavanda, Orquídea, Margarida, Tulipa, Lótus |
| pedra | Pedra preciosa | Estética | categorias | Ametista, Rubi, Esmeralda, Safira, Quartzo rosa, Ônix, Citrino, Opala |
| cor | Cor da sua essência | Estética | categorias | Vermelho, Laranja, Amarelo, Verde, Azul, Roxo, Rosa, Preto |
| perfume | Seu perfume | Estética | categorias | Floral, Cítrico, Amadeirado, Âmbar, Gourmand, Aquático |
| criatura | Criatura sobrenatural | Místico | categorias | Vampiro, Lobisomem, Bruxa, Fantasma, Fada, Sereia, Demônio, Anjo |
| poder | Poder mágico | Místico | categorias | Telepatia, Teletransporte, Controle do tempo, Cura, Invisibilidade, Controle dos elementos, Ilusão, Premonição |
| elemento | Elemento espiritual | Místico | categorias | Fogo, Água, Terra, Ar, Éter |
| maldicao | Maldição ou bênção | Místico | categorias (2 resultados) | 1 maldição e 1 bênção, de listas de 8 cada |

## Por último
| id | Teste | Grupo | Formato | Observação |
|---|---|---|---|---|
| cognitivo | MBTI cognitivo | Personalidade | escala | Medir as 8 funções (Ni, Ne, Si, Se, Ti, Te, Fi, Fe) e mostrar a ordem; o tipo sai da combinação. Fazer depois de todos os outros. |

## Ordem
Uma onda por vez. Em cada onda: criar os testes, mostrar para revisão e só depois passar para a próxima. Listar no fim as imagens que cada teste precisa (capa e medalhões), como antes.
