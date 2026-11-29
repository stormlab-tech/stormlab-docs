(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-button");
  const topnav = document.querySelector(".topnav");
  const topnavLinks = Array.from(document.querySelectorAll(".topnav a"));
  const sideLinks = Array.from(document.querySelectorAll(".side-nav a"));
  const observedSections = Array.from(document.querySelectorAll("main section[id], main header[id], main article[id]"));
  const backToTop = document.querySelector(".back-to-top");
  const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
  const referenceEntries = Array.from(document.querySelectorAll(".reference-entry"));
  const routeSearch = document.querySelector("#route-search");
  const routeRows = Array.from(document.querySelectorAll("#route-table tbody tr"));

  const closeMenu = () => {
    if (!menuButton || !topnav) return;
    menuButton.setAttribute("aria-expanded", "false");
    topnav.classList.remove("open");
  };

  if (menuButton && topnav) {
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      topnav.classList.toggle("open", !expanded);
    });
  }

  topnavLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!topnav || !menuButton) return;
    if (topnav.classList.contains("open") && !topnav.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });

  if ("IntersectionObserver" in window) {
    const setActiveLink = (id) => {
      sideLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { rootMargin: "-15% 0px -75% 0px", threshold: 0 },
    );

    observedSections.forEach((section) => observer.observe(section));
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      referenceEntries.forEach((entry) => {
        const categories = (entry.dataset.category || "").split(/\s+/);
        entry.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });

  if (routeSearch) {
    routeSearch.addEventListener("input", () => {
      const query = routeSearch.value.trim().toLowerCase();
      routeRows.forEach((row) => {
        row.hidden = !row.textContent.toLowerCase().includes(query);
      });
    });
  }

  const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_error) {
      // file:// and restricted browser contexts use the fallback below.
    }
    try {
      return fallbackCopy(text);
    } catch (_error) {
      return false;
    }
  };

  const flashCopyButton = async (button, text) => {
    const copied = await copyText(text);
    button.textContent = copied ? "Скопировано" : "Не удалось";
    window.setTimeout(() => {
      button.textContent = "Копировать";
    }, 1600);
  };

  document.querySelectorAll("pre").forEach((pre) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "copy-button";
    button.textContent = "Копировать";
    button.setAttribute("aria-label", "Копировать пример кода");
    button.addEventListener("click", () => flashCopyButton(button, pre.innerText));
    pre.parentElement?.appendChild(button);
  });

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.querySelector(button.dataset.copyTarget || "");
      if (target) flashCopyButton(button, target.textContent.trim());
    });
  });

  const updateBackToTop = () => {
    if (!backToTop) return;
    backToTop.classList.toggle("visible", window.scrollY > 700);
  };

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
