// ===== Mobile menu toggle =====
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector("nav.links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("open");
    });
  }

  // ===== Contact form -> WhatsApp =====
  var form = document.querySelector("#contact-form");
  if (form) {
    // Chagua huduma yenyewe ukifika kutoka huduma.html (?huduma=...)
    var wanted = new URLSearchParams(location.search).get("huduma");
    if (wanted && form.service) {
      for (var i = 0; i < form.service.options.length; i++) {
        if (form.service.options[i].text === wanted) { form.service.selectedIndex = i; break; }
      }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var service = form.service.value;
      var message = form.message.value.trim();

      if (!name || !phone || !message) {
        var note = form.querySelector(".form-note");
        if (note) {
          note.textContent = "Tafadhali jaza Jina, Namba ya Simu na Ujumbe.";
          note.style.color = "#c8262f";
        }
        return;
      }

      var text =
        "Habari HMC, naitwa " + name +
        ". Naomba taarifa kuhusu huduma ya: " + service +
        ".\n\nUjumbe: " + message +
        "\n\nNamba yangu ya simu: " + phone;

      var waNumber = "255754769757"; // +255 754 769 757
      var url = "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank");
      form.reset();
    });
  }

  // Footer year
  var yearEl = document.querySelector("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// ===== SUPER UPGRADE: scroll reveal, counters, nav glass =====
document.addEventListener("DOMContentLoaded", function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Nav glass on scroll
  var header = document.querySelector("header.site");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 20) header.classList.add("scrolled");
      else header.classList.remove("scrolled");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Scroll reveal
  var reveals = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (r) { r.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (r) { io.observe(r); });
  }

  // Animated counters
  function runCounter(el) {
    var to = parseFloat(el.dataset.to || "0");
    var suffix = el.dataset.suffix || "";
    if (reduce) { el.textContent = to + suffix; return; }
    var start = null, dur = 1400;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * to) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = document.querySelectorAll(".count");
  if (counters.length) {
    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
    } else {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCounter(en.target); cio.unobserve(en.target); }
        });
      }, { threshold: 0.6 });
      counters.forEach(function (c) { cio.observe(c); });
    }
  }
});

/* Hero video: kitufe cha kusimamisha/kucheza, na kuheshimu "reduce motion" na "data saver" */
(function () {
  var video = document.querySelector(".hx-bg-video");
  if (!video) return;
  var btn = document.querySelector(".hx-video-toggle");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;

  function setState(playing) {
    if (!btn) return;
    btn.classList.toggle("is-paused", !playing);
    btn.setAttribute("aria-pressed", playing ? "false" : "true");
    btn.setAttribute("aria-label", playing ? "Simamisha video" : "Cheza video");
  }

  if (reduce || saveData) {
    video.removeAttribute("autoplay");
    if (saveData) video.preload = "none";
    video.pause();
    setState(false);
  } else {
    var p = video.play();
    if (p && p.catch) p.catch(function () { setState(false); });
  }

  if (btn) {
    btn.addEventListener("click", function () {
      if (video.paused) { video.play(); setState(true); }
      else { video.pause(); setState(false); }
    });
  }
})();
