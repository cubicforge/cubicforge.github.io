# Guia de criação de mods do Cubicforge


Um mod é uma pasta com um arquivo `mod.json` e as texturas dele. Ele pode acrescentar **blocos**,
**itens** e **receitas** ao jogo e, com um script em Lua, reagir ao que acontece no jogo.

Existem dois níveis:

| Nível | `level` no mod.json | O que dá para fazer |
| --- | --- | --- |
| 1 — Dados | `"data"` | Blocos, itens e receitas descritos no `mod.json`. Também dá para criar pelo próprio jogo. |
| 2 — Script | `"script"` | Tudo do nível 1, mais um script Lua (`main.lua`) que reage a eventos: usar um item, clicar ou quebrar um bloco, o tempo passando. |

Exemplos prontos: as pastas `Mods/example_gems` (nível 1) e `Mods/example_script` (nível 2), que vêm
com o jogo.

---

## 1. Onde ficam os mods

- `Saved/Mods/<id>`: os mods criados no jogo e os baixados. O botão **Abrir pasta de mods** da tela
  de Mods abre essa pasta.
- `Mods/<id>`: mods copiados ao lado do jogo.

O nome da pasta é o **id** do mod.

## 2. Ativar e testar

1. Na tela inicial, abra **Mods**.
2. Clique no mod e em **Ativar**.
3. Reinicie o jogo (o botão **Reiniciar agora** aparece no alto). Os mods carregam quando o jogo
   abre, por isso toda mudança no mod pede reiniciar.
4. Escolha em quais mundos o mod entra: na aba **Mods** de **Criar novo mundo**, ou no botão
   **Mods** ao lado de **Jogar** de um mundo salvo. Cada mundo usa só os mods marcados nele; os
   outros ficam de fora daquele mundo (sem receitas, itens nem scripts), sem precisar reiniciar.
5. Se algo der errado, a página do mod mostra a lista em **Problemas**. Mensagens dos scripts vão
   para o log do jogo (`Saved/Logs/Cubeforge.log`).

Depois de **Procurar mods de novo**, mods novos copiados para a pasta aparecem na lista.

Um mod desativado na tela de Mods não carrega e não aparece na lista dos mundos. Ao abrir um mundo
que usa esse mod, o jogo avisa e deixa ativar e reiniciar, ir para a tela de Mods ou continuar sem
ele (os blocos e itens dele somem daquele mundo).

## 2.1 Modpacks

Um modpack junta vários mods e, se quiser, um mundo para começar. Ele só cria mundos novos; os mods
dele também aparecem na tela de Mods, para usar em mundos que já existem.

- **Mods → Criar modpack**: nome e descrição nas duas línguas, autor, versão, os mods e o mundo
  inicial (um dos mundos salvos). Ao salvar, o jogo copia os mods para dentro do pack.
- Na página do modpack, **Criar mundo** abre a criação de mundo já com o pack.
- Só quem criou o modpack pode mudá-lo. Cada vez que ele salva, o pack ganha uma revisão nova, e os
  mundos feitos com ele recebem os mods novos ao abrir (nada do que o mundo já tem muda).
- No mundo, **Editar modpack neste mundo** libera mexer nos mods só naquele mundo. Enquanto estiver
  ligado, o mundo não recebe as atualizações do pack; ao desligar, volta a receber.

Um modpack é uma pasta em `Saved/Modpacks/<id>` (os feitos no jogo) ou `Modpacks/<id>` (os
copiados para junto do jogo):

```
meu_pack/
  modpack.json
  icon.png            (opcional)
  mods/<id do mod>/   (os mods do pack, completos)
  world/              (opcional: world.json e dim*.dat do mundo inicial)
```

```json
{
  "id": "meu_pack",
  "name": { "pt": "Meu pack", "en": "My pack" },
  "description": { "pt": "...", "en": "..." },
  "author": "Seu nome",
  "version": "1.0.0",
  "revision": 1,
  "mods": ["example_gems", "example_script"]
}
```

## 3. Criar pelo jogo (nível 1)

Em **Mods → Criar mod** abre o editor:

- **Informações**: nome e descrição em português e inglês, autor, versão e categoria.
- **Blocos** e **Itens**: o formulário de cada um, com as texturas.
- **Receitas**: a grade 3x3. Clique num espaço e escolha o item na lista de baixo.
- **Texturas**: um editor de pixels 64x64, com lápis, borracha, preencher, conta-gotas, paleta e
  desfazer.

O editor grava o `mod.json` e as texturas na pasta do mod. Dá para continuar editando os arquivos à
mão depois.

---

## 4. O arquivo mod.json

```json
{
  "id": "meu_mod",
  "name": { "pt": "Meu mod", "en": "My mod" },
  "description": { "pt": "O que o mod faz.", "en": "What the mod does." },
  "author": "Seu nome",
  "version": "1.0.0",
  "category": "items",
  "level": "data",
  "blocks": [],
  "items": [],
  "recipes": []
}
```

| Campo | O que é |
| --- | --- |
| `id` | De 2 a 32 caracteres: letras minúsculas, números e `_`. É o prefixo das chaves do mod (`meu_mod:rubi`). |
| `name`, `description` | Texto em `pt` e `en`. Todo texto que o jogador vê precisa das duas línguas. |
| `author`, `version` | Aparecem no cartão e na página do mod. |
| `category` | Prateleira da tela de Mods: `blocks`, `items`, `tools`, `food`, `decoration` ou `gameplay`. |
| `level` | `"data"` ou `"script"`. |
| `script` | Só no nível 2: o arquivo Lua (padrão `main.lua`). |

O ícone do mod é o arquivo `icon.png` da pasta (opcional).

### 4.1 Texturas

- Arquivos PNG **dentro da pasta do mod** (por exemplo `textures/rubi.png`).
- O jogo usa 64 x 64 pixels. Imagens de outro tamanho são redimensionadas, então desenhe em 64x64
  para ficar exato.
- Partes transparentes ficam vazadas nos itens.

### 4.2 Blocos

```json
{
  "id": "bloco_de_rubi",
  "name": { "pt": "Bloco de rubi", "en": "Block of Ruby" },
  "texture": "textures/bloco_de_rubi.png",
  "hardness": 5,
  "tool": "pickaxe",
  "minPickaxe": 3,
  "light": 4
}
```

| Campo | Padrão | O que é |
| --- | --- | --- |
| `id` | — | Id do bloco dentro do mod. O item do bloco é criado junto, com a chave `<mod>:<id>`. |
| `name` | — | Nome em `pt` e `en`. |
| `texture` | — | Um arquivo para todas as faces, ou `{ "all", "top", "bottom", "side" }` (cima, baixo e lados; o que faltar usa `all`). |
| `hardness` | `1.5` | Quanto demora para quebrar. |
| `tool` | `"pickaxe"` | Ferramenta que quebra rápido: `pickaxe`, `axe`, `shovel` ou `hand`. |
| `minPickaxe` | `0` | Nível de picareta para soltar algo: 0 nenhum, 1 madeira, 2 pedra, 3 ferro, 4 ouro, 5 diamante, 6 cindrita. |
| `light` | `0` | Luz que o bloco emite (0 a 15). |
| `transparent` | `false` | Deixa a luz passar e mostra o que está atrás (como vidro). |
| `falls` | `false` | Cai quando não tem nada embaixo (como areia). |
| `drops` | o próprio bloco | Item que solta ao quebrar (ver "Como citar itens"). |
| `dropCount` | `1` | Quantos solta. |

### 4.3 Itens

```json
{
  "id": "espada_de_rubi",
  "name": { "pt": "Espada de rubi", "en": "Ruby Sword" },
  "texture": "textures/espada_de_rubi.png",
  "type": "sword",
  "damage": 8,
  "durability": 1200
}
```

| Campo | Padrão | O que é |
| --- | --- | --- |
| `id`, `name`, `texture` | — | Como nos blocos (a textura é o ícone). |
| `type` | `"material"` | `material`, `food`, `fuel`, `sword`, `pickaxe`, `axe`, `shovel` ou `hoe`. |
| `stack` | `64` | Pilha máxima (1 a 64). Espadas e ferramentas ficam sempre em 1. |
| `food`, `saturation` | `0` | Comida: quanto de fome mata e a saturação (0 a 20). |
| `fuel` | `0` | Segundos que queima na fornalha (qualquer tipo de item). |
| `damage` | `1` | Dano do golpe. |
| `durability` | `250` | Usos de espadas e ferramentas. |
| `speed` | `1` | Velocidade de quebrar das ferramentas. |
| `tier` | — | Picaretas: o nível (1 madeira a 6 cindrita), que decide os minérios que ela tira. |

### 4.4 Receitas

**Bancada, com formato** (até 3 x 3; espaço é vazio; a receita espelhada também vale; maior que
2 x 2 precisa da bancada):

```json
{ "type": "shaped", "pattern": ["R", "R", "S"], "keys": { "R": "rubi", "S": "Stick" }, "result": "espada_de_rubi", "count": 1 }
```

**Bancada, sem formato** (até 9 ingredientes, em qualquer posição):

```json
{ "type": "shapeless", "ingredients": ["bloco_de_rubi"], "result": "rubi", "count": 9 }
```

**Fornalha**:

```json
{ "type": "smelting", "input": "Diamond", "result": "rubi", "count": 2 }
```

`count` vai de 1 a 64.

### 4.5 Como citar itens e blocos

- Um item do próprio mod: só o id (`"rubi"`).
- Um item do jogo: a chave dele (`"Stick"`, `"Ingot(Iron)"`, `"Block(Stone)"`). A lista completa,
  com os nomes nas duas línguas, está em [Keys.md](Keys.md).
- Um item de outro mod: `"<id do mod>:<id do item>"`. Os blocos e itens de todos os mods entram
  antes das receitas, então a receita de um mod pode usar o item de outro.

---

## 5. Mods com script (nível 2)

No `mod.json`, use `"level": "script"`. O jogo roda o `main.lua` uma vez, quando abre. O script
cria o conteúdo com `cf.block`, `cf.item` e `cf.recipe` (os mesmos campos do `mod.json`) e passa
funções que o jogo chama depois, quando as coisas acontecem.

```lua
cf.item {
  id = "moeda",
  name = { pt = "Moeda da sorte", en = "Lucky coin" },
  texture = "textures/moeda.png",
  on_use = function(e)
    cf.give("Diamond", 1)
    cf.message(cf.tr("Sorte!", "Lucky!"))
    return true
  end,
}

cf.on("block_break", function(e)
  if e.block == "Stone" then cf.give("Stick", 1) end
end)
```

O `mod.json` de um mod com script pode ter só o cabeçalho, ou também ter `blocks`, `items` e
`recipes`: as duas coisas se somam.

### 5.1 Criar conteúdo (só enquanto o script carrega)

| Função | O que faz |
| --- | --- |
| `cf.block{...}` | Cria um bloco. Aceita também `on_use = function(e)` (clique direito no bloco) e `on_break = function(e)` (depois que ele quebra). Devolve a chave (`"meu_mod:id"`). |
| `cf.item{...}` | Cria um item. Aceita `on_use = function(e)` (clique direito com o item na mão). Devolve a chave. |
| `cf.recipe{...}` | Cria uma receita. |

### 5.2 Eventos

`cf.on(nome, function(e) ... end)` escuta um evento do jogo:

| Evento | Quando |
| --- | --- |
| `"world_start"` | O mundo acabou de carregar. |
| `"tick"` | Todo quadro do jogo (`e.dt` = segundos desde o anterior). Deixe leve. |
| `"block_break"` | O jogador está quebrando um bloco (ele ainda está lá). |

Toda função recebe uma tabela `e` com o que se sabe do evento:

| Campo | O que é |
| --- | --- |
| `e.name` | O nome do evento (`"use"`, `"break"`, `"tick"`...). |
| `e.x`, `e.y`, `e.z` | O bloco envolvido (só quando existe um). |
| `e.block` | Nome do bloco (`"Stone"`, `"meu_mod:cristal"`). |
| `e.item` | Chave do item envolvido ou na mão. |
| `e.dt` | Segundos do quadro (no `tick`). |
| `e.sneaking` | O jogador está agachado. |

Devolver `true` num `on_use` quer dizer "já cuidei disso": o jogo não faz a ação normal do item ou
do bloco.

### 5.3 Ações

| Função | O que faz |
| --- | --- |
| `cf.get_block(x, y, z)` | Nome do bloco no lugar (`nil` se o lugar não está carregado). |
| `cf.set_block(x, y, z, nome)` | Coloca um bloco pelo nome. Devolve `true` se deu certo. |
| `cf.give(item, quantidade)` | Dá itens ao jogador (a quantidade padrão é 1). |
| `cf.message(texto)` | Mensagem curta no meio da tela. |
| `cf.player_pos()` | Posição do jogador: `x, y, z`. |
| `cf.tr(pt, en)` | O texto na língua do jogo. Use sempre nas mensagens. |
| `cf.log(...)`, `print(...)` | Escreve no log do jogo. |
| `cf.id`, `cf.lang` | O id do mod e a língua do jogo (`"pt"` ou `"en"`). |

Nomes e chaves seguem a regra de "Como citar": só o id serve para o que é do próprio mod. Item e
bloco têm nomes diferentes: o item do vidro é `Block(Glass)` (para `cf.give` e receitas) e o bloco é
`Glass` (para `cf.get_block` e `cf.set_block`). Os dois estão em [Keys.md](Keys.md).

### 5.4 Limites do script

O script roda numa área fechada, para que um mod não estrague o jogo nem o computador:

- Tem as bibliotecas `string`, `table`, `math`, `utf8` e `coroutine`, além das funções básicas.
- **Não tem** acesso a arquivos, rede, sistema ou outros scripts (`io`, `os`, `require`, `load`,
  `dofile` e `string.dump` não existem).
- Usa no máximo 64 MB de memória.
- Carregar o script pode levar até 50 milhões de instruções, e cada evento até 2 milhões. Um laço
  sem fim é parado com o erro "the script took too long".
- Um erro num evento vai para o log e o jogo segue. Depois de 50 erros, as funções do mod param de
  ser chamadas até o jogo reiniciar.

As variáveis do script duram enquanto o jogo está aberto, mas não são salvas no mundo.

---

## 6. Dicas

- Comece copiando `Mods/example_gems` ou `Mods/example_script` e mudando o `id`.
- Todo texto que o jogador vê precisa estar em português e em inglês (`name`, `description` e as
  mensagens com `cf.tr`).
- Se um item ou bloco não aparece, veja **Problemas** na página do mod: textura que não existe, id
  repetido ou chave de item errada aparecem ali.
