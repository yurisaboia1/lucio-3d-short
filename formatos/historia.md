# Formato: história (conta a história de algo)

Exemplos de tema: a história do VS, a história da guitarra. **Primeiro produzido: "O que é o VS" (25/11/2026, aprovado), que mistura conceito e história.** As cenas dele (`cenas_vs.ts`, tabela em `referencias/cenas.md`) existem. As da tabela abaixo são propostas e não existem: antes de programar, mostre a lista ao usuário e ajuste com o vídeo de referência dele.

## Estrutura de roteiro
1. **Gancho:** a pergunta ou o fato mais forte, com o objeto em destaque.
2. **Origem:** onde e quando começou (ano grande, lugar).
3. **Viradas:** de 3 a 6 marcos, um por bloco, em ordem de tempo. Cada marco tem ano, nome e o porquê de importar.
4. **Hoje:** o que ficou dessa história.
5. **CTA.**
Cada marco = um bloco de roteiro = uma cena. Evite bloco com mais de duas datas.

### Ritmo que funcionou no VS
Pergunta forte (7,5 s) → o que é (4 s) → exemplo concreto (5 s) → CTA seguir → problema da época (6 s) → marco com show de época (7 s) → como se fazia, por quem fazia (4 s) → evolução rápida sem personagem (5 s) → hoje (6 s) → como funciona no palco → vantagem → frase de fechamento → CTA comenta. Uma cena a cada 3 a 7 s, alternando mosaico, chicote e corte.

## Cenas a criar (proposta)
Todas no pacote novo `cenas_historia.ts`, importado em `cenas.ts`, usando as peças de `cenas_base.ts` (`Vox`, `Lucio`, `bg`, `motes`, `stage`).

| Cena | Mostra | Chaves sugeridas |
|---|---|---|
| ano | Número do ano gigante em cubos que gira e assenta, com a época no fundo | ano, nome |
| linha | Linha do tempo horizontal em blocos, a câmera anda pelos marcos | marco1, marco2, marco3 |
| objeto | O objeto (instrumento, equipamento) em cubos, girando em foco de luz | entra, destaque |
| lugar | Cenário do lugar ou da época, com o Lúcio chegando | chega, nome |
| pessoa | Personagem da história em pixel art, com nome e papel | entra, nome |
| antes_depois | Duas metades que se trocam | antes, depois |
| citacao | Frase de um personagem em tipografia grande, sem cenário carregado | frase |

Reaproveite do núcleo: gancho, fala, explica, vinil (respiro), ceu (sobe uma escada de marcos), seguir, cta.

## Materiais a pedir
- Roteiro ou texto de base com **datas e nomes conferidos** (o que for falado sai da voz; a conferência de fatos é do usuário).
- Imagens de época, pessoas e objetos, se ele quiser mostrar. Para pessoas reais, pergunte antes: pixel art estilizada ou foto.
- Música de fundo da época, se houver (opcional).

## Regras só deste formato
- Ano e nome na tela têm que ser **iguais ao falado**. `3_conferir` já checa texto × fala.
- Linha do tempo sempre cresce da esquerda para a direita (ordem de leitura).
- Cenário e figurino do Lúcio combinam com a época; uma pose nova pede `referencias/imagens.md`.
- Não invente fato, data ou citação que o usuário não disse.
