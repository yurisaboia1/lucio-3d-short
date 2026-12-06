---
name: lucio-3d-short
description: Edição "Lúcio 3D" para vídeos verticais 9x16 de qualquer assunto: Lúcio em pixel art dentro de cenários 3D de blocos, texto cinético (cada palavra falada aparece animada), transições de mosaico e chicote, muitos efeitos sonoros, cortes de música e CTA de comentário. Serve para tutoriais (como o do REAPER), histórias (do VS, da guitarra), listas, curiosidades e outros formatos. Cobre roteiro com entonação, lista de materiais, montagem da narração, imagens do personagem, cenas, efeitos, conferência e render. Use quando o usuário pedir "vídeo 3D do Lúcio", "Lúcio 3D", "estilo motion", "nesse estilo/modelo", mandar um vídeo de referência para refazer nessa edição, ou mandar narração e músicas prontas para montar. Para pixel art 2D com cenários desenhados use pixel-art-short; para horizontal de níveis use pixel-anime-explainer.
---

# Lúcio 3D: edição vertical com texto cinético

O resultado é um mp4 1080×1920, 30 fps, com a voz do usuário, em Remotion + three.js. A base é `modelo/`, a edição aprovada em 24/11/2026 (vídeo tutorial do REAPER).

## Três camadas: o que é global e o que é de cada vídeo

1. **Estilo (vale para todo vídeo, não muda):** texto cinético, mosaico/chicote, sons por palavra e por evento, mix em -14 LUFS, Lúcio em pixel art, cenário de blocos, CTA. Está no fluxo abaixo, em `boas_praticas.md` e no núcleo de cenas (`cenas_nucleo.ts`).
2. **Formato (muda com o tipo de vídeo):** o que o vídeo conta e quais cenas usa. Cada formato tem um arquivo em `formatos/`:
   - `formatos/tutorial.md`: ensina a fazer algo num programa (REAPER, DAW). Cenas em `cenas_daw.ts`. **Pronto.**
   - `formatos/historia.md`: conta a história de algo (do VS, da guitarra). Usado em "O que é o VS" (25/11/2026, aprovado); cenas em `cenas_vs.ts`.
   - `formatos/anuncio_produto.md`: anúncio de um produto do usuário, refeito da fala dele (LN Stems, Multipista, Montar repertório: aprovados em 26/11/2026). Peças comuns em `src/ln_kit.ts` de `multipista-auto` ou `montar-repertorio`; copie para o projeto novo.
   - Outro tipo (lista, curiosidade, comparação): crie `formatos/<nome>.md` copiando a estrutura de `historia.md`.
3. **Vídeo (muda a cada vez):** roteiro, textos da tela, `padrao`, imagens, músicas e `NOTAS.md` do projeto. Fica em `roteiro.json`, nunca no código.

Regra de ouro: o **estilo** não se discute nem se refaz a cada vídeo. O que muda é o formato e o conteúdo. Se um pedido novo pedir algo que o estilo não tem, crie uma cena nova no padrão visual existente (veja `referencias/cenas.md`), em vez de mudar a edição.

## Leia quando chegar a hora
- `referencias/boas_praticas.md`: o que deu errado e o que o usuário aprovou. **Leia sempre, antes de começar.**
- `formatos/<formato>.md`: estrutura de roteiro, cenas e materiais do tipo de vídeo. Leia na etapa 0.
- `referencias/roteiro_json.md`: como descrever o vídeo (blocos, textos, plano de cenas, sons). Etapa 4.
- `referencias/cenas.md`: as cenas prontas por pacote, chaves, opções e como criar uma nova. Etapa 4.
- `referencias/exemplo_roteiro.json`: o vídeo aprovado inteiro neste formato (tutorial). Copie trechos dele.
- `referencias/imagens.md`: gerar poses no ChatGPT e preparar prints. Se faltar imagem.

## Autonomia e aprovações

O usuário prefere que você execute e resolva. Pare só nestes pontos, porque são caros de refazer ou só ele decide:
1. **Roteiro:** texto aprovado antes da gravação.
2. **Cenas novas:** se o formato exigir cenas que não existem (história, por exemplo), mostre a lista do que vai criar, com uma linha por cena, antes de programar. Inclua as **fantasias** do Lúcio já passadas pelo filtro da música (`boas_praticas.md`, "Literalidade"), para ele vetar antes de gerar.
3. **Render:** com o plano aprovado, vá até a **prévia em vídeo** sem parar nos quadros (ele cobrou "cadê a prévia?"). Depois disso, pedido de correção já autoriza a nova prévia. Se disser que vai ter mais alterações, espere e trabalhe com quadros parados.
   **CTA:** pergunte no plano quais CTAs entram. O padrão são dois: `seguir` no meio e `comenta` no fim. Mesmo se ele disser "sem CTA", deixe a emenda fácil (cena seguinte com `trans` mosaico).
   **Anúncio? (pergunte SEMPRE, logo na etapa 0, com AskUserQuestion):** "Esse vídeo também vai rodar como anúncio?". Todo vídeo é para Reels; alguns também viram anúncio. Se sim, entregue **as duas versões** no mesmo pedido, sem perguntar de novo (veja 7c): `NOME_FINAL` (Reels: `seguir` + `comenta`) e `NOME_ANUNCIO` (sem `seguir`, sem `comenta`, com o CTA `anuncio` no fim).
4. **Duração:** se a montagem passar de `maximo` (padrão 70 s), avise antes do render e proponha o que cortar.

**Imagens e 3D que faltarem:** não peça ao usuário e não pare para perguntar. Ele autorizou gerar tudo no ChatGPT (Chrome dele, já logado): veja `referencias/imagens.md`. Ele quer o produto pronto.

Se ele pedir só uma correção, corrija só ela e use `--so`. Não mexa no que foi aprovado.

## Fluxo

### 0. Entender o pedido e escolher o formato
- Identifique o formato (tutorial, história, outro) e leia `formatos/<formato>.md`.
- **Se o usuário mandar um vídeo para refazer neste estilo:** o vídeo dele é a referência de **conteúdo e ritmo**. A edição é a deste modelo, não a do vídeo original.
  1. Transcreva a fala com tempo (`tools/1_analisar.mjs` no áudio do vídeo). Use a fala **palavra por palavra**.
  2. Divida em blocos por ideia (uma frase ou duas). Para cada bloco, diga que cena do modelo cobre o que aparece ali: cena pronta, cena nova ou só texto cinético sobre o fundo.
  3. Mostre a tabela "bloco → cena" e a lista de cenas novas ao usuário. Só então siga.
  4. Se precisar entender como o original foi feito (planos, efeitos), a skill `rea-video` serve de apoio. Não copie a edição dele.
- Se o usuário só mandar o tema, proponha a estrutura do formato, sem escrever o roteiro todo antes de ele aprovar a estrutura.

### 1. Roteiro
Se ele mandar vídeo ou texto de referência, **use a fala dele palavra por palavra** e não escreva roteiro novo sem pedido. Entregue em blocos numerados com a entonação: MAIÚSCULA na palavra forte, `/` respiro, `//` pausa, ♪ onde entra música, e uma linha de intenção por bloco. Conte ~3 palavras/s mais a duração das músicas e **mostre a estimativa total**.

### 2. Lista de materiais, de uma vez só
Mande uma lista única, para não pedir em parcelas. O que pedir depende do formato (veja `formatos/<formato>.md`). Sempre:
- Narração limpa, sem música embaixo. Se algo for gravado à parte, o nome do arquivo diz o que é (`pedir_pra_seguir`, não `cta`).
- Imagens que só ele tem (prints, perfil), com o que precisa ser escondido. O que puder ser gerado (poses, objetos, lugares), **você gera** no ChatGPT; não peça.
- Textos que só ele sabe (mensagem do direct, oferta, datas e nomes que precisam estar certos).
- Se houver música: uma pasta MÚSICAS com WAV de 2 a 4 s por trecho, começando no tempo 1, com o BPM no nome.

### 3. Projeto e análise
```
cp -r <skill>/modelo <pasta do usuário>/<nome>      # depois: npm install, ou junção com o node_modules de outro projeto
node tools/1_analisar.mjs <todos os áudios>
```
Ele mostra os trechos de fala com tempo, e o BPM provável das músicas. Compare com o roteiro e **relate as diferenças**. O que vale é o que foi falado: números, nomes, datas e CTA saem da voz, e o roteiro se ajusta.

### 4. Escrever `src/roteiro.json`
Um arquivo só descreve o vídeo: blocos (corte e texto), textos da tela, plano de cenas e sons. As cenas se prendem a **palavras** (`"erro":"C.fora"`), nunca a segundos digitados. Assim, trocar a voz não quebra nada. Preencha `padrao` (textos de overlay do vídeo) sempre.

### 5. Montar e conferir
```
node tools/2_montar.mjs      # corta silêncios, encurta pausas, iguala volumes, encaixa músicas, alinha palavras
node tools/3_conferir.mjs    # tela × fala, chaves fora de ordem, ritmo, textos grandes, arquivos que faltam
node tools/4_efeitos.mjs     # efeitos + mix em -14 LUFS
```
Cada linha `CONFERIR` do passo 2 é uma palavra em que roteiro e ouvido divergem. O whisper troca "tá" por "está", "pra" por "para" e "xote" por "shot": essas são normais. O resto, ouça ou transcreva o trecho sozinho e corrija. Não siga com ERRO no passo 3.

### 6. Quadros
`node tools/5_quadros.mjs [cenas] [n]` e abra `out/quadros.jpg`. Olhe cada cena com a lista do final. Corrija e repita só as cenas afetadas.

### 7. Render
```
node tools/6_render.mjs NOME                # tudo
node tools/6_render.mjs NOME --so=menu,cta  # refaz só essas cenas e junta com as outras
```
Cada render ganha número novo (`_v1`, `_v2`), porque o usuário pode estar com o anterior aberto. Use `--so` apenas se áudio e tempos não mudaram; mudou a montagem, renderize tudo. Um vídeo de 85 s leva uns 6 min: rode em segundo plano.

### 7b. CTAs aprovados (colar, não refazer)
`ctas/` guarda os CTAs prontos, com voz e efeitos, do vídeo aprovado do REAPER: `seguir` (4,7 s), `comenta` (9,8 s, "comenta PRODUÇÃO", curso em 7 dias) e `anuncio` (14,8 s, aula gratuita + "clique em saiba mais", só para a versão anúncio, veja 7c). Some **14,5 s** na estimativa de duração.
```
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena comenta@fim
```
`seguir@cena`: o CTA entra antes dessa cena, numa virada de assunto por volta dos 15 a 20 s; ela precisa ter `trans` mosaico. Se o vídeo tem outra oferta ou palavra de comentário, use as cenas `seguir`/`cta` do núcleo com voz nova. O Metrô aparece nos dois; avise.

### 7c. Versão anúncio (só se ele disse que o vídeo vai para anúncio)
Anúncio não pede para seguir nem para comentar: quem vê o anúncio não é seguidor e o botão do Instagram é "Saiba mais". Então a versão anúncio:
- **tira o `seguir`** do meio (a emenda fica com o mosaico, a cena seguinte já tem `trans` mosaico);
- **troca o `comenta` pelo `anuncio`** no fim: voz "Se você quer aprender produção musical do absoluto zero até o mais avançado, eu preparei uma aula totalmente gratuita (...) Clique em saiba mais e eu te vejo do outro lado." (14,8 s). Tela: card da aula com selo GRÁTIS, instrumentos riscados, barra "som pronto", botão azul "Saiba mais" com toque e setas para baixo (para o botão real do anúncio).
```
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena comenta@fim   # Reels
node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_ANUNCIO anuncio@fim             # anúncio
```
Duração do anúncio: base + 14,8 s (Reels: base + 14,5 s). Se ele mandar **outro áudio** de anúncio (outra oferta), transcreva, refaça a cena com a voz nova a partir de `referencias/anuncio/` (`overlay.tsx` = textos e cards, `shot.ts` = cena 3D, `sfx_cta.js` = efeitos), renderize e substitua `ctas/anuncio.*` só se ele disser que o novo vira o padrão. Feito pela primeira vez em 25/11/2026 no vídeo do REAPER (`lucio-teste/out/LUCIO_ANUNCIO.mp4`).

### 8. Entrega
Confira `out/folha.jpg`, quadros e volume, e mande a versão alta e a `_celular`. Diga em poucas linhas o que mudou em relação ao roteiro e o que ele precisa olhar antes de postar. Diga o que você não verificou (você mede o áudio, mas não ouve). Atualize `NOTAS.md` do projeto.

## Olhar em cada quadro (vale para todo formato)
- Texto não cobre rosto, não encosta nas bordas, não cai sobre fundo da mesma cor.
- Lúcio inteiro ou cortado de propósito; nunca meio rosto por acidente de câmera.
- Personagem faz o que a palavra diz; figurino combina com o assunto; tatuagem só no braço esquerdo.
- O fundo combina com o assunto (música: trilhas, ondas, notas; história: época e lugar). Nada de espaço ou mosaico genérico.
- O que a cena mostra fica visível depois do evento (o botão "Seguindo" não pode ficar atrás da seta).
- Privacidade: sem terceiros, família, "Seguido por" ou caminhos de pasta.
- Itens do formato (ex.: ponteiro e menus no tutorial): ver `formatos/<formato>.md`.

## Estado do código (para quem for mexer)
- Overlays de `index.tsx` (cta, contador, metrô, corrida, fora, estilos) e os sons de `cta` e palcos em `4_efeitos.mjs` leem as chaves de `cenas.json`. Os demais sons e os tempos dentro de `cenas_*.ts` continuam fixos (tempo de ensaio): `cenas.json` só muda junto com eles.
- Pacotes de cenas: `cenas_base.ts` (peças), `cenas_nucleo.ts` (vale para qualquer vídeo), `cenas_daw.ts` (tutorial), `cenas_estilos.ts` (estilos musicais). `cenas.ts` agrega.
- Renderizado de ponta a ponta em "O que é o VS" (25/11/2026): montagem, efeitos, render, texto, transições e `cenas_vs.ts` funcionam. As cenas de `cenas_daw.ts` e `cenas_estilos.ts` ainda **não** foram renderizadas depois da reorganização: rode `5_quadros` nelas antes de confiar.
- `2_montar` aceita `"tempos":{"n":"audio/palavras.json"}` (tempo das palavras pronto, sem whisper); `tools/alinhar.mjs` gera esse arquivo.
