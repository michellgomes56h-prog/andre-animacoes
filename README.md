# André Animações — site

Next.js (App Router) + TypeScript + Tailwind CSS 4 + shadcn/ui (estrutura) + lucide-react + framer-motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção
npm run lint
```

## Onde mexer

| O quê | Arquivo |
|---|---|
| Telefone, Instagram, cidade, mapa, depoimentos on/off | `lib/site.ts` |
| Produtos, preços, categorias | `data/produtos.json` (fotos em `public/fotos/produtos`) |
| Ilustração de um produto (IA, futuro) | adicionar `"foto_ilustracao": "/fotos/ilustracoes/x.png"` no produto: o card passa a mostrar "Ilustração" + botão "Ver foto real" |
| Depoimentos reais | `lib/depoimentos.ts` + `mostrarDepoimentos: true` em `lib/site.ts` |
| URL pública (Open Graph/JSON-LD) | variável `NEXT_PUBLIC_SITE_URL` na Vercel |

`observacao_interna` do JSON nunca vai para o navegador (`lib/produtos.ts` é `server-only`).

## Deploy (Vercel)

Suba para o GitHub e importe o repositório na Vercel (sem configuração extra). Defina `NEXT_PUBLIC_SITE_URL` com o domínio final.

## Pendências (confirmar com o André — o site não inventa nada)

1. Cidade/região atendida e `mapaQuery` (`lib/site.ts`). Enquanto "PENDENTE": aparece "Consulte sua região pelo WhatsApp" e o mapa fica escondido.
2. Preço do Mini Tobogã com Escorrega (catálogo: R$ 550 no título, 500 e 600 na descrição). O site mostra "a partir de R$ 500".
3. Medidas do Tobogã de 12 anos (largura/altura trocadas entre foto e texto). A foto traz medidas escritas.
4. Direito de uso das fotos com crédito de fotógrafo (@mi.fotografia, @zenildabrasil).
5. Depoimentos reais, se existirem.
6. Fotos novas para: cama elástica 2,20 m, Acerte o Alvo, Tobogã Centopeia (vieram de print).
7. Dois brinquedos têm o formato de personagens licenciados (as fotos mostram o personagem). Os nomes já foram trocados, mas a imagem continua visível: avaliar o risco ou substituir as fotos.
