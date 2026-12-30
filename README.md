# Góc Ăn Ngon 🍊

Website khám phá ẩm thực bằng tiếng Việt, phong cách casual, trẻ trung, sáng sủa và dễ sử dụng.

> Good food, good mood. Ăn ngon là một niềm vui.

## Trạng thái dự án
- Repository: [honganh8335-ux/food](https://github.com/honganh8335-ux/food)
- Nhánh: `main`
- Công nghệ: HTML, CSS và JavaScript thuần; không cần bước build.
- Giao diện: tiếng Việt, responsive.

## Thiết kế hiện tại
- Bảng màu gốc được giữ: cam san hô, kem, xanh pastel và vàng nhạt.
- Background là ảnh ramen với chuyển động pan/zoom chậm bằng CSS và lớp phủ đen mờ.
- Hero sử dụng ảnh ramen; các chi tiết trang trí nổi được đổi sang nguyên liệu/phụ kiện liên quan như nori, trứng, narutomaki và đũa.
- Heading sử dụng Noelan từ CDNFonts, có Nunito làm font dự phòng.
- Cỡ chữ các thành phần giao diện gốc đã được tăng khoảng 1,5 lần; nội dung chi tiết món ăn dùng Times New Roman.

## Nội dung
- Hero giới thiệu website.
- Danh mục lọc: tất cả, món chính, ăn vặt, đồ uống.
- Sáu món: bún bò Huế, bánh mì trứng, trà đào cam sả, cơm gà xối mỡ, bánh flan và sinh tố xoài.
- Mỗi món có tên gọi khác/tên tiếng Anh và hộp thông tin mở rộng với 5 mục: hương vị & hình ảnh; trải nghiệm & nguyên liệu; cách thưởng thức; chuyện bên lề; giá, địa điểm & cách mua.
- Hộp chi tiết có hiệu ứng float-in khi mở.

## Cấu trúc
| Tệp | Vai trò |
|---|---|
| `index.html` | Cấu trúc trang và nội dung |
| `style.css` | Thiết kế, typography, responsive và animation |
| `script.js` | Lọc món ăn và nội dung chi tiết |
| `README.md` | Tài liệu dự án và nhật ký |

## Kiểm tra và lưu ý
- Mở `index.html` bằng trình duyệt hoặc bật GitHub Pages từ nhánh `main`, thư mục root.
- Ảnh ramen và font Noelan tải từ dịch vụ bên ngoài; cần kết nối mạng để hiển thị. Nếu font Noelan không tải được, giao diện tự dùng Nunito.
- Các mức giá trong nội dung món ăn là khoảng tham khảo, không phải báo giá của một cửa hàng cụ thể.
- Chuyển động nền có tắt khi thiết bị bật `prefers-reduced-motion`.

## Nhật ký cập nhật — kiểm tra và đồng bộ
- Rà soát lại cấu trúc 4 tệp đang có trên nhánh `main`.
- Sửa README cũ còn ghi emoji là hình minh họa tạm thời và liệt kê các công việc đã hoàn thành như việc cần làm.
- Đồng bộ heading món ăn với font Noelan.
- Thay sticker bơ/dâu chưa liên quan bằng các chi tiết ramen (nori, trứng, narutomaki, đũa).
- Tăng cỡ chữ tên gọi khác của món ăn để dễ đọc hơn.
- Khởi tạo trạng thái bộ lọc “Tất cả” và `aria-pressed` ngay khi tải trang.
- Giữ nguyên cấu trúc HTML chính và các bộ lọc danh mục hiện có.

## Hướng dẫn tiếp tục
Đọc README và kiểm tra các tệp thực tế trước khi chỉnh sửa. Giữ phong cách casual, bảng màu hiện tại và không thêm framework nếu chưa cần thiết.
