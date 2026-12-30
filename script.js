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

document.querySelectorAll(".category-card").forEach((card) => {
  card.addEventListener("click", () => filterFood(card.dataset.filter));
});