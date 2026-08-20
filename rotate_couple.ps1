Add-Type -AssemblyName System.Drawing

$files = @(
    "c:\Users\Admin\invitation\src\assets\photos\couple.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\couple_romantic.jpg",
    "c:\Users\Admin\invitation\src\assets\couple_photo.png"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "Checking dimensions for: $file"
        $img = [System.Drawing.Image]::FromFile($file)
        Write-Host "Current Width: $($img.Width), Height: $($img.Height)"
        
        # If width > height, it is sideways landscape; rotate 270 degrees (or 90) to make it straight portrait
        if ($img.Width -gt $img.Height) {
            Write-Host "Rotating sideways photo to straight portrait: $file"
            $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone)
            
            $tmp = "$file.tmp"
            $img.Save($tmp)
            $img.Dispose()
            Remove-Item -Force $file
            Move-Item -Force $tmp $file
            Write-Host "Successfully rotated to portrait!"
        } else {
            Write-Host "Already portrait, rotating 90 degrees to ensure correct upright orientation"
            $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone)
            $tmp = "$file.tmp"
            $img.Save($tmp)
            $img.Dispose()
            Remove-Item -Force $file
            Move-Item -Force $tmp $file
        }
    }
}
