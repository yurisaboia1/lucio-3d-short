# CTA de anúncio (fonte)
Feito em 25/11/2026 sobre o projeto antigo `lucio-teste` (vídeo do REAPER), que tem estrutura própria (shots.ts / index.tsx / warp.json).
- `mk_ad.mjs`: monta `src_ad/` a partir de `src/`: tira o "me segue" (mosaico na emenda), anexa as palavras do áudio do anúncio em tempo de projeto 300+, troca o overlay `Cta` e adiciona a cena 3D.
- `overlay.tsx`: card da aula + selo GRÁTIS, instrumentos riscados, barra "som pronto", botão "Saiba mais" com toque, setas.
- `shot.ts`: cena 3D (escritório, Lúcio, Metrô, confete) com poses por palavra.
- `sfx_cta.js`: efeitos por evento (entra no lugar do bloco de efeitos do CTA).
Para um áudio de anúncio novo no modelo atual: crie a cena `anuncio` em `cenas_nucleo.ts` seguindo `cta`, use estes arquivos como referência de visual e tempos, e prenda tudo às palavras (`wt('saiba')`).
