<#
.SYNOPSIS
PowerShell runner for standalone skill repository dgt-promotional-campaign-notification.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/dgt-promotional-campaign-notification'
)

$ErrorActionPreference = 'Stop'
$SkillId = '092'
$SkillSlug = 'dgt-promotional-campaign-notification'
$RepoUrl = 'https://github.com/vbc-official/dgt-promotional-campaign-notification.git'

$RequiredInputs = @(
    @{ Field = 'Kịch bản chương trình khuyến mại'; Detail = 'Hình thức (giảm giá, tặng hàng, phiếu mua hàng, thi tài, quay số may rủi), thời gian, địa bàn áp dụng (1 tỉnh hay nhiều tỉnh).' },
    @{ Field = 'Cơ cấu giá trị giải thưởng/hàng hóa'; Detail = 'Giá bán gốc, mức giảm giá (%), tổng giá trị giải thưởng/hàng hóa khuyến mại.' },
    @{ Field = 'Thể lệ chương trình'; Detail = 'Đối tượng tham gia, cách thức xác định trúng thưởng, thời hạn trao thưởng và đầu mối giải đáp.' },
    @{ Field = 'Tài khoản Dịch vụ công'; Detail = 'Tài khoản Cổng Dịch vụ công quốc gia / Sở Công Thương của doanh nghiệp để nộp hồ sơ trực tuyến.' }
)
$Checklist = @(
    'Phiếu phân loại thủ tục khuyến mại (Miễn / Thông báo / Đăng ký) và kiểm tra hạn mức 50%/100%.',
    'Hồ sơ Thông báo hoặc Đăng ký thực hiện khuyến mại kèm Thể lệ chương trình chuẩn pháp lý.',
    'Biên nhận nộp hồ sơ / Công văn xác nhận đăng ký từ Sở Công Thương hoặc Bộ Công Thương.',
    'Mẫu Biên bản xác định trúng thưởng và Báo cáo kết quả thực hiện khuyến mại (hạn 45 ngày).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương'
            Category = 'TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
