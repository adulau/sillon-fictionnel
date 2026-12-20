import "./_bootstrap";
import "./footnotes";
import "./copyright-clock";

// Keep anchor targets and the gallery toolbar below the menu as it wraps.
document.addEventListener("DOMContentLoaded", () => {
  const menu = document.querySelector(".navbar.site-menu");
  if (menu && "ResizeObserver" in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty("--menu-height", menu.offsetHeight + "px");
    }).observe(menu);
  }
});
