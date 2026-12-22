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

    // Close when keyboard focus leaves the open menu (otherwise the next focused element can sit under the panel).
    menu.addEventListener("focusout", function (e) {
      var to = e.relatedTarget;
      if (menu.classList.contains("is-open") && to && !menu.contains(to) && to !== toggle) closeMenu();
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
      if (e.key !== "Escape" || !menu.classList.contains("is-open")) return;
      var hadFocus = menu.contains(document.activeElement);
      closeMenu();
      if (hadFocus) toggle.focus();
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
      // HTML ships the final figure; only reset to 0 at the moment the count-up starts.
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
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      counters.forEach(function (el) {
        co.observe(el);
      });
    }
  }

  /* ---- Toast helper --------------------------------------- */
  var statusRegion = document.createElement("div");
  statusRegion.className = "visually-hidden";
  statusRegion.setAttribute("role", "status");
  document.body.appendChild(statusRegion);
  function showToast(message) {
    statusRegion.textContent = message;
    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("aria-hidden", "true");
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
    form.hidden = false; // demo form only shown when JS can intercept it
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input");
      showToast("Demo only: no email was stored. 🌱");
      if (input) input.value = "";
    });
  });

  /* ---- Share button: native share sheet, else copy the link ---- */
  document.querySelectorAll("[data-share]").forEach(function (btn) {
    var url = "https://monkey-rescue.netlify.app/";
    btn.hidden = false;
    var copyLink = function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        showToast("Copy this link: " + url);
        return;
      }
      navigator.clipboard.writeText(url).then(
        function () { showToast("Link copied."); },
        function () { showToast("Copy this link: " + url); }
      );
    };
    btn.addEventListener("click", function () {
      if (!navigator.share) {
        copyLink();
        return;
      }
      navigator.share({
        title: "Monkey Rescue",
        text: "A demo site for a fictional rainforest charity.",
        url: url,
      }).catch(function (err) {
        // Closing the share sheet is not an error.
        if (!err || err.name !== "AbortError") copyLink();
      });
    });
  });

  /* ---- Donation widget + modal ---------------------------- */
  var donateForm = document.getElementById("donate-form");
  var modal = document.getElementById("thanks-modal");

  var lastFocus = null;
  function setBackgroundInert(on) {
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== modal && el.tagName !== "SCRIPT") el.inert = on;
    });
  }

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    setBackgroundInert(true);
    modal.classList.add("is-open");
    var close = modal.querySelector("[data-modal-close]");
    if (close) close.focus();
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setBackgroundInert(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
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
    var amountError = donateForm.querySelector("#amount-error");
    var submitBtn = donateForm.querySelector("[data-donate-submit]");
    var MAX_AMOUNT = 100000;
    var selected = 50;
    var monthly = false;

    var impacts = [
      { min: 0, text: "Every euro helps protect rainforest habitat." },
      { min: 25, text: "About 25 native saplings planted and protected.", icon: "🌳" },
      { min: 50, text: "About a week of care for a rescued monkey.", icon: "🐒" },
      { min: 100, text: "About one community education workshop.", icon: "📚" },
      { min: 250, text: "About an acre of threatened rainforest protected.", icon: "🌍" },
    ];

    var isValid = function () {
      return selected >= 1 && selected <= MAX_AMOUNT;
    };

    var amountLabel = function () {
      var digits = selected % 1 ? 2 : 0;
      var euro = "€" + selected.toLocaleString("en-IE", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
      return monthly ? euro + " a month" : euro;
    };

    var clearError = function () {
      if (!customInput) return;
      customInput.removeAttribute("aria-invalid");
      customInput.removeAttribute("aria-describedby");
      if (amountError) amountError.hidden = true;
    };

    var update = function () {
      if (isValid()) clearError();
      if (submitBtn) submitBtn.textContent = isValid() ? "Donate " + amountLabel() : "Donate";
      if (!impactEl) return;
      var match = impacts[0];
      impacts.forEach(function (i) {
        if (selected >= i.min) match = i;
      });
      impactEl.textContent = (monthly && match.min > 0 ? "Every month: " : "") + match.text;
      if (match.icon) {
        var icon = document.createElement("span");
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = " " + match.icon;
        impactEl.appendChild(icon);
      }
    };

    var setActiveAmount = function (value, btn) {
      selected = value;
      amountBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      update();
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
          b.setAttribute("aria-pressed", "false");
        });
        selected = parseFloat(customInput.value) || 0;
        update();
      });
    }

    freqBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        freqBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        monthly = btn.getAttribute("data-freq") === "monthly";
        update();
      });
    });

    update();

    donateForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!isValid()) {
        customInput.setAttribute("aria-invalid", "true");
        customInput.setAttribute("aria-describedby", "amount-error");
        if (amountError) amountError.hidden = false;
        customInput.focus();
        return;
      }
      var amountOut = modal && modal.querySelector("[data-amount-out]");
      if (amountOut) amountOut.textContent = amountLabel();
      openModal();
    });
  }

  /* ---- Monkey quiz ----------------------------------------- */
  // Without JS each question keeps its native "Show the answer" toggle.
  var quiz = document.querySelector("[data-quiz]");
  if (quiz) {
    var questions = Array.prototype.slice.call(quiz.querySelectorAll("[data-answer]"));
    var checkBtn = quiz.querySelector("[data-quiz-check]");
    var resetBtn = quiz.querySelector("[data-quiz-reset]");
    var scoreEl = quiz.querySelector("[data-quiz-score]");
    var allRadios = quiz.querySelectorAll('input[type="radio"]');

    var clearQuiz = function () {
      quiz.querySelectorAll(".quiz__result").forEach(function (el) { el.remove(); });
      allRadios.forEach(function (r) { r.checked = false; r.disabled = false; });
      scoreEl.hidden = true;
      scoreEl.textContent = "";
      resetBtn.hidden = true;
      checkBtn.hidden = false;
    };

    questions.forEach(function (q) { q.querySelector("details").hidden = true; });
    clearQuiz();

    checkBtn.addEventListener("click", function () {
      var firstEmpty = questions.filter(function (q) { return !q.querySelector("input:checked"); })[0];
      if (firstEmpty) {
        showToast("Question " + (questions.indexOf(firstEmpty) + 1) + " still needs an answer.");
        firstEmpty.querySelector("input").focus();
        return;
      }
      var right = 0;
      questions.forEach(function (q) {
        var ok = q.querySelector("input:checked").value === q.getAttribute("data-answer");
        if (ok) right += 1;
        var result = document.createElement("p");
        result.className = "quiz__result" + (ok ? " quiz__result--right" : "");
        var verdict = document.createElement("strong");
        verdict.textContent = ok ? "Correct. " : "Not this time. ";
        result.appendChild(verdict);
        result.appendChild(document.createTextNode(q.querySelector("[data-quiz-why]").textContent));
        q.appendChild(result);
      });
      allRadios.forEach(function (r) { r.disabled = true; });
      scoreEl.textContent = "You got " + right + " out of " + questions.length + ". The answers are under each question.";
      scoreEl.hidden = false;
      resetBtn.hidden = false;
      checkBtn.hidden = true;
      scoreEl.focus(); // also makes screen readers read the score
    });

    resetBtn.addEventListener("click", function () {
      clearQuiz();
      questions[0].querySelector("input").focus();
    });
  }

  /* ---- YouTube facade: load the player only when asked ------ */
  // Trusted-Types safe: no innerHTML, only createElement + properties.
  document.querySelectorAll("[data-yt]").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(link.getAttribute("data-yt")) +
        "?autoplay=1&rel=0";
      iframe.title = link.getAttribute("data-title") || "YouTube video";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      link.replaceWith(iframe);
      iframe.focus();
    });
  });
})();
