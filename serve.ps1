param([int]$Port = 4173)
$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
$listener.Start()
Write-Host "Preview ready at http://localhost:$Port/ (Ctrl+C to stop)"
$types = @{ '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8' }
try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            $relative = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath).TrimStart('/').Replace('/', '\')
            if ($relative -eq '') { $relative = 'index.html' }
            $path = [System.IO.Path]::GetFullPath((Join-Path $root $relative))
            $extension = [System.IO.Path]::GetExtension($path)
            if (-not $path.StartsWith($root + '\', [StringComparison]::OrdinalIgnoreCase) -or -not $types.ContainsKey($extension) -or -not [System.IO.File]::Exists($path)) {
                $context.Response.StatusCode = 404
            } else {
                $bytes = [System.IO.File]::ReadAllBytes($path)
                $context.Response.ContentType = $types[$extension]
                $context.Response.ContentLength64 = $bytes.Length
                $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
            }
        } catch {
            Write-Warning "Request failed: $_"
            $context.Response.StatusCode = 500
        } finally {
            $context.Response.Close()
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
