# Grimório — Frontend

Next.js 16 (App Router) + React 19 + Tailwind CSS 4 + framer-motion. Consome a API de
[`../backend`](../backend).

```bash
npm install
cp .env.example .env   # NEXT_PUBLIC_API_URL=http://localhost:3334/api
npm run dev            # http://localhost:3000
```

## Abas

| Rota | Mundo | O que tem |
| --- | --- | --- |
| `/` | Astros | Mapa astral (seções abaixo) |
| `/hogwarts` | Hogwarts | Teste de seleção (casa, varinha, patrono e mascote), registro do resultado do site oficial e a turma por casa |
| `/meio-sangue` | Meio-Sangue | Teste do parente divino (modo rápido ou método dos três pontos, desempate, Caçadoras de Ártemis) e os chalés da turma |

Cada mundo tem paleta e fonte próprias (`.world-hogwarts` e `.world-meio` em `globals.css`). Os conteúdos dos testes
ficam em [`src/lib/hogwarts.ts`](src/lib/hogwarts.ts) e [`src/lib/semideuses.ts`](src/lib/semideuses.ts), e o resultado de
cada pessoa é salvo no backend (`/api/people/:id/quiz/:quiz`). O teste do Meio-Sangue guarda o progresso no navegador
para dar para pausar.

## Seções da aba Astros

- **Mapa** — escolha da pessoa, roda do mapa em SVG (signos coloridos por elemento, planetas, eixos AC/MC e
  aspectos: azul = harmônicos, coral = tensos; passe o mouse ou toque num planeta), Big Three e equilíbrio dos elementos.
- **Perguntar** — escolhe quem entra na pergunta, sugestões prontas, resposta do Claude aparecendo enquanto é
  escrita, salvar e copiar.
- **Posições** — planetas pessoais, sociais/geracionais e pontos sensíveis.
- **Leituras** — leituras salvas que envolvem a pessoa escolhida.
- **Editar mapa** — formulário com todas as posições e "Preencher a partir do print" (lê prints do Astrolink).

Tema escuro por padrão, com botão para o claro (mesmo esquema de classe `.dark` da Locadora). A última pessoa
vista fica num cookie, e a página já abre nela.

Cores, fontes e tokens ficam em [`src/app/globals.css`](src/app/globals.css); signos, pontos e elementos em
[`src/lib/astro.ts`](src/lib/astro.ts).
