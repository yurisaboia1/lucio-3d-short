# Cenas prontas (`src/cenas_*.ts`, `src/cenas.json`)

O código das cenas está em pacotes: `cenas_base.ts` (peças e `add`), `cenas_nucleo.ts` (gancho, fala, vinil, explica, ceu, seguir, cta), `cenas_daw.ts` (mesa, arrastar, metro, fora, contador, notempo, menu, dial, corrida) e `cenas_estilos.ts` (capas, estilos, palcos). `cenas.ts` só junta os pacotes; para um vídeo sem um tema, tire a linha `import` dele.

| Cena | Mostra | Chaves (em ordem) | Opções (`op`) |
|---|---|---|---|
| gancho | Monitor gigante no sertão, flashes | | |
| fala | Lúcio se monta em cubos e fala | gesto | |
| capas | Capas de disco e vinil girando | | |
| estilos | Cor, figurino e nome a cada batida (6) | | `poses`, `nomes` (6 cada) |
| mesa | Lúcio de costas no computador | | |
| arrastar | Ponteiro puxa o arquivo para a trilha | pega, solta | `arquivos` (3; o do meio é puxado), `pasta` |
| metro | Metrô entra no foco de luz | entra | |
| fora | X gigante, onda torta, música errada | erro, musica | `legenda` |
| contador | Número sobe até o BPM | numero, legenda | `legenda`, `bpm` |
| notempo | Grid verde, certo, Lúcio na guitarra | certo, musica | |
| vinil | Vinil gigante e onda (respiro) | | |
| menu | Programa com botão direito, submenu e lupa | clique, item, sub, opcoes, escolha | `menu`, `submenu`, `submenuInicio`, `trilhas`, `programa` |
| explica | Lúcio e Metrô no estúdio | | |
| dial | Botão de BPM e guia esticando | v1, v2, respeita | `bpm1`, `bpm2` |
| corrida | Anda devagar e dispara | rapido | |
| palco_forro / _pisadinha / _xote / _romantico | Palco do estilo, dança na música | nome, musica | `bpm`, `poses` |
| ceu | Sobe numa coluna de blocos | sobe, topo, fim | |
| seguir | Celular 3D com o perfil, clique em Seguir | mostra, seguir, festa | `botao` |
| cta | Comentário, direct, barra de 7 dias | isso, comenta, palavra, envia, direct, dias, fim | `palavra`, `arroba`, `pronto`, `fazendo` |

- **menu:** itens como no programa; `>` no fim = seta, `+` no começo = marcado, `-` = separador. A lupa mostra 5 itens do submenu a partir de `submenuInicio`, e `escolha` marca o **terceiro**. A seta clica na onda da primeira trilha.
- **palco de outro gênero:** use o palco mais próximo com `poses` do figurino novo, ou crie um `stage(...)`.
- Os números dentro das cenas são "tempo de ensaio": fixos, ligados ao tempo real pelas chaves. Mude a hora das coisas pelas chaves, não pelos números.

## Cena nova
1. No pacote certo (`cenas_nucleo.ts` se vale para qualquer vídeo, ou um novo `cenas_tema.ts` importado em `cenas.ts`): `add('nome',a,b,()=>{const{scene,cam}=base(45);...return{scene,cam,up:t=>{...return{bloom:.35}}}})`. Use uma faixa livre de tempo (300+), com `t` indo de `a` a `b`.
2. Em `cenas.json`: `"nome":{"a":300,"b":304,"chaves":{"evento":301.5}}`.
3. Em `4_efeitos.mjs`, no `SONS`: os sons nos mesmos tempos.
4. `5_quadros.mjs nome 6` e olhar.

Peças: `office`, `desk`, `chair`, `music` (parede de trilhas), `mark` (X/certo), `bars`, `gridFloor`, `stage`, `phone`, `motes`, `Vox` (blocos), `Lucio.pose`, `Metro.pose`, `beat(t)` (grave da música), `relogio(t)` (segundos desde a batida 1). Texto e número por cima da cena: componentes em `index.tsx`, com guarda `cenaAtual()`.
Regras de câmera: lente 40 a 45, Lúcio entre 2,5 e 3,3 de altura; largura visível ≈ 0,43 × distância (lente 42).

## Pacotes por formato
- **Núcleo (qualquer vídeo):** gancho, fala, explica, vinil, ceu, seguir, cta.
- **Tutorial (`cenas_daw.ts`):** mesa, arrastar, metro, fora, contador, notempo, menu, dial, corrida.
- **Estilos musicais (`cenas_estilos.ts`):** capas, estilos, palcos.
- **VS / música ao vivo (`cenas_vs.ts`):** aprovado em 25/11/2026. Servem de base para história e conceitos de música:

| Cena | Mostra | Chaves |
|---|---|---|
| banda | banda em cubos que cresce a cada instrumento | quatro, teclado, coral, metais, orquestra |
| vs | letreiro e bloco de áudio que se divide em faixas | vs, divide, faixas |
| faixas | Lúcio toca um instrumento por faixa | f2 a f6, solta |
| estudio70 | estúdio antigo, pilha crescendo, emoções | cresce, impossivel, palco |
| ano | show grande de época com o ano aceso | ano, banda |
| fita | gravador de rolo, operador aperta o play | gravador, dispara, vivo |
| play | close no botão e banda acompanhando | play, tocam |
| evolucao | câmera passa por 4 máquinas, sem o Lúcio | e1 a e4 |
| reaper | tela com trilhas, automação, clique e guia | reaper, separados, auto, clique, guia |
| fone | clique no fone × público ouvindo | fone, publico, so |
| mutar | muta uma faixa, o resto segue | mutar, palco, continua |
| completa | notebook puxa a banda | banda, sem |
| crescer | poucos músicos, som grande | poucos, grande, organizado, vivo |

  Textos e objetos dessas cenas são do VS: para outro tema, copie a cena e troque o conteúdo. As poses `N_*` e `LT_S*` precisam estar em `poses` do `roteiro.json`.
- **História (`cenas_historia.ts`):** ainda não existe; parta de `ano`, `evolucao` e `estudio70` e de `formatos/historia.md`.

Só a cena `vinil` aceita frase em `y` 420; nas outras ela cai sobre o conteúdo.
