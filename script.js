// The script loads after the shared navigation on every page.
const toggle = document.querySelector(".header .menu");
const navigation = document.querySelector(".header .main-nav");

if (toggle && navigation) {
  // Keep the visible menu and its screen-reader state in sync.
  function setMenuOpen(open) {
    navigation.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  toggle.addEventListener("click", () => setMenuOpen(!navigation.classList.contains("open")));
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}
