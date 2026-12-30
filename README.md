# Góc Ăn Ngon 🍊

Website khám phá ẩm thực bằng tiếng Việt, theo phong cách casual, trẻ trung, sáng sủa và dễ sử dụng.

> Good food, good mood. Ăn ngon là một niềm vui.

## Trạng thái dự án

- Repository: [honganh8335-ux/food](https://github.com/honganh8335-ux/food)
- Nhánh làm việc: `main`
- Loại dự án: website tĩnh (HTML, CSS, JavaScript thuần).
- Ngôn ngữ giao diện: Tiếng Việt.
- Tình trạng: Đã có giao diện trang chủ và bộ lọc danh mục cơ bản.

## Định hướng thiết kế

- Phong cách casual, thân thiện, gần gũi.
- Màu chính: cam san hô; màu phụ: xanh lá pastel, kem và vàng nhạt.
- Màu sắc tươi sáng nhưng tiết chế, tránh quá nhiều màu nổi cùng lúc.
- Bố cục rõ ràng, nhiều khoảng trắng, tiêu đề dễ nhìn và nội dung ngắn gọn.
- Responsive cho máy tính, tablet và điện thoại.
- Dùng emoji làm hình minh họa tạm thời cho món ăn; có thể thay bằng ảnh món ăn thật ở giai đoạn sau.

## Nội dung hiện có

1. **Hero:** lời chào “Hôm nay ăn gì cho vui nhỉ?” và nút khám phá.
2. **Danh mục:** tất cả món ngon, món no bụng, ăn vặt và nước uống.
3. **Món nổi bật:** bún bò, bánh mì trứng, trà đào cam sả, cơm gà xối mỡ, bánh flan và sinh tố xoài.
4. **Mẹo nhỏ:** gợi ý chuẩn bị nguyên liệu, nêm nếm và cân bằng bữa ăn.
5. **Footer:** nhận diện thương hiệu Góc Ăn Ngon.

## Cấu trúc tệp

| Tệp | Vai trò |
|---|---|
| `index.html` | Nội dung và cấu trúc trang chủ |
| `style.css` | Màu sắc, typography, bố cục và responsive |
| `script.js` | Lọc thẻ món ăn theo danh mục |
| `README.md` | Tài liệu và nhật ký bàn giao dự án |

## Chạy dự án

Mở trực tiếp `index.html` bằng trình duyệt. Không cần cài đặt package hoặc chạy build.

## Nhật ký công việc / bàn giao cho phiên chat tiếp theo

### Đã hoàn thành
- Tạo repository GitHub công khai `honganh8335-ux/food`.
- Tạo giao diện trang chủ bằng HTML/CSS/JavaScript thuần.
- Hoàn thiện phong cách casual với bảng màu cam, kem và pastel.
- Bổ sung bố cục responsive cho màn hình nhỏ.
- Thêm bộ lọc món ăn theo ba nhóm: món chính, ăn vặt, đồ uống.
- Thêm README này làm tài liệu tiếp nối công việc.

### Việc cần làm tiếp
1. Kiểm tra website thực tế trên desktop và mobile; sửa lỗi tràn, khoảng cách hoặc hiển thị nếu có.
2. Thay emoji trong các thẻ món ăn bằng ảnh món ăn thật, đồng bộ tỷ lệ và phong cách hình ảnh.
3. Bổ sung trang chi tiết món ăn hoặc khu vực công thức (nguyên liệu, cách làm, thời gian chuẩn bị).
4. Cải thiện khả năng truy cập: trạng thái focus bàn phím, nhãn điều hướng và mô tả ảnh.
5. Kiểm tra bộ lọc danh mục và các liên kết điều hướng sau mỗi lần chỉnh sửa.
6. Nếu cần xuất bản, cấu hình GitHub Pages từ nhánh `main` và thư mục gốc.

### Quy ước khi tiếp tục
- Giữ giao diện đơn giản, casual, màu tươi sáng nhưng không rối.
- Ưu tiên nội dung tiếng Việt tự nhiên, dễ hiểu.
- Không thêm framework hoặc dependency nếu chưa có lý do rõ ràng.
- Khi thêm món ăn, dùng một trong các giá trị `data-category="main"`, `"snack"`, hoặc `"drink"` để tương thích bộ lọc hiện tại.
- Cập nhật phần “Nhật ký công việc / bàn giao” này sau mỗi đợt thay đổi quan trọng.

## Ghi chú cho phiên chat mới

Hãy đọc README này trước khi sửa code. Tiếp tục từ trạng thái hiện tại của nhánh `main`, kiểm tra các tệp thực tế trong repository trước khi chỉnh sửa, không giả định rằng các việc trong mục “Việc cần làm tiếp” đã hoàn thành. Giữ nguyên định hướng thiết kế và cập nhật nhật ký sau khi hoàn tất công việc.

---
Made with ♡ and a little food obsession.


## Nhật ký cập nhật — Ramen visual refresh

### Đã thực hiện
- Thêm nền ảnh ramen với hiệu ứng chuyển động pan/zoom chậm và lớp phủ đen mờ để nền không lấn át nội dung.
- Thay emoji tô mì ở hero bằng ảnh ramen chụp thực tế hơn; tinh chỉnh các sticker nổi (bơ, dâu, narutomaki, đũa) để đồng bộ với chủ đề.
- Chuyển các heading sang font Noelan, giữ nguyên bảng màu cam san hô, kem, xanh pastel và vàng nhạt.
- Tăng cỡ chữ các thành phần hiện có lên khoảng 1,5 lần; giữ nguyên cấu trúc và chức năng của các component, bộ lọc danh mục.
- Bổ sung hộp nội dung chi tiết cho từng món. Mỗi hộp dùng Times New Roman, có hiệu ứng float-in khi mở và trình bày đúng 5 phần: gợi vị/hình ảnh, trải nghiệm/nguyên liệu, cách thưởng thức, chuyện bên lề, giá/địa điểm/cách mua.
- Mỗi món có tên tiếng Việt, tên gọi khác và tên tiếng Anh khi phù hợp. Giá chỉ là khoảng tham khảo, có thể thay đổi theo cửa hàng và khu vực.

### Ghi chú kỹ thuật
- Nền dùng ảnh từ Unsplash/nhà cung cấp ảnh bên ngoài; hiệu ứng chuyển động được tạo bằng CSS để không tăng dung lượng repository.
- Font Noelan được nạp từ CDNFonts; Times New Roman dùng font hệ thống cho phần nội dung món ăn.
- Các món ăn và bộ lọc hiện tại được giữ nguyên; phần mô tả được bổ sung bằng JavaScript.
