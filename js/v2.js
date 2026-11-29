/* HMC v2 — tabia za ukurasa (header, menyu ya simu, miradi, video, mwendo) */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Kurasa za v2 ziko ndani ya folda (mfano /mpya/), kwa hiyo picha za miradi zinahitaji "../"
  var base = document.body.getAttribute("data-base") || "../";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // Mwaka kwenye footer
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Header: kivuli ukishuka
  var head = document.querySelector(".site-head");
  function onScroll() { if (head) head.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menyu ya simu
  var toggle = document.querySelector(".nav-toggle");
  if (toggle && head) {
    toggle.addEventListener("click", function () {
      var open = head.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Funga menyu" : "Fungua menyu");
    });
    head.querySelectorAll(".main-nav a").forEach(function (a) {
      a.addEventListener("click", function () { head.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  // Miradi teule (3) kutoka js/projects.js
  var box = document.getElementById("v2-projects");
  if (box && window.HMC_PROJECTS) {
    box.innerHTML = HMC_PROJECTS.filter(function (p) { return p.featured; }).slice(0, 3).map(function (p, i) {
      return '<a class="proj rise' + (i ? " d" + (i + 1) : "") + '" href="' + base + 'portfolio.html#' + esc(p.id) + '">' +
        '<div class="proj-img"><img src="' + base + esc(p.image) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"' +
        (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : '') + '>' +
        '<span class="proj-chip">' + esc(p.category) + '</span></div>' +
        '<div class="proj-body"><h3>' + esc(p.name) + '</h3>' +
        '<div class="proj-meta"><span class="dot"></span>' + esc(p.status) + ' &middot; ' + esc(p.location) + '</div></div></a>';
    }).join("");
  }

  // Mwendo wa kuingia
  var items = document.querySelectorAll(".rise");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  // Video ya hero: kitufe cha kusimamisha, "reduce motion" na "data saver"
  var video = document.querySelector(".hero-video");
  var vbtn = document.querySelector(".video-toggle");
  function setState(playing) {
    if (!vbtn) return;
    vbtn.classList.toggle("is-paused", !playing);
    vbtn.setAttribute("aria-pressed", playing ? "false" : "true");
    vbtn.setAttribute("aria-label", playing ? "Simamisha video" : "Cheza video");
  }
  if (video) {
    var saveData = navigator.connection && navigator.connection.saveData;
    if (reduce || saveData) {
      video.removeAttribute("autoplay");
      if (saveData) video.preload = "none";
      video.pause();
      setState(false);
    } else {
      var pr = video.play();
      if (pr && pr.catch) pr.catch(function () { setState(false); });
    }
    if (vbtn) vbtn.addEventListener("click", function () {
      if (video.paused) { video.play(); setState(true); } else { video.pause(); setState(false); }
    });
  }
})();
