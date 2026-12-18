# Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương

> **Nhóm chuyên môn:** TMĐT, Nền tảng số & Bảo vệ Dữ liệu Cá nhân | **Kho độc lập:** `vbc-official/dgt-promotional-campaign-notification` | **Giấy phép:** MIT

Hướng dẫn phân loại hình thức khuyến mại (giảm giá, tặng quà, bốc thăm trúng thưởng, flash sale trên sàn TMĐT), kiểm tra hạn mức tối đa 50%/100% và thực hiện thủ tục Thông báo hoặc Đăng ký khuyến mại với Sở Công Thương/Bộ Công Thương.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp chạy chiến dịch Flash Sale, giảm giá sâu, tặng quà, tích điểm đổi thưởng hoặc quay số trúng thưởng may rủi trên website/sàn TMĐT.
- Cần xác định chương trình nào được miễn thông báo, chương trình nào phải Thông báo và chương trình nào bắt buộc phải Đăng ký xin phê duyệt trước.
- Thực hiện báo cáo kết quả thực hiện khuyến mại sau khi kết thúc chương trình mang tính may rủi.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `dgt-promotional-campaign-notification` để thực hiện: Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thông báo và đăng ký chương trình khuyến mại với Sở Công Thương."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Thương mại 2005 - mục Khuyến mại.
- Nghị định 81/2018/NĐ-CP và Nghị định 128/2024/NĐ-CP sửa đổi, bổ sung quy định chi tiết về hoạt động xúc tiến thương mại.
- Quy định về hạn mức giá trị vật chất dùng để khuyến mại (tối đa 50%, hoặc 100% trong các chương trình khuyến mại tập trung quốc gia).

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Kịch bản chương trình khuyến mại** | Hình thức (giảm giá, tặng hàng, phiếu mua hàng, thi tài, quay số may rủi), thời gian, địa bàn áp dụng (1 tỉnh hay nhiều tỉnh). |
| **Cơ cấu giá trị giải thưởng/hàng hóa** | Giá bán gốc, mức giảm giá (%), tổng giá trị giải thưởng/hàng hóa khuyến mại. |
| **Thể lệ chương trình** | Đối tượng tham gia, cách thức xác định trúng thưởng, thời hạn trao thưởng và đầu mối giải đáp. |
| **Tài khoản Dịch vụ công** | Tài khoản Cổng Dịch vụ công quốc gia / Sở Công Thương của doanh nghiệp để nộp hồ sơ trực tuyến. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Kịch bản chương trình khuyến mại": "<Hình thức (giảm giá, tặng hàng, phiếu mua hàng, >",
  "Cơ cấu giá trị giải thưởng/hàng hóa": "<Giá bán gốc, mức giảm giá (%), tổng giá trị giải>",
  "Thể lệ chương trình": "<Đối tượng tham gia, cách thức xác định trúng thư>",
  "Tài khoản Dịch vụ công": "<Tài khoản Cổng Dịch vụ công quốc gia / Sở Công T>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Phân loại hình thức và xác định thủ tục (Miễn / Thông báo / Đăng ký)
  - Kiểm tra trường hợp miễn thông báo theo NĐ 128/2024/NĐ-CP (ví dụ: tổng giá trị giải thưởng/quà tặng dưới ngưỡng luật định hoặc bán hàng giảm giá niêm yết đơn thuần tùy hình thức).
  - Xác định thủ tục Thông báo (tặng quà, giảm giá thuộc diện phải báo, tích điểm, thi có thưởng...) và thủ tục Đăng ký bắt buộc (các chương trình mang tính may rủi: quay số, bốc thăm, cào trúng thưởng).

### Bước 2: Kiểm tra hạn mức 50% và các mặt hàng cấm khuyến mại
  - Đảm bảo mức giảm giá hoặc giá trị hàng hóa/dịch vụ dùng để khuyến mại không vượt quá 50% giá bán trước thời gian khuyến mại (trừ dịp Khuyến mại tập trung do Nhà nước phát động được lên tới 100%).
  - Loại trừ các hàng hóa cấm khuyến mại (rượu từ 15 độ trở lên, thuốc lá, sữa thay thế sữa mẹ cho trẻ dưới 24 tháng, thuốc chữa bệnh...).

### Bước 3: Soạn hồ sơ Thông báo hoặc Đăng ký khuyến mại
  - Soạn mẫu văn bản Thông báo/Đăng ký theo phụ lục NĐ 81/2018 & NĐ 128/2024, kèm Thể lệ chương trình chi tiết và mẫu bằng chứng trúng thưởng (nếu có quay số).
  - Xác định đúng nơi nộp: Sở Công Thương nơi tổ chức (nếu chỉ chạy tại 1 tỉnh) hoặc Bộ Công Thương / các Sở liên quan (nếu chạy từ 2 tỉnh/thành phố trở lên).

### Bước 4: Nộp hồ sơ đúng thời hạn luật định trước khi chạy chiến dịch
  - Với Thông báo: Gửi hồ sơ trước khi thực hiện tối thiểu 03 ngày làm việc.
  - Với Đăng ký (may rủi): Nộp hồ sơ và CHỜ có văn bản xác nhận của cơ quan có thẩm quyền rồi mới được công bố và chạy chương trình.

### Bước 5: Tổ chức quay thưởng công khai và báo cáo kết quả
  - Tổ chức xác định trúng thưởng công khai theo đúng thể lệ đã đăng ký, lập biên bản có chứng kiến.
  - Nộp Báo cáo kết quả thực hiện khuyến mại cho cơ quan quản lý trong vòng 45 ngày kể từ ngày hết thời hạn trao thưởng (đối với chương trình đăng ký).

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Hạn mức trần thông thường: Mức giảm giá tối đa <= 50% giá hàng hóa ngay trước thời điểm khuyến mại.
- Mốc nộp Thông báo: Tối thiểu 03 ngày làm việc trước ngày bắt đầu chương trình.
- Mốc Báo cáo sau khuyến mại may rủi: Trong vòng 45 ngày kể từ ngày hết hạn trao thưởng; nếu không có người trúng giải phải trích nộp 50% giá trị giải thưởng đã công bố vào Ngân sách Nhà nước.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Tự ý chạy minigame quay số/bốc thăm trúng thưởng trên mạng xã hội hoặc app mà không làm thủ tục Đăng ký khuyến mại trước.
- [!] Nâng giá gốc lên gấp đôi rồi giảm 50% (giảm giá ảo) hoặc giảm giá quá 50% ngoài đợt khuyến mại tập trung.
- [!] Quên nộp báo cáo kết quả sau khi kết thúc chương trình quay số trúng thưởng trong thời hạn 45 ngày.

### Checklist đầu ra bắt buộc
- [ ] Phiếu phân loại thủ tục khuyến mại (Miễn / Thông báo / Đăng ký) và kiểm tra hạn mức 50%/100%.
- [ ] Hồ sơ Thông báo hoặc Đăng ký thực hiện khuyến mại kèm Thể lệ chương trình chuẩn pháp lý.
- [ ] Biên nhận nộp hồ sơ / Công văn xác nhận đăng ký từ Sở Công Thương hoặc Bộ Công Thương.
- [ ] Mẫu Biên bản xác định trúng thưởng và Báo cáo kết quả thực hiện khuyến mại (hạn 45 ngày).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/dgt-promotional-campaign-notification.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\dgt-promotional-campaign-notification` (Windows) hoặc `~/.gemini/config/plugins/dgt-promotional-campaign-notification` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/dgt-promotional-campaign-notification/` vào `.agents/skills/dgt-promotional-campaign-notification` hoặc `.claude/skills/dgt-promotional-campaign-notification`.

### Cấu trúc tệp trong Repository
```text
dgt-promotional-campaign-notification/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/dgt-promotional-campaign-notification/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
