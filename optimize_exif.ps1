Add-Type -AssemblyName System.Drawing

$srcDir = "F:\mouni\selected photos"
$destDir = "c:\Users\Admin\invitation\src\assets\photos"

$mapping = @{
    "DSC03845.JPG" = "couple.jpg"
    "0P7A5578[1].jpg" = "bride_blue.jpg"
    "DSC03301.JPG" = "bride.jpg"
    "DSC03802.JPG" = "groom.jpg"
    "DSC03904.JPG" = "proposal.jpg"
    "DSC03587.JPG" = "engagement.jpg"
    "pala.invitation.jpeg" = "invitation_pala.jpeg"
    "dunaboyina.invitation.jpeg" = "invitation_dunaboyina.jpeg"
}

foreach ($item in $mapping.GetEnumerator()) {
    $srcFile = Join-Path $srcDir $item.Key
    $destFile = Join-Path $destDir $item.Value
    
    if (Test-Path $srcFile) {
        Write-Host "Processing EXIF Straight: $($item.Key) -> $($item.Value)"
        try {
            $img = [System.Drawing.Image]::FromFile($srcFile)
            
            # Apply EXIF Orientation correction if present
            if ($img.PropertyIdList -contains 0x0112) {
                $prop = $img.GetPropertyItem(0x0112)
                $val = [BitConverter]::ToUInt16($prop.Value, 0)
                Write-Host "EXIF orientation value for $($item.Key): $val"
                switch ($val) {
                    3 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate180FlipNone) }
                    6 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate90FlipNone) }
                    8 { $img.RotateFlip([System.Drawing.RotateFlipType]::Rotate270FlipNone) }
                }
                # Remove EXIF orientation property so it won't be applied twice by browsers
                $img.RemovePropertyItem(0x0112)
            }
            
            $maxWidth = 1600
            if ($img.Width -gt $maxWidth) {
                $scale = $maxWidth / $img.Width
                $newWidth = $maxWidth
                $newHeight = [int]($img.Height * $scale)
                
                $bmp = New-Object System.Drawing.Bitmap $newWidth, $newHeight
                $g = [System.Drawing.Graphics]::FromImage($bmp)
                $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                $g.DrawImage($img, 0, 0, $newWidth, $newHeight)
                
                $img.Dispose()
                $g.Dispose()
                $img = $bmp
            }
            
            $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
            $encoder = [System.Drawing.Imaging.Encoder]::Quality
            $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
            $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter($encoder, [long]90)
            
            if (Test-Path $destFile) { Remove-Item -Force $destFile }
            $img.Save($destFile, $jpegCodec, $encoderParams)
            $img.Dispose()
            Write-Host "Successfully saved straight photo: $($item.Value)"
        } catch {
            Write-Host "Error processing $($item.Key): $_"
        }
    } else {
        Write-Host "Source file not found: $srcFile"
    }
}

# Also copy couple.jpg to src/assets/couple_photo.png for CouplePhoto card
$coupleSrc = Join-Path $destDir "couple.jpg"
$couplePngDest = "c:\Users\Admin\invitation\src\assets\couple_photo.png"
if (Test-Path $coupleSrc) {
    Copy-Item -Force $coupleSrc $couplePngDest
}
