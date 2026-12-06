---
name: lucio-3d-short
description: Edição "Lúcio 3D" para vídeos verticais 9x16 de qualquer assunto: Lúcio em pixel art em cenários 3D de blocos, texto cinético, transições de mosaico e chicote, efeitos sonoros e CTA. Serve para tutoriais, histórias, anúncios e outros formatos. Use quando o usuário pedir "vídeo 3D do Lúcio", "Lúcio 3D", "estilo motion", "nesse estilo/modelo", mandar um vídeo de referência para refazer nessa edição, ou mandar narração e músicas prontas para montar. Para pixel art 2D use pixel-art-short.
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
- `referencias/ctas_e_anuncio.md`: CTAs aprovados e versão anúncio. Etapas 7b e 7c.
- `referencias/estado_codigo.md`: só para quem for mexer no código.

## Autonomia e aprovações

O usuário prefere que você execute e resolva. Pare só nestes pontos, porque são caros de refazer ou só ele decide:
1. **Roteiro:** texto aprovado antes da gravação.
2. **Cenas novas:** se o formato exigir cenas que não existem (história, por exemplo), mostre a lista do que vai criar, com uma linha por cena, antes de programar. Inclua as **fantasias** do Lúcio já passadas pelo filtro da música (`boas_praticas.md`, "Literalidade"), para ele vetar antes de gerar.
3. **Render:** com o plano aprovado, vá até a **prévia em vídeo** sem parar nos quadros (ele cobrou "cadê a prévia?"). Depois disso, pedido de correção já autoriza a nova prévia. Se disser que vai ter mais alterações, espere e trabalhe com quadros parados.
   **CTA (variantes, roteiro único das três skills de edição: `G:\CLAUDE LÚCIO\.claude\skills\pixel-art-short\tecnicas\roteiro.md`, seção "CTAs"):**
   - **Reels + comentário:** `seguir` depois do bloco 3 (~20 s, "no meio") e `comenta` no fim.
   - **Reels só seguir:** só o `seguir`; o fecho termina sozinho, sem `comenta`.
   - **Anúncio:** sem `seguir`, só o CTA do fim (`anuncio`, "clique em saiba mais").
   - **Áudios oficiais: `G:\CLAUDE LÚCIO\CTA'S`** (`CTA SEGUIR`, `CTA PRODUÇÃO`, `CTA ANÚNCIO`; `CTA LN` pendente). O `seguir` é **fixo**. A **palavra do comentário vem do tema e não se pergunta**: automação → LN; produção musical em geral → PRODUÇÃO (o `comenta` de `ctas/` é o PRODUÇÃO). Mesmo se ele disser "sem CTA", deixe a emenda fácil (cena seguinte com `trans` mosaico).
   **Variante de saída (pergunte SEMPRE, logo na etapa 0, com AskUserQuestion):** Reels + comentário, Reels só seguir, Anúncio, ou Reels + Anúncio. Todo vídeo é para Reels; alguns também viram anúncio. Se for Reels + Anúncio, entregue **as duas versões** no mesmo pedido, sem perguntar de novo (veja 7c): `NOME_FINAL` (Reels) e `NOME_ANUNCIO` (sem `seguir`, sem `comenta`, com o CTA `anuncio` no fim).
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
Se ele mandar vídeo ou texto de referência, **use a fala dele palavra por palavra** e não escreva roteiro novo sem pedido.

Quando ele pedir o roteiro (ou chegar só com um tema), siga o **roteiro único das três skills de edição**: `G:\CLAUDE LÚCIO\.claude\skills\pixel-art-short\tecnicas\roteiro.md`. Em resumo:
- **Pergunta de abertura (ao iniciar a skill, sem roteiro pronto):** "Você já tem a ideia do roteiro (rascunho com o porquê de cada ponto) ou quer me dar só o tema para eu pesquisar?". Com rascunho, ele é a matéria-prima; eu só confiro fatos, encaixo nos blocos e enxugo.
- Depois, pergunte uma vez: o tema pede **contexto histórico**? (padrão: não; é escolha do tema, não do estilo; o `formatos/historia.md` só entra quando sim), a **variante de CTA** e se grava falando ou só voz. Sem tema, 8 a 10 ideias.
- Pesquisa com fontes no topo do `SCRIPT.md`; até 70 s, ~210 palavras.
- Estrutura de 8 blocos: gancho, nome/definição, como funciona (uma coisa mostrável por frase), demonstração em primeira pessoa, virada, prova, a verdade, fecho. O CTA de seguir cai depois do bloco 3 (~20 s).
- Tabela de blocos neutra de estilo; aqui a coluna "o que a tela mostra" vira a cena do modelo (cena pronta, cena nova ou texto cinético).
- **Texto para o locutor** sempre, no `SCRIPT.md` e no chat: só a fala, **texto normal, sem barras nem marcas de ritmo** (o ritmo é do locutor; linha em branco entre blocos), MAIÚSCULAS, ♪ com duração. Todos os CTAs são áudios prontos da pasta `G:\CLAUDE LÚCIO\CTA'S` e ficam de fora (só ♪).

Entregue em blocos numerados com a entonação (MAIÚSCULA na palavra forte, ♪ onde entra música, uma linha de intenção por bloco; sem `/` nem `//`). Conte ~3 palavras/s mais a duração das músicas e **mostre a estimativa total**.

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

### 7b. CTAs aprovados e 7c. Versão anúncio
`ctas/` guarda os CTAs prontos (`seguir` 4,7 s, `comenta` 9,8 s, `anuncio` 14,8 s). Some **14,5 s** (Reels) ou **14,8 s** (anúncio) na estimativa. Colar: `node tools/7_colar_ctas.mjs out/NOME_v1.mp4 NOME_FINAL seguir@cena comenta@fim` (Reels) e `... NOME_ANUNCIO anuncio@fim` (anúncio: sem `seguir` e sem `comenta`). **Reels só seguir:** só `seguir@cena`, sem `comenta@fim` (some só 4,7 s). Detalhes, textos, variantes e como trocar a oferta ou a palavra do comentário: `referencias/ctas_e_anuncio.md`.

### 8. Entrega
Confira `out/folha.jpg`, quadros e volume, e mande a versão alta e a `_celular`. Diga em poucas linhas o que mudou em relação ao roteiro e o que ele precisa olhar antes de postar. Diga o que você não verificou (você mede o áudio, mas não ouve). Atualize `NOTAS.md` do projeto.

### 9. Limpeza ao aprovar (obrigatória, pedido do usuário em 03/12/2026)
Assim que ele aprovar, sem perguntar de novo, apague tudo o que não é a entrega final nem vai servir em vídeo futuro. Em `out/` ficam **só os finais aprovados** (ex.: `NOME_FINAL_vN.mp4` e `NOME_ANUNCIO_vN.mp4`); saem as prévias, as versões antigas, as `_celular`, `out/cenas/`, `out/cta_*`, `out/q/`, quadros, folhas e scripts temporários. Saem também `voice/`, `node_modules/`, a cópia de `ctas/` e `gpt/` (as folhas do ChatGPT; os recortes ficam em `public/lucio/`). Ficam: `src/`, `tools/`, `public/`, `audio/`, `NOTAS.md`, `SCRIPT.md` e `package*.json`, que são pequenos e servem para refazer ou reaproveitar poses. Diga quanto espaço liberou e registre a limpeza no `NOTAS.md`.

## Olhar em cada quadro (vale para todo formato)
- Texto não cobre rosto, não encosta nas bordas, não cai sobre fundo da mesma cor.
- **Área segura do Instagram (regra fixa, 03/12/2026):** textos, legendas e elementos essenciais só em **x 60–960, y 300–1500** (topo 300, base 420, esquerda 60, direita 120 livres); os 285 px de cima e de baixo só com fundo/cenário. Detalhes, motivo e a conferência com guias em `G:/CLAUDE LÚCIO/.claude/skills/pixel-art-short/tecnicas/area_segura.md`.
- Lúcio inteiro ou cortado de propósito; nunca meio rosto por acidente de câmera.
- Personagem faz o que a palavra diz; figurino combina com o assunto; tatuagem só no braço esquerdo.
- O fundo combina com o assunto (música: trilhas, ondas, notas; história: época e lugar). Nada de espaço ou mosaico genérico.
- O que a cena mostra fica visível depois do evento (o botão "Seguindo" não pode ficar atrás da seta).
- Privacidade: sem terceiros, família, "Seguido por" ou caminhos de pasta.
- Itens do formato (ex.: ponteiro e menus no tutorial): ver `formatos/<formato>.md`.
