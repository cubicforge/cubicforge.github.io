# Measuring performance

## Flight benchmark

`-cfbench` flies along a fixed path over a fixed world, measures every frame and writes the result to
`Saved/cfbench.txt` (average FPS, 1% low, CPU and GPU times, memory and the list of hitches), then quits. It
also works in the packaged (Shipping) game, which writes to `%LOCALAPPDATA%\Cubeforge\Saved`.

```powershell
& "C:\Program Files\Epic Games\UE_5.8\Engine\Binaries\Win64\UnrealEditor.exe" "$PWD\Cubeforge.uproject" -game -nosound -cfbench -seed=4242 -cfnomobs -cftime=0.35 -cfnocycle
```

`-cfbenchsecs=N` changes the length (40 s by default). `-cfbenchcsv` also records Unreal's CSV profile.

## Weaker PC profiles

`Tools/bench_profiles.js` runs the same test several times, each in a weaker PC profile, and writes a table
to `Saved/BenchProfiles/<date>/results.md`:

```powershell
node Tools/bench_profiles.js --gfx=low,medium
```

- **CPU:** the game uses only the first N logical processors and the Windows power plan caps the maximum clock (restored at the end).
- **Graphics:** `-cfquality`, `-cfrenderdistance`, `-cfresscale` and `-cfshadows` change the video settings for the benchmark only.
- **GPU:** the script does not slow the graphics card down; underclock it or run the game on the integrated GPU.

`--list` shows the profiles and `--dry-run` only prints the commands.
