# CTAs aprovados e versão anúncio

### 7b. CTAs aprovados (colar, não refazer)
`ctas/` guarda os CTAs prontos, com voz e efeitos, do vídeo aprovado do REAPER: `seguir` (4,7 s), `comenta` (9,8 s, "comenta PRODUÇÃO", curso em 7 dias) e `anuncio` (14,8 s, aula gratuita + "clique em saiba mais", só para a versão anúncio, veja 7c). Some **14,5 s** na estimativa de duração.
```
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena comenta@fim
```
`seguir@cena`: o CTA entra antes dessa cena, numa virada de assunto por volta dos 15 a 20 s; ela precisa ter `trans` mosaico. Se o vídeo tem outra oferta ou palavra de comentário, use as cenas `seguir`/`cta` do núcleo com voz nova. O Metrô aparece nos dois; avise.

**Variantes de CTA (02/12/2026).** O `7_colar_ctas.mjs` aceita qualquer combinação de pedidos (verificado no código: só exige pelo menos um):
```
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena comenta@fim   # Reels + comentário
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena               # Reels só seguir (sem CTA no fim)
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_ANUNCIO anuncio@fim             # anúncio
```
No Reels só seguir, o vídeo termina no fecho (bloco 8), sem `comenta`; a duração é base + 4,7 s. O `seguir` é fixo e vale sempre. O áudio `comenta` pronto é o "comenta PRODUÇÃO" (tema: produção musical em geral). Para tema de **automação** a palavra é **LN**: quando o usuário colocar o `CTA LN` em `G:\CLAUDE LÚCIO\CTA'S`, monte a cena `cta` do núcleo com essa voz (padrão do `comenta`) e guarde em `ctas/`. Até lá, avise que falta o áudio. A pasta `G:\CLAUDE LÚCIO\CTA'S` é a fonte oficial de todos os CTAs, em todas as skills.

### 7c. Versão anúncio (só se ele disse que o vídeo vai para anúncio)
Anúncio não pede para seguir nem para comentar: quem vê o anúncio não é seguidor e o botão do Instagram é "Saiba mais". Então a versão anúncio:
- **tira o `seguir`** do meio (a emenda fica com o mosaico, a cena seguinte já tem `trans` mosaico);
- **troca o `comenta` pelo `anuncio`** no fim: voz "Se você quer aprender produção musical do absoluto zero até o mais avançado, eu preparei uma aula totalmente gratuita (...) Clique em saiba mais e eu te vejo do outro lado." (14,8 s). Tela: card da aula com selo GRÁTIS, instrumentos riscados, barra "som pronto", botão azul "Saiba mais" com toque e setas para baixo (para o botão real do anúncio).
```
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena comenta@fim   # Reels
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_ANUNCIO anuncio@fim             # anúncio
```
Duração do anúncio: base + 14,8 s (Reels: base + 14,5 s). Se ele mandar **outro áudio** de anúncio (outra oferta), transcreva, refaça a cena com a voz nova a partir de `referencias/anuncio/` (`overlay.tsx` = textos e cards, `shot.ts` = cena 3D, `sfx_cta.js` = efeitos), renderize e substitua `ctas/anuncio.*` só se ele disser que o novo vira o padrão. Feito pela primeira vez em 25/11/2026 no vídeo do REAPER (`lucio-teste/out/LUCIO_ANUNCIO.mp4`).
