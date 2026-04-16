(function () {
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      if (status) {
        status.textContent =
          "Vielen Dank! Wir melden uns schnellstmöglich bei Ihnen.";
        status.hidden = false;
      }
      form.reset();
    });
  }

  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      var expanded = nav.classList.contains("is-open");
      toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        expanded ? "Menü schließen" : "Menü öffnen"
      );
    });

    nav.querySelectorAll(".nav__drawer a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Menü öffnen");
      });
    });
  }

  var header = document.querySelector(".site-header:not(.site-header--simple)");
  var progress = document.getElementById("scroll-progress");
  var backTop = document.getElementById("back-to-top");
  var ticking = false;

  function updateScrollUi() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (y / docHeight) * 100 : 0;
    if (progress) progress.style.width = pct + "%";

    if (header) {
      if (y > 12) header.classList.add("site-header--scrolled");
      else header.classList.remove("site-header--scrolled");
    }

    if (backTop) {
      if (y > 420) backTop.classList.add("is-visible");
      else backTop.classList.remove("is-visible");
    }
  }

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateScrollUi();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateScrollUi();

  if (backTop) {
    backTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
