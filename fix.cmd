@echo off
setlocal disabledelayedexpansion

echo ============================================
echo  EventHub - Correction automatique
echo ============================================
echo.

if not exist "src\app" (
    echo [ERREUR] Repertoire src\app introuvable.
    echo         Place ce script a la racine du projet Angular.
    pause
    exit /b 1
)

echo [1/7] Renommage acceuil -^> accueil...
if exist "src\app\pages\acceuil" ren "src\app\pages\acceuil" "accueil"
if exist "src\app\pages\accueil\acceuil.ts" ren "src\app\pages\accueil\acceuil.ts" "accueil.ts"
if exist "src\app\pages\accueil\acceuil.html" ren "src\app\pages\accueil\acceuil.html" "accueil.html"
if exist "src\app\pages\accueil\acceuil.css" ren "src\app\pages\accueil\acceuil.css" "accueil.css"
if exist "src\app\pages\accueil\acceuil.spec.ts" ren "src\app\pages\accueil\acceuil.spec.ts" "accueil.spec.ts"
echo   OK
echo.

echo [2/7] Backup des fichiers modifies...
if not exist "backup" mkdir "backup"
if exist "src\app\composants\badge-categorie\badge-categorie.ts" copy /y "src\app\composants\badge-categorie\badge-categorie.ts" "backup\badge-categorie.ts.bak" >nul
if exist "src\app\pages\reservation\reservation.ts" copy /y "src\app\pages\reservation\reservation.ts" "backup\reservation.ts.bak" >nul
if exist "src\app\pages\nouvel-evenement\nouvel-evenement.ts" copy /y "src\app\pages\nouvel-evenement\nouvel-evenement.ts" "backup\nouvel-evenement.ts.bak" >nul
if exist "src\app\app.routes.ts" copy /y "src\app\app.routes.ts" "backup\app.routes.ts.bak" >nul
if exist "src\app\modeles\utilisateur.ts" copy /y "src\app\modeles\utilisateur.ts" "backup\utilisateur.ts.bak" >nul
echo   OK
echo.

echo [3/7] Fix badge-categorie.ts ^(UpperCasePipe^)...
powershell -NoProfile -Command "$p='src\app\composants\badge-categorie\badge-categorie.ts'; if(Test-Path $p){ $c=Get-Content $p -Raw -Encoding UTF8; if($c -notmatch 'UpperCasePipe'){ $nl=[Environment]::NewLine; $c=$c.Replace('import { Component, Input } from ''@angular/core'';', 'import { Component, Input } from ''@angular/core'';' + $nl + 'import { UpperCasePipe } from ''@angular/common'';'); if($c -notmatch 'imports:'){ $c=$c.Replace('selector: ''app-badge-categorie'',', 'selector: ''app-badge-categorie'',' + $nl + '  imports: [UpperCasePipe],') } else { $c=$c.Replace('imports: [', 'imports: [UpperCasePipe, ') }; Set-Content $p $c -Encoding UTF8 -NoNewline; Write-Host '    OK badge-categorie.ts' } else { Write-Host '    deja ok' } } else { Write-Host '    ABSENT' }"
echo.

echo [4/7] Fix reservation.ts ^(imports validateurs^)...
powershell -NoProfile -Command "$p='src\app\pages\reservation\reservation.ts'; if(Test-Path $p){ $c=Get-Content $p -Raw -Encoding UTF8; $c=$c.Replace('../../validateurs/nom-complet/nom-complet', '../../validateurs/nom-complet'); $c=$c.Replace('../../validateurs/nom-complet/places-disponibles', '../../validateurs/places-disponibles'); Set-Content $p $c -Encoding UTF8 -NoNewline; Write-Host '    OK reservation.ts' } else { Write-Host '    ABSENT' }"
echo.

echo [5/7] Fix nouvel-evenement.ts ^(import date-future^)...
powershell -NoProfile -Command "$p='src\app\pages\nouvel-evenement\nouvel-evenement.ts'; if(Test-Path $p){ $c=Get-Content $p -Raw -Encoding UTF8; $c=$c.Replace('../../validateurs/date-future/date-future', '../../validateurs/date-future'); Set-Content $p $c -Encoding UTF8 -NoNewline; Write-Host '    OK nouvel-evenement.ts' } else { Write-Host '    ABSENT' }"
echo.

echo [6/7] Fix app.routes.ts ^(chemin accueil^)...
powershell -NoProfile -Command "$p='src\app\app.routes.ts'; if(Test-Path $p){ $c=Get-Content $p -Raw -Encoding UTF8; $c=$c.Replace('./pages/acceuil/acceuil', './pages/accueil/accueil'); Set-Content $p $c -Encoding UTF8 -NoNewline; Write-Host '    OK app.routes.ts' } else { Write-Host '    ABSENT' }"
echo.

echo [7/7] Fix utilisateur.ts ^(motDePasse^)...
powershell -NoProfile -Command "$p='src\app\modeles\utilisateur.ts'; if(Test-Path $p){ $c=Get-Content $p -Raw -Encoding UTF8; if($c -notmatch 'motDePasse'){ $nl=[Environment]::NewLine; $c=$c.Replace('role: Role;', 'role: Role;' + $nl + '  motDePasse: string;'); Set-Content $p $c -Encoding UTF8 -NoNewline; Write-Host '    OK motDePasse ajoute' } else { Write-Host '    deja ok' } } else { Write-Host '    ABSENT' }"
echo.

echo ============================================
echo  TERMINE
echo ============================================
echo.
echo Etapes suivantes :
echo   1. Lance : ng serve
echo   2. Si erreurs, restaure depuis backup\
echo.
pause