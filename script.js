const filterButtons = document.querySelectorAll(".filter");
const foodCards = document.querySelectorAll(".food-card");
const emptyState = document.querySelector("#empty-state");

function filterFood(category) {
  let visible = 0;
  foodCards.forEach((card) => {
    const show = category === "all" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible += 1;
  });
  emptyState.hidden = visible !== 0;
  filterButtons.forEach((button) => {
    const active = button.dataset.filter === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => filterFood(button.dataset.filter));
});

// Đồng bộ trạng thái truy cập của bộ lọc ngay khi trang tải.
filterFood("all");

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => filterFood(card.dataset.filter));
});

// Nội dung mở rộng cho từng món; box chỉ mở khi người đọc muốn khám phá.
const foodStories = [{"alias":"Bún bò Huế · Hue Spicy Beef Noodle Soup","lead":"Hơi cay thơm bốc lên từ tô nước dùng đỏ cam, sợi bún to tròn nằm dưới lát thịt bò mềm và chút rau xanh mát mắt.","experience":"Nước dùng thường có vị ngọt xương, thơm sả và mắm ruốc; ăn cùng bún sợi lớn, thịt bò, giò heo hoặc chả cua, rau sống và chút sa tế.","serve":"Thưởng thức khi còn nóng, thêm rau và vắt chanh từ từ để cân bằng vị. Hợp cho bữa trưa hoặc những hôm muốn một món nước đậm đà.","story":"Bún bò Huế gắn với ẩm thực cố đô, nổi bật bởi mùi sả và vị cay thơm. Nếu thích món nước nhiều tầng hương vị, đây là món rất đáng thử.","price":"Khoảng 40.000–85.000đ/tô; tìm ở quán bún bò Huế hoặc khu ẩm thực miền Trung. Có thể mua mang đi hay đặt trên ứng dụng giao đồ ăn; giá thay đổi theo khu vực và topping."},{"alias":"Bánh mì trứng · Vietnamese Egg Baguette","lead":"Ổ bánh mì vàng giòn rụm, vừa bẻ ra đã nghe tiếng vỏ bánh lách tách; bên trong là trứng nóng mềm và chút rau thơm.","experience":"Vị béo nhẹ của trứng hòa cùng bánh mì giòn, dưa leo, đồ chua, ngò và nước xốt. Có nơi dùng trứng ốp la, nơi khác làm trứng chiên hoặc trứng khuấy.","serve":"Ăn ngay khi bánh còn nóng để giữ độ giòn. Phù hợp cho bữa sáng nhanh, bữa xế hoặc mang theo khi cần một món gọn nhẹ.","story":"Bánh mì Việt Nam là món ăn đường phố quen thuộc, dễ biến tấu theo khẩu vị. Phiên bản trứng đơn giản nhưng vẫn đủ vị và dễ tìm.","price":"Khoảng 15.000–35.000đ/ổ; mua tại xe bánh mì, tiệm bánh mì hoặc quầy ăn sáng. Nhiều cửa hàng nhận đặt mang đi và giao tận nơi."},{"alias":"Trà đào cam sả · Peach Orange Lemongrass Tea","lead":"Màu trà hổ phách trong veo, lát đào vàng mọng và lát cam tươi khiến ly nước trông mát lành ngay từ ánh nhìn đầu tiên.","experience":"Vị trà thanh, đào ngọt dịu, cam thơm nhẹ và sả thoảng hương thảo mộc. Đào miếng tạo độ mềm mọng, đá lạnh làm tổng thể dễ uống.","serve":"Uống lạnh, khuấy nhẹ trước khi thưởng thức để hương vị hòa đều. Hợp cho buổi chiều nóng, lúc trò chuyện cùng bạn bè hoặc dùng kèm món ăn nhẹ.","story":"Đây là kiểu trà trái cây hiện đại được yêu thích ở nhiều quán đồ uống Việt Nam nhờ màu sắc bắt mắt và vị chua ngọt dễ chịu.","price":"Khoảng 25.000–55.000đ/ly; có tại quán trà trái cây, tiệm trà hoặc cửa hàng đồ uống. Có thể đặt trực tiếp tại quán hay qua ứng dụng giao đồ ăn."},{"alias":"Cơm gà xối mỡ · Crispy Fried Chicken Rice","lead":"Miếng gà vàng óng với lớp da giòn rụm nằm cạnh đĩa cơm nóng, dưa leo và chén nước mắm tỏi ớt trông thật bắt vị.","experience":"Da gà giòn, phần thịt bên trong mềm; cơm thường được nấu với nước luộc gà hoặc mỡ gà nên thơm và đậm vị. Ăn kèm dưa chua giúp cân bằng.","serve":"Chan một ít nước mắm lên cơm, ăn xen kẽ gà và dưa chua. Đây là lựa chọn hợp cho bữa trưa hoặc bữa tối cần món ăn chắc bụng.","story":"Cơm gà xối mỡ là món cơm tiệm quen thuộc ở miền Nam, hấp dẫn nhờ sự tương phản giữa lớp da giòn và hạt cơm mềm thơm.","price":"Khoảng 35.000–75.000đ/phần; tìm ở quán cơm gà, tiệm cơm bình dân hoặc khu ăn uống. Nhiều quán có bán mang đi và nhận đơn online."},{"alias":"Bánh flan · Vietnamese Caramel Custard / Crème Caramel","lead":"Mặt bánh mịn láng, lớp caramel màu hổ phách óng nhẹ; chiếc muỗng chạm vào là phần bánh rung khẽ, mềm mượt.","experience":"Bánh có vị trứng sữa dịu béo, thơm vani và lớp caramel hơi đắng ngọt. Một số nơi dùng thêm cà phê, nước cốt dừa hoặc đá bào.","serve":"Ướp lạnh trước khi ăn để bánh chắc mịn và thơm hơn. Dùng làm món tráng miệng sau bữa chính hoặc món ăn vặt buổi chiều đều hợp.","story":"Bánh flan có nguồn gốc từ món crème caramel, sau đó được biến tấu thành món tráng miệng quen thuộc tại Việt Nam.","price":"Khoảng 8.000–20.000đ/hũ hoặc phần; mua tại tiệm bánh, quán chè, cửa hàng tráng miệng hoặc đặt giao tận nhà."},{"alias":"Sinh tố xoài · Mango Smoothie","lead":"Ly sinh tố vàng tươi sánh mịn, thơm mùi xoài chín; bề mặt mượt như nhung và ánh lên sắc nắng nhiệt đới.","experience":"Xoài chín tạo vị ngọt thơm tự nhiên, thường xay cùng sữa tươi, sữa chua hoặc đá. Thành phẩm có độ sánh và vị chua ngọt tùy loại xoài.","serve":"Uống ngay sau khi xay để giữ độ mịn và hương trái cây. Hợp cho bữa phụ, ngày nóng hoặc khi muốn một thức uống trái cây mát lạnh.","story":"Sinh tố xoài dễ biến tấu với sữa chua, chuối hoặc một chút chanh. Chọn xoài chín thơm sẽ giúp ly sinh tố có vị đậm mà không cần thêm quá nhiều đường.","price":"Khoảng 20.000–45.000đ/ly; có tại quán sinh tố, tiệm nước ép hoặc quầy đồ uống. Có thể mua trực tiếp hay đặt qua ứng dụng giao đồ ăn."}];

document.querySelectorAll(".food-card").forEach((card, index) => {
  const story = foodStories[index];
  if (!story) return;
  const title = card.querySelector(".food-info h3");
  const alias = document.createElement("span");
  alias.className = "food-alias";
  alias.textContent = story.alias;
  title.insertAdjacentElement("afterend", alias);

  const details = document.createElement("details");
  details.className = "food-story";
  details.innerHTML = `
    <summary>Khám phá món ăn</summary>
    <div class="story-box">
      <h4>${title.textContent} <span style="font-weight:400;color:#7b887d">— ${story.alias}</span></h4>
      <p><span class="story-number">1</span><strong>Hương vị & hình ảnh</strong><br>${story.lead}</p>
      <p><span class="story-number">2</span><strong>Trải nghiệm & nguyên liệu</strong><br>${story.experience}</p>
      <p><span class="story-number">3</span><strong>Cách thưởng thức & dịp phù hợp</strong><br>${story.serve}</p>
      <p><span class="story-number">4</span><strong>Chuyện bên lề</strong><br>${story.story}</p>
      <p class="price-note"><span class="story-number">5</span><strong>Giá, địa điểm & cách mua</strong><br>${story.price}</p>
    </div>
  `;
  card.querySelector(".food-info").appendChild(details);
});
