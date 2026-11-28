const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const searchInput = document.getElementById("articleSearch");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const articleCards = [...document.querySelectorAll(".article-card")];
const noResults = document.getElementById("noResults");
let activeFilter = "all";

function filterArticles() {
  const term = (searchInput?.value || "").trim().toLowerCase();
  let visible = 0;
  articleCards.forEach(card => {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const haystack = `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();
    const matchesSearch = haystack.includes(term);
    const show = matchesFilter && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });
  noResults.hidden = visible !== 0;
}
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterArticles();
  });
});
searchInput?.addEventListener("input", filterArticles);
