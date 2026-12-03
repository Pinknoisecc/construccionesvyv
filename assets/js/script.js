document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelectorAll("[data-year]");
  year.forEach((el) => (el.textContent = new Date().getFullYear()));

  const preloader = document.querySelector(".site-preloader");
  const criticalImage = document.querySelector(".hero-slide img, .hero-media img, .model-hero > img, .page-hero-media");
  const criticalImageReady =
    criticalImage && typeof criticalImage.decode === "function"
      ? criticalImage.decode().catch(() => undefined)
      : Promise.resolve();

  const hidePreloader = () => {
    document.body.classList.remove("is-loading");
    if (preloader) preloader.classList.add("is-hidden");
  };

  window.addEventListener(
    "load",
    () => {
      criticalImageReady.finally(() => setTimeout(hidePreloader, 280));
    },
    { once: true },
  );

  // Respaldo para conexiones lentas o navegadores sin soporte de decode().
  setTimeout(hidePreloader, 3500);

  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".scroll-progress");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const revealEls = document.querySelectorAll(".reveal,.reveal-left,.reveal-right");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => entry.target.classList.add("is-visible"), delay);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px" },
  );
  revealEls.forEach((el) => io.observe(el));

  const counters = document.querySelectorAll("[data-counter]");
  const counterIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const end = Number(el.dataset.counter || 0);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const duration = 1200;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = `${Math.round(end * eased)}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        counterIO.unobserve(el);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => counterIO.observe(el));

  const filterButtons = document.querySelectorAll("[data-filter]");
  const modelItems = document.querySelectorAll(".model-item");
  const validFilters = new Set(["all", "campo", "mediterranea", "moderna"]);

  const applyModelFilter = (filter, updateUrl = false) => {
    if (!validFilters.has(filter)) filter = "all";

    filterButtons.forEach((button) =>
      button.classList.toggle("active", button.dataset.filter === filter),
    );
    modelItems.forEach((item) =>
      item.classList.toggle("is-hidden", filter !== "all" && item.dataset.category !== filter),
    );

    if (updateUrl && window.location.pathname.endsWith("modelos.html")) {
      const url = new URL(window.location.href);
      if (filter === "all") url.searchParams.delete("categoria");
      else url.searchParams.set("categoria", filter);
      url.hash = "catalogo";
      window.history.replaceState({}, "", url);
    }
  };

  if (filterButtons.length && modelItems.length) {
    const params = new URLSearchParams(window.location.search);
    let initialFilter = params.get("categoria") || "all";

    // Compatibilidad con enlaces antiguos hacia las categorías.
    if (!params.has("categoria")) {
      const hashFilters = {
        "#casa-campo": "campo",
        "#mediterraneas": "mediterranea",
        "#modernas": "moderna",
      };
      initialFilter = hashFilters[window.location.hash] || initialFilter;
    }

    applyModelFilter(initialFilter);

    filterButtons.forEach((btn) =>
      btn.addEventListener("click", () => applyModelFilter(btn.dataset.filter, true)),
    );
  }

  const heroCarousel = document.querySelector("[data-hero-carousel]");
  if (heroCarousel) {
    const slides = Array.from(heroCarousel.querySelectorAll(".hero-slide"));
    const indicators = Array.from(heroCarousel.querySelectorAll(".hero-indicators span"));
    if (slides.length > 1) {
      let currentIndex = 0;
      const setHeroSlide = (index) => {
        slides.forEach((slide, slideIndex) => {
          slide.classList.toggle("is-active", slideIndex === index);
        });
        indicators.forEach((dot, dotIndex) => {
          dot.classList.toggle("is-active", dotIndex === index);
        });
      };
      setHeroSlide(currentIndex);
      window.setInterval(() => {
        currentIndex = (currentIndex + 1) % slides.length;
        setHeroSlide(currentIndex);
      }, 4800);
    }
  }

  const form = document.querySelector("[data-whatsapp-form]");
  if (form)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const text = `Hola, soy ${fd.get("nombre") || ""}. Quiero consultar por ${fd.get("modelo") || "un proyecto personalizado"}. Ubicación: ${fd.get("ubicacion") || "por confirmar"}. Teléfono: ${fd.get("telefono") || ""}. ${fd.get("mensaje") || ""}`;
      window.open(
        `https://wa.me/56945651834?text=${encodeURIComponent(text)}`,
        "_blank",
        "noopener",
      );
    });

  const buildAnimations = document.querySelectorAll("[data-build-animation]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (buildAnimations.length) {
    const states = Array.from(buildAnimations).map((visual) => ({
      visual,
      section: visual.closest(".dream-build-section"),
      steps: visual.closest(".dream-build-section")?.querySelectorAll("[data-build-step]") || [],
      stage: -1,
    }));

    const setBuildStage = (state, stage) => {
      if (state.stage === stage) return;
      state.stage = stage;
      state.visual.classList.remove("stage-1", "stage-2", "stage-3", "stage-4", "is-complete");

      if (stage > 0) {
        state.visual.classList.add(`stage-${stage}`);
      }

      state.steps.forEach((step) =>
        step.classList.toggle("is-active", Number(step.dataset.buildStep) === stage),
      );

      if (stage === 4) {
        state.visual.classList.add("is-complete");
      }
    };

    if (reducedMotion) {
      states.forEach((state) => setBuildStage(state, 4));
    } else {
      let buildTicking = false;

      const updateBuildFromScroll = () => {
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

        states.forEach((state) => {
          if (!state.section) return;

          const rect = state.section.getBoundingClientRect();
          const travel = rect.height + viewportHeight * 0.45;
          const progress = Math.min(
            1,
            Math.max(0, (viewportHeight * 0.78 - rect.top) / Math.max(travel, 1)),
          );

          let stage = 0;
          if (progress > 0.08) stage = 1;
          if (progress > 0.30) stage = 2;
          if (progress > 0.52) stage = 3;
          if (progress > 0.74) stage = 4;

          setBuildStage(state, stage);
        });

        buildTicking = false;
      };

      const requestBuildUpdate = () => {
        if (buildTicking) return;
        buildTicking = true;
        window.requestAnimationFrame(updateBuildFromScroll);
      };

      window.addEventListener("scroll", requestBuildUpdate, { passive: true });
      window.addEventListener("resize", requestBuildUpdate);
      requestBuildUpdate();
    }
  }

  document.querySelectorAll("[data-testimonial-marquee]").forEach((section) => {
    const marquee = section.querySelector(".testimonial-marquee");
    const track = section.querySelector("[data-testimonial-track]");
    const group = section.querySelector("[data-testimonial-group]");

    if (!marquee || !track || !group || group.dataset.marqueeCloned === "true") return;

    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.removeAttribute("data-testimonial-group");
    group.dataset.marqueeCloned = "true";
    track.appendChild(clone);
    marquee.classList.add("is-ready");
  });

  document.querySelectorAll(".navbar-collapse .nav-link").forEach((link) =>
    link.addEventListener("click", () => {
      const collapseEl = document.querySelector(".navbar-collapse.show");
      if (collapseEl && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(collapseEl).hide();
    }),
  );
});
