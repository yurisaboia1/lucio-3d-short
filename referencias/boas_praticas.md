# Boas práticas (o que este estilo já ensinou)

Só entram aqui lições que valem para **qualquer** vídeo. O que é de um formato fica em `formatos/<formato>.md` (BPM, ponteiro, menus e fundos de música estão em `formatos/tutorial.md`). Particularidades de um vídeo ficam no `NOTAS.md` do projeto.

## O que o usuário aprovou
- Pixel Lúcio dentro de cenário 3D de blocos, texto grande que reage à palavra, Metrô (metrônomo) como parceiro.
- Tela do programa **desenhada**, com as opções reais copiadas do print. Ele preferiu isso ao print colado.
- Arquivo arrastado por um **ponteiro de mouse grande** em vista de cima. Não gostou do Lúcio puxando o arquivo.
- X gigante e "fora" na música fora do tempo; certo verde quando entra no tempo.
- Lúcio com roupa e instrumento de cada estilo; palco próprio por estilo.
- Lúcio de costas sentado no computador na "primeira coisa".
- Celular 3D com o perfil real, clique em Seguir e corações; CTA com comentário digitado, direct e barra de 7 dias.
- Muito efeito sonoro: um toque por palavra e um som por evento.

### Do vídeo "O que é o VS" (aprovado em 25/11/2026)
- **Pose literal por palavra:** "bateria, baixo, teclados..." = Lúcio tocando cada um, na palavra, com o som daquele instrumento.
- **2 quadros por pose**, alternando no ritmo, dão fluidez sem animação quadro a quadro.
- **Arco de emoção na cena:** curioso, espantado, mãos na cabeça, desanimado, conforme a frase anda.
- **Época de verdade:** show de arena dos anos 70 com palco alto, parede de amplificadores, plateia com isqueiros e o "70" aceso.
- **Ação mostrada por quem faz:** o operador aperta o play na palavra "disparar"; o close do botão volta depois.
- **Cena sem o Lúcio** quando o assunto é o objeto: a câmera passeia pelas máquinas.
- **Cena que transforma:** o notebook abre e puxa a banda; ele abraça o notebook no fim.
- **CTA colado do vídeo aprovado**, idêntico, com o mosaico dos dois lados.
- **Versão anúncio** (25/11/2026): sem pedir para seguir e sem "comenta"; no fim, CTA `anuncio` ("clique em saiba mais"), com setas para baixo apontando o botão real do anúncio. Sempre perguntar no início se o vídeo também vai para anúncio; se for, entregar Reels e anúncio juntos.

### Do vídeo "Trigger de caixa" (aprovado em 25/11/2026)
- **Fantasia literal que funcionou:** Lúcio **professor** em "vou te ensinar" (abertura, com quadro-negro), **cozinheiro** em "essa caixa tá uma beleza" (o "no ponto" do som), **moedor/máquina** que entra uma coisa e sai outra (o trigger trocando o som).
- **Fantasia literal que NÃO funcionou:** **encanador** para "vazamento" e **alpinista** para "pico". A palavra pedia, mas o figurino puxou o vídeo para fora da música.
- Muitas poses novas (32), uma por ideia, deixaram o vídeo "bem diferente dos outros", e foi isso que ele pediu.
- Tocar a peça na palavra (bumbo, chimbal, bateria, teclado) segue aprovado.

### Dos anúncios de produto LN Stems, Multipista automático e Montar repertório (aprovados em 26/11/2026)
- Três anúncios refeitos da fala dele, um projeto por vídeo (`ln-stems`, `multipista-auto`, `montar-repertorio`), sem CTA colado: a fala já fecha com "Saiba mais". Aprovados na primeira prévia, só com correção de texto.
- Aprovado: botão 3D "SAIBA MAIS" com ponteiro e setas para baixo, Lúcio apontando para baixo; etiqueta de preço riscada; tela do programa desenhada com as abas reais do print; track única que se abre em faixas com o Lúcio tocando cada instrumento.
- **Nomes de arquivo e pasta na tela são do usuário:** ele trocou Bateria.wav/Baixo.wav/Teclado.wav pelos nomes reais das pastas dele (VS Erro Gostoso, VS Flash, VS Sinais). Pergunte no plano quais nomes mostrar, em vez de inventar.
- **Whisper com música embaixo erra palavras parecidas** ("partes" por "pastas", "graves" por "grades"). Em anúncio com trilha, liste no plano as palavras duvidosas e pergunte antes do render.

## Literalidade: o filtro da música
A pose literal por palavra é o forte do estilo, mas **nem toda palavra vira fantasia**. Antes de gerar, passe cada fantasia por estas perguntas:
1. **Ela mantém o Lúcio no mundo da música/produção?** Professor (ensina música), cozinheiro (som "no ponto", receita), máquina que transforma (processa o som): sim. Encanador, alpinista, bombeiro, médico: não. A palavra é jargão técnico de áudio usado em sentido figurado ("vazamento" de microfone, "pico" de onda).
2. **A palavra é termo técnico de áudio?** Então mostre **a coisa de áudio**: vazamento = microfones captando a peça vizinha, ondas cruzando; pico = forma de onda com o topo aceso, medidor batendo no vermelho. O Lúcio reage (aponta, espanta-se) com a roupa normal.
3. **A fantasia dura a cena inteira?** Se ela aparece por menos de ~1,5 s ou troca no meio da fala, não use: vira troca de roupa repentina.
Na dúvida, prefira **instrumento, equipamento ou emoção** à profissão. Liste as fantasias no plano de cenas com uma linha de por quê, para o usuário vetar antes de gerar.

## O que corrigir antes de acontecer

| Erro que aconteceu | Como evitar agora |
|---|---|
| Cenas presas aos segundos da voz de teste; a voz nova exigiu um "mapa" e anchoragem | Cenas presas a palavras em `roteiro.json` |
| Roteiro novo escrito sem pedido (duas vezes) | Usar a fala dele; propor mudança à parte |
| Render gerado na hora errada e processos que continuaram rodando | Só renderizar quando mandar; ao parar, conferir `node`/`chrome` vivos |
| Vídeo de 84,9 s percebido só depois do render | `2_montar` avisa antes; estimar já no roteiro |
| Arquivo "CTA" que era outra coisa | Nome do arquivo diz o conteúdo; transcrever antes de usar |
| Texto da tela diferente da fala ("está", "o teu") percebido após render | Linhas `CONFERIR` e `3_conferir` antes do render |
| Menu cortado dos lados e Lúcio pela metade quando a câmera mudou | Mudou câmera = olhar os 4 quadros da cena de novo |
| Texto em cima do celular, da guia ou do rosto | Conteúdo importante abaixo de y≈620 px quando há frase de 3 linhas |
| Palavra larga encostando nas bordas | `*` com mais de 7 letras pede `sz` ≤ 0.8 |
| Refazer 6 min por causa de uma cena | `6_render --so=cena` |
| Arquivo final travado porque estava aberto | Versão numerada |
| Efeitos graves demais para celular | Médios presentes; corpo acima de ~150 Hz |
| Áudio final em -11,8 LUFS | `4_efeitos` ajusta sozinho para -14 |
| Fundo parecendo tijolo; brilho e aberração demais | Parede de trilhas com onda e MIDI; bloom ≤ 0.5, `ca` ≤ 0.012 fora de impacto |
| Correções aplicadas em pilha de scripts que restauravam cópias antigas | Editar `src/` direto; cópia de segurança só antes de mudança grande |
| Lúcio na mesma pose (apontando, andando) enquanto a fala cita coisas diferentes | Uma pose literal por palavra citada, 2 quadros cada; sem função na cena, o Lúcio sai |
| G03, G08, G09, G14, G15 com tatuagem no braço errado (Lúcio "diferente" no corte) | Não usar; há substitutas `N_GT1a/b` e `N_GT2a/b` no modelo |
| Parei nos quadros e ele cobrou a prévia | Prévia em vídeo ao fim da montagem, sempre |
| Corte entre dois desenhos do Lúcio mostrou diferença de rosto e tatuagem | Em corte seco com Lúcio dos dois lados, usar a **mesma** pose/desenho, ou trocar de plano |
| `words.json` antigo errava até 0,9 s | `tools/alinhar.mjs`: mediana de três medidas |
| CTA pedido só depois do final pronto | Decidir os CTAs no plano e somar 14,5 s na duração |
| Duração passou de 70 s por causa dos CTAs | Roteiro de até 55 s quando os dois CTAs entram |
| Pose gerada com cabelo maior, sem tatuagem ou com riscos soltos | Folha de conferência com todas as poses lado a lado (mesma altura) antes de usar; regerar a ruim |
| Promessa nova no meio do projeto mudou o CTA | CTA é um bloco próprio: trocar o texto não mexe no resto |
| Roupa do Lúcio mudou de repente (professor no meio de fala sem motivo) | Fantasia só na cena feita para ela; na mesma cena, a mesma roupa |
| Tela mostrava "500" e a fala dizia ReaSamplOmatic | O texto digitado na tela é o que a fala diz, mesmo que o vídeo original mostre outro |
| Som de exemplo (caixa) baixo perto da voz | Igualar pelos 100 ms mais fortes: exemplo dentro de ~1 dB da voz no premix |
| Encanador ("vazamento") e alpinista ("pico") ficaram fora do nicho | Filtro da música (seção acima): termo técnico de áudio mostra a coisa de áudio, não a profissão |
| Som de exemplo tirado de vídeo de celular: subir o ganho só subiu o chiado | Redutor de ruído + gate + ganho + limitador; medir de novo pelos 100 ms mais fortes |
| Acerto só de áudio refez a imagem junto | Guardar `src/env.json` antes; se só o áudio mudou, devolver o env e usar `--so` ou só o passo 4 |
| Vídeo acima de 70 s | Encurtar pausas e trechos de exemplo, nunca cortar fala dele |
| Lúcio "na plateia" ficou separado do público; pose de vocalista repetida; anéis e pontos azuis do áudio no rosto; duas skins na mesma época; pose antiga (G/N_GT1) com rosto diferente | (Monitoração de palco, 03/12/2026) Personagem na plateia = no meio de gente em cubos; variar poses do mesmo papel; efeito de áudio nunca no rosto (balão ao lado, luz em área); uma skin por época, tocando e não dançando; gerar poses novas na mesma conversa com P01 para o rosto bater |
| ChatGPT gerou o Lúcio com Strat preta e Les Paul (reprovado na hora) | A guitarra é sempre a Stratocaster vermelha, escudo branco, braço maple: anexar A03 ampliada em toda pose com a guitarra dele. Em fantasia de época, guitarra de época pode (aprovado: Les Paul nos anos 70) |

## Técnicas e armadilhas
- whisper: use `-nfa -dtw`; sem `-nfa` todo tempo volta -1. O tempo DTW é o **fim** da palavra. Transcreva bloco a bloco: no áudio inteiro ele pulou uma frase de dez segundos.
- Nunca alinhe voz com música por baixo: o erro chega a 3,7 s. Aqui a música entra depois, pela montagem.
- `ebur128` em mono mede 3 dB a menos que em estéreo. Meça sempre o arquivo estéreo.
- ffmpeg local: sem `-vsync` (use `-fps_mode`), sem `glob` (use `%03d`), `apad=pad_len` em vez de `pad_dur=.4`.
- Remotion: escala de render 0.5 ou 1; `gl=angle`; Chrome do sistema.
- Bash do Windows: não passar scripts com muitas aspas por heredoc; escrever o arquivo com a ferramenta Write.
- Emenda de vídeos prontos: cortar por número de quadro com `trim`, um arquivo sem perda por trecho, e contar os quadros que **saíram** (um trecho pode sair com 1 a menos); montar o áudio por essa contagem e medir o desvio por correlação. O `concat` num filtro só perdeu 295 quadros.
- Cor: os renders são `yuvj420p` (faixa cheia). Manter `yuvj` em todo passo, senão o contraste muda na emenda.
- Emenda invisível: fazer o corte no quadro em que o mosaico cobre a tela toda.
- Antes de reutilizar um trecho, olhar os 7 quadros de cada lado da borda: o flash branco ou o texto da cena vizinha vem junto.
- Bash: o `cd` persiste entre chamadas e atrapalha ferramentas seguintes; scripts longos vão pela ferramenta Write.
- Dança e metrônomo seguem o BPM real (`op.bpm`, sempre o valor dobrado). Música lenta usa metade.
- Corte de silêncio: -38 dB, sobra de 50 ms, pausas internas acima de 0,2 s viram 0,12 s. Deixe `//` de propósito com `pausaMax` maior.

## Próximas melhorias (ainda não feitas)
1. **Retenção:** gancho visual já no quadro 0 e capa escolhida; hoje o primeiro quadro é cenário com texto entrando.
2. **Duração:** testar versão de até 60 s, com músicas de 2 compassos em vez de 3 ou 4.
3. **Boca:** existem sprites de boca (B01 a B10); dá para sincronizar nos planos próximos em vez de só trocar pose.
4. **Dança:** duas poses por estilo é pouco para 4 s; gerar 4 por estilo.
   - **Tatuagem:** `notempo` (`cenas_daw.ts`) ainda usa G08 e G15, com o braço errado: trocar por `N_GT1`/`N_GT2` quando a cena for usada.
   - **CTA curto:** gravar um `comenta` de 5 a 6 s e um `seguir` de 3 s; hoje os dois somam 14,5 s.
   - **CTA sem Metrô:** o metrônomo só faz sentido no vídeo do REAPER; em outros temas, refazer os CTAs sem ele, se o usuário quiser.
   - **Música de fundo:** o VS ficou sem trilha contínua; testar uma base baixa do tema.
5. **Direct:** mostrar a mensagem real na tela, assim que o usuário mandar o texto.
6. **Frame-a-frame de borda:** manter texto e botões fora das áreas que o Instagram cobre (regra nova de 03/12/2026: x 60–960, y 300–1500; ver `pixel-art-short/tecnicas/area_segura.md`).
7. **Escuta:** pedir ao usuário uma escutada com fone e no alto-falante do celular antes de postar, e anotar o retorno aqui.

Quando o usuário corrigir algo, acrescente uma linha na tabela. Só o que vale para outros vídeos; particularidades ficam no `NOTAS.md` do projeto.
