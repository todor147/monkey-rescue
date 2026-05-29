/* =============================================================
   Monkey Rescue — shared behaviour
   Progressive enhancement: the site works without JS; this just
   adds the nice-to-haves.
   ============================================================= */
(function () {
  "use strict";

  /* ---- Mobile navigation ---------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");

  if (toggle && menu) {
    var closeMenu = function () {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    // Close when a link is tapped or when clicking outside.
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", function (e) {
      if (
        menu.classList.contains("is-open") &&
        !menu.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---- Header shadow on scroll ---------------------------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Footer year ---------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---- Scroll reveal -------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach(function (el) {
        io.observe(el);
      });
    }
  }

  /* ---- Animated stat counters ----------------------------- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    var formatNum = function (n) {
      return n.toLocaleString("en-US");
    };

    var runCounter = function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var prefix = el.getAttribute("data-prefix") || "";
      if (reduceMotion) {
        el.textContent = prefix + formatNum(target) + suffix;
        return;
      }
      var duration = 1600;
      var start = null;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
        var value = Math.round(target * eased);
        el.textContent = prefix + formatNum(value) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      var co = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              co.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach(function (el) {
        co.observe(el);
      });
    }
  }

  /* ---- Toast helper --------------------------------------- */
  function showToast(message) {
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add("is-visible");
    });
    setTimeout(function () {
      toast.classList.remove("is-visible");
      setTimeout(function () {
        toast.remove();
      }, 500);
    }, 3200);
  }

  /* ---- Newsletter (demo only) ----------------------------- */
  document.querySelectorAll("[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      showToast("Thanks for subscribing! 🌱");
      if (input) input.value = "";
    });
  });

  /* ---- Donation widget + modal ---------------------------- */
  var donateForm = document.getElementById("donate-form");
  var modal = document.getElementById("thanks-modal");

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.removeAttribute("aria-hidden");
    var close = modal.querySelector("[data-modal-close]");
    if (close) close.focus();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-modal-close]")) {
        closeModal();
      }
    });
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  if (donateForm) {
    var amountBtns = donateForm.querySelectorAll(".amount");
    var customInput = donateForm.querySelector("#custom-amount");
    var freqBtns = donateForm.querySelectorAll(".freq-toggle button");
    var impactEl = donateForm.querySelector("[data-impact]");
    var selected = 50;

    var impacts = [
      { min: 0, text: "Every euro helps protect rainforest habitat." },
      { min: 25, text: "≈ plants and protects 25 native saplings. 🌳" },
      { min: 50, text: "≈ funds a week of care for a rescued monkey. 🐒" },
      { min: 100, text: "≈ supports a community education workshop. 📚" },
      { min: 250, text: "≈ protects an acre of threatened rainforest. 🌍" },
    ];

    var updateImpact = function () {
      if (!impactEl) return;
      var match = impacts[0];
      impacts.forEach(function (i) {
        if (selected >= i.min) match = i;
      });
      impactEl.textContent = match.text;
    };

    var setActiveAmount = function (value, btn) {
      selected = value;
      amountBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      updateImpact();
    };

    amountBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (customInput) customInput.value = "";
        setActiveAmount(parseFloat(btn.getAttribute("data-amount")), btn);
      });
    });

    if (customInput) {
      customInput.addEventListener("input", function () {
        amountBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        selected = parseFloat(customInput.value) || 0;
        updateImpact();
      });
    }

    freqBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        freqBtns.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
      });
    });

    updateImpact();

    donateForm.addEventListener("submit", function (e) {
      e.preventDefault();
      openModal();
      var amountOut = modal && modal.querySelector("[data-amount-out]");
      if (amountOut) {
        amountOut.textContent =
          "€" + (selected > 0 ? selected.toLocaleString("en-US") : "your gift");
      }
    });
  }

  /* Simple donate buttons elsewhere on the site */
  document.querySelectorAll("[data-open-thanks]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });
})();
