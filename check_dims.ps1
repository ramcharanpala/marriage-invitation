Add-Type -AssemblyName System.Drawing

$files = @(
    "c:\Users\Admin\invitation\src\assets\photos\couple.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\couple_romantic.jpg",
    "c:\Users\Admin\invitation\src\assets\couple_photo.png",
    "c:\Users\Admin\invitation\src\assets\photos\bride.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\groom.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\proposal.jpg",
    "c:\Users\Admin\invitation\src\assets\photos\engagement.jpg"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $img = [System.Drawing.Image]::FromFile($file)
        Write-Host "File: $file | Width: $($img.Width) | Height: $($img.Height)"
        $img.Dispose()
    }
}
