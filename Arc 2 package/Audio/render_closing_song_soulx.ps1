<#
Render "Listen Close" with SoulX-Singer, start to finish, on a Windows PC with an NVIDIA GPU.

Run it from PowerShell (any folder; run it from your lantern-desk folder to use that copy):
    powershell -ExecutionPolicy Bypass -File .\render_closing_song_soulx.ps1

What it does, in order (each step is skipped if it is already done, so it is safe to run again):
  1. checks git, an NVIDIA GPU, Python 3.10 and ffmpeg (installs missing ones with winget)
  2. finds or clones the lantern-desk repo, and applies sounds_and_soulx_patch.patch if it is next to this script
     and the repo does not have make_vocal_soulx.py yet
  3. clones SoulX-Singer, makes a Python 3.10 virtual environment, installs the CUDA build of PyTorch and the
     other packages, and downloads the SoulX-Singer model
  4. builds the target metadata from the melody, sings it, and runs make_song.py
  5. commits the new audio (push only if you pass -Push)

Options:
  -RepoPath   where lantern-desk is (default: the current folder if it is lantern-desk, else ~\lantern-desk)
  -WorkDir    where SoulX-Singer and its environment go (default: ~\soulx-work; about 10 GB)
  -PromptWav / -PromptJson   the reference singer. Default: SoulX's own English example, fine for a first test.
              To use your own voice, make the prompt json with SoulX's preprocess step (see its README) first.
  -Push       also git push when finished
#>
param(
    [string]$RepoPath = "",
    [string]$WorkDir = (Join-Path $HOME "soulx-work"),
    [string]$PromptWav = "",
    [string]$PromptJson = "",
    [switch]$Push
)
$ErrorActionPreference = "Continue"  # every step below checks its own exit code

function Step($m) { Write-Host "`n=== $m" -ForegroundColor Cyan }
function Run {  # run a program and stop if it fails
    param([string]$Exe, [string[]]$Arguments)
    & $Exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "failed ($LASTEXITCODE): $Exe $($Arguments -join ' ')" }
}
function Refresh-Path {
    $env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
}
function Have($name) { return [bool](Get-Command $name -ErrorAction SilentlyContinue) }
function Winget-Install($id) {
    if (-not (Have "winget")) { throw "winget is not available. Install $id by hand, then run this script again." }
    Run "winget" @("install", "--id", $id, "-e", "--silent", "--accept-package-agreements", "--accept-source-agreements")
    Refresh-Path
}

Step "1/5 Checking tools"
if (-not (Have "git")) { Winget-Install "Git.Git" }
if (-not (Have "git")) { throw "git still not found; open a new PowerShell window and run this again." }
if (-not (Have "nvidia-smi")) { throw "No NVIDIA driver found (nvidia-smi is missing). Install the NVIDIA driver first." }
Run "nvidia-smi" @("--query-gpu=name,memory.total", "--format=csv,noheader")
$py310 = $null
try { & py -3.10 -c "import sys" 2>$null; if ($LASTEXITCODE -eq 0) { $py310 = "py" } } catch {}
if (-not $py310) {
    Winget-Install "Python.Python.3.10"
    try { & py -3.10 -c "import sys" 2>$null; if ($LASTEXITCODE -eq 0) { $py310 = "py" } } catch {}
}
if (-not $py310) { throw "Python 3.10 not found after install; open a new PowerShell window and run this again." }
if (-not (Have "ffmpeg")) { Winget-Install "Gyan.FFmpeg" }
if (-not (Have "ffmpeg")) { throw "ffmpeg still not found; open a new PowerShell window and run this again." }

Step "2/5 Finding the lantern-desk repo"
if (-not $RepoPath) {
    if (Test-Path (Join-Path (Get-Location) "Arc 2 package\Audio\make_song.py")) { $RepoPath = (Get-Location).Path }
    else { $RepoPath = Join-Path $HOME "lantern-desk" }
}
if (-not (Test-Path $RepoPath)) { Run "git" @("clone", "https://github.com/Kousei-Uchu/lantern-desk", $RepoPath) }
Set-Location $RepoPath
$dirty = (& git status --porcelain)
if (-not $dirty) { & git pull --ff-only 2>&1 | Out-Host } else { Write-Host "Repo has local changes; not pulling." -ForegroundColor Yellow }
$audio = Join-Path $RepoPath "Arc 2 package\Audio"
if (-not (Test-Path (Join-Path $audio "make_vocal_soulx.py"))) {
    $patch = Join-Path $PSScriptRoot "sounds_and_soulx_patch.patch"
    if (-not (Test-Path $patch)) { $patch = Join-Path $HOME "Downloads\sounds_and_soulx_patch.patch" }
    if (-not (Test-Path $patch)) { throw "make_vocal_soulx.py is not in the repo. Put sounds_and_soulx_patch.patch next to this script (or in Downloads) and run again." }
    Write-Host "Applying $patch"
    Run "git" @("apply", $patch)
}
$exclude = Join-Path $RepoPath ".git\info\exclude"
if (-not (Select-String -Path $exclude -Pattern "soulx_out" -Quiet -ErrorAction SilentlyContinue)) { Add-Content $exclude "Arc 2 package/Audio/Closing Song/soulx_out/" }

Step "3/5 Setting up SoulX-Singer (first run downloads several GB)"
New-Item -ItemType Directory -Force $WorkDir | Out-Null
$sx = Join-Path $WorkDir "SoulX-Singer"
if (-not (Test-Path (Join-Path $sx "cli\inference.py"))) { Run "git" @("clone", "--depth", "1", "https://github.com/Soul-AILab/SoulX-Singer", $sx) }
$venv = Join-Path $WorkDir "venv"
$python = Join-Path $venv "Scripts\python.exe"
if (-not (Test-Path $python)) { Run "py" @("-3.10", "-m", "venv", $venv) }
$ok = $false
try { & $python -c "import torch,sys; sys.exit(0 if torch.cuda.is_available() else 1)" 2>$null; $ok = ($LASTEXITCODE -eq 0) } catch {}
if (-not $ok) {
    Run $python @("-m", "pip", "install", "--upgrade", "pip")
    Run $python @("-m", "pip", "install", "torch==2.2.0", "torchaudio==2.2.0", "--index-url", "https://download.pytorch.org/whl/cu121")
    # keep the CUDA build of PyTorch: later installs may not replace it with a newer CPU-only one
    $constraints = Join-Path $WorkDir "constraints.txt"
    Set-Content -Path $constraints -Value @("torch==2.2.0+cu121", "torchaudio==2.2.0+cu121", "numpy<2.0.0")
    Run $python @("-m", "pip", "install", "-c", $constraints, "numpy<2.0.0", "transformers==4.41.2", "accelerate==1.11.0", "omegaconf", "tqdm", "soundfile",
                  "scipy==1.15.3", "librosa==0.11.0", "huggingface_hub", "einops", "mido", "cmudict", "ml_collections", "rotary_embedding_torch==0.8.9", "loralib", "beartype")
    Run $python @("-c", "import torch,sys; sys.exit(0 if torch.cuda.is_available() else 1)")
}
$model = Join-Path $sx "pretrained_models\SoulX-Singer\model.pt"
if (-not (Test-Path $model)) {
    $dl = "from huggingface_hub import snapshot_download; snapshot_download('Soul-AILab/SoulX-Singer', local_dir=r'$($sx)\pretrained_models\SoulX-Singer', allow_patterns=['model.pt','*.json','*.yaml','*.md'])"
    Run $python @("-c", $dl)
}
if (-not (Test-Path $model)) { throw "The model did not download ($model is missing)." }

Step "4/5 Singing and mixing"
if (-not $PromptWav) { $PromptWav = Join-Path $sx "example\audio\en_prompt.mp3" }
if (-not $PromptJson) { $PromptJson = Join-Path $sx "example\audio\en_prompt.json" }
Set-Location $RepoPath
$env:PYTHONIOENCODING = "utf-8"
Run $python @((Join-Path $audio "make_vocal_soulx.py"), "--soulx", $sx, "--prompt-wav", $PromptWav, "--prompt-json", $PromptJson)
Run $python @((Join-Path $audio "make_song.py"))

Step "5/5 Committing"
Run "git" @("add", "Arc 2 package/Audio/Closing Song")
& git diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
    Run "git" @("commit", "-m", "Render closing song with SoulX-Singer vocal")
    if ($Push) { Run "git" @("push") } else { Write-Host "Committed locally. Run 'git push' when you are happy with how it sounds." -ForegroundColor Yellow }
} else { Write-Host "Nothing changed." }
Write-Host "`nDone. Listen to: $audio\Closing Song\Listen Close.mp3" -ForegroundColor Green
