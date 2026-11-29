/* ==========================================================================
   Spoke & Sprocket - main.js
   1 Mobile menu, 2 Active link, 3 Opening status, 4 Bike filter,
   5 Reserve buttons, 6 Booking form, 7 Back to top, 8 Footer year
   ========================================================================== */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* 1. Mobile menu ------------------------------------------------------ */
  var navToggle = $("#navToggle");
  var siteNav = $("#siteNav");

  function setMenu(open) {
    siteNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }
  navToggle.addEventListener("click", function () {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });
  $$("a", siteNav).forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setMenu(false); }
  });

  /* 2. Highlight the link of the section on screen ---------------------- */
  var navLinks = $$(".site-nav li a");
  var sections = navLinks.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle("is-current", a.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* 3. Opening status (hours: Mon-Sat 9-20, Sun 10-18) ------------------ */
  var HOURS = { 0: [10, 18], 1: [9, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [9, 20] };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  function formatHour(h) {
    var suffix = h >= 12 ? "pm" : "am";
    var hour12 = h % 12 === 0 ? 12 : h % 12;
    return hour12 + " " + suffix;
  }

  function updateStatus() {
    var el = $("#openStatus");
    var now = new Date();
    var today = HOURS[now.getDay()];
    var hourNow = now.getHours() + now.getMinutes() / 60;

    el.classList.remove("is-open", "is-closed");
    if (hourNow >= today[0] && hourNow < today[1]) {
      el.classList.add("is-open");
      el.textContent = "Open now, closes at " + formatHour(today[1]);
    } else {
      el.classList.add("is-closed");
      var nextDay = hourNow < today[0] ? now.getDay() : (now.getDay() + 1) % 7;
      var label = hourNow < today[0] ? "today" : DAYS[nextDay];
      el.textContent = "Closed now, opens " + label + " at " + formatHour(HOURS[nextDay][0]);
    }
  }
  updateStatus();

  /* 4. Bike filter ------------------------------------------------------ */
  var chips = $$(".chip");
  var bikes = $$(".bike");
  var emptyNote = $("#emptyNote");

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter");
      var shown = 0;

      chips.forEach(function (c) {
        var active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      bikes.forEach(function (bike) {
        var match = filter === "all" || bike.getAttribute("data-type") === filter;
        bike.hidden = !match;
        if (match) { shown++; }
      });
      emptyNote.hidden = shown !== 0;
    });
  });

  /* 5. Reserve buttons fill the booking form ---------------------------- */
  var serviceSelect = $("#service");
  $$(".reserve").forEach(function (btn) {
    btn.addEventListener("click", function () {
      serviceSelect.value = "Rent: " + btn.getAttribute("data-bike");
      clearError(serviceSelect);
      $("#contact").scrollIntoView({ behavior: "smooth" });
      window.setTimeout(function () { $("#name").focus({ preventScroll: true }); }, 500);
    });
  });

  /* 6. Booking form ----------------------------------------------------- */
  var form = $("#bookingForm");
  var success = $("#success");
  var dateInput = $("#date");
  var message = $("#message");

  // The earliest booking date is today.
  var d = new Date();
  var pad = function (n) { return String(n).padStart(2, "0"); };
  dateInput.min = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());

  message.addEventListener("input", function () {
    $("#charCount").textContent = message.value.length;
  });

  var rules = {
    name: function (v) {
      if (v.trim().length < 2) { return "Enter your full name."; }
      return "";
    },
    phone: function (v) {
      if (!/^[6-9]\d{9}$/.test(v)) { return "Enter a 10-digit mobile number."; }
      return "";
    },
    email: function (v) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { return "Enter a valid email address."; }
      return "";
    },
    service: function (v) {
      if (!v) { return "Choose a service or a bike."; }
      return "";
    },
    date: function (v) {
      if (!v) { return "Choose a visit date."; }
      if (v < dateInput.min) { return "Choose today or a later date."; }
      return "";
    }
  };

  function showError(input, text) {
    var field = input.closest(".field");
    var out = $("#" + input.id + "Error");
    field.classList.toggle("has-error", Boolean(text));
    out.textContent = text;
    if (text) { input.setAttribute("aria-invalid", "true"); } else { input.removeAttribute("aria-invalid"); }
  }
  function clearError(input) { showError(input, ""); }

  function validate(input) {
    var text = rules[input.name](input.value);
    showError(input, text);
    return text === "";
  }

  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener("blur", function () { validate(input); });
    input.addEventListener("input", function () {
      if (input.closest(".field").classList.contains("has-error")) { validate(input); }
    });
  });

  // Mobile number: allow digits only.
  form.elements.phone.addEventListener("input", function (e) {
    e.target.value = e.target.value.replace(/\D/g, "");
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;

    Object.keys(rules).forEach(function (name) {
      var input = form.elements[name];
      if (!validate(input) && !firstBad) { firstBad = input; }
    });
    if (firstBad) { firstBad.focus(); return; }

    var first = form.elements.name.value.trim().split(" ")[0];
    $("#successText").textContent =
      "Thanks, " + first + ". We have noted \"" + form.elements.service.value + "\" for " +
      formatDate(form.elements.date.value) + ". We will call you on " + form.elements.phone.value +
      " to confirm. This demo does not send data anywhere yet.";

    form.hidden = true;
    success.hidden = false;
    success.focus();
  });

  $("#newRequest").addEventListener("click", function () {
    form.reset();
    $("#charCount").textContent = "0";
    $$(".field", form).forEach(function (f) { f.classList.remove("has-error"); });
    form.hidden = false;
    success.hidden = true;
    form.elements.name.focus();
  });

  function formatDate(iso) {
    var parts = iso.split("-");
    var date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  }

  /* 7. Back to top ------------------------------------------------------ */
  var toTop = $("#toTop");
  window.addEventListener("scroll", function () {
    toTop.hidden = window.scrollY < 600;
  }, { passive: true });
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* 8. Footer year ------------------------------------------------------ */
  $("#year").textContent = new Date().getFullYear();
})();
