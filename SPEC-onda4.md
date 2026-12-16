# Onda 4 – Harry Potter: personagens e famílias

Dois testes novos dentro de /hogwarts (a área que já existe):

| id | Nome | Rota | Formato | Resultados |
|---|---|---|---|---|
| hp-personagem | Qual personagem de Harry Potter você seria? | /hogwarts/personagem | perfil (ver abaixo) | 306 personagens |
| hp-familia | Qual família bruxa você seria? | /hogwarts/familia | perfil (ver abaixo) | 40 famílias |

## Formato "perfil" (novo)

Com tantos resultados, o formato categorias não funciona (cada resultado teria de aparecer o mesmo número de vezes). Use um formato de perfil:
- Defina 8 traços (ex.: coragem, lealdade, inteligência, ambição, humor, gentileza, rebeldia, mistério), nota 0–10 cada.
- Cada personagem e cada família tem um vetor com as 8 notas.
- Cada resposta soma pontos em 1 ou 2 traços. No fim, normalize e escolha o resultado mais próximo (distância euclidiana ou cosseno). Mostre o 1º e os 2 seguintes como "também combina com".
- 24 perguntas originais, sobre jeito de ser (sem perguntas tipo "qual seu feitiço favorito" que entreguem o resultado).
- Os vetores são uma estimativa de fã, sem precisar ser oficial. Crianças/bebês da próxima geração e animais podem ficar com vetores simples.

## Regras

- Medalhão: objeto-símbolo (não retrato), no mesmo estilo dos outros. Pasta public/images/testes/hp-personagem/ e hp-familia/.
- Enquanto um personagem não tiver imagem, usar o brasão da casa dele como reserva.
- Voldemort (Tom Riddle) tem duas fotos: `voldemort-antes` (jovem) e `voldemort-depois`. No resultado, mostrar as duas lado a lado (antes → depois).
- Guarda o resultado em quiz_results como os outros (ids com até 30 caracteres).
- Personagens criados por fãs sem fonte fixa (OCs) ficam de fora; entraram os dos jogos Hogwarts Legacy e Hogwarts Mystery e da peça A Criança Amaldiçoada.

## Personagens (306)

### Trio e amigos (34)
`harry` Harry Potter, `hermione` Hermione Granger, `ron` Ron Weasley, `neville` Neville Longbottom, `luna` Luna Lovegood, `ginny` Gina Weasley, `fred` Fred Weasley, `george` George Weasley, `seamus` Simas Finnigan, `dean` Dino Thomas, `lavender` Lilá Brown, `parvati` Parvati Patil, `padma` Padma Patil, `cho` Cho Chang, `cedric` Cedrico Diggory, `colin` Colin Creevey, `dennis` Dennis Creevey, `ernie` Ernesto Macmillan, `hannah` Ana Abbott, `justin` Justino Finch-Fletchley, `susan` Susana Bones, `zacharias` Zacarias Smith, `terry` Terêncio Boot, `michael` Miguel Corner, `anthony` Antônio Goldstein, `marietta` Marieta Edgecombe, `katie` Katie Bell, `angelina` Angelina Johnson, `alicia` Alícia Spinnet, `oliver` Olívio Wood, `lee` Lino Jordan, `cormac` Córmaco McLaggen, `romilda` Romilda Vane, `demelza` Demelza Robins

### Sonserina (11)
`draco` Draco Malfoy, `pansy` Pansy Parkinson, `crabbe` Vicente Crabbe, `goyle` Gregório Goyle, `blaise` Blásio Zabini, `theodore` Teodoro Nott, `millicent` Emília Bulstrode, `daphne-greengrass` Dafne Greengrass, `astoria` Astória Greengrass, `marcus-flint` Marcos Flint, `tracey` Tracey Davis

### Família Weasley (18)
`molly` Molly Weasley, `arthur` Arthur Weasley, `bill` Gui Weasley, `charlie` Carlinhos Weasley, `percy` Percy Weasley, `fleur` Fleur Delacour, `gabrielle` Gabrielle Delacour, `muriel` Tia Muriel, `audrey` Audrey Weasley, `victoire` Victoire Weasley, `dominique` Dominique Weasley, `louis` Louis Weasley, `molly-ii` Molly Weasley II, `lucy` Lucy Weasley, `roxanne` Roxanne Weasley, `fred-ii` Fred Weasley II, `rose` Rosa Granger-Weasley, `hugo` Hugo Granger-Weasley

### Família Potter e próxima geração (10)
`james-potter` Tiago Potter, `lily-potter` Lílian Potter, `james-sirius` Tiago Sirius Potter, `albus-severus` Alvo Severo Potter, `lily-luna` Lílian Luna Potter, `scorpius` Escórpio Malfoy, `delphi` Delfini, `teddy` Teddy Lupin, `fleamont` Fleamont Potter, `euphemia` Euphemia Potter

### Marotos e Ordem da Fênix (22)
`sirius` Sirius Black, `remus` Remo Lupin, `pettigrew` Pedro Pettigrew, `tonks` Ninfadora Tonks, `moody` Olho-Tonto Moody, `kingsley` Quim Shacklebolt, `mundungus` Mundungo Fletcher, `aberforth` Aberforth Dumbledore, `elphias` Elifas Doge, `dedalus` Dédalo Diggle, `hestia` Héstia Jones, `emmeline` Emelina Vance, `sturgis` Estúrgio Podmore, `frank-longbottom` Frank Longbottom, `alice-longbottom` Alice Longbottom, `fabian` Fabian Prewett, `gideon` Gideão Prewett, `marlene` Marlene McKinnon, `dorcas` Dorcas Meadowes, `benjy` Benjy Fenwick, `caradoc` Caradoc Dearborn, `edgar-bones` Edgar Bones

### Professores e funcionários de Hogwarts (27)
`dumbledore` Alvo Dumbledore, `mcgonagall` Minerva McGonagall, `snape` Severo Snape, `hagrid` Rúbeo Hagrid, `flitwick` Fílio Flitwick, `sprout` Pomona Sprout, `slughorn` Horácio Slughorn, `lockhart` Gilderoy Lockhart, `quirrell` Quirino Quirrell, `umbridge` Dolores Umbridge, `trelawney` Sibila Trelawney, `binns` Professor Binns, `hooch` Madame Hooch, `pomfrey` Madame Pomfrey, `pince` Madame Pince, `filch` Argo Filch, `firenze` Firenze, `grubbly-plank` Wilhelmina Grubbly-Plank, `sinistra` Aurora Sinistra, `vector` Septima Vector, `burbage` Caridade Burbage, `kettleburn` Silvano Kettleburn, `carrow-amycus` Amico Carrow, `carrow-alecto` Aleto Carrow, `dippet` Armando Dippet, `phineas` Fineus Nigellus Black, `dilys` Dilys Derwent

### Fantasmas e seres de Hogwarts (24)
`nick` Nick Quase Sem Cabeça, `frei` Frei Gorducho, `dama-cinzenta` Dama Cinzenta, `barao` Barão Sangrento, `murta` Murta-Que-Geme, `pirraca` Pirraça, `dobby` Dobby, `monstro` Monstro (Kreacher), `winky` Winky, `hokey` Hokey, `bicuco` Bicuço, `canino` Canino, `fofo` Fofo, `aragogue` Aragogue, `grope` Grope, `norberto` Norberto, `edwiges` Edwiges, `bichento` Bichento, `perebas` Perebas, `fawkes` Fawkes, `nagini` Nagini (a cobra e a mulher de Animais Fantásticos), `madame-nor-r-a` Madame Nor-r-a, `errol` Errol, `pichitinho` Píchi

### Comensais e vilões (24)
`voldemort` Voldemort (Tom Riddle), `bellatrix` Belatriz Lestrange, `lucius` Lúcio Malfoy, `narcissa` Narcisa Malfoy, `rodolphus` Rodolfo Lestrange, `rabastan` Rabastan Lestrange, `greyback` Fenrir Greyback, `dolohov` Antônio Dolohov, `rookwood` Augusto Rookwood, `yaxley` Corban Yaxley, `macnair` Walden Macnair, `avery` Avery, `mulciber` Mulciber, `nott-pai` Nott (pai), `travers` Travers, `rowle` Thorfinn Rowle, `selwyn` Selwyn, `crouch-jr` Bartô Crouch Jr., `regulus` Régulo Black, `scabior` Scabior, `merope` Mérope Gaunt, `marvolo` Servolo Gaunt, `morfin` Morfino Gaunt, `grindelwald` Gerardo Grindelwald

### Ministério e mundo bruxo (32)
`fudge` Cornélio Fudge, `scrimgeour` Rufo Scrimgeour, `thicknesse` Pio Thicknesse, `crouch` Bartô Crouch, `bagman` Ludo Bagman, `amelia` Amélia Bones, `percival` Percival Dumbledore, `kendra` Kendra Dumbledore, `ariana` Ariana Dumbledore, `bathilda` Batilda Bagshot, `rita` Rita Skeeter, `xenophilius` Xenofílio Lovegood, `ollivander` Garrick Ollivander, `gregorovitch` Gregorovitch, `griphook` Grampo, `bogrod` Bogrode, `stan` Lalau Shunpike, `ernie-prang` Ernesto Prang, `tom-caldeirao` Tom (Caldeirão Furado), `rosmerta` Madame Rosmerta, `madame-malkin` Madame Malkin, `florean` Florean Fortescue, `amos` Amos Diggory, `krum` Vítor Krum, `karkaroff` Igor Karkaroff, `maxime` Madame Maxime, `mafalda` Mafalda Hopkirk, `dawlish` Dawlish, `cattermole-reg` Reginaldo Cattermole, `mary-cattermole` Mary Cattermole, `albert-runcorn` Alberto Runcorn, `peasegood` Arnold Peasegood

### Trouxas, Dursley e família do Snape (9)
`vernon` Válter Dursley, `petunia` Petúnia Dursley, `duda` Duda Dursley, `marjorie` Tia Guida, `figg` Arabela Figg, `tobias-snape` Tobias Snape, `eileen-prince` Eileen Prince, `frank-bryce` Frank Bryce, `granger-pais` Sr. e Sra. Granger

### Animais Fantásticos (29)
`newt` Newt Scamander, `tina` Porpentina Goldstein, `queenie` Queenie Goldstein, `jacob` Jacob Kowalski, `credence` Credence Barebone, `leta` Leta Lestrange, `theseus` Teseu Scamander, `yusuf` Yusuf Kama, `graves` Percival Graves, `seraphina` Seraphina Picquery, `mary-lou` Mary Lou Barebone, `modesty` Modesty Barebone, `bunty` Bunty, `lally` Eulalie Hicks, `vogel` Anton Vogel, `rosier` Vinda Rosier, `krall` Krall, `nicolas-flamel` Nicolau Flamel, `pickett` Pickett, `dougal` Dougal, `niffler` Pelúcio, `zouwu` Zouwu, `qilin` Qilin, `henry-shaw` Henry Shaw Jr., `langdon` Langdon Shaw, `gnarlak` Gnarlak, `skender` Skender, `corvus-lestrange` Corvus Lestrange (pai da Leta), `rolf` Rolf Scamander

### A Criança Amaldiçoada (4)
`craig` Craig Bowker Jr., `yann` Yann Fredericks, `polly` Polly Chapman, `karl` Karl Jenkins

### Hogwarts Legacy (28)
`sebastian` Sebastian Sallow, `ominis` Ominis Gaunt, `natsai` Natsai Onai, `poppy` Poppy Sweeting, `amit` Amit Thakkar, `garreth` Garreth Weasley, `everett` Everett Clopton, `nerida` Nerida Roberts, `anne-sallow` Anne Sallow, `solomon` Solomon Sallow, `fig` Professor Eleazar Fig, `matilda` Matilda Weasley, `hecat` Dinah Hecat, `garlick` Professora Mirabel Garlick, `sharp` Aesop Sharp, `rookwood-legacy` Victor Rookwood, `ranrok` Ranrok, `lodgok` Lodgok, `isidora` Isidora Morganach, `harlow` Harlow, `leander` Leander Prewett, `samantha` Samantha Dale, `imelda` Imelda Reyes, `zenobia` Zenobia Noke, `duncan` Duncan Hobhouse, `lucan` Lucan Brattleby, `adelaide` Adelaide Oakes, `deek` Deek

### Hogwarts Mystery (18)
`ben` Ben Copper, `rowan` Rowan Khanna, `penny` Penny Haywood, `merula` Merula Snyde, `tulip` Tulip Karasu, `barnaby` Barnaby Lee, `talbott` Talbott Winger, `andre` Andre Egwu, `liz` Liz Tuttle, `badeea` Badeea Ali, `chiara` Chiara Lobosca, `diego` Diego Caplan, `jae` Jae Kim, `murphy` Murphy McNully, `skye` Skye Parkin, `jacob-irmao` Jacob (irmão do jogador), `ismelda` Ismelda Murk, `rakepick` Patricia Rakepick

### Pais, avós e família estendida (16)
`tom-riddle-pai` Tom Riddle (pai do Voldemort), `augusta` Augusta Longbottom (avó do Neville), `pandora` Pandora Lovegood (mãe da Luna), `walburga` Walburga Black (mãe do Sirius), `orion` Orion Black (pai do Sirius), `andromeda` Andrômeda Tonks, `ted-tonks` Ted Tonks, `cygnus` Cygnus Black (pai da Belatriz e da Narcisa), `druella` Druella Black, `abraxas` Abraxas Malfoy (avô do Draco), `lyall` Lyall Lupin (pai do Lupin), `hope-lupin` Hope Lupin (mãe do Lupin), `hagrid-pai` Sr. Hagrid (pai do Hagrid), `fridwulfa` Fridwulfa (mãe do Hagrid), `lorcan` Lorcan Scamander, `lysander` Lysander Scamander

## Famílias (40)
`potter` Potter, `weasley` Weasley, `granger` Granger, `longbottom` Longbottom, `lovegood` Lovegood, `malfoy` Malfoy, `black` Black, `lestrange` Lestrange, `dumbledore` Dumbledore, `gaunt` Gaunt, `riddle` Riddle, `lupin-tonks` Lupin e Tonks, `diggory` Diggory, `delacour` Delacour, `prewett` Prewett, `crouch` Crouch, `bones` Bones, `patil` Patil, `creevey` Creevey, `greengrass` Greengrass, `nott` Nott, `parkinson` Parkinson, `zabini` Zabini, `crabbe-goyle` Crabbe e Goyle, `carrow` Carrow, `dursley` Dursley, `scamander` Scamander, `goldstein` Goldstein, `kowalski` Kowalski, `grindelwald` Grindelwald, `flamel` Flamel, `peverell` Peverell, `sallow` Sallow, `shacklebolt` Shacklebolt, `slughorn` Slughorn, `rosier` Rosier, `abbott` Abbott, `macmillan` Macmillan, `chang` Chang, `wood` Wood

---

# Parte 2 – Animações (Pixar e DreamWorks)

Substitui o teste único "animacoes" da Onda 3. Os 24 medalhões que já existem em animacoes/ são reaproveitados.

## Estrutura de páginas

- `/animacoes`: escolha do estúdio (Pixar ou DreamWorks), com capa de cada um.
- `/animacoes/pixar` e `/animacoes/dreamworks`: lista dos filmes do estúdio, cada um com sua capa.
- Cada filme é um teste separado (`/testes/<id>`), formato categorias, "Qual personagem de <filme> você seria?".
- O teste de Divertida Mente que já existe (emoções) passa a aparecer dentro de Pixar. Mantém o id atual para não perder os resultados salvos.
- Ids curtos (até 30 caracteres): `pixar-<filme>` e `dw-<filme>`.
- Filme com menos de 3 personagens não vira teste (fica com pelo menos 3).

## Pixar

| id | Filme | Personagens |
|---|---|---|
| pixar-toystory | Toy Story | Woody, Buzz, Jessie, Garfinho, Lotso, Rex, Sr. Cabeça de Batata, Betty (Bo Peep), Porquinho |
| pixar-nemo | Procurando Nemo / Dory | Nemo, Dory, Marlin, Crush, Guelra, Hank |
| pixar-monstros | Monstros S.A. | Sulley, Mike, Boo, Randall, Roz |
| pixar-incriveis | Os Incríveis | Sr. Incrível, Mulher-Elástica, Violeta, Flecha, Zezé, Gelado, Edna, Síndrome |
| pixar-ratatouille | Ratatouille | Remy, Linguini, Colette, Anton Ego, Emile |
| pixar-up | Up: Altas Aventuras | Carl, Ellie, Russell, Dug, Kevin |
| pixar-walle | WALL-E | WALL-E, EVA, M-O |
| pixar-viva | Viva: A Vida é uma Festa | Miguel, Héctor, Mamá Imelda, Ernesto de la Cruz, Dante |
| pixar-carros | Carros | Relâmpago McQueen, Mate, Sally, Doc Hudson |
| pixar-inseto | Vida de Inseto | Flik, Princesa Atta, Dot, Hopper |
| pixar-dinossauro | O Bom Dinossauro | Arlo, Spot, Butch |
| pixar-luca | Luca | Luca, Alberto, Giulia, Ercole |
| pixar-elementos | Elementos | Faísca, Gota, Bernie, Clod |
| pixar-soul | Soul | Joe Gardner, 22, Dorothea |
| pixar-red | Red: Crescer é uma Fera | Mei, Ming, Miriam, Priya, Abby |
| pixar-irmaos | Dois Irmãos | Ian, Barley, Laurel, Manticora |
| emocoes (já existe) | Divertida Mente | (mantém como está) |

## DreamWorks

| id | Filme | Personagens |
|---|---|---|
| dw-shrek | Shrek | Shrek, Burro, Fiona, Gato de Botas, Lorde Farquaad, Dragão, Biscoito, Fada Madrinha |
| dw-dragao | Como Treinar o Seu Dragão | Vikings: Soluço, Astrid, Perna de Peixe, Melequento, Cabeçadura e Cabeçaquente, Stoico, Bocão, Valka. Dragões: Banguela, Fúria da Luz, Tempestade, Batatão, Dente-de-Anzol, Arroto e Vômito, Pula-Nuvem, Quebra-Crânio |
| dw-kungfu | Kung Fu Panda | Po, Mestre Shifu, Tigresa, Macaco, Louva-a-Deus, Garça, Víbora, Mestre Oogway, Tai Lung, Sr. Ping |
| dw-madagascar | Madagascar | Alex, Marty, Melman, Glória, Rei Julien, Pinguins, Mort, Maurice |
| dw-croods | Os Croods | Grug, Eep, Guy, Ugga, Vovó, Thunk |
| dw-gato | O Gato de Botas | Gato de Botas, Kitty Pata Mansa, Perrito, Morte (o lobo), Cachinhos Dourados |
| dw-trolls | Trolls | Poppy, Tronco, Guy Diamante, Bridget |
| dw-megamente | Megamente | Megamente, Roxanne, Metro Man, Criado |
| dw-robo | Robô Selvagem | Roz, Bico-Brilhante, Fink |

## Imagens

- Capas: `animacoes-pixar-bg`, `animacoes-dreamworks-bg` e uma capa por filme (`<id>-bg` e `-bg-mobile`).
- Medalhões: `public/images/testes/<id>/<personagem>.webp`. Reaproveite os 24 de animacoes/ copiando para a pasta do filme certo.
- No fim, liste só as imagens que faltam (personagens novos e capas).
