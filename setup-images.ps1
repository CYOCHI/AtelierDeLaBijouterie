# Script PowerShell pour déplacer les images vers public/img

Write-Host "Configuration des images pour Next.js..." -ForegroundColor Cyan

# Créer le dossier public/img s'il n'existe pas
if (-not (Test-Path "public\img")) {
    New-Item -ItemType Directory -Force -Path "public\img" | Out-Null
    Write-Host "Dossier public/img créé" -ForegroundColor Green
}

# Vérifier si le dossier img existe
if (Test-Path "img") {
    # Compter les fichiers images
    $imageFiles = Get-ChildItem -Path "img" -Filter "*.jpg" -ErrorAction SilentlyContinue
    $imageCount = $imageFiles.Count
    
    if ($imageCount -gt 0) {
        Write-Host "Déplacement de $imageCount image(s)..." -ForegroundColor Yellow
        
        # Déplacer les images
        Move-Item -Path "img\*.jpg" -Destination "public\img\" -Force -ErrorAction SilentlyContinue
        
        Write-Host "Images déplacées avec succès vers public/img/" -ForegroundColor Green
    } else {
        Write-Host "Aucune image trouvée dans le dossier img/" -ForegroundColor Yellow
    }
} else {
    Write-Host "Le dossier img/ n'existe pas" -ForegroundColor Yellow
}

Write-Host "`nConfiguration terminée !" -ForegroundColor Green
Write-Host "Vous pouvez maintenant lancer 'npm install' puis 'npm run dev'" -ForegroundColor Cyan

