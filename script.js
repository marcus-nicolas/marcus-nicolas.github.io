const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
    menuButton.querySelector(".menu-toggle-label").textContent = isOpen ? "Menu" : "Close";
    menuButton.querySelector(".menu-glyph").textContent = isOpen ? "☰" : "×";
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      menuButton.querySelector(".menu-toggle-label").textContent = "Menu";
      menuButton.querySelector(".menu-glyph").textContent = "☰";
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
      menuButton.querySelector(".menu-toggle-label").textContent = "Menu";
      menuButton.querySelector(".menu-glyph").textContent = "☰";
      menuButton.focus();
    }
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const dockLinks = Array.from(document.querySelectorAll(".dock-link")).filter(
  (link) => getComputedStyle(link).display !== "none",
);
const setActiveDockLink = (sectionId) => {
  dockLinks.forEach((link) => {
    const active = link.dataset.section === sectionId;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
};

if (dockLinks.length && "IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    if (visible.length) {
      visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      setActiveDockLink(visible[0].target.id);
    }
  }, { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] });

  dockLinks.forEach((link) => {
    const section = document.getElementById(link.dataset.section);
    if (section) sectionObserver.observe(section);
    link.addEventListener("click", () => setActiveDockLink(link.dataset.section));
  });
}

const designFilters = document.querySelectorAll("[data-design-filter]");
const designGroups = document.querySelectorAll("[data-design-group]");
designFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selected = filter.dataset.designFilter;
    designFilters.forEach((button) => {
      const active = button === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    designGroups.forEach((group) => {
      const active = group.dataset.designGroup === selected;
      group.hidden = !active;
      group.classList.toggle("is-selected", active);
    });
  });
});

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window && !motionPreference.matches) {
  const revealTargets = document.querySelectorAll(
    ".section-heading, .experience-feature, .experience-row, .education-card, .education-highlights article, .project-card, .event-card, .event-index, .credential-card, .footer-connect",
  );
  if (revealTargets.length) {
    document.documentElement.classList.add("motion-ready");
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -45px 0px", threshold: 0.12 });

    revealTargets.forEach((element, index) => {
      element.classList.add("motion-reveal");
      element.style.transitionDelay = `${(index % 4) * 75}ms`;
      revealObserver.observe(element);
    });
  }
}

const appearanceToggle = document.querySelector(".appearance-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');
if (appearanceToggle) {
  appearanceToggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    appearanceToggle.setAttribute("aria-pressed", String(isDark));
    appearanceToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    appearanceToggle.querySelector(".appearance-label").textContent = isDark ? "Light mode" : "Dark mode";
    if (themeMeta) themeMeta.content = isDark ? "#0e1728" : "#f4f7fc";
  });
}
