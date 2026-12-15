# Cubicforge modding guide


A mod is a folder with a `mod.json` file and its textures. It can add **blocks**, **items** and
**recipes** to the game and, with a Lua script, react to what happens in the game.

There are two levels:

| Level | `level` in mod.json | What it can do |
| --- | --- | --- |
| 1 — Data | `"data"` | Blocks, items and recipes described in `mod.json`. It can also be made inside the game. |
| 2 — Script | `"script"` | Everything in level 1, plus a Lua script (`main.lua`) that reacts to events: using an item, clicking or breaking a block, time going by. |

Ready-made examples: the folders `Mods/example_gems` (level 1) and `Mods/example_script` (level 2),
which ship with the game.

---

## 1. Where mods live

- `Saved/Mods/<id>`: mods made in the game and downloaded ones. The **Open mods folder** button of
  the Mods screen opens this folder.
- `Mods/<id>`: mods copied next to the game.

The folder name is the mod's **id**.

## 2. Turning on and testing

1. On the main menu, open **Mods**.
2. Click the mod, then **Enable**.
3. Restart the game (a **Restart now** button shows at the top). Mods load when the game starts,
   so every change to a mod needs a restart.
4. Pick the worlds the mod goes into: on the **Mods** tab of **Create new world**, or with the
   **Mods** button next to **Play** of a saved world. Each world uses only the mods checked in it;
   the others stay out of that world (no recipes, items or scripts), with no restart.
5. If something goes wrong, the mod's page lists it under **Problems**. Script messages go to the
   game log (`Saved/Logs/Cubeforge.log`).

After **Look for mods again**, new mods copied into the folder show up in the list.

A mod that is off in the Mods screen does not load and does not show in the worlds' lists. When a
world that uses it opens, the game warns and lets you enable and restart, go to the Mods screen or
continue without it (its blocks and items leave that world).

## 2.1 Modpacks

A modpack bundles several mods and, optionally, a world to start from. It only makes new worlds;
its mods also show up in the Mods screen, to use in worlds that already exist.

- **Mods → Create modpack**: name and description in both languages, author, version, the mods
  and the start world (one of the saved worlds). Saving copies the mods into the pack.
- On the modpack's page, **Create world** opens the new world screen with the pack already set.
- Only the one who made the modpack can change it. Every save gives the pack a new revision, and
  the worlds made from it get the new mods when they open (nothing the world has changes).
- In a world, **Edit modpack in this world** unlocks its mods for that world only. While it is on,
  the world gets no pack updates; turning it off brings them back.

A modpack is a folder in `Saved/Modpacks/<id>` (made in the game) or `Modpacks/<id>` (copied
next to the game):

```
my_pack/
  modpack.json
  icon.png            (optional)
  mods/<mod id>/      (the pack's mods, complete)
  world/              (optional: world.json and dim*.dat of the start world)
```

```json
{
  "id": "my_pack",
  "name": { "pt": "Meu pack", "en": "My pack" },
  "description": { "pt": "...", "en": "..." },
  "author": "Your name",
  "version": "1.0.0",
  "revision": 1,
  "mods": ["example_gems", "example_script"]
}
```

## 3. Making a mod in the game (level 1)

**Mods → Create mod** opens the editor:

- **Info**: name and description in Portuguese and English, author, version and category.
- **Blocks** and **Items**: the form of each one, with its textures.
- **Recipes**: the 3x3 grid. Click a slot and pick the item from the list below.
- **Textures**: a 64x64 pixel editor with pencil, eraser, fill, colour picker, palette and undo.

The editor writes `mod.json` and the textures into the mod folder. You can keep editing the files
by hand afterwards.

---

## 4. The mod.json file

```json
{
  "id": "my_mod",
  "name": { "pt": "Meu mod", "en": "My mod" },
  "description": { "pt": "O que o mod faz.", "en": "What the mod does." },
  "author": "Your name",
  "version": "1.0.0",
  "category": "items",
  "level": "data",
  "blocks": [],
  "items": [],
  "recipes": []
}
```

| Field | What it is |
| --- | --- |
| `id` | 2 to 32 characters: lower case letters, digits and `_`. It is the prefix of the mod's keys (`my_mod:ruby`). |
| `name`, `description` | Text in `pt` and `en`. Every text the player sees needs both languages. |
| `author`, `version` | Shown on the mod's card and page. |
| `category` | Shelf of the Mods screen: `blocks`, `items`, `tools`, `food`, `decoration` or `gameplay`. |
| `level` | `"data"` or `"script"`. |
| `script` | Level 2 only: the Lua file (default `main.lua`). |

The mod's icon is the `icon.png` file in its folder (optional).

### 4.1 Textures

- PNG files **inside the mod folder** (for example `textures/ruby.png`).
- The game uses 64 x 64 pixels. Images of another size are resized, so draw at 64x64 for an exact
  result.
- Transparent parts show through on items.

### 4.2 Blocks

```json
{
  "id": "ruby_block",
  "name": { "pt": "Bloco de rubi", "en": "Block of Ruby" },
  "texture": "textures/ruby_block.png",
  "hardness": 5,
  "tool": "pickaxe",
  "minPickaxe": 3,
  "light": 4
}
```

| Field | Default | What it is |
| --- | --- | --- |
| `id` | — | Id of the block inside the mod. The block's item is made with it, with the key `<mod>:<id>`. |
| `name` | — | Name in `pt` and `en`. |
| `texture` | — | One file for every face, or `{ "all", "top", "bottom", "side" }` (missing ones use `all`). |
| `hardness` | `1.5` | How long it takes to break. |
| `tool` | `"pickaxe"` | Tool that breaks it fast: `pickaxe`, `axe`, `shovel` or `hand`. |
| `minPickaxe` | `0` | Pickaxe level it needs to drop anything: 0 none, 1 wood, 2 stone, 3 iron, 4 gold, 5 diamond, 6 cindrite. |
| `light` | `0` | Light the block gives off (0 to 15). |
| `transparent` | `false` | Lets light through and shows what is behind it (like glass). |
| `falls` | `false` | Falls when nothing is under it (like sand). |
| `drops` | the block itself | Item it drops when broken (see "Referring to items"). |
| `dropCount` | `1` | How many it drops. |

### 4.3 Items

```json
{
  "id": "ruby_sword",
  "name": { "pt": "Espada de rubi", "en": "Ruby Sword" },
  "texture": "textures/ruby_sword.png",
  "type": "sword",
  "damage": 8,
  "durability": 1200
}
```

| Field | Default | What it is |
| --- | --- | --- |
| `id`, `name`, `texture` | — | As for blocks (the texture is the icon). |
| `type` | `"material"` | `material`, `food`, `fuel`, `sword`, `pickaxe`, `axe`, `shovel` or `hoe`. |
| `stack` | `64` | Max stack (1 to 64). Swords and tools always stack to 1. |
| `food`, `saturation` | `0` | Food: hunger it restores and its saturation (0 to 20). |
| `fuel` | `0` | Seconds it burns in a furnace (any item type). |
| `damage` | `1` | Damage of a hit. |
| `durability` | `250` | Uses of swords and tools. |
| `speed` | `1` | Breaking speed of tools. |
| `tier` | — | Pickaxes: their level (1 wood to 6 cindrite), which decides the ores they mine. |

### 4.4 Recipes

**Crafting, shaped** (up to 3 x 3; a space is empty; the mirrored recipe works too; larger than
2 x 2 needs the crafting table):

```json
{ "type": "shaped", "pattern": ["R", "R", "S"], "keys": { "R": "ruby", "S": "Stick" }, "result": "ruby_sword", "count": 1 }
```

**Crafting, shapeless** (up to 9 ingredients, anywhere in the grid):

```json
{ "type": "shapeless", "ingredients": ["ruby_block"], "result": "ruby", "count": 9 }
```

**Furnace**:

```json
{ "type": "smelting", "input": "Diamond", "result": "ruby", "count": 2 }
```

`count` goes from 1 to 64.

### 4.5 Referring to items and blocks

- An item of the same mod: just its id (`"ruby"`).
- An item of the game: its key (`"Stick"`, `"Ingot(Iron)"`, `"Block(Stone)"`). The full list, with
  the names in both languages, is in [Keys.md](Keys.md).
- An item of another mod: `"<mod id>:<item id>"`. The blocks and items of every mod load before the
  recipes, so a mod's recipe can use another mod's item.

---

## 5. Script mods (level 2)

In `mod.json`, use `"level": "script"`. The game runs `main.lua` once, when it starts. The script
makes its content with `cf.block`, `cf.item` and `cf.recipe` (the same fields as `mod.json`) and
hands over functions that the game calls later, when things happen.

```lua
cf.item {
  id = "coin",
  name = { pt = "Moeda da sorte", en = "Lucky coin" },
  texture = "textures/coin.png",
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

The `mod.json` of a script mod can hold just the header, or also `blocks`, `items` and `recipes`:
both add up.

### 5.1 Making content (only while the script loads)

| Function | What it does |
| --- | --- |
| `cf.block{...}` | Makes a block. Also takes `on_use = function(e)` (right click on the block) and `on_break = function(e)` (after it breaks). Returns its key (`"my_mod:id"`). |
| `cf.item{...}` | Makes an item. Takes `on_use = function(e)` (right click with the item in hand). Returns its key. |
| `cf.recipe{...}` | Makes a recipe. |

### 5.2 Events

`cf.on(name, function(e) ... end)` listens to a game event:

| Event | When |
| --- | --- |
| `"world_start"` | The world has just loaded. |
| `"tick"` | Every frame of the game (`e.dt` = seconds since the last one). Keep it light. |
| `"block_break"` | The player is breaking a block (it is still there). |

Every function gets a table `e` with what is known about the event:

| Field | What it is |
| --- | --- |
| `e.name` | The event's name (`"use"`, `"break"`, `"tick"`...). |
| `e.x`, `e.y`, `e.z` | The block involved (only when there is one). |
| `e.block` | Name of the block (`"Stone"`, `"my_mod:crystal"`). |
| `e.item` | Key of the item involved or in hand. |
| `e.dt` | Seconds of the frame (in `tick`). |
| `e.sneaking` | The player is crouching. |

Returning `true` from an `on_use` means "handled": the game skips the item's or block's normal
action.

### 5.3 Actions

| Function | What it does |
| --- | --- |
| `cf.get_block(x, y, z)` | Name of the block there (`nil` when the place is not loaded). |
| `cf.set_block(x, y, z, name)` | Puts a block by name. Returns `true` when it worked. |
| `cf.give(item, count)` | Gives items to the player (count defaults to 1). |
| `cf.message(text)` | Short message in the middle of the screen. |
| `cf.player_pos()` | The player's position: `x, y, z`. |
| `cf.tr(pt, en)` | The text in the game's language. Use it for every message. |
| `cf.log(...)`, `print(...)` | Writes to the game log. |
| `cf.id`, `cf.lang` | The mod's id and the game's language (`"pt"` or `"en"`). |

Names and keys follow the "Referring to items" rule: the bare id works for the mod's own things.
Items and blocks have different names: the glass item is `Block(Glass)` (for `cf.give` and recipes)
and the block is `Glass` (for `cf.get_block` and `cf.set_block`). Both are in [Keys.md](Keys.md).

### 5.4 Script limits

The script runs in a closed area, so a mod cannot break the game or the computer:

- It has the `string`, `table`, `math`, `utf8` and `coroutine` libraries, plus the basic functions.
- It has **no** access to files, network, the system or other scripts (`io`, `os`, `require`,
  `load`, `dofile` and `string.dump` do not exist).
- It uses at most 64 MB of memory.
- Loading the script may take up to 50 million instructions, and each event up to 2 million. An
  endless loop is stopped with the error "the script took too long".
- An error in an event goes to the log and the game carries on. After 50 errors the mod's functions
  are no longer called until the game restarts.

The script's variables last while the game is open, but they are not saved with the world.

---

## 6. Tips

- Start by copying `Mods/example_gems` or `Mods/example_script` and changing the `id`.
- Every text the player sees must be in Portuguese and in English (`name`, `description` and the
  messages, with `cf.tr`).
- If an item or block does not show up, look at **Problems** on the mod's page: a missing texture,
  a repeated id or a wrong item key shows there.
