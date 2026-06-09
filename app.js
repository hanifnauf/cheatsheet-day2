const searchInput = document.querySelector("#searchInput");
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".query-card");

let activeFilter = "all";

function normalize(value) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function applyFilters() {
  const query = normalize(searchInput.value);

  cards.forEach((card) => {
    const matchesTopic = activeFilter === "all" || card.dataset.topic === activeFilter;
    const matchesSearch = normalize(card.textContent).includes(query);
    card.classList.toggle("hidden", !(matchesTopic && matchesSearch));
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
