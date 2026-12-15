# Testing

## Automated tests

Double-click **`Testes.bat`**: the game opens, runs the automated tests (`-cftest`) and closes on its own. At
the end it shows the failures, if any, and the line `CFTEST fim: N falhas`. The full log is in `Saved/Logs/cft.log`.

From the command line:

```powershell
& "C:\Program Files\Epic Games\UE_5.8\Engine\Binaries\Win64\UnrealEditor.exe" "$PWD\Cubeforge.uproject" -game -windowed -ResX=960 -ResY=540 -cftest -nosound -log=cft.log
```

Every new feature comes with a test, and the expected result is `CFTEST fim: 0 falhas`.

## Unreal automation tests

```powershell
node Tools/run_tests.js
```

Runs the tests the editor lists under Tools > Test Automation without opening the editor and writes a report
to `Saved/TestReport/index.html`.

## Verification screenshots

The game has ready-made scenes for screenshots (the image goes to `Saved/cfshot.png`). Some examples:

- Caves: `-cfshot -cfnomobs -cfui=cavernas -cfcave=<mushroom|crystal|magma|geode|lake|abyss|lichen>`.
- Upgrades: `-cfshot -cfui=upgrades`.
- Flowing lava and water: `-cfshot -cfui=lavaflow`.
