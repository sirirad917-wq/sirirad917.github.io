param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$PnpmArgs
)

$RuntimeRoot = Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies"
$NodeBin = Join-Path $RuntimeRoot "node\bin"
$Bin = Join-Path $RuntimeRoot "bin"
$Pnpm = Join-Path $Bin "pnpm.cmd"

$env:PATH = "$NodeBin;$Bin;$env:PATH"
$env:ASTRO_TELEMETRY_DISABLED = "1"

& $Pnpm @PnpmArgs
exit $LASTEXITCODE
