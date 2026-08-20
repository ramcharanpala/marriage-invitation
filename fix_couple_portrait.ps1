Add-Type -AssemblyName System.Drawing

$files = @(
    "c:\Users\Admin\invitation\src\assets\photos\couple.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\couple_romantic.jpg",
    "c:\Users\Admin\invitation\src\assets\couple_photo.png"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $img = [System.Drawing.Image]::FromFile($file)
        Write-Host "Current: $file | Width: $($img.Width) | Height: $($img.Height)"
        
        if ($img.Width -gt $img.Height) {
            Write-Host "Rotating 90 degrees to make upright portrait..."
            $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone)
            
            $tmp = "$file.tmp"
            $img.Save($tmp)
            $img.Dispose()
            Remove-Item -Force $file
            Move-Item -Force $tmp $file
            Write-Host "Fixed! Saved upright portrait."
        } else {
            $img.Dispose()
            Write-Host "Already upright portrait."
        }
    }
}
