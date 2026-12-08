/* ==========================================================================
   Onur Ciner — shared site behaviour
   No dependencies, no analytics, no cookies.
   ========================================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Mobile navigation ---------- */
  function initNavigation() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.querySelector(".nav__menu");

    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 8);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !menu) return;

    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
      menu.classList.toggle("is-open", open);
    };

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("click", function (event) {
      if (menu.classList.contains("is-open") && !event.target.closest(".site-header")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) setOpen(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (reduceMotion.matches || !("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

    nodes.forEach(function (node) { observer.observe(node); });
  }

  /* ---------- Hero pointer parallax ---------- */
  function initHeroParallax() {
    var art = document.querySelector("[data-parallax]");
    if (!art || reduceMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;

    var frame = null;
    art.addEventListener("pointermove", function (event) {
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        var rect = art.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - 0.5;
        var y = (event.clientY - rect.top) / rect.height - 0.5;
        art.style.setProperty("--mx", (x * 2).toFixed(3));
        art.style.setProperty("--my", (y * 2).toFixed(3));
        frame = null;
      });
    });

    art.addEventListener("pointerleave", function () {
      art.style.setProperty("--mx", "0");
      art.style.setProperty("--my", "0");
    });
  }

  /* ---------- Screenshot galleries ---------- */
  function initGalleries() {
    document.querySelectorAll("[data-gallery]").forEach(function (gallery) {
      var track = gallery.querySelector(".gallery-track");
      var prev = gallery.querySelector("[data-gallery-prev]");
      var next = gallery.querySelector("[data-gallery-next]");
      if (!track || (!prev && !next)) return;

      var step = function () {
        var item = track.querySelector(".gallery-item");
        var gap = parseFloat(window.getComputedStyle(track).columnGap || "16") || 16;
        return item ? item.getBoundingClientRect().width + gap : 280;
      };

      var update = function () {
        var max = track.scrollWidth - track.clientWidth - 2;
        if (prev) prev.disabled = track.scrollLeft <= 2;
        if (next) next.disabled = track.scrollLeft >= max;
      };

      if (prev) {
        prev.addEventListener("click", function () {
          track.scrollBy({ left: -step(), behavior: reduceMotion.matches ? "auto" : "smooth" });
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          track.scrollBy({ left: step(), behavior: reduceMotion.matches ? "auto" : "smooth" });
        });
      }

      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  }

  /* ---------- Privacy table of contents ---------- */
  function initDocToc() {
    var toc = document.querySelector(".doc-toc");
    if (!toc) return;

    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var sections = links
      .map(function (link) {
        var id = link.getAttribute("href").slice(1);
        return document.getElementById(id);
      })
      .filter(function (section) {
        return section && section.tagName === "SECTION";
      });

    if (!sections.length) return;

    var setActive = function (id) {
      links.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    var englishAnchor = document.getElementById("en");
    var ticking = false;
    var update = function () {
      var marker = window.scrollY + 140;
      var englishTop = englishAnchor
        ? englishAnchor.getBoundingClientRect().top + window.scrollY
        : null;

      if (englishTop !== null && englishTop <= marker) {
        setActive("en");
        ticking = false;
        return;
      }

      var current = sections[0];
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) {
          current = section;
        }
      });
      if (current) setActive(current.id);
      ticking = false;
    };

    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ---------- Footer year / app count ---------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });

    var cards = document.querySelectorAll("[data-app-card]:not([data-placeholder])");
    if (cards.length) {
      document.querySelectorAll("[data-app-count]").forEach(function (node) {
        node.textContent = String(cards.length);
      });
    }
  }

  /* ---------- Home app directory ---------- */
  function initAppDirectory() {
    var directory = document.querySelector("[data-app-directory]");
    if (!directory) return;

    var cards = Array.prototype.slice.call(directory.querySelectorAll("[data-app-card]"));
    var chips = Array.prototype.slice.call(directory.querySelectorAll("[data-filter]"));
    var search = directory.querySelector("[data-app-search]");
    var empty = directory.querySelector("[data-app-empty]");
    var countNodes = directory.querySelectorAll("[data-filter-count]");
    if (!cards.length || !chips.length) return;

    var activeFilter = "all";
    var query = "";

    var normalize = function (value) {
      return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .replace(/ş/g, "s")
        .replace(/ğ/g, "g")
        .replace(/ç/g, "c")
        .replace(/ö/g, "o")
        .replace(/ü/g, "u");
    };

    var apply = function () {
      var shown = 0;

      cards.forEach(function (card) {
        var isPlaceholder = card.hasAttribute("data-placeholder");
        var category = card.getAttribute("data-category") || "";
        var haystack = normalize(
          (card.getAttribute("data-name") || "") + " " + card.textContent
        );
        var matchesFilter = activeFilter === "all" || category === activeFilter;
        var matchesSearch = !query || haystack.indexOf(query) !== -1;
        var visible = isPlaceholder
          ? activeFilter === "all" && !query
          : matchesFilter && matchesSearch;

        card.hidden = !visible;
        if (visible && !isPlaceholder) shown += 1;
      });

      countNodes.forEach(function (node) {
        node.textContent = String(shown);
      });

      if (empty) empty.hidden = shown !== 0;

      chips.forEach(function (chip) {
        var active = chip.getAttribute("data-filter") === activeFilter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-pressed", String(active));
      });
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activeFilter = chip.getAttribute("data-filter") || "all";
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", function () {
        query = normalize(search.value.trim());
        apply();
      });
    }

    var reset = directory.querySelector("[data-filter-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        activeFilter = "all";
        query = "";
        if (search) search.value = "";
        apply();
        if (search) search.focus();
      });
    }

    apply();
  }

  function init() {
    initNavigation();
    initReveal();
    initHeroParallax();
    initGalleries();
    initDocToc();
    initYear();
    initAppDirectory();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
