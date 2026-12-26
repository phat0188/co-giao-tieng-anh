# Cô giáo tiếng Anh hologram

| Trang | Mở trên | Dùng để |
|---|---|---|
| `index.html` | Máy tính bảng trong hộp hologram | Cô giáo 3D trò chuyện, dạy từ, ra bài |
| `hoc.html` | Điện thoại học sinh, giáo viên | Nói với cô, làm bài, điều khiển lớp |

## Đưa lên mạng bằng GitHub Pages
1. Tạo một kho (repository) mới, chế độ Public, ví dụ `co-giao-tieng-anh`.
2. Chọn **Add file > Upload files**, kéo **tất cả tệp** trong thư mục này vào, bấm **Commit changes**.
3. Vào **Settings > Pages**, ở mục Branch chọn `main`, bấm **Save**. Chờ vài phút.
4. Mở địa chỉ GitHub cho, dạng `https://ten-cua-thay.github.io/co-giao-tieng-anh/`.

Phải mở bằng địa chỉ `https://` thì micro mới hoạt động. Mở tệp trực tiếp từ máy thì điện thoại không vào được.

## Dùng trong lớp
1. Máy tính bảng: mở trang cô giáo bằng **Chrome**, bấm **Bắt đầu**, cho phép micro. Trang tự tràn màn hình. Dùng hộp hologram thì đánh dấu ô **Chiếu vào hộp hologram** trước khi bấm.
2. Muốn mở lên là tràn màn hình ngay: menu Chrome > **Thêm vào màn hình chính**, rồi mở từ biểu tượng đó.
3. Học sinh quét mã QR hoặc nhập mã phòng, ghi tên gọi.
4. Chạm màn hình để hiện nút **Cài đặt**. Trong đó có mã giáo viên để điều khiển lớp từ điện thoại.

## Nói với cô
**Ở phòng chờ, nói tiếng Việt:**

| Nói | Cô làm |
|---|---|
| Cô ơi, vào lớp | Hỏi chủ đề rồi vào lớp trò chuyện |
| Vào lớp chủ đề sở thích / chủ đề số ba | Vào thẳng chủ đề đó |
| Học từ vựng món ăn / Làm bài tập trường học | Mở đúng phần đó |
| Mấy giờ rồi / Lớp có mấy bạn / Mã phòng | Trả lời |
| Tắt phụ đề / Bật hologram / Mở cài đặt | Đổi cài đặt |
| Trợ giúp | Nhắc các câu nói được |

**Trong lớp, nói tiếng Anh.** Muốn điều khiển: *Stop* (về phòng chờ), *Next question*, *Repeat, please*, *Slowly, please*, *Start the exercise*, *Learn new words*.

**Đang làm bài tập:** nói "mở đáp án" hoặc "dừng lại".

Thêm cách nói khác trong tệp `dieukhien.js`.

## Phòng học 3D
Khi bắt đầu học, khung cảnh chuyển thành mô hình lớp học lơ lửng trên nền đen, góc nhìn tự xoay nhẹ. Kéo chuột hoặc vuốt trên màn hình để tự xoay. Bật **Kiểu phòng kín** nếu trình chiếu bằng tivi, máy chiếu và muốn có tường, sàn. Khi bấm **Chiếu hologram**, trang luôn dùng kiểu lơ lửng.

## Sửa nội dung
Mở `baihoc.js`. Mỗi chủ đề có từ vựng (`tu`), câu trò chuyện (`noi`) và bài tập (`bai`). Các quy tắc sửa lỗi câu nằm ở mục `SUA`.

## Máy chủ trung chuyển
Hai trang nối nhau qua máy chủ MQTT công cộng, địa chỉ ở cuối `baihoc.js` (`may`). Người khác về lý thuyết có thể đọc được tin nhắn, vì vậy:
- Chỉ dùng tên gọi, không nhập họ tên đầy đủ hay thông tin riêng.
- Khi dùng chính thức, nên đổi sang máy chủ MQTT riêng (địa chỉ phải là `wss://`).

## Trợ lý cô Sen (dành cho người lớn)
Trang `tro-ly.html` cho người từ 18 tuổi trò chuyện trực tiếp với cô bằng Gemini Live: thời tiết, tra cứu, hẹn giờ, kể chuyện, đố vui. Khóa Gemini nhập trên trang và chỉ lưu trong trình duyệt của máy đó, **không ghi khóa vào mã nguồn**. Trang học sinh không dùng Gemini. Thời tiết: Open-Meteo.com (CC BY 4.0). Tra cứu: Wikipedia tiếng Việt (CC BY-SA).

## Giọng nói
- **Giọng cô** được thu sẵn trong `giong-vi.js` và `giong-en.js`, nên máy không có giọng đọc vẫn nghe được. Câu mới thầy cô tự thêm trong `baihoc.js` sẽ đọc bằng giọng có sẵn của máy.
- **Không nghe tiếng:** tăng âm lượng **đa phương tiện** (không phải chuông), kiểm tra loa Bluetooth, rồi vào **Cài đặt > Thử tiếng**.
- Nhận giọng nói dùng chức năng của trình duyệt; trên Chrome, âm thanh có thể được gửi tới Google để nhận dạng. Phần này chỉ kiểm tra em nói đủ từ hay chưa, không phải điểm phát âm.

Nguồn giọng: tiếng Việt từ mô hình Piper huấn luyện trên bộ dữ liệu VAIS-1000 (giấy phép CC BY 4.0); tiếng Anh từ mô hình Kokoro (Apache 2.0).
