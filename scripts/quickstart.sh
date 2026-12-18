#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="092"
SKILL_SLUG="dgt-promotional-campaign-notification"
REPO_URL="https://github.com/vbc-official/dgt-promotional-campaign-notification.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Kịch bản chương trình khuyến mại" "Hình thức (giảm giá, tặng hàng, phiếu mua hàng, thi tài, quay số may rủi), thời gian, địa bàn áp dụng (1 tỉnh hay nhiều tỉnh)."
  printf '  - %s: %s\n' "Cơ cấu giá trị giải thưởng/hàng hóa" "Giá bán gốc, mức giảm giá (%), tổng giá trị giải thưởng/hàng hóa khuyến mại."
  printf '  - %s: %s\n' "Thể lệ chương trình" "Đối tượng tham gia, cách thức xác định trúng thưởng, thời hạn trao thưởng và đầu mối giải đáp."
  printf '  - %s: %s\n' "Tài khoản Dịch vụ công" "Tài khoản Cổng Dịch vụ công quốc gia / Sở Công Thương của doanh nghiệp để nộp hồ sơ trực tuyến."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Phiếu phân loại thủ tục khuyến mại (Miễn / Thông báo / Đăng ký) và kiểm tra hạn mức 50%/100%."
  printf '%s\n' "2. [ ] Hồ sơ Thông báo hoặc Đăng ký thực hiện khuyến mại kèm Thể lệ chương trình chuẩn pháp lý."
  printf '%s\n' "3. [ ] Biên nhận nộp hồ sơ / Công văn xác nhận đăng ký từ Sở Công Thương hoặc Bộ Công Thương."
  printf '%s\n' "4. [ ] Mẫu Biên bản xác định trúng thưởng và Báo cáo kết quả thực hiện khuyến mại (hạn 45 ngày)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
