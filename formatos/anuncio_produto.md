# Formato: anúncio de produto (vende um produto do usuário)

Primeiro uso: LN Stems (26/11/2026), refeito de um anúncio gravado em selfie. Projeto: `G:\CLAUDE LÚCIO\lucio-3d-short\projetos\ln-stems`, cenas em `src/cenas_ln.ts`.

## Estrutura de roteiro (vem da fala dele, palavra por palavra)
1. **Dor ou promessa** ("você não vai precisar mais fazer isso"): mostre o jeito ruim e um X gigante.
2. **Onde funciona** (dentro do REAPER): tela desenhada com o painel do produto.
3. **Oferta** (pagamento único, preço): objeto que mostra a oferta (moeda 1x no baú, etiqueta riscada).
4. **O que faz**: a ação do produto, literal (uma track que se abre em faixas e o Lúcio toca cada instrumento).
5. **Prova** ("do jeito que você já sabe"): tela organizada e certo verde.
6. **CTA da própria fala** ("clica em Saiba Mais"): botão 3D com ponteiro, setas para baixo e Lúcio apontando para baixo (N_DESCE).
7. **Garantia** (vitalício, suporte): infinito de cubos dourados e selo.
8. **Despedida**: Lúcio acenando, botão Saiba mais.

Também usado em Multipista automático (`multipista-auto`, cenas_mp.ts) e Montar repertório (`montar-repertorio`, cenas_mr.ts), aprovados em 26/11/2026. As peças comuns ficam em `src/ln_kit.ts`.

## Regras deste formato
- Nomes de arquivos, pastas e músicas na tela: use os nomes reais dele (pergunte no plano). Música de terceiros no print vira "MÚSICA 01".
- Palavras que o whisper ouviu em dúvida (há música embaixo): liste no plano e confirme antes do render.
- A fala já é o CTA: **não cole** seguir, comenta nem `anuncio`. Pergunte só se ele quer também uma versão Reels.
- Preço na tela só se ele pedir (pergunte no plano). Nunca invente valor.
- Cor de destaque do produto (LN Stems: dourado `#e8c46a`) no texto, no botão e no mosaico.
- Áudio de anúncio já editado costuma ter música por baixo: avise no plano e peça a narração crua se ele tiver.
- Música de terceiros no começo do vídeo original (demonstração): corte, não use.

## Cenas (`cenas_ln.ts`, copie e troque o conteúdo para outro produto)
nao (site lento + X), dentro (monitor com REAPER e painel), uma (moeda 1x cai no baú), abre (track vira 5 faixas, Lúcio toca cada uma), sabe (tela + certo), saibamais (botão, ponteiro, setas), vitalicio (infinito + selo), espero (tchau + botão).
