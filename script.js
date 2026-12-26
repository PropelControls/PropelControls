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

// Allow one expanded card at a time on Solutions and Technology.
const solutionPanels = document.querySelectorAll("details.solution-item");
const technologyPanels = document.querySelectorAll("details.technology-area-item");

function closeOtherPanels(panels, current) {
  for (const panel of panels) {
    if (panel !== current && panel.open) panel.open = false;
  }
}

function setupAccordion(panels, name) {
  for (const panel of panels) {
    // Native grouping uses the existing details/summary controls.
    panel.setAttribute("name", name);

    // Fallback for browsers that do not support named details groups.
    panel.addEventListener("toggle", () => {
      if (panel.open) closeOtherPanels(panels, panel);
    });
  }
}

setupAccordion(solutionPanels, "propel-solutions");
setupAccordion(technologyPanels, "propel-technology");

// Open a linked Technology panel, including links from Solutions.
function revealService() {
  const service = document.getElementById(location.hash.slice(1));
  if (service?.matches("details.solution-item")) {
    closeOtherPanels(solutionPanels, service);
    service.open = true;
    service.scrollIntoView();
  } else if (service?.matches("details.technology-area-item")) {
    closeOtherPanels(technologyPanels, service);
    service.open = true;
    service.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealService);
window.addEventListener("load", revealService);
