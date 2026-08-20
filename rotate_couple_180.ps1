Add-Type -AssemblyName System.Drawing

$files = @(
    "c:\Users\Admin\invitation\src\assets\photos\couple.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\couple_romantic.jpg",
    "c:\Users\Admin\invitation\src\assets\couple_photo.png"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "Flipping 180 degrees upright: $file"
        $img = [System.Drawing.Image]::FromFile($file)
        $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone)
        
        $tmp = "$file.tmp"
        $img.Save($tmp)
        $img.Dispose()
        Remove-Item -Force $file
        Move-Item -Force $tmp $file
        Write-Host "Successfully flipped 180 degrees to upright!"
    }
}
