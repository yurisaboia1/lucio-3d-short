# `src/roteiro.json`

```json
{"titulo":"...","bpm":200,"arroba":"lucionetoof","programa":"REAPER","maximo":70,"pausaMax":0.2,"pausaNova":0.12,"sobra":0.3,
 "fontes":{"n":"../MÚSICAS/NARRAÇÃO.mp4"},
 "imagens":["insta/perfil","insta/perfil_seguir"], "poses":["LT_NOVA1"],
 "blocos":[ ... ], "plano":[ ... ], "sons":[ ... ]}
```
`padrao` (opcional) guarda os textos que mudam de vídeo para vídeo e valem para todas as cenas: `palavra` (comentário do CTA), `pronto` e `fazendo` (barra de 7 dias), `legenda` (contador e "fora"), `nomes` (6 nomes da cena `estilos`). O `op` de uma cena sobrepõe o `padrao`. Sem nenhum dos dois, valem os textos do vídeo do REAPER, então **sempre preencha `padrao` em vídeo novo**. Veja o exemplo.
`arroba` e `programa` também são por vídeo.
`imagens` e `poses` só listam o que não está embutido (`public/<imagem>.png`, `public/lucio/<pose>.png`).

## Blocos (ordem = ordem no vídeo)
Fala: `{"id":"C","fonte":"n","de":12.87,"ate":14.05,"texto":"Essa aqui tá fora.","pausa":0.04,"textos":[...]}`
Música: `{"id":"gf","musica":"../MÚSICAS/GUIA.wav","pausa":0.06}` (`de`/`ate` opcionais para usar um trecho).
- `de`/`ate` vêm do `1_analisar`. `pausa` é o silêncio depois: 0.04 antes de música, 0.14 entre frases, 0.2 em virada.
- `id` só com letras, números e `_`. A frase de música fica na tela até a música acabar.
- `texto` é o que foi falado, com acentos. Use dígitos em números ("200", "7").

## Textos da tela
`{"L":["e achar o","#tempo","dela."],"y":270,"c":"#ff8a2a","sz":0.9,"tilt":-5,"fx":"bin","arc":true}`
- `L`: linhas, com **exatamente** as palavras da fala, na ordem. Prefixo: `*` larga gigante, `#` condensada gigante, `_` vazada, `~` fina. No máximo 4 linhas.
- `fx`: `bin` (vira 0/1 antes de formar; bom em explicação técnica), `type` (máquina de escrever). Sem `fx` é o texto cinético normal.
- `y` 215 a 270; `sz` 0.5 a 0.7 em frase técnica longa, 0.9 a 1.15 em palavra de impacto. `ate` (endereço, ex. `"E.tempo+0.6"`) encerra antes: use quando a cena mostra algo por trás do texto durante a música.
- Para esconder uma fala já mostrada pela cena (o número do contador), ponha a frase fora da tela: `"y":2100`.

## Endereços de tempo
`"A"` início do bloco, `"A>"` fim, `"A.palavra"`, `"A.palavra#2"` segunda vez, com `+0.2` ou `-0.1` no fim.

## Plano de cenas
`{"cena":"fora","de":"C","chaves":{"erro":"C.fora"},"op":{},"trans":"mosaico","cores":["#000","#c80a1e","#fff","#0fb5a5"]}`
- A cena dura até a próxima. Início em bloco entra 0,06 s antes da fala.
- `chaves` prendem momentos da cena a palavras, na ordem da tabela de `cenas.md`. Chave sem valor fica proporcional. `musica` é achada sozinha.
- `trans`: `mosaico` (clipes coloridos, som forte), `chicote` (arrasto lateral), `corte`. Alterne; mosaico em toda cena cansa.

## Sons extras
`{"em":"D.200","som":"impact","g":0.5}`. Sons: impact punch whoosh pop click tick ding riser boing buzz spark scr. Palavras, transições e eventos das cenas já têm som.
