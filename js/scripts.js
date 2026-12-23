(() => {
  "use strict";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const header = $(".site-header");
  const menuToggle = $("#menu-toggle");
  const navigation = $("#primary-nav");
  const progress = $("#reading-progress");
  let scrollFrame = false;

  const updateScrollState = () => {
    if (scrollFrame) return;
    scrollFrame = true;
    window.requestAnimationFrame(() => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      if (progress) progress.style.width = percentage + "%";
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 32);
      scrollFrame = false;
    });
  };
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  const closeMenu = () => {
    if (!menuToggle || !navigation) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    navigation.classList.remove("is-open");
  };

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(willOpen));
      menuToggle.setAttribute("aria-label", willOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
      navigation.classList.toggle("is-open", willOpen);
    });
    $$("a", navigation).forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeMenu(); });
    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !menuToggle.contains(event.target)) closeMenu();
    });
  }

  const navLinks = $$(".primary-nav a");
  const sections = navLinks.map((link) => $(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + entry.target.id;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
          link.classList.toggle("is-current", active);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const counters = $$("[data-count]");
  const animateCounter = (element) => {
    if (element.dataset.animated === "true") return;
    element.dataset.animated = "true";
    const target = Number(element.dataset.count);
    if (!Number.isFinite(target) || reducedMotion) {
      element.textContent = target.toLocaleString("pt-BR");
      return;
    }
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const progressValue = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progressValue, 3);
      element.textContent = Math.round(target * eased).toLocaleString("pt-BR");
      if (progressValue < 1) window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  };
  if ("IntersectionObserver" in window && counters.length) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.4 });
    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }

  const dossierDialog = $("#dossier-dialog");
  const dossierImage = $("#dossier-image");
  const dossierTitle = $("#dossier-title");
  const dossierRole = $("#dossier-role");
  const dossierHouse = $("#dossier-house");
  const dossierDescription = $("#dossier-description");

  $$("[data-dossier]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!dossierDialog || typeof dossierDialog.showModal !== "function") return;
      dossierTitle.textContent = trigger.dataset.name || "Registro imperial";
      dossierRole.textContent = trigger.dataset.role || "";
      dossierHouse.textContent = trigger.dataset.house || "";
      dossierDescription.textContent = trigger.dataset.description || "";
      dossierImage.src = trigger.dataset.image || "";
      dossierImage.alt = "Retrato de " + (trigger.dataset.name || "personagem");
      dossierDialog.showModal();
    });
  });

  const lightboxDialog = $("#lightbox-dialog");
  [dossierDialog, lightboxDialog].filter(Boolean).forEach((dialog) => {
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  });

  const atlasTitle = $("#atlas-title");
  const atlasDescription = $("#atlas-description");
  $$("[data-atlas]").forEach((point) => {
    point.addEventListener("click", () => {
      if (!atlasDescription || !atlasTitle) return;
      atlasDescription.textContent = point.dataset.atlas;
      atlasTitle.innerHTML = "Registro<br><em>de campo.</em>";
      $$(".map-point").forEach((item) => item.removeAttribute("aria-current"));
      point.setAttribute("aria-current", "location");
    });
  });

  const searchInput = $("#codex-search");
  const entries = $$(".codex-entry");
  const countLabel = $("#codex-count");
  const emptyState = $("#codex-empty");
  const filterButtons = $$(".filter-button");
  let activeFilter = "all";

  const filterCodex = () => {
    const query = (searchInput ? searchInput.value : "").trim().toLocaleLowerCase("pt-BR");
    let visible = 0;
    entries.forEach((entry) => {
      const categoryMatches = activeFilter === "all" || entry.dataset.category === activeFilter;
      const searchable = (entry.dataset.search + " " + entry.textContent).toLocaleLowerCase("pt-BR");
      const show = categoryMatches && (!query || searchable.includes(query));
      entry.hidden = !show;
      if (show) visible += 1;
    });
    if (countLabel) countLabel.textContent = visible + (visible === 1 ? " registro encontrado" : " registros encontrados");
    if (emptyState) emptyState.hidden = visible !== 0;
  };

  if (searchInput) searchInput.addEventListener("input", filterCodex);
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      filterCodex();
    });
  });
  filterCodex();

  const lightboxImage = $("#lightbox-image");
  const lightboxCaption = $("#lightbox-caption");
  $$("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!lightboxDialog || typeof lightboxDialog.showModal !== "function") return;
      const source = trigger.dataset.src;
      const description = trigger.dataset.alt || "Imagem da galeria";
      if (!source) return;
      lightboxImage.src = source;
      lightboxImage.alt = description;
      lightboxCaption.textContent = description;
      lightboxDialog.showModal();
    });
  });

  $$('a[target="_blank"]').forEach((link) => {
    const rel = new Set((link.getAttribute("rel") || "").split(/\s+/).filter(Boolean));
    rel.add("noopener");
    rel.add("noreferrer");
    link.setAttribute("rel", Array.from(rel).join(" "));
  });
})();