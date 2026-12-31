# CHANGELOG

## [v1.4.2-tests-hub] — 2026-12-31
- Thêm nút **`🏆 Bài test`** màu vàng cam ngay trên thanh điều khiển đầu trang chủ [index.html](index.html), mở **Trung tâm Bài kiểm tra** gồm đủ **9 bài** (1 Test đầu vào + 4 Checkpoint giữa tập + 4 Test tổng kết cuối tập) kèm kỷ lục điểm từ `localStorage`.

## [v1.4.1-placement-test] — 2026-12-31
- **Bổ sung bài Test xếp lớp đầu vào (`tests/PLACEMENT.html`, 20 phút · 16 câu phân tầng):**
  - Đánh giá nhanh 4 tầng năng lực từ `CH01` đến `CH28` (4 câu/tầng), tự động gợi ý đúng **Tập & Chương** nên bắt đầu học (lưu `hsg9_placement_v1` & cập nhật `hsg9_last_ch_v1`).
  - Gắn nút **`🧭 Test đầu vào`** nổi bật ngay thanh CTA trên trang chủ Cuốn sách phép thuật 3D và trong `Danh sách chương` (`#list`).

## [v1.4.0-all-volume-tests] — 2026-12-31
- **Triển khai đồng bộ hệ thống 8 bài kiểm tra 4 phần cho cả 4 Tập (`VOL1`–`VOL4`):**
  - Mỗi bài gồm đủ **4 phần chuẩn 10,0 điểm**: Trắc nghiệm (`12` câu · `3,0` đ), Đúng/Sai (`4` câu/`16` ý · `2,0` đ), Sắp xếp code (`4` bài · `2,0` đ) và Bài tập thực hành lập trình Python (`2` bài · `3,0` đ, nộp Google Drive).
  - **4 Checkpoint giữa tập (35 phút):** `VOL1_MID.html` (`CH01–CH04`), `VOL2_MID.html` (`CH09–CH11`), `VOL3_MID.html` (`CH15–CH19`), `VOL4_MID.html` (`CH24–CH26`).
  - **4 Bài test tổng kết cuối tập (45 phút):** `VOL1.html` (`CH01–CH08`), `VOL2.html` (`CH09–CH14`), `VOL3.html` (`CH15–CH23`), `VOL4.html` (`CH24–CH28`).
  - Toàn bộ `16` bài thực hành đều có ví dụ Input/Output đã kiểm chứng Python; toàn bộ `32` bài sắp xếp code đều được `compile()` kiểm tra cú pháp.
  - Cập nhật thẻ Checkpoint giữa tập và thẻ Test cuối tập trên cả 4 bản đồ vùng đất (`#vol=VOL1..VOL4`) và `Danh sách chương` (`#list`).

## [v1.3.2-vol1-mid-test] — 2026-12-31
- **Bổ sung bài test Checkpoint giữa Tập 1 (`tests/VOL1_MID.html`, `CH01–CH04`, 35 phút · 10,0 điểm):**
  - Đủ 4 phần chuẩn giống `VOL1.html`: Trắc nghiệm (`12` câu · `3,0` đ), Đúng/Sai (`4` câu/`16` ý · `2,0` đ), Sắp xếp code (`4` bài · `2,0` đ) và Thực hành (`2` bài · `3,0` đ: `VOL1_MID_B01_DEM_NAM_NHUAN.py` & `VOL1_MID_B02_CHAN_VA_DOI_XUNG.py`, nộp Google Drive).
  - Gắn thẻ **`⚡ BÀI TEST KIỂM TRA CH01–CH04`** ngay sau trạm `CH04` trong bản đồ Tập 1 (`#vol=VOL1`) và nút truy cập nhanh trong `Danh sách chương` (`#list`).

## [v1.3.1-vol1-full-test] — 2026-12-31
- **Nâng cấp bài test cuối Tập 1 (`tests/VOL1.html`, 45 phút · 10,0 điểm) thành đủ 4 phần:**
  - **Phần I — Trắc nghiệm:** 12 câu × 0,25 đ = **3,0 đ** (phủ `CH01–CH08`).
  - **Phần II — Đúng / Sai:** 4 câu × 4 mệnh đề (16 ý) × 0,125 đ = **2,0 đ**.
  - **Phần III — Sắp xếp code Python:** 4 bài × 0,5 đ = **2,0 đ** (đổi chỗ bằng nút `▲/▼`, kiểm tra syntax & nhiều thứ tự hợp lệ).
  - **Phần IV — Bài tập thực hành lập trình Python:** 2 bài × 1,5 đ = **3,0 đ** (`VOL1_TEST_B01_TONG_SO_DEP.py` & `VOL1_TEST_B02_VIEN_VA_TAN_SUAT.py`), đầy đủ ví dụ Input/Output đã kiểm chứng Python, rubric, checklist và tích hợp nộp Google Drive qua `drive-config.js`.
  - Cập nhật nhãn thẻ Test Tập 1 trên trang chủ `index.html` (`4 phần · 45 phút · 10 điểm`).

## [v1.3.0-volume-tests] — 2026-12-28
- **Big Update — Bài test tổng kết tính giờ cuối mỗi Tập (`tests/VOL1.html`–`VOL4.html`):**
  - Bổ sung 4 bài kiểm tra trắc nghiệm độc lập cuối mỗi tập, tổng cộng **80 câu hỏi** bao phủ đầy đủ **28/28 chương (`CH01–CH28`)**:
    - `VOL1.html` (Khu rừng Khởi nguyên, `CH01–CH08`): 20 câu · 30 phút.
    - `VOL2.html` (Thung lũng Số học, `CH09–CH14`): 20 câu · 35 phút.
    - `VOL3.html` (Mê cung Thuật toán, `CH15–CH23`): 20 câu · 40 phút.
    - `VOL4.html` (Lâu đài Trí tuệ, `CH24–CH28`): 20 câu · 45 phút.
  - Đồng hồ đếm ngược chuẩn `Date.now()` (cảnh báo vàng `<5 phút`, đỏ `<1 phút`, tự động nộp bài khi hết giờ `00:00`).
  - Bảng điều hướng câu hỏi `1–20`, đánh dấu xem lại (`🚩`), hộp thoại xác nhận nộp bài, phím tắt (`A–D`/`1–4`/`←`/`→`/`F`), điều chỉnh cỡ chữ `A− / A / A+` và toàn màn hình.
  - Lưu thành tích cao nhất cục bộ qua `localStorage` (`hsg9_vol_test_best_v1`), Huy hiệu Vàng khi đạt `≥ 80%`.
  - Màn hình kết quả có phân tích năng lực theo từng chương kèm link **`Ôn lại CHxx →`** và xem lại chi tiết đáp án/giải thích có bộ lọc (`Tất cả` / `Câu sai` / `Đã đánh dấu` / `Câu đúng`).
  - Gắn thẻ **Final Boss Vàng** nổi bật ở cuối mỗi bản đồ vùng đất (`#vol=VOL1..VOL4`) và nút **`🏆 Test Tập x`** trong `Danh sách chương` (`#list`).
  - Giữ nguyên: 0 backend, 0 PII, 0 âm thanh, bảo toàn toàn bộ `localStorage` tiến độ và Google Drive hiện có.

## [v1.2.0-magic-book] — 2026-12-26
- Nâng cấp trang chủ sang mô hình **Cuốn sách phép thuật 3D — Hành trình chinh phục Python** (`assets/magic_book_bg.webp`) với 4 cổng vùng đất (`Nền tảng`, `Số học`, `Thuật toán`, `Quy hoạch động`), bản đồ hành trình theo từng tập, hiệu ứng đom đóm nhẹ, chế độ tiết kiệm hiệu ứng và liên kết `#ex` vào thẳng tab Bài tập của cả 28 chương.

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
