# Compilar e jogar

## Requisitos

- Windows 10/11.
- Unreal Engine 5.8, instalada em `C:\Program Files\Epic Games\UE_5.8`.
- Visual Studio 2022 com C++ (o build usa o toolchain MSVC).
- Node.js, para os scripts de textura em `Tools/`.
- Git.

Os scripts em Python rodam com o Python que vem junto com a Unreal, não com um Python do sistema:
`C:\Program Files\Epic Games\UE_5.8\Engine\Binaries\ThirdParty\Python3\Win64\python.exe`.

## Compilar à mão

```powershell
& "C:\Program Files\Epic Games\UE_5.8\Engine\Build\BatchFiles\Build.bat" CubeforgeEditor Win64 Development "-Project=$PWD\Cubeforge.uproject" -WaitMutex -NoHotReload
```

## Versão distribuída

```powershell
pwsh -File Tools/package_release.ps1
```

Gera o jogo em `Saved/Packaged/Windows` (Shipping), pronto para distribuir:

- **Sem código-fonte nem símbolos:** o C++ vai compilado dentro do `.exe`, sem o `.pdb`.
- **Pacotes criptografados (AES) e assinados:** modelos, materiais, mapas e os arquivos que o jogo lê por conta própria vão dentro deles.
- **Conferência no fim:** o script lista o que ficou solto ao lado do `.exe`.

As chaves ficam em `Config/DefaultCrypto.ini`, que não vai para o git. Sem esse arquivo o script para, porque
os pacotes iriam abertos.
