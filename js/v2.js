/* HMC v2 — tabia za kurasa za muundo mpya (/mpya/):
   lugha mbili (SW/EN), header, menyu ya simu, miradi (ukurasa wa mbele + ukurasa wa Miradi),
   lightbox ya picha, fomu ya quotation -> WhatsApp, video ya hero, mwendo wa kuingia. */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Kurasa za v2 ziko ndani ya folda (mfano /mpya/), kwa hiyo picha za miradi zinahitaji "../"
  var base = document.body.getAttribute("data-base") || "../";
  var LANG_KEY = "hmc_lang";
  var WA_NUMBER = "255754769757"; // +255 754 769 757

  var TEXT = {
    sw: {
      title: "Hero Masai Company Ltd | Kampuni ya Ujenzi, Dar es Salaam",
      status: { "Inaendelea": "Inaendelea", "Imekamilika": "Imekamilika" },
      menuOpen: "Fungua menyu", menuClose: "Funga menyu",
      videoPause: "Simamisha video", videoPlay: "Cheza video",
      all: "Zote", photos: "picha", photoOf: "Picha {i} ya {n}",
      lbClose: "Funga", lbPrev: "Picha iliyotangulia", lbNext: "Picha inayofuata", filterLabel: "Chuja miradi",
      formMissing: "Tafadhali jaza jina, namba ya simu na ujumbe.",
      formSent: "Asante! WhatsApp imefunguka na ujumbe wako, bonyeza Tuma ili kuutuma kwa HMC.",
      wa: function (name, service, message, phone) {
        return "Habari HMC, naitwa " + name + ". Naomba taarifa kuhusu huduma ya: " + service +
          ".\n\nUjumbe: " + message + "\n\nNamba yangu ya simu: " + phone;
      }
    },
    en: {
      title: "Hero Masai Company Ltd | Construction Company, Dar es Salaam",
      status: { "Inaendelea": "Ongoing", "Imekamilika": "Completed" },
      menuOpen: "Open menu", menuClose: "Close menu",
      videoPause: "Pause video", videoPlay: "Play video",
      all: "All", photos: "photos", photoOf: "Photo {i} of {n}",
      lbClose: "Close", lbPrev: "Previous photo", lbNext: "Next photo", filterLabel: "Filter projects",
      formMissing: "Please fill in your name, phone number and message.",
      formSent: "Thank you! WhatsApp has opened with your message, tap Send to send it to HMC.",
      wa: function (name, service, message, phone) {
        return "Hello HMC, my name is " + name + ". I would like information about: " + service +
          ".\n\nMessage: " + message + "\n\nMy phone number: " + phone;
      }
    }
  };
  // Kichwa cha ukurasa: Kiswahili kiko kwenye <title>, Kiingereza kwenye <body data-title-en>
  var TITLE_SW = document.title || TEXT.sw.title;
  var TITLE_EN = document.body.getAttribute("data-title-en") || TEXT.en.title;

  var lang = "sw";
  try { if (localStorage.getItem(LANG_KEY) === "en") lang = "en"; } catch (e) {}

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function pick(p, key) { return lang === "en" && p[key + "_en"] ? p[key + "_en"] : p[key]; }
  function photosOf(p) { return [p.image].concat(p.gallery || []); }
  var PROJECTS = window.HMC_PROJECTS || [];

  // ---------- Ukurasa wa mbele: miradi teule (3) ----------
  var box = document.getElementById("v2-projects");
  function renderProjects(revealed) {
    if (!box || !PROJECTS.length) return;
    box.innerHTML = PROJECTS.filter(function (p) { return p.featured; }).slice(0, 3).map(function (p, i) {
      var status = TEXT[lang].status[p.status] || p.status;
      return '<a class="proj rise' + (i ? " d" + (i + 1) : "") + (revealed ? " in" : "") + '" href="miradi.html#' + esc(p.id) + '">' +
        '<div class="proj-img"><img src="' + base + esc(p.image) + '" alt="' + esc(pick(p, "alt")) + '" loading="lazy" decoding="async"' +
        (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : '') + '>' +
        '<span class="proj-chip">' + esc(pick(p, "category")) + '</span></div>' +
        '<div class="proj-body"><h3>' + esc(pick(p, "name")) + '</h3>' +
        '<div class="proj-meta"><span class="dot"></span>' + esc(status) + ' &middot; ' + esc(p.location) + '</div></div></a>';
    }).join("");
  }

  // ---------- Ukurasa wa Miradi: yote, vichujio, takwimu ----------
  var grid = document.getElementById("v2-all-projects");
  var filtersBox = document.getElementById("v2-filters");
  var activeCat = "all";
  var targetId = (location.hash || "").slice(1);

  function categories() {
    var seen = {}, list = [];
    PROJECTS.forEach(function (p) {
      if (!seen[p.category]) { seen[p.category] = { key: p.category, en: p.category_en || p.category, n: 0 }; list.push(seen[p.category]); }
      seen[p.category].n++;
    });
    return list;
  }
  function renderFilters() {
    if (!filtersBox) return;
    filtersBox.setAttribute("aria-label", TEXT[lang].filterLabel);
    var btns = [{ key: "all", label: TEXT[lang].all, n: PROJECTS.length }].concat(categories().map(function (c) {
      return { key: c.key, label: lang === "en" ? c.en : c.key, n: c.n };
    }));
    filtersBox.innerHTML = btns.map(function (b) {
      return '<button type="button" class="filter" data-cat="' + esc(b.key) + '" aria-pressed="' + (b.key === activeCat) + '">' +
        esc(b.label) + ' <span>' + b.n + '</span></button>';
    }).join("");
  }
  function applyFilter() {
    if (!grid) return;
    grid.querySelectorAll(".proj").forEach(function (card) {
      card.hidden = !(activeCat === "all" || card.getAttribute("data-cat") === activeCat);
    });
  }
  function renderAll(revealed) {
    if (!grid || !PROJECTS.length) return;
    grid.innerHTML = PROJECTS.map(function (p, i) {
      var status = TEXT[lang].status[p.status] || p.status;
      var n = photosOf(p).length;
      return '<a class="proj rise' + (i % 3 ? " d" + (i % 3 + 1) : "") + (revealed ? " in" : "") + (p.id === targetId ? " is-target" : "") +
        '" id="' + esc(p.id) + '" data-pid="' + i + '" data-cat="' + esc(p.category) + '" href="' + base + esc(p.image) + '">' +
        '<div class="proj-img"><img src="' + base + esc(p.image) + '" alt="' + esc(pick(p, "alt")) + '" loading="lazy" decoding="async"' +
        (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : '') + '>' +
        '<span class="proj-chip">' + esc(pick(p, "category")) + '</span>' +
        (n > 1 ? '<span class="proj-count">' + n + ' ' + TEXT[lang].photos + '</span>' : '') + '</div>' +
        '<div class="proj-body"><h3>' + esc(pick(p, "name")) + '</h3>' +
        '<p>' + esc(pick(p, "summary")) + '</p>' +
        '<div class="proj-meta"><span class="dot"></span>' + esc(status) + ' &middot; ' + esc(p.location) + '</div></div></a>';
    }).join("");
    applyFilter();
  }
  function renderStats() {
    var stats = {
      total: PROJECTS.length,
      photos: PROJECTS.reduce(function (s, p) { return s + photosOf(p).length; }, 0),
      active: PROJECTS.filter(function (p) { return p.status === "Inaendelea"; }).length
    };
    document.querySelectorAll("[data-project-stat]").forEach(function (el) {
      var v = stats[el.getAttribute("data-project-stat")];
      if (v != null) el.textContent = v;
    });
  }
  if (filtersBox) filtersBox.addEventListener("click", function (e) {
    var b = e.target.closest(".filter");
    if (!b) return;
    activeCat = b.getAttribute("data-cat");
    filtersBox.querySelectorAll(".filter").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    applyFilter();
  });

  // ---------- Lightbox ----------
  var lb = document.getElementById("v2-lightbox");
  var lbState = null, lastFocus = null;
  function lbShow() {
    if (!lb || !lbState) return;
    var p = PROJECTS[lbState.pid], imgs = photosOf(p), n = imgs.length;
    var img = lb.querySelector("img");
    img.src = base + imgs[lbState.i];
    img.alt = pick(p, "alt");
    lb.querySelector("figcaption b").textContent = pick(p, "name");
    lb.querySelector("figcaption small").textContent = TEXT[lang].photoOf.replace("{i}", lbState.i + 1).replace("{n}", n);
    lb.querySelector(".lb-prev").hidden = n < 2;
    lb.querySelector(".lb-next").hidden = n < 2;
  }
  function lbLabels() {
    if (!lb) return;
    lb.querySelector(".lb-close").setAttribute("aria-label", TEXT[lang].lbClose);
    lb.querySelector(".lb-prev").setAttribute("aria-label", TEXT[lang].lbPrev);
    lb.querySelector(".lb-next").setAttribute("aria-label", TEXT[lang].lbNext);
  }
  function lbOpen(pid) {
    lastFocus = document.activeElement;
    lbState = { pid: pid, i: 0 };
    lbShow();
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lb.querySelector(".lb-close").focus();
  }
  function lbClose() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.classList.remove("lb-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function lbStep(d) {
    if (!lbState) return;
    var n = photosOf(PROJECTS[lbState.pid]).length;
    lbState.i = (lbState.i + d + n) % n;
    lbShow();
  }
  if (lb && grid) {
    grid.addEventListener("click", function (e) {
      var card = e.target.closest(".proj");
      if (!card || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      lbOpen(parseInt(card.getAttribute("data-pid"), 10));
    });
    lb.querySelector(".lb-close").addEventListener("click", lbClose);
    lb.querySelector(".lb-prev").addEventListener("click", function () { lbStep(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { lbStep(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") lbClose();
      else if (e.key === "ArrowLeft") lbStep(-1);
      else if (e.key === "ArrowRight") lbStep(1);
    });
    // Kutelezesha kidole kwenye simu
    var x0 = null;
    lb.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  // ---------- Fomu ya quotation -> WhatsApp ----------
  var form = document.getElementById("v2-form");
  if (form) {
    var sel = document.getElementById("f-service");
    var wanted = new URLSearchParams(location.search).get("huduma");
    if (wanted && sel) {
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value === wanted) { sel.selectedIndex = i; break; }
      }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-note");
      var name = document.getElementById("f-name").value.trim();
      var phone = document.getElementById("f-phone").value.trim();
      var message = document.getElementById("f-message").value.trim();
      var service = sel.options[sel.selectedIndex].text;
      if (!name || !phone || !message) {
        note.className = "form-note is-error";
        note.textContent = TEXT[lang].formMissing;
        (!name ? document.getElementById("f-name") : !phone ? document.getElementById("f-phone") : document.getElementById("f-message")).focus();
        return;
      }
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(TEXT[lang].wa(name, service, message, phone));
      window.open(url, "_blank", "noopener");
      note.className = "form-note is-ok";
      note.textContent = TEXT[lang].formSent;
      form.reset();
    });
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
    // Maelezo ya picha (alt) na maandishi ya mfano kwenye fomu (placeholder)
    document.querySelectorAll("[data-en-alt]").forEach(function (el) {
      if (!el.hasAttribute("data-sw-alt")) el.setAttribute("data-sw-alt", el.getAttribute("alt") || "");
      el.setAttribute("alt", lang === "en" ? el.getAttribute("data-en-alt") : el.getAttribute("data-sw-alt"));
    });
    document.querySelectorAll("[data-en-ph]").forEach(function (el) {
      if (!el.hasAttribute("data-sw-ph")) el.setAttribute("data-sw-ph", el.getAttribute("placeholder") || "");
      el.setAttribute("placeholder", lang === "en" ? el.getAttribute("data-en-ph") : el.getAttribute("data-sw-ph"));
    });
    var note = form && form.querySelector(".form-note");
    if (note) { note.textContent = ""; note.className = "form-note"; }
    document.documentElement.lang = lang;
    document.title = lang === "en" ? TITLE_EN : TITLE_SW;
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false"); });
    if (toggle) toggle.setAttribute("aria-label", document.querySelector(".site-head.open") ? TEXT[lang].menuClose : TEXT[lang].menuOpen);
    if (vbtn && video) vbtn.setAttribute("aria-label", video.paused ? TEXT[lang].videoPlay : TEXT[lang].videoPause);
    renderProjects(revealed);
    renderFilters();
    renderAll(revealed);
    renderStats();
    lbLabels();
    if (lb && !lb.hidden) lbShow();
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

  // Ukifika kutoka ukurasa wa mbele (miradi.html#mradi), mradi huo uonekane
  if (grid && targetId) {
    var t = document.getElementById(targetId);
    if (t && t.classList.contains("proj")) setTimeout(function () { t.scrollIntoView({ block: "center" }); }, 60);
  }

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
