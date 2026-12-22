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

// Keep in-page links clear of the sticky header as the layout changes.
const header = document.querySelector(".header");
if (header && "ResizeObserver" in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty("--header-offset", (header.offsetHeight + 12) + "px");
  }).observe(header);
}

// Open the relevant service when arriving from a Home capability card.
function revealService() {
  const service = document.getElementById(location.hash.slice(1));
  if (service?.matches("details.solution-item")) {
    service.open = true;
    service.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealService);
window.addEventListener("load", revealService);
