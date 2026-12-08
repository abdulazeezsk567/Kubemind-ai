# Push KubeMind AI to https://github.com/abdulazeezsk567/Kubemind-ai
Set-Location $PSScriptRoot

Write-Host "`n=== KubeMind AI - GitHub Push ===" -ForegroundColor Cyan

# Check gh login
$auth = gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "`nYou need to log in to GitHub first." -ForegroundColor Yellow
    Write-Host "A browser window will open. Complete sign-in, then run this script again.`n"
    gh auth login
    if ($LASTEXITCODE -ne 0) { exit 1 }
}

# Create repo if missing, then push
Write-Host "`nCreating repo (if needed) and pushing..." -ForegroundColor Green
gh repo create abdulazeezsk567/Kubemind-ai --public --source=. --remote=origin --push 2>$null

if ($LASTEXITCODE -ne 0) {
    Write-Host "Repo may already exist. Pushing to origin..." -ForegroundColor Yellow
    git push -u origin main
}

if ($LASTEXITCODE -eq 0) {
    Write-Host "`nSuccess! View your repo:" -ForegroundColor Green
    Write-Host "https://github.com/abdulazeezsk567/Kubemind-ai`n" -ForegroundColor Cyan
} else {
    Write-Host "`nPush failed. Try manually:" -ForegroundColor Red
    Write-Host "  1. Create empty repo at https://github.com/new (name: Kubemind-ai)"
    Write-Host "  2. git push -u origin main"
}
