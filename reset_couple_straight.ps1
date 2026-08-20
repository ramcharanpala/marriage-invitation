Add-Type -AssemblyName System.Drawing

$src = "F:\mouni\selected photos\DSC03845.JPG"

$targets = @(
    "c:\Users\Admin\invitation\src\assets\photos\couple.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\couple_romantic.jpg",
    "c:\Users\Admin\invitation\src\assets\couple_photo.png"
)

if (Test-Path $src) {
    Write-Host "Resetting couple photo straight from original: $src"
    
    foreach ($target in $targets) {
        $img = [System.Drawing.Image]::FromFile($src)
        
        # Resize to max 1600px width without changing orientation
        $maxWidth = 1600
        if ($img.Width -gt $maxWidth) {
            $scale = $maxWidth / $img.Width
            $newW = $maxWidth
            $newH = [int]($img.Height * $scale)
            
            $bmp = New-Object System.Drawing.Bitmap $newW, $newH
            $g = [System.Drawing.Graphics]::FromImage($bmp)
            $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $g.DrawImage($img, 0, 0, $newW, $newH)
            
            $img.Dispose()
            $g.Dispose()
            $img = $bmp
        }
        
        $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
        $ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]90)
        
        if (Test-Path $target) { Remove-Item -Force $target }
        $img.Save($target, $codec, $ep)
        $img.Dispose()
        Write-Host "Saved straight photo to: $target"
    }
} else {
    Write-Host "Original photo not found at: $src"
}
