# Ella Candell

Landing page com agendamento de leituras. Next.js 16, React 19, TypeScript, GSAP e SQLite (nativo do Node).

## Rodar

Requer Node 22.13 ou mais novo.

```bash
npm install
npm run dev                    # desenvolvimento, http://localhost:3000
npm run build && npm start     # produção
```

## Ver os agendamentos

```bash
npm run agenda
npm run agenda -- confirmar CODIGO
npm run agenda -- cancelar CODIGO      # libera o horário
```

Eles ficam em `dados/agenda.db`. Para usar outro caminho, defina a variável `BANCO`.

## Onde mudar

| O quê | Arquivo |
| --- | --- |
| Menu, frases das cartas, depoimento | `lib/conteudo.ts` |
| Dias, horários, antecedência | `lib/agenda.ts` |
| Títulos e textos da página | `app/page.tsx` |
| Posições, cores, celular | `app/globals.css` |
| Gravação no banco | `lib/db.ts` |

## Como o layout segue o template

O template tem 1024 × 1536 px. No CSS, `--u` vale a largura da tela dividida por 1024 (até 1600 px),
e toda medida é "pixels do template × `--u`". Por isso o desenho cresce inteiro, sem mudar de proporção.
Cada texto recebe esquerda (`--x`), linha de base (`--b`) e corpo (`--s`), medidos na imagem.
Abaixo de 960 px a página é remontada em coluna, com textos em tamanho legível.

## Hospedagem

SQLite grava em disco: use um servidor com disco persistente (VPS, Railway, Render com volume).
Na Vercel o disco não persiste; lá, troque `lib/db.ts` por Supabase, mantendo o índice único `(data, hora)`.
