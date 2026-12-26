# CHANGELOG

## [v1.1.0-early-access] — 2026-12-26
- **Google Drive Submission Integration (cục bộ, không PII):**
  - Bổ sung module tập trung `drive-config.js` quản lý liên kết thư mục Google Drive cá nhân của học sinh qua `localStorage` (`hsg9_personal_drive_url_v1`).
  - Kiểm tra chặt chẽ URL chỉ chấp nhận `https://drive.google.com/...`, từ chối `http://`, `javascript:` và tên miền ngoài.
  - Đồng bộ tức thời (kể cả giữa nhiều tab) trên trang chủ (`index.html`), trang hướng dẫn (`HUONG_DAN_NOP_BAI.html`) và toàn bộ **168 bài thực hành** (`CH01–CH28`).
  - Cho phép thiết lập, thay đổi hoặc xóa liên kết bất kỳ lúc nào ngay qua hộp thoại (modal) tích hợp; nếu chưa thiết lập, hiển thị hướng dẫn và mở modal khi bấm `Nộp bài Google Drive`.
  - Không lưu thông tin cá nhân/link học sinh trên GitHub công khai; không thay đổi quyền chia sẻ Google Drive; giữ nguyên toàn bộ 168 mã bài, tên thư mục và tên file `.py`.
  - Tinh chỉnh thêm căn lề responsive `390px` trên trang chủ.

## [v1.0.0-early-access] — 2026-12-26
- Phát hành trọn bộ 4 Tập · 28 Chương (`CH01–CH28`) · 168 bài thực hành (`CHxx_B01..B05`, `CHxx_CP01`).
- Hoàn tất **10 mutant mới cho `CH01–CH03`**, đạt `168/168` mutant bị tiêu diệt và `845/845` testcase khớp `0` sai lệch oracle.
- Áp dụng cỡ chữ lớn `2×` (từ `CH01 v1.4`), nút `A− / A / A+`, full-bleed `100vw × 100vh`, nút chuyển chương trước/sau cho toàn bộ 28 chương.
- Tích hợp **THÔNG TIN NỘP BÀI** (mã chuẩn, thư mục chương, thư mục bài, file `.py`, 3 nút sao chép có phản hồi, nút Google Drive tập trung qua `drive-config.js`, checklist 5 mục) trực tiếp trong mọi file HTML (`SOURCE`, `STANDALONE`, `Student A4`, `Teacher`).
- Xuất `PROBLEM_REGISTRY.csv/json` (bản đầy đủ & bản công khai) và tách 2 repository Git riêng: `python-teaching-os-private` & `python-hsg9-textbook`.
