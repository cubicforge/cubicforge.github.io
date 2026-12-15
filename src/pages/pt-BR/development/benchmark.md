# Medir o desempenho

## Benchmark de voo

`-cfbench` voa por um caminho fixo sobre um mundo fixo, mede cada quadro e grava o resultado em
`Saved/cfbench.txt` (FPS médio, 1% mais lentos, tempos de CPU e GPU, memória e a lista das travadas), e depois
fecha. Funciona também no jogo empacotado (Shipping), que grava em `%LOCALAPPDATA%\Cubeforge\Saved`.

```powershell
& "C:\Program Files\Epic Games\UE_5.8\Engine\Binaries\Win64\UnrealEditor.exe" "$PWD\Cubeforge.uproject" -game -nosound -cfbench -seed=4242 -cfnomobs -cftime=0.35 -cfnocycle
```

`-cfbenchsecs=N` muda a duração (padrão 40 s). `-cfbenchcsv` grava também o perfil CSV da Unreal.

## Perfis de PC fraco

`Tools/bench_profiles.js` roda o mesmo teste várias vezes, cada uma num perfil de PC mais fraco, e grava uma
tabela em `Saved/BenchProfiles/<data>/results.md`:

```powershell
node Tools/bench_profiles.js --gfx=low,medium
```

- **CPU:** o jogo usa só os primeiros N processadores lógicos e o clock máximo do plano de energia do Windows é limitado (volta ao normal no fim).
- **Gráficos:** `-cfquality`, `-cfrenderdistance`, `-cfresscale` e `-cfshadows` trocam as configurações de vídeo só durante o benchmark.
- **GPU:** o script não deixa a placa mais lenta; baixe o clock dela ou rode o jogo no vídeo integrado.

`--list` mostra os perfis e `--dry-run` só mostra os comandos.
