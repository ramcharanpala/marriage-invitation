Add-Type -AssemblyName System.Drawing

$src = "F:\mouni\selected photos\mouni pic.jpeg"
$target = "c:\Users\Admin\invitation\src\assets\photos\bride.jpg"

if (Test-Path $src) {
    Write-Host "Replacing bride photo from: $src"
    $img = [System.Drawing.Image]::FromFile($src)
    
    # Handle EXIF orientation
    if ($img.PropertyIdList -contains 0x0112) {
        $prop = $img.GetPropertyItem(0x0112)
        $val = [BitConverter]::ToUInt16($prop.Value, 0)
        Write-Host "EXIF orientation: $val"
        switch ($val) {
            3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
            6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
            8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
        }
        $img.RemovePropertyItem(0x0112)
    }

    # If width > height, it should be rotated 270 or 90 to be upright portrait
    if ($img.Width -gt $img.Height) {
        Write-Host "Auto-correcting orientation to upright portrait..."
        $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone)
    }

    $maxDim = 1600
    if ($img.Height -gt $maxDim) {
        $scale = $maxDim / $img.Height
        $newH = $maxDim
        $newW = [int]($img.Width * $scale)
        
        $bmp = New-Object System.Drawing.Bitmap $newW, $newH
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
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
    Write-Host "Successfully saved upright bride photo to: $target"
} else {
    Write-Host "Source image not found: $src"
}
