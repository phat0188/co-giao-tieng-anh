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
1. Máy tính bảng: mở trang cô giáo bằng Chrome, ghi lại **Mã giáo viên**, bấm **Chiếu hologram**.
2. Học sinh quét mã QR hoặc nhập mã phòng 6 chữ số, ghi tên gọi.
3. Giáo viên vào phòng như học sinh, bấm **Giáo viên**, nhập mã 4 chữ số để điều khiển.
4. Dạy cả lớp thì tắt **Học sinh tự chọn bài** để một mình thầy cô điều khiển.

Mã giáo viên đổi mỗi lần mở lại trang cô giáo.

## Phòng học 3D
Khi bắt đầu học, khung cảnh chuyển thành mô hình lớp học lơ lửng trên nền đen, góc nhìn tự xoay nhẹ. Kéo chuột hoặc vuốt trên màn hình để tự xoay. Bật **Kiểu phòng kín** nếu trình chiếu bằng tivi, máy chiếu và muốn có tường, sàn. Khi bấm **Chiếu hologram**, trang luôn dùng kiểu lơ lửng.

## Sửa nội dung
Mở `baihoc.js`. Mỗi chủ đề có từ vựng (`tu`), câu trò chuyện (`noi`) và bài tập (`bai`). Các quy tắc sửa lỗi câu nằm ở mục `SUA`.

## Máy chủ trung chuyển
Hai trang nối nhau qua máy chủ MQTT công cộng, địa chỉ ở cuối `baihoc.js` (`may`). Người khác về lý thuyết có thể đọc được tin nhắn, vì vậy:
- Chỉ dùng tên gọi, không nhập họ tên đầy đủ hay thông tin riêng.
- Khi dùng chính thức, nên đổi sang máy chủ MQTT riêng (địa chỉ phải là `wss://`).

## Giọng nói
Nhận giọng nói và đọc tiếng Anh dùng chức năng có sẵn của trình duyệt. Trên Chrome, âm thanh có thể được gửi tới Google để nhận dạng. Phần này chỉ kiểm tra em nói đủ từ hay chưa, không phải điểm phát âm.
