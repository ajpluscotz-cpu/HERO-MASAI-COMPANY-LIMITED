/* HMC v2 — tabia za ukurasa: lugha mbili (SW/EN), header, menyu ya simu, miradi, video, mwendo */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Kurasa za v2 ziko ndani ya folda (mfano /mpya/), kwa hiyo picha za miradi zinahitaji "../"
  var base = document.body.getAttribute("data-base") || "../";
  var LANG_KEY = "hmc_lang";

  var TEXT = {
    sw: {
      title: "Hero Masai Company Ltd | Kampuni ya Ujenzi, Dar es Salaam",
      status: { "Inaendelea": "Inaendelea", "Imekamilika": "Imekamilika" },
      menuOpen: "Fungua menyu", menuClose: "Funga menyu",
      videoPause: "Simamisha video", videoPlay: "Cheza video"
    },
    en: {
      title: "Hero Masai Company Ltd | Construction Company, Dar es Salaam",
      status: { "Inaendelea": "Ongoing", "Imekamilika": "Completed" },
      menuOpen: "Open menu", menuClose: "Close menu",
      videoPause: "Pause video", videoPlay: "Play video"
    }
  };
  var lang = "sw";
  try { if (localStorage.getItem(LANG_KEY) === "en") lang = "en"; } catch (e) {}

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // ---------- Miradi teule (3) kutoka js/projects.js ----------
  var box = document.getElementById("v2-projects");
  function renderProjects(revealed) {
    if (!box || !window.HMC_PROJECTS) return;
    var en = lang === "en";
    box.innerHTML = HMC_PROJECTS.filter(function (p) { return p.featured; }).slice(0, 3).map(function (p, i) {
      var name = en && p.name_en ? p.name_en : p.name;
      var cat = en && p.category_en ? p.category_en : p.category;
      var alt = en && p.alt_en ? p.alt_en : p.alt;
      var status = TEXT[lang].status[p.status] || p.status;
      return '<a class="proj rise' + (i ? " d" + (i + 1) : "") + (revealed ? " in" : "") + '" href="' + base + 'portfolio.html#' + esc(p.id) + '">' +
        '<div class="proj-img"><img src="' + base + esc(p.image) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async"' +
        (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : '') + '>' +
        '<span class="proj-chip">' + esc(cat) + '</span></div>' +
        '<div class="proj-body"><h3>' + esc(name) + '</h3>' +
        '<div class="proj-meta"><span class="dot"></span>' + esc(status) + ' &middot; ' + esc(p.location) + '</div></div></a>';
    }).join("");
  }

  // ---------- Lugha ----------
  var langBtns = document.querySelectorAll(".lang-switch [data-lang]");
  var toggle = document.querySelector(".nav-toggle");
  var vbtn = document.querySelector(".video-toggle");
  var video = document.querySelector(".hero-video");

  function applyLang(next, revealed) {
    lang = next;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (!el.hasAttribute("data-sw")) el.setAttribute("data-sw", el.innerHTML);
      el.innerHTML = lang === "en" ? el.getAttribute("data-en") : el.getAttribute("data-sw");
    });
    // Maelezo ya picha (alt) kwa lugha mbili
    document.querySelectorAll("[data-en-alt]").forEach(function (el) {
      if (!el.hasAttribute("data-sw-alt")) el.setAttribute("data-sw-alt", el.getAttribute("alt") || "");
      el.setAttribute("alt", lang === "en" ? el.getAttribute("data-en-alt") : el.getAttribute("data-sw-alt"));
    });
    document.documentElement.lang = lang;
    document.title = TEXT[lang].title;
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    if (toggle) toggle.setAttribute("aria-label", document.querySelector(".site-head.open") ? TEXT[lang].menuClose : TEXT[lang].menuOpen);
    if (vbtn && video) vbtn.setAttribute("aria-label", video.paused ? TEXT[lang].videoPlay : TEXT[lang].videoPause);
    renderProjects(revealed);
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  }
  langBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var next = b.getAttribute("data-lang");
      if (next === lang) return;
      applyLang(next, true);
      try { localStorage.setItem(LANG_KEY, next); } catch (e) {}
    });
  });
  applyLang(lang, false);

  // ---------- Header: kivuli ukishuka ----------
  var head = document.querySelector(".site-head");
  function onScroll() { if (head) head.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Menyu ya simu ----------
  if (toggle && head) {
    toggle.addEventListener("click", function () {
      var open = head.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? TEXT[lang].menuClose : TEXT[lang].menuOpen);
    });
    head.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        head.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", TEXT[lang].menuOpen);
      });
    });
  }

  // ---------- Mwendo wa kuingia ----------
  var items = document.querySelectorAll(".rise");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  // ---------- Video ya hero: kitufe, "reduce motion" na "data saver" ----------
  function setVideoState(playing) {
    if (!vbtn) return;
    vbtn.classList.toggle("is-paused", !playing);
    vbtn.setAttribute("aria-pressed", playing ? "false" : "true");
    vbtn.setAttribute("aria-label", playing ? TEXT[lang].videoPause : TEXT[lang].videoPlay);
  }
  if (video) {
    var saveData = navigator.connection && navigator.connection.saveData;
    if (reduce || saveData) {
      video.removeAttribute("autoplay");
      if (saveData) video.preload = "none";
      video.pause();
      setVideoState(false);
    } else {
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () { setVideoState(false); });
    }
    if (vbtn) vbtn.addEventListener("click", function () {
      if (video.paused) { video.play(); setVideoState(true); } else { video.pause(); setVideoState(false); }
    });
  }
})();
