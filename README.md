# Grimório ✦

**Seu destino em cada mundo.** O Grimório é um caderno online para descobrir e comparar, entre amigos, quem cada um é
em vários universos:

- **Astros**: o mapa astral de cada pessoa, com a roda do mapa, Big Three, equilíbrio dos elementos, todas as
  posições e perguntas ao Claude sobre os mapas (ex.: "a gente combina?").
- **Hogwarts**: casa, varinha, patrono e mascote de cada um, com três cerimônias próprias (Seleção, Varinha e
  Patrono) ou o resultado que a pessoa tirou no site oficial.
- **Meio-Sangue**: um teste de personalidade para descobrir o parente divino no universo de Percy Jackson, com
  516 frases em primeira pessoa, modo rápido ou "método dos três pontos", desempate e a turma dividida nos chalés.
- **Testes** (`/testes`): outros universos (Nárnia, Avatar, Tinker Bell, Jogos Vorazes, Divergente, Senhor dos Anéis, Winx,
  Caçadores de Sombras, My Little Pony, Pokémon, Descendentes, Crepúsculo, Monster High, Marvel: Vingadores e X-Men, DC: Liga da Justiça e Vilões de Gotham, Stranger Things,
  The Vampire Diaries, The Originals, Bridgerton, Princesas Disney, Sanrio, FNAF, Pânico, Barbie, Criatura mitológica, Mitologia nórdica), testes de personalidade
  (MBTI, Linguagem do amor, Dere, Eneagrama, Temperamentos, Emoções, Alinhamento moral, Big Five, DISC, Arquétipos de Jung, Inteligências múltiplas, Sua maior virtude,
  Sete pecados capitais), Esportes (Time de futebol e Time da NBA), Estética e Carta do Tarot,
  todos com a turma lado a lado.
- **Místico** (`/mistico/...`): Arcano de nascimento, Numerologia, Astrologia chinesa e Horas iguais, calculados
  na hora pela data de nascimento de cada pessoa (e pelo nome completo de nascimento, na Numerologia). Aparecem
  também no perfil de cada pessoa, no Astros.

A página inicial e a apresentação de cada mundo e teste são abertas a qualquer visitante. Para fazer os testes, cada
pessoa cria a **sua conta** e monta o próprio caderno: as pessoas, leituras e resultados de uma conta não aparecem
para as outras.

> Projeto de fã, feito por diversão e sem fins comerciais. Não tem relação com a Warner Bros., a Wizarding World,
> J.K. Rowling, Rick Riordan ou a Disney. Harry Potter, Hogwarts e Percy Jackson pertencem aos seus donos.

## Stack

| Pasta | O que é | Tecnologias |
| --- | --- | --- |
| [`backend/`](backend) | API REST | Node.js, Express, TypeScript, MySQL com Knex, Zod, JWT + bcrypt, Claude API (`@anthropic-ai/sdk`) |
| [`frontend/`](frontend) | Site | Next.js 16 (App Router), React 19, Tailwind CSS 4, framer-motion |

**Como o login funciona:** o site guarda o token da sessão num cookie `httpOnly` (o JavaScript da página não
consegue ler). As páginas buscam os dados pelo servidor do Next, e o navegador fala com `/api`, uma rota do próprio
site que acrescenta o token e repassa ao backend. O backend confere o token em todo pedido e só devolve os dados da
conta logada.

## Rodando num computador que acabou de clonar o repositório

### 1. O que precisa ter instalado

- [Node.js](https://nodejs.org) 20.9 ou mais novo (vem com o `npm`)
- Um banco **MySQL 8**. Escolha uma das opções:
  - **Docker** (mais fácil, se você puder instalar): o projeto já tem um `docker-compose.yml` pronto;
  - **MySQL na nuvem** com plano gratuito (ex.: [Clever Cloud](https://www.clever-cloud.com)), sem instalar nada;
  - **MySQL instalado** na própria máquina.

### 2. Backend (API, porta 3334)

```bash
cd backend
npm install
cp .env.example .env
```

Abra o `backend/.env` e preencha:

- **Banco:** com Docker, os valores do `.env.example` já servem; suba o banco com `npm run db:up`.
  Com outro MySQL, troque `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` e `DB_NAME`.
- **`JWT_SECRET`:** um texto aleatório longo, que assina os logins. Gere um com:
  ```bash
  node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
  ```

Depois crie as tabelas e ligue a API:

```bash
npm run migrate   # cria as tabelas
npm run dev       # http://localhost:3334  (teste em http://localhost:3334/health)
```

### 3. Frontend (site, porta 3000)

Em outro terminal:

```bash
cd frontend
npm install
cp .env.example .env   # NEXT_PUBLIC_API_URL=http://localhost:3334/api
npm run dev            # http://localhost:3000
```

Abra **http://localhost:3000**: a página inicial mostra tudo o que tem no site. Clique em **Entrar** ou **Criar meu
grimório** e pronto: o seu caderno começa vazio (as pessoas são adicionadas na aba Astros).

### 4. Perguntar ao Claude (opcional)

O site funciona inteiro sem isso. Para ligar o "Perguntar ao Claude" (aba Astros) e o "Preencher a partir do print"
(lê prints do Astrolink), crie uma chave em [console.anthropic.com](https://console.anthropic.com) e coloque em
`ANTHROPIC_API_KEY` no `backend/.env`. A API é cobrada por uso, à parte de qualquer assinatura do Claude, e dá
para definir um limite de gasto no console. Os testes de Hogwarts e do Meio-Sangue não usam IA nenhuma.

## Variáveis de ambiente

Os arquivos `.env` **não vão para o repositório** (estão no `.gitignore`). Use os `.env.example` como modelo.

**`backend/.env`**

| Variável | Para quê |
| --- | --- |
| `PORT` | Porta da API (padrão `3334`) |
| `CORS_ORIGIN` | Endereço(s) do site, separados por vírgula |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Conexão com o MySQL |
| `JWT_SECRET` | **Obrigatório.** Segredo que assina as sessões (32+ caracteres aleatórios) |
| `JWT_EXPIRES_IN` | Duração da sessão (padrão `30d`) |
| `OWNER_EMAIL` | Opcional: quem criar a conta com esse e-mail herda dados antigos sem dono (num banco novo, deixe vazio) |
| `ANTHROPIC_API_KEY` | Opcional: liga as funções do Claude |
| `ANTHROPIC_MODEL` | Modelo do Claude (padrão `claude-opus-5-5`) |

**`frontend/.env`**

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Endereço da API, usado pelo servidor do site (ex.: `http://localhost:3334/api`) |

## Estrutura

```
backend/
  migrations/        tabelas: usuários, pessoas, posições, leituras, resultados dos testes
  src/routes|controllers|services|schemas|middlewares
frontend/
  public/images/     fundos, brasões, coruja, mascotes (ilustrações usadas no site)
  src/app/(auth)/    tela de entrar e criar conta
  src/app/(site)/    páginas do caderno: /, /hogwarts, /meio-sangue (exigem login)
  src/app/api/       ponte entre o navegador e o backend (acrescenta o token da sessão)
  src/proxy.ts       manda para /entrar quem não está logado
  src/components/    componentes de cada mundo (hogwarts/, meio/) e compartilhados
  src/lib/           regras: astro.ts, hogwarts.ts (cerimônias), semideuses.ts (teste e deuses), brand.ts (nome do site)
```

Detalhes de cada parte em [`backend/README.md`](backend/README.md) e [`frontend/README.md`](frontend/README.md).

## Créditos

- As frases do teste do Meio-Sangue foram adaptadas de um teste de fã que circula na internet (autoria desconhecida).
- As perguntas das cerimônias de Hogwarts são originais deste projeto, inspiradas no estilo dos testes oficiais.
- As ilustrações em `frontend/public/images` foram geradas com IA para este projeto.
