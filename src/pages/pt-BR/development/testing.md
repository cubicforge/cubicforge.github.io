# Testes

## Testes automáticos

Dê dois cliques em **`Testes.bat`**: o jogo abre, roda os testes automáticos (`-cftest`) e fecha sozinho. No
fim mostra as falhas, se houver, e a linha `CFTEST fim: N falhas`. O log completo fica em `Saved/Logs/cft.log`.

Pela linha de comando:

```powershell
& "C:\Program Files\Epic Games\UE_5.8\Engine\Binaries\Win64\UnrealEditor.exe" "$PWD\Cubeforge.uproject" -game -windowed -ResX=960 -ResY=540 -cftest -nosound -log=cft.log
```

Todo recurso novo entra com teste, e o resultado esperado é `CFTEST fim: 0 falhas`.

## Testes de automação da Unreal

```powershell
node Tools/run_tests.js
```

Roda os testes que o editor lista em Tools > Test Automation sem abrir o editor e grava um relatório em
`Saved/TestReport/index.html`.

## Prints de verificação

O jogo tem cenas prontas para tirar prints (a imagem vai para `Saved/cfshot.png`). Alguns exemplos:

- Cavernas: `-cfshot -cfnomobs -cfui=cavernas -cfcave=<mushroom|crystal|magma|geode|lake|abyss|lichen>`.
- Melhorias: `-cfshot -cfui=upgrades`.
- Lava e água escorrendo: `-cfshot -cfui=lavaflow`.
