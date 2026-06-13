/* ============================================================
   Runjuan (Jake) Zhu — Portfolio scripts
   1. Mobile hamburger menu
   2. Smooth scrolling for anchor links
   3. Staggered fade-up animations (IntersectionObserver)
   4. Active nav link highlighting + header border
   5. Scroll progress bar
   ============================================================ */

(function () {
  "use strict";

  // Signals to CSS that JS is running; without it, content is never hidden
  document.documentElement.classList.add("js");

  var header = document.getElementById("site-header");
  var navToggle = document.getElementById("nav-toggle");
  var navMenu = document.getElementById("nav-menu");
  var progressBar = document.getElementById("scroll-progress");
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- 1. Mobile hamburger menu ---------- */
  function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", function () {
    var isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu when clicking outside of it
  document.addEventListener("click", function (event) {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  /* ---------- 2. Smooth scrolling for in-page anchors ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var target = document.querySelector(link.getAttribute("href"));
      if (!target) return;

      event.preventDefault();
      closeMenu();
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      history.replaceState(null, "", link.getAttribute("href"));
    });
  });

  /* ---------- 3. Staggered fade-up on scroll ---------- */
  var faders = document.querySelectorAll(".fade-in");

  // Assign each element a stagger delay based on its order within its section,
  // so siblings entering the viewport together cascade in (capped at 320ms)
  var sectionCounts = new Map();
  faders.forEach(function (el) {
    var key = el.closest("section") || document.body;
    var index = sectionCounts.get(key) || 0;
    el.style.setProperty("--stagger", Math.min(index * 80, 320) + "ms");
    sectionCounts.set(key, index + 1);
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var fadeObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    faders.forEach(function (el) {
      // Once revealed, drop the animation classes so card hover
      // transitions aren't fighting the reveal animation
      el.addEventListener(
        "animationend",
        function () {
          el.classList.remove("fade-in", "visible");
          el.style.removeProperty("--stagger");
        },
        { once: true }
      );
      fadeObserver.observe(el);
    });
  } else {
    // No observer support (or reduced motion): show everything immediately
    faders.forEach(function (el) {
      el.classList.remove("fade-in");
    });
  }

  /* ---------- 4. Active nav link highlighting ---------- */
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = [];

  navLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push({ section: section, link: link });
  });

  function setActiveLink(activeLink) {
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link === activeLink);
    });
  }

  if ("IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var match = sections.find(function (item) {
            return item.section === entry.target;
          });
          if (match) setActiveLink(match.link);
        });
      },
      // Fire when a section crosses the upper-middle band of the viewport
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach(function (item) {
      sectionObserver.observe(item.section);
    });
  }

  /* ---------- 5. Header border + scroll progress bar ---------- */
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 8);

    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width =
        max > 0 ? (window.scrollY / max) * 100 + "%" : "0%";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
