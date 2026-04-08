(function () {
  const pages = ["home", "services", "industries", "process", "contact"];
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const pageEls = Array.from(document.querySelectorAll("[data-page]"));
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");

  function getHashPage() {
    const hash = window.location.hash.replace("#", "").trim();
    return pages.includes(hash) ? hash : "home";
  }

  function closeMenu() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }

  function openMenu() {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.textContent = "✕";
  }

  function updatePage() {
    const active = getHashPage();
    pageEls.forEach((el) => {
      el.classList.toggle("is-active", el.dataset.page === active);
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href") || "";
      const isMatch = href === `#${active}`;
      link.classList.toggle("active", isMatch);
    });

    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if ((link.getAttribute("href") || "").startsWith("#")) {
        setTimeout(updatePage, 0);
      }
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) closeMenu();
      else openMenu();
    });
  }

  window.addEventListener("hashchange", updatePage);
  updatePage();
})();
