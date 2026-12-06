# Imagens

## Autorização permanente para gerar no ChatGPT
O usuário autorizou (24/11/2026) gerar **qualquer imagem ou ativo 3D** que o vídeo precisar no ChatGPT, no Chrome dele já logado, sem perguntar a cada vez. Ele quer o **produto pronto**: se faltar pose, objeto, lugar, retrato ou textura, gere em vez de pedir a ele.
- Continua valendo: nunca digitar senha, nunca trocar de conta, nunca enviar dados pessoais ou prints com terceiros nos prompts.
- Mostre ao usuário, na entrega, o que foi gerado (lista com miniaturas em `out/` ou nos quadros), para ele vetar o que não gostar.
- Pessoa real: gere em pixel art estilizada, nunca "foto de" alguém. Marca ou logotipo: só se o usuário pedir.
- Se o ChatGPT recusar ou o Chrome não estiver conectado, diga e use a melhor alternativa (cubos `Vox` no código), sem travar o resto.

## Ativos que não são o Lúcio (objeto, lugar, retrato, textura)
- Peça no mesmo estilo do personagem: pixel art na mesma grade, fundo **magenta puro #FF00FF** chapado, sem sombra, uma imagem por peça. Recorte com `node tools/recortar.mjs` para `public/` (pasta própria: `public/obj/`, `public/lugar/`).
- Para virar 3D no vídeo: use a imagem como plano com textura, ou monte o objeto em cubos (`Vox`) copiando as cores e a silhueta da imagem. Prefira cubos quando o objeto aparece girando ou de perto.
- Liste os nomes novos em `imagens` do `roteiro.json`.

## Poses novas do Lúcio (ChatGPT no Chrome do usuário, já logado)
- Anexe 1 a 3 poses existentes como referência (P01, A02 e uma parecida; **nunca** G03, G08, G09, G14, G15, que têm a tatuagem no braço errado). As oficiais estão em `G:\CLAUDE LÚCIO\pixel-art-short\REFERÊNCIAS\GERAR_HD\unificada`.
- Peça: mesmo personagem, pixel art com a mesma grade, corpo inteiro, altura igual à referência, fundo **magenta puro #FF00FF** chapado, sem sombra, tatuagem só no antebraço esquerdo, roupa e instrumento descritos. Uma imagem por pose.
- Confira se a imagem é nova (nº de imagens na conversa aumentou) antes de baixar. Se a segunda mensagem ficar sem enviar, clique em enviar.
- Salve em `gpt/LT_NOME1.png` e rode `node tools/recortar.mjs`. Vai para `public/lucio/`. Roupa roxa usa nome `LT_P*` (recorte mais cuidadoso).
- Veja o recorte ampliado: buracos, magenta sobrando, braço tatuado errado. Depois ponha o nome em `poses` do roteiro.
- **Folha com 2 quadros (padrão atual):** peça os dois quadros da mesma ação lado a lado, mesma altura e um vão magenta entre eles. Salve em `gpt/novas/VSN_NOME.png` e rode `node tools/recortar2.mjs NOME=B` (B = pixels reais por pixel da arte). Sai `N_NOMEa.png` e `N_NOMEb.png`. Fundo branco: `tools/branco_magenta.mjs` antes.
- Faça a lista de poses **a partir das palavras do roteiro** (uma linha por palavra que pede ação) e gere tudo de uma vez, antes de programar as cenas. Passe cada fantasia pelo **filtro da música** (`boas_praticas.md`): profissão fora do mundo da música sai da lista.
- Se o ChatGPT não gerar (só responde texto), mande o mesmo pedido de novo. Para baixar, use fetch na própria página e um link de download, não o botão do site.
- Já existem (Trigger, `N_`, sufixo a/b, em `trigger-de-caixa/public/lucio`): professor PROF, cozinheiro CHEF, máquina/moedor CONV, lupa LUP, plugando cabo PLUG, três dedos TRES, microfone MIC, apaixonado AMOR, bumbo BUM, chimbal CHI, sanfona SAN, cowboy COW, caixa feliz CX / não gosta CXR. **Não reusar** ENC (encanador) e PICO (alpinista): reprovadas.
- Confira todas numa folha só: tatuagem no antebraço esquerdo, tamanho da cabeça, riscos soltos. E confira se a mensagem com o anexo certo foi enviada (uma vez veio a bateria repetida no lugar do baixo).
- Já existem (VS, `N_`, sufixo a/b): tocando bateria BAT, baixo BX, teclado TEC, guitarra GT1/GT2, efeitos EFX, cantando VOZ, notebook LAP, braços abertos VAZ, anos 70 E1 a E4, estúdio S1 a S3 (S2b e S3a com cabelo um pouco maior; E2a sem tatuagem visível).
- Já existem: forró F1/F2, pisadinha P1/P2, xote X1/X2, romântico R1/R2, rock K1, reggae G1, sentado de costas SENT1/2, celular CEL1, digitando DIG1, comemorando mensagem MSG1 (todas com `LT_`).

## Prints
- **Programa:** copie nomes, ordem, marcações e onde o menu abre para a tela desenhada. Confira BPM e versão contra a fala.
- **Perfil do Instagram:** nunca use o original. Gere `public/insta/perfil.png` (botão Seguindo) e `perfil_seguir.png`, 1320 px de largura, com "Seguido por", família e outras pessoas escondidos. A cena mostra só os 2330 px de cima. Se o botão mudar de lugar, passe `op.botao` `[x,y,l,a]` em pixels do print.
- Mostre ao usuário o que ficou visível (seguidores, oferta, link) e pergunte antes de postar.
