param(
    [string]$folderPath,
    [int]$maxWidth = 1200,
    [int]$maxHeight = 1200,
    [long]$quality = 70L
)

Add-Type -AssemblyName System.Drawing

$files = Get-ChildItem -Path $folderPath -Filter "*.png"
foreach ($file in $files) {
    try {
        $imgPath = $file.FullName
        $img = [System.Drawing.Image]::FromFile($imgPath)

        # Calculate new dimensions
        $ratioX = $maxWidth / $img.Width
        $ratioY = $maxHeight / $img.Height
        $ratio = [Math]::Min($ratioX, $ratioY)
        
        # Don't upscale
        if ($ratio -ge 1) {
            $ratio = 1
        }

        $newWidth = [int]($img.Width * $ratio)
        $newHeight = [int]($img.Height * $ratio)

        $newImg = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
        $g = [System.Drawing.Graphics]::FromImage($newImg)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.DrawImage($img, 0, 0, $newWidth, $newHeight)
        $g.Dispose()

        # Save as JPG
        $jpgPath = [io.path]::ChangeExtension($imgPath, ".jpg")
        
        $encoderOptions = New-Object System.Drawing.Imaging.EncoderParameters(1)
        $encoderOptions.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $quality)
        $codecs = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders()
        $jpegCodec = $codecs | Where-Object { $_.MimeType -eq 'image/jpeg' }

        $newImg.Save($jpgPath, $jpegCodec, $encoderOptions)
        $newImg.Dispose()
        $img.Dispose()
        
        Write-Host "Compressed: $jpgPath"

    } catch {
        Write-Host "Error processing $($file.Name): $_"
    }
}
