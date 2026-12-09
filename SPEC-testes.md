# SPEC – Novos testes do Grimório

## 1. Como encaixar no que já existe (seguir os padrões do repo)
- **Rota nova `/testes`** em `app/(site)/testes/`: uma página com a grade de todos os testes e `/testes/[id]` para cada teste. No `Header.tsx`, adicionar um 4º mundo, "Testes", no array `WORLDS`. Os 18 testes não entram um por um no menu.
- **Dados** em `frontend/src/lib/testes/<id>.ts`, um arquivo por teste, no mesmo estilo de `lib/hogwarts.ts` (`Question`/`Option`, perguntas sorteadas e opções embaralhadas) e de `lib/semideuses.ts` (frases em 1ª pessoa com escala e `genderize` para "amado(a)").
- **Componentes genéricos** em `components/testes/`: `TesteApp` (escolhe a pessoa com o `PeoplePicker`, como no `MeioApp`), `TesteRunner` (baseado no `CeremonyRunner`), `TesteResultado` e `TesteTurma` (todo mundo lado a lado, como o `HogwartsTurma`).
- **Backend**: nenhuma tabela nova. Usar a `quiz_results` que já existe e acrescentar os ids em `QUIZZES` (`backend/src/schemas/quiz.schema.ts`) com um schema genérico:
  `{ result: string, second?: string, scores: Record<string, number 0–100>, extra?: Record<string,string> }`.
  Atenção: a coluna `quiz` aceita só 30 caracteres, então os ids precisam ser curtos (ex.: `narnia`, `avatar`, `mbti`).
- **Regras do projeto**: ler o `frontend/AGENTS.md`, porque o Next 16 tem mudanças. As frases devem ser originais (como já diz o comentário do `hogwarts.ts`). Sem logos ou imagens oficiais. Rodapé "Projeto de fã…" igual ao do README.

## 2. Formatos de pontuação
**A) `categorias`**: igual ao `computeHouse`. Cada opção soma peso para uma ou mais categorias. Cada categoria precisa aparecer o mesmo número de vezes. Empate: vence a mais forte nas últimas 3 respostas. A % de cada categoria é a parte dela no total de pontos.
**B) `pares`** (Linguagem do amor): 2 opções de categorias diferentes, e cada par aparece o mesmo número de vezes.
**C) `escala`** (MBTI, Eneagrama): frase em 1ª pessoa com uma escala de 5 pontos, como no Meio-Sangue. Itens invertidos têm o sinal trocado.

## 3. Os testes
Linguagem do amor e MBTI já têm perguntas prontas. Para os outros 16, escrever perguntas originais a partir das categorias desta tabela.

| # | Teste | Formato | Categorias (resultado) | Perguntas × opções |
|---|---|---|---|---|
| 1 | Tinker Bell – qual seu talento de fada | categorias | Artesã (Tinker Bell), Água (Silvermist), Luz (Iridessa), Jardim (Rosetta), Animais (Fawn), Voo veloz (Vidia), Gelo (Periwinkle), Guardiã do pó mágico | 12 × 4 (cada uma 6×) |
| 2 | Jogos Vorazes – qual seu distrito | categorias | 1 Luxo, 2 Pedreiras/Pacificadores, 3 Tecnologia, 4 Pesca, 5 Energia, 6 Transporte, 7 Madeira, 8 Tecidos, 9 Grãos, 10 Pecuária, 11 Agricultura, 12 Carvão | 12 × 4 (cada um 4×) |
| 3 | Divergente – qual sua facção | categorias | Abnegação, Amizade, Audácia, Franqueza, Erudição. **Regra extra:** se 1º e 2º lugares tiverem diferença ≤ 1 ponto → resultado "Divergente" (mostrar as duas facções) | 15 × 5 |
| 4 | Linguagem do amor | pares | Afeto físico, Tempo juntos, Conexão emocional, Comunicação afetuosa, Presentes, Ações, Crescimento e apoio, Estímulo intelectual | 56 × 2 — **perguntas prontas** em `frontend/src/lib/testes/amor.ts` (não reescrever; usar `montarPerguntasAmor` e `calcularAmor`) |
| 5 | MBTI – seu tipo de personalidade | escala | 4 eixos: E/I, S/N, T/F, J/P → código de 4 letras (16 tipos) + % de cada eixo. Descrições dos 16 tipos escritas por nós | 40 frases — **prontas** em `frontend/src/lib/testes/mbti.ts` (não reescrever; usar `montarPerguntasMbti` e `calcularMbti`) |
| 6 | My Little Pony – seu Elemento da Harmonia | categorias | Honestidade (Applejack), Bondade (Fluttershy), Riso (Pinkie Pie), Generosidade (Rarity), Lealdade (Rainbow Dash), Magia (Twilight Sparkle) | 12 × 6 |
| 7 | Caçadores de Sombras – o que você seria | categorias | Caçador(a) de Sombras (Nephilim), Feiticeiro(a), Lobisomem, Vampiro, Fada (Corte Seelie) | 12 × 5 |
| 8 | Crepúsculo – qual seu clã | categorias | Família Cullen, Volturi, Matilha Quileute, Nômades | 12 × 4 |
| 9 | Senhor dos Anéis – qual seu povo | categorias | Elfo, Hobbit, Anão, Humano, Mago (Istari) | 12 × 5 |
| 10 | Descendentes – quem você seria | categorias | Mal, Evie, Jay, Carlos, Ben, Audrey. Mostrar também o lado: Ilha dos Perdidos (Mal, Evie, Jay, Carlos) ou Auradon (Ben, Audrey) | 12 × 6 |
| 11 | Monster High – qual ghoul você seria | categorias | Frankie Stein, Draculaura, Clawdeen Wolf, Cleo de Nile, Lagoona Blue, Ghoulia Yelps | 12 × 6 |
| 12 | Divertida Mente – qual emoção te comanda | categorias | Alegria, Tristeza, Raiva, Medo, Nojinho, Ansiedade, Inveja, Tédio, Vergonha | 18 × 4 (cada uma 8×) |
| 13 | Avatar – qual elemento você dobraria | categorias | Água, Terra, Fogo, Ar. **Regra extra:** se os 4 elementos ficarem com diferença ≤ 1 ponto → "Avatar" | 12 × 4 |
| 14 | Pokémon – qual seu tipo | categorias | Os 18 tipos (Normal, Fogo, Água, Planta, Elétrico, Gelo, Lutador, Venenoso, Terrestre, Voador, Psíquico, Inseto, Pedra, Fantasma, Dragão, Sombrio, Aço, Fada) | 18 × 4 (cada tipo 4×) |
| 15 | Winx Club – qual fada você seria | categorias | Bloom (Chama do Dragão), Stella (Sol e Lua), Flora (Natureza), Musa (Música), Tecna (Tecnologia), Aisha (Ondas/Morphix) | 12 × 6 |
| 16 | Eneagrama | escala | 1 Perfeccionista, 2 Ajudante, 3 Realizador, 4 Individualista, 5 Investigador, 6 Leal, 7 Entusiasta, 8 Desafiador, 9 Pacificador. Resultado = maior média; mostrar o 2º como "asa provável" se for vizinho (ex.: 4 → 3 ou 5) | 45 afirmações (5 por tipo) |
| 17 | Quatro temperamentos | categorias | Sanguíneo, Colérico, Melancólico, Fleumático | 20 × 4 |
| 18 | Nárnia – qual irmão Pevensie | categorias | Pedro (líder, protetor), Susana (sensata, prática), Edmundo (observador, leal depois de aprender), Lúcia (curiosa, destemida, fé) | 12 × 4 |

## 4. Ordem de entrega
1. Schema genérico no backend + rota `/testes` + componentes genéricos.
2. Testes: Nárnia e Avatar (para validar o formato A), Linguagem do amor (B) e MBTI (C).
3. Os outros testes, de 3 em 3, para eu revisar as perguntas.
