Add-Type -AssemblyName System.Drawing

$photos = Get-ChildItem -Path "c:\Users\Admin\invitation\src\assets\photos" -File

foreach ($file in $photos) {
    if ($file.Extension -match "\.(jpg|jpeg|png)$") {
        Write-Host "Processing: $($file.Name)"
        try {
            $img = [System.Drawing.Image]::FromFile($file.FullName)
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
                
                $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
                $encoder = [System.Drawing.Imaging.Encoder]::Quality
                $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
                $encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter($encoder, [long]85)
                
                $tmpPath = "$($file.FullName).tmp.jpg"
                $bmp.Save($tmpPath, $jpegCodec, $encoderParams)
                $bmp.Dispose()
                
                Remove-Item -Force $file.FullName
                Move-Item -Force $tmpPath $file.FullName
                Write-Host "Successfully compressed: $($file.Name)"
            } else {
                $img.Dispose()
            }
        } catch {
            Write-Host "Failed to compress $($file.Name): $_"
        }
    }
}
