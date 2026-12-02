# Grimório — Backend

API REST em Node.js/Express/TypeScript, com MySQL (via Knex) para as pessoas, as posições de cada mapa e as
leituras salvas, e a Claude API para responder perguntas sobre os mapas e ler prints do Astrolink.
Consumida pelo front-end em [`../frontend`](../frontend).

## Rodando localmente

```bash
npm install
cp .env.example .env   # já vem com os dados do MySQL do Docker; falta só a ANTHROPIC_API_KEY
npm run db:up          # sobe o MySQL no Docker (docker-compose.yml)
npm run migrate
npm run seed           # os 5 mapas e as 5 leituras do site original
npm run dev            # http://localhost:3334
```

## Rotas (`/api`)

Tirando cadastro e login, todas as rotas exigem `Authorization: Bearer <token>` e só enxergam os dados da conta
logada (pessoas, leituras e resultados de outra conta respondem 404).

| Método | Rota | O que faz |
| --- | --- | --- |
| POST | `/auth/register` | Cria conta `{ name, email, password }` e devolve `{ token, user }` (aberta) |
| POST | `/auth/login` | Entra `{ email, password }` e devolve `{ token, user }` (aberta) |
| GET | `/auth/me` | Dados da conta logada |
| GET | `/people` | Lista as pessoas com as posições (`placements`) |
| POST | `/people` | Cria pessoa `{ name, relation, birth_info, placements }` |
| PUT | `/people/:id` | Atualiza pessoa (substitui as posições) |
| DELETE | `/people/:id` | Remove a pessoa e as leituras que a envolviam |
| GET | `/readings?personId=` | Lista leituras (todas, ou só as de uma pessoa) |
| POST | `/readings` | Salva leitura `{ question, answer, person_ids }` |
| DELETE | `/readings/:id` | Apaga leitura |
| GET | `/quiz-results?quiz=` | Resultados dos testes (`hogwarts` ou `semideus`) |
| PUT | `/people/:id/quiz/:quiz` | Salva ou substitui o resultado do teste da pessoa |
| DELETE | `/people/:id/quiz/:quiz` | Apaga o resultado |
| POST | `/ask` | Pergunta ao Claude `{ question, person_ids }`; responde **texto em streaming** |
| POST | `/chart-import` | Multipart `images` (até 4 prints): devolve `{ placements }` lidos pelo Claude |

`placements` é um objeto `{ sol: { sign: 3, degree: 14, retrograde: false }, … }`, com `sign` de 0 (Áries) a
11 (Peixes). As chaves aceitas estão em [`src/astro/points.ts`](src/astro/points.ts).

## Estrutura

- `src/routes/` — rotas
- `src/controllers/` — validação de entrada (Zod) e respostas HTTP
- `src/services/` — regras e acesso ao banco (Knex); `claude.service.ts` fala com a Claude API
- `src/middlewares/` — upload em memória dos prints, rate limit das rotas do Claude, tratamento de erros
- `migrations/` / `seeds/` — schema e dados iniciais

## Claude

- Modelo em `ANTHROPIC_MODEL` (padrão `claude-opus-5-5`), com fallback do servidor ligado
  (`fallbacks: "default"`): se o modelo recusar a pergunta, a API tenta de novo em outro modelo.
- `/ask` e `/chart-import` têm limite de 20 chamadas a cada 10 minutos por IP.
- Os prints enviados não são guardados: vão direto para o Claude e são descartados.

## Observação

Assim como o site original, não há login: quem tiver o endereço da API pode editar os mapas. Se for publicar,
vale proteger as rotas de escrita (por exemplo, com o mesmo esquema de admin/JWT da Locadora).
