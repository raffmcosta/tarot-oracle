# The Oracle — Tarot Card Readings

Aplicação web de leituras de tarô com baralho Rider-Waite-Smith completo (78 cartas) e interpretações geradas por IA em tempo real.

**The Oracle** combina uma experiência visual mística — cartas animadas, campo de estrelas e tipografia clássica — com interpretações empáticas via Claude (Anthropic), focadas em orientação e reflexão, não em previsões fatalistas.

---

## Funcionalidades

- **Leituras interativas** — faça uma pergunta (opcional), tire as cartas e revele-as uma a uma
- **Três spreads clássicos**
  - **Daily Draw** — 1 carta para o dia
  - **Past, Present, Future** — 3 cartas no fluxo do tempo
  - **Celtic Cross** — 10 cartas para uma leitura profunda
- **Interpretação com IA** — streaming de texto via Claude Sonnet, com narrativa por posição e takeaway final
- **Galeria do baralho** — explore as 78 cartas (Major + Minor Arcana) com filtros por naipe
- **Cartas invertidas** — orientação upright/reversed considerada no significado e na interpretação
- **UI atmosférica** — animações com Framer Motion, tipografia Cinzel/Cormorant e tema dourado sobre fundo cósmico

---

## Stack

| Camada | Tecnologia |
|--------|------------|
| Framework | [Next.js 16](https://nextjs.org) (App Router) |
| UI | React 19, Tailwind CSS 4, Framer Motion |
| Tipografia | Cinzel + Cormorant Garamond (`next/font`) |
| IA | [Vercel AI SDK](https://sdk.vercel.ai) + `@ai-sdk/anthropic` (Claude Sonnet) |
| Linguagem | TypeScript |

---

## Como funciona

```
Pergunta (opcional) → Sorteio do baralho → Revelação das cartas → Interpretação em streaming
```

1. O usuário escolhe um **spread** em `/reading`
2. Pode informar uma pergunta ou pular direto para o sorteio
3. As cartas são sorteadas no cliente (`drawCards`), com chance de inversão
4. Após revelar todas as posições, a API `POST /api/interpret` envia o spread + cartas para o Claude
5. A interpretação retorna em **streaming** e é exibida progressivamente

A lógica de baralho, spreads e significados fica em `src/lib/tarot/`. Os prompts de sistema e montagem da interpretação ficam em `src/lib/ai/prompts.ts`.

---

## Estrutura do projeto

```
src/
├── app/
│   ├── page.tsx                 # Landing — "The Oracle Awaits"
│   ├── reading/                 # Seleção de spread e sessão de leitura
│   ├── gallery/                 # Galeria e detalhe de cada carta
│   └── api/interpret/           # Endpoint de interpretação (streaming)
├── components/
│   ├── cards/                   # TarotCard, faces, verso, símbolos
│   ├── spreads/                 # Layouts: Single, Three-Card, Celtic Cross
│   ├── reading/                 # Inputs, seletor e display da interpretação
│   ├── layout/                  # Header e Footer
│   └── ui/                      # StarField e utilitários visuais
├── hooks/
│   └── useReading.ts            # Estado da sessão (fases da leitura)
└── lib/
    ├── tarot/                   # Deck, major/minor arcana, spreads, draw
    └── ai/                      # Prompts do oráculo
scripts/
├── download-cards.mjs           # Download de imagens das cartas
└── download-cards.sh
public/cards/                    # Assets das cartas
```

---

## Pré-requisitos

- Node.js 20+ (recomendado)
- Conta Anthropic e chave de API (`ANTHROPIC_API_KEY`)

---

## Setup

```bash
# Clone
git clone https://github.com/raffmcosta/tarot-oracle.git
cd tarot-oracle

# Dependências
npm install

# Variáveis de ambiente
cp .env.example .env.local   # ou crie o arquivo manualmente
```

Crie `.env.local` com:

```env
ANTHROPIC_API_KEY=sk-ant-...
```

```bash
# Desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build de produção |
| `npm run lint` | ESLint |

---

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/reading` | Escolha do spread |
| `/reading/[spread]` | Sessão de leitura (`single`, `three-card`, `celtic-cross`) |
| `/gallery` | Galeria completa do baralho |
| `/gallery/[cardId]` | Detalhe de uma carta |
| `POST /api/interpret` | Interpretação em streaming (body: `drawnCards`, `spreadType`, `question`) |

---

## Baralho e spreads

- **78 cartas** Rider-Waite-Smith: 22 Major Arcana + 56 Minor Arcana (Wands, Cups, Swords, Pentacles)
- Cada carta inclui keywords e significados **upright** e **reversed**
- Spreads definidos em `src/lib/tarot/spreads.ts` com nome, descrição e posições nomeadas

---

## Deploy

Compatível com [Vercel](https://vercel.com). Configure `ANTHROPIC_API_KEY` nas Environment Variables do projeto antes do deploy.

```bash
npm run build
```

---

## Aviso

As leituras são experiências de reflexão e entretenimento. Não substituem aconselhamento profissional, médico ou psicológico.

---

## Licença

Projeto privado (`private: true` no `package.json`). Consulte o autor para uso ou contribuição.
