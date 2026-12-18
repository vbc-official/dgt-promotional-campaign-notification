import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "092",
  "slug": "dgt-promotional-campaign-notification",
  "title": "Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương",
  "description": "Hướng dẫn phân loại hình thức khuyến mại (giảm giá, tặng quà, bốc thăm trúng thưởng, flash sale trên sàn TMĐT), kiểm tra hạn mức tối đa 50%/100% và thực hiện thủ tục Thông báo hoặc Đăng ký khuyến mại với Sở Công Thương/Bộ Công Thương.",
  "category": "TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Kịch bản chương trình khuyến mại",
      "detail": "Hình thức (giảm giá, tặng hàng, phiếu mua hàng, thi tài, quay số may rủi), thời gian, địa bàn áp dụng (1 tỉnh hay nhiều tỉnh)."
    },
    {
      "field": "Cơ cấu giá trị giải thưởng/hàng hóa",
      "detail": "Giá bán gốc, mức giảm giá (%), tổng giá trị giải thưởng/hàng hóa khuyến mại."
    },
    {
      "field": "Thể lệ chương trình",
      "detail": "Đối tượng tham gia, cách thức xác định trúng thưởng, thời hạn trao thưởng và đầu mối giải đáp."
    },
    {
      "field": "Tài khoản Dịch vụ công",
      "detail": "Tài khoản Cổng Dịch vụ công quốc gia / Sở Công Thương của doanh nghiệp để nộp hồ sơ trực tuyến."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân loại hình thức và xác định thủ tục (Miễn / Thông báo / Đăng ký)",
      "actions": [
        "Kiểm tra trường hợp miễn thông báo theo NĐ 128/2024/NĐ-CP (ví dụ: tổng giá trị giải thưởng/quà tặng dưới ngưỡng luật định hoặc bán hàng giảm giá niêm yết đơn thuần tùy hình thức).",
        "Xác định thủ tục Thông báo (tặng quà, giảm giá thuộc diện phải báo, tích điểm, thi có thưởng...) và thủ tục Đăng ký bắt buộc (các chương trình mang tính may rủi: quay số, bốc thăm, cào trúng thưởng)."
      ]
    },
    {
      "stepTitle": "Kiểm tra hạn mức 50% và các mặt hàng cấm khuyến mại",
      "actions": [
        "Đảm bảo mức giảm giá hoặc giá trị hàng hóa/dịch vụ dùng để khuyến mại không vượt quá 50% giá bán trước thời gian khuyến mại (trừ dịp Khuyến mại tập trung do Nhà nước phát động được lên tới 100%).",
        "Loại trừ các hàng hóa cấm khuyến mại (rượu từ 15 độ trở lên, thuốc lá, sữa thay thế sữa mẹ cho trẻ dưới 24 tháng, thuốc chữa bệnh...)."
      ]
    },
    {
      "stepTitle": "Soạn hồ sơ Thông báo hoặc Đăng ký khuyến mại",
      "actions": [
        "Soạn mẫu văn bản Thông báo/Đăng ký theo phụ lục NĐ 81/2018 & NĐ 128/2024, kèm Thể lệ chương trình chi tiết và mẫu bằng chứng trúng thưởng (nếu có quay số).",
        "Xác định đúng nơi nộp: Sở Công Thương nơi tổ chức (nếu chỉ chạy tại 1 tỉnh) hoặc Bộ Công Thương / các Sở liên quan (nếu chạy từ 2 tỉnh/thành phố trở lên)."
      ]
    },
    {
      "stepTitle": "Nộp hồ sơ đúng thời hạn luật định trước khi chạy chiến dịch",
      "actions": [
        "Với Thông báo: Gửi hồ sơ trước khi thực hiện tối thiểu 03 ngày làm việc.",
        "Với Đăng ký (may rủi): Nộp hồ sơ và CHỜ có văn bản xác nhận của cơ quan có thẩm quyền rồi mới được công bố và chạy chương trình."
      ]
    },
    {
      "stepTitle": "Tổ chức quay thưởng công khai và báo cáo kết quả",
      "actions": [
        "Tổ chức xác định trúng thưởng công khai theo đúng thể lệ đã đăng ký, lập biên bản có chứng kiến.",
        "Nộp Báo cáo kết quả thực hiện khuyến mại cho cơ quan quản lý trong vòng 45 ngày kể từ ngày hết thời hạn trao thưởng (đối với chương trình đăng ký)."
      ]
    }
  ],
  "rules": [
    "Hạn mức trần thông thường: Mức giảm giá tối đa <= 50% giá hàng hóa ngay trước thời điểm khuyến mại.",
    "Mốc nộp Thông báo: Tối thiểu 03 ngày làm việc trước ngày bắt đầu chương trình.",
    "Mốc Báo cáo sau khuyến mại may rủi: Trong vòng 45 ngày kể từ ngày hết hạn trao thưởng; nếu không có người trúng giải phải trích nộp 50% giá trị giải thưởng đã công bố vào Ngân sách Nhà nước."
  ],
  "pitfalls": [
    "Tự ý chạy minigame quay số/bốc thăm trúng thưởng trên mạng xã hội hoặc app mà không làm thủ tục Đăng ký khuyến mại trước.",
    "Nâng giá gốc lên gấp đôi rồi giảm 50% (giảm giá ảo) hoặc giảm giá quá 50% ngoài đợt khuyến mại tập trung.",
    "Quên nộp báo cáo kết quả sau khi kết thúc chương trình quay số trúng thưởng trong thời hạn 45 ngày."
  ],
  "checklist": [
    "Phiếu phân loại thủ tục khuyến mại (Miễn / Thông báo / Đăng ký) và kiểm tra hạn mức 50%/100%.",
    "Hồ sơ Thông báo hoặc Đăng ký thực hiện khuyến mại kèm Thể lệ chương trình chuẩn pháp lý.",
    "Biên nhận nộp hồ sơ / Công văn xác nhận đăng ký từ Sở Công Thương hoặc Bộ Công Thương.",
    "Mẫu Biên bản xác định trúng thưởng và Báo cáo kết quả thực hiện khuyến mại (hạn 45 ngày)."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
