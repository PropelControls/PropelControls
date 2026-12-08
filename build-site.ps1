$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$source = Join-Path $root 'original-source'
$headerPath = Join-Path $root 'components/header.html'
$footerPath = Join-Path $root 'components/footer.html'
$headerTemplate = Get-Content -Raw -Encoding UTF8 $headerPath
$footerTemplate = Get-Content -Raw -Encoding UTF8 $footerPath
$year = (Get-Date).Year
$footerTemplate = $footerTemplate.Replace('YEAR_PLACEHOLDER', [string]$year)
$pages = @('index.html','solutions.html','industries.html','technology.html','about.html','contact.html')
foreach ($page in $pages) {
    $path = Join-Path $source $page
    $html = Get-Content -Raw -Encoding UTF8 $path
    $currentHeader = $headerTemplate
    $currentHeader = [regex]::Replace($currentHeader, '(<a href="[^"]+" data-page="' + [regex]::Escape($page) + '")', '$1 class="active" aria-current="page"')
    $html = [regex]::Replace($html, '(?is)<header\b.*?</header>', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $currentHeader }, 1)
    $hasCompleteFooter = [regex]::IsMatch($html, '(?is)<footer\b.*?</footer>')
    $hasFooterStart = [regex]::IsMatch($html, '(?is)<footer\b')
    if ($hasCompleteFooter) {
        $html = [regex]::Replace($html, '(?is)<footer\b.*?</footer>', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $footerTemplate }, 1)
    } elseif ($hasFooterStart) {
        # The supplied Industries page ends partway through its footer. Replace only that incomplete footer tail.
        $html = [regex]::Replace($html, '(?is)<footer\b.*$', [System.Text.RegularExpressions.MatchEvaluator]{ param($m) $footerTemplate + "`r`n`r`n<script src=`"script.js`"></script>`r`n`r`n</body>`r`n</html>" }, 1)
    } else {
        # If a page has no footer, insert the shared footer before its script or closing body tag.
        if ([regex]::IsMatch($html, '(?is)<script\b')) {
            $html = [regex]::Replace($html, '(?is)(\s*<script\b)', "`r`n$footerTemplate`r`n`$1", 1)
        } else {
            $html = [regex]::Replace($html, '(?is)</body>', "`r`n$footerTemplate`r`n</body>", 1)
        }
    }
    Set-Content -Path (Join-Path $root $page) -Value $html -Encoding UTF8
}
Write-Host 'Phase 1 build complete: shared header and footer applied to all six pages.' -ForegroundColor Green
