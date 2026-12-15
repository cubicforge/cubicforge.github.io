# Building and playing

## Requirements

- Windows 10/11.
- Unreal Engine 5.8, installed in `C:\Program Files\Epic Games\UE_5.8`.
- Visual Studio 2022 with C++ (the build uses the MSVC toolchain).
- Node.js, for the texture scripts in `Tools/`.
- Git.

The Python scripts run with the Python that ships with Unreal, not a system Python:
`C:\Program Files\Epic Games\UE_5.8\Engine\Binaries\ThirdParty\Python3\Win64\python.exe`.

## Building by hand

```powershell
& "C:\Program Files\Epic Games\UE_5.8\Engine\Build\BatchFiles\Build.bat" CubeforgeEditor Win64 Development "-Project=$PWD\Cubeforge.uproject" -WaitMutex -NoHotReload
```

## Release build

```powershell
pwsh -File Tools/package_release.ps1
```

Builds the game in `Saved/Packaged/Windows` (Shipping), ready to ship:

- **No source code or symbols:** the C++ is compiled into the `.exe`, without the `.pdb`.
- **Encrypted (AES) and signed packages:** models, materials, maps and the files the game reads on its own go inside them.
- **Final check:** the script lists what was left loose next to the `.exe`.

The keys live in `Config/DefaultCrypto.ini`, which is not in git. Without that file the script stops, since
the packages would ship unencrypted.
