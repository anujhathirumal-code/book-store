const searchInput = document.querySelector("#book-search");
const categoryFilter = document.querySelector("#category-filter");
const bookCards = [...document.querySelectorAll(".book-card")];
const emptyState = document.querySelector("#empty-state");
const cartCount = document.querySelector(".cart-count");
const cartLink = document.querySelector(".cart-link");
let cartItems = 0;

function filterBooks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  let visibleBooks = 0;

  bookCards.forEach((card) => {
    const matchesTitle = card.dataset.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const isVisible = matchesTitle && matchesCategory;
    card.hidden = !isVisible;
    if (isVisible) visibleBooks += 1;
  });

  emptyState.hidden = visibleBooks > 0;
}

searchInput.addEventListener("input", filterBooks);
categoryFilter.addEventListener("change", filterBooks);

document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    cartLink.setAttribute("aria-label", `Shopping cart, ${cartItems} ${cartItems === 1 ? "item" : "items"}`);
    button.classList.add("added");
    button.textContent = "✓";
    button.setAttribute("aria-label", `${button.closest(".book-card").querySelector("h3").textContent} added to cart`);
  });
});

document.querySelectorAll(".category-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    categoryFilter.value = tile.dataset.filter;
    filterBooks();
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navLinks.classList.toggle("open", !isExpanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  document.querySelector("#contact-feedback").textContent = "Thanks for your message! We'll be in touch soon.";
  form.reset();
});

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  document.querySelector("#newsletter-message").textContent = "You're on the list! Watch your inbox for a little bookish joy.";
  form.reset();
});
