# Estrutura do projeto

## Pastas

| Pasta | O que tem |
| --- | --- |
| `Source/Cubeforge/Public`, `Private` | Código do jogo, em C++. Os arquivos começam com `Cf`. |
| `Source/Cubeforge/Private/Editor` | Commandlets do editor, como o importador de modelos (`CfImportModels`). |
| `Content/Cubeforge` | Assets da Unreal: atlas, materiais, modelos importados, sons. |
| `Import` | Fontes dos assets: `atlas.png`, `icons3d.png` e os modelos `.obj`. |
| `Tools` | Scripts que geram texturas, ícones e materiais. |
| `Config` | Configuração da Unreal. |
| `Docs` | Mapa do código (`CODEMAP.md`), PDF da documentação e guias de mods. |

## Arquivos centrais

- `CfBlockTable.inl`, `CfItemTable.inl` e `CfSoundTable.inl`: tabelas de blocos, itens e sons, com os nomes em português e em inglês.
- `CfWorldGen*.cpp`: geração do mundo (terreno, biomas, cavernas, minérios), um arquivo por dimensão. As estruturas ficam em `CfStructures*.cpp`.
- `CfMesher.cpp`: transforma os chunks em malha, com luz suave, oclusão e luz colorida.
- `CfVoxelWorld.cpp`: carrega e descarrega chunks e guarda as edições.
- `CfMobs*.cpp`: a base dos mobs e um arquivo por família; o spawner fica em `CfMobsSpawner.cpp`.
- `CfSave.cpp`: mundos salvos em `Saved/Worlds`.
- `CfLang.cpp`: textos da interface nas duas línguas.

## Regras do código

- Programação orientada a objetos: o comportamento que muda de um bloco, item ou mob para outro fica numa subclasse com método virtual.
- Arquivos que passam de ~1000 linhas são divididos por classe ou família (`CfMobsFarm.cpp`, `CfScreensMachines.cpp`...).
- Texturas sempre em 64 × 64 px por tile.
- Todo texto que o jogador vê tem as versões em português e em inglês.
- O mapa do código (`Docs/CODEMAP.md`) é gerado por `node Tools/gen_docs.js`.
