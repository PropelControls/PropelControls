# Windows shortcut for the shared layout update. Requires Python 3.
$ErrorActionPreference = 'Stop'
$script = Join-Path $PSScriptRoot 'sync-layout.py'
if (Get-Command py -ErrorAction SilentlyContinue) {
    py -3 $script
} else {
    python $script
}
exit $LASTEXITCODE
