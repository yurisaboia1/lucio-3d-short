# Estado do código (para quem for mexer)

- Overlays de `index.tsx` (cta, contador, metrô, corrida, fora, estilos) e os sons de `cta` e palcos em `4_efeitos.mjs` leem as chaves de `cenas.json`. Os demais sons e os tempos dentro de `cenas_*.ts` continuam fixos (tempo de ensaio): `cenas.json` só muda junto com eles.
- Pacotes de cenas: `cenas_base.ts` (peças), `cenas_nucleo.ts` (vale para qualquer vídeo), `cenas_daw.ts` (tutorial), `cenas_estilos.ts` (estilos musicais). `cenas.ts` agrega.
- Renderizado de ponta a ponta em "O que é o VS" (25/11/2026): montagem, efeitos, render, texto, transições e `cenas_vs.ts` funcionam. As cenas de `cenas_daw.ts` e `cenas_estilos.ts` ainda **não** foram renderizadas depois da reorganização: rode `5_quadros` nelas antes de confiar.
- `2_montar` aceita `"tempos":{"n":"audio/palavras.json"}` (tempo das palavras pronto, sem whisper); `tools/alinhar.mjs` gera esse arquivo.
