/* =========================================================
   HMC — Miradi (chanzo kimoja cha data)
   Inatumiwa na index.html (miradi teule) na portfolio.html (yote).
   Kuongeza mradi: ongeza kitu kimoja kwenye orodha hapa chini.
   Hali (status): "Inaendelea" au "Imekamilika".
   Weka "Imekamilika" tu kama picha inaonyesha jengo lililokamilika la HMC.
   ========================================================= */
var HMC_PROJECTS = [
  {
    id: "nyumba-za-kisasa",
    name_en: "Modern Homes: Finishing Stage",
    category_en: "Building Construction",
    alt_en: "Modern HMC homes at the finishing stage",
    name: "Nyumba za Kisasa: Hatua ya Umaliziaji",
    location: "Tanzania",
    category: "Ujenzi wa Majengo",
    status: "Inaendelea",
    image: "assets/hmc-nyumba-umaliziaji.jpg",
    alt: "Nyumba za kisasa za HMC zikiwa kwenye hatua ya umaliziaji",
    summary: "Nyumba za makazi kwenye hatua ya umaliziaji: rangi ya nje, milango, madirisha na ngazi za mbele.",
    summary_en: "Homes at the finishing stage: exterior paint, doors, windows and front steps.",
    gallery: ["assets/hmc-nyumba-rangi.jpg"],
    featured: true
  },
  {
    id: "jengo-la-ghorofa",
    name_en: "Multi-storey Building: Frame and Upper Slab",
    category_en: "Building Construction",
    alt_en: "HMC multi-storey building with upper-slab formwork while steel is delivered",
    name: "Jengo la Ghorofa: Fremu na Slab ya Juu",
    location: "Tanzania",
    category: "Ujenzi wa Majengo",
    status: "Inaendelea",
    image: "assets/hmc-ghorofa-fremu.jpg",
    alt: "Jengo la ghorofa la HMC likiwa na formwork ya slab ya juu, na mafundi wakipokea nondo",
    summary: "Kuta na nguzo za ghorofa, formwork ya slab ya juu, na nondo zikipokelewa kwenye site.",
    summary_en: "Storey walls and columns, upper-slab formwork, and steel being delivered to site.",
    focus: "center 35%",
    featured: true
  },
  {
    id: "kuta-na-nguzo",
    name_en: "Building Walls and Columns",
    category_en: "Building Construction",
    alt_en: "HMC block walls with concrete columns in formwork",
    name: "Kuta na Nguzo za Jengo",
    location: "Tanzania",
    category: "Ujenzi wa Majengo",
    status: "Inaendelea",
    image: "assets/hmc-kuta-nguzo.jpg",
    alt: "Kuta za matofali za jengo la HMC na nguzo ndani ya formwork",
    summary: "Kuta za matofali zimepanda pamoja na nguzo za zege ndani ya formwork, tayari kwa hatua inayofuata.",
    summary_en: "Block walls rising together with concrete columns in formwork, ready for the next stage.",
    featured: true
  },
  {
    id: "msingi-hadi-kuta",
    name_en: "Walled Compound Building: Foundation to Walls",
    category_en: "Building Construction",
    alt_en: "Ground slab of an HMC building with masons starting the walls at dusk",
    name: "Jengo Ndani ya Uzio: Msingi hadi Kuta",
    location: "Tanzania",
    category: "Ujenzi wa Majengo",
    status: "Inaendelea",
    image: "assets/hmc-slab-machweo.jpg",
    alt: "Slab ya chini ya jengo la HMC na mafundi wakianza kuta wakati wa jioni",
    summary: "Msingi na slab ya chini zimekamilika, kuta zinapanda, na mchanga unafikishwa site kwa tipa.",
    summary_en: "Foundation and ground slab complete, walls going up, and sand delivered to site by tipper.",
    gallery: ["assets/hmc-slab-kuta.jpg", "assets/hmc-kuta-mafundi.jpg", "assets/hmc-mchanga-tipa.jpg"],
    featured: false
  },
  {
    id: "msingi-na-nguzo",
    name_en: "Wall Foundations and Columns",
    category_en: "Foundations",
    alt_en: "Steel column cages set into the foundation along a string line",
    name: "Msingi na Nguzo za Ukuta",
    location: "Tanzania",
    category: "Misingi",
    status: "Inaendelea",
    image: "assets/hmc-nguzo-machweo.jpg",
    alt: "Nguzo za nondo zilizosimikwa kwenye msingi kwa kufuata kamba",
    summary: "Kupima na kuweka alama, kuchimba msingi, na kusimika footing na nguzo za nondo kwa kufuata kamba.",
    summary_en: "Setting out, digging the foundation, and fixing footings and steel column cages along a string line.",
    gallery: ["assets/hmc-footing-nondo.jpg", "assets/hmc-msingi-alama.jpg"],
    featured: false
  },
  {
    id: "paving-blocks",
    name_en: "Paving Blocks Installation",
    category_en: "Paving Blocks",
    alt_en: "Tipper delivering bedding sand with paving blocks ready to lay",
    name: "Kuweka Paving Blocks",
    location: "Tanzania",
    category: "Paving Blocks",
    status: "Inaendelea",
    image: "assets/hmc-paving.jpg",
    alt: "Tipa ikimwaga mchanga wa msingi wa paving, na paving blocks pembeni",
    summary: "Maandalizi ya eneo la paving: mchanga wa msingi unafikishwa, na paving blocks ziko tayari kupangwa.",
    summary_en: "Preparing the paving area: bedding sand delivered and paving blocks ready to lay.",
    focus: "center 60%",
    featured: false
  },
  {
    id: "sakafu-nguzo-chuma",
    name_en: "Slab & Steel Columns",
    category_en: "Building Construction",
    alt_en: "Workers fixing slab reinforcement",
    name: "Sakafu & Nguzo za Chuma",
    location: "Dar es Salaam",
    category: "Ujenzi wa Majengo",
    status: "Inaendelea",
    image: "assets/mradi-1.jpg",
    alt: "Mafundi wakiweka nondo za sakafu (slab)",
    summary: "Uwekaji wa nondo na maandalizi ya sakafu (slab) kwa usahihi wa kiufundi na usimamizi wa karibu.",
    summary_en: "Fixing slab reinforcement and preparing the floor slab with technical accuracy and close supervision.",
    featured: false
  },
  {
    id: "uchimbaji-msingi",
    name_en: "Excavation & Foundation Preparation",
    category_en: "Foundations",
    alt_en: "HMC team digging foundations wearing hard hats",
    name: "Uchimbaji & Maandalizi ya Msingi",
    location: "Dar es Salaam",
    category: "Misingi",
    status: "Inaendelea",
    image: "assets/mradi-5.jpg",
    alt: "Timu ya mafundi wa HMC wakichimba msingi wakiwa na kofia za usalama",
    summary: "Timu yetu ya mafundi ikishughulika na uchimbaji na uwekaji wa msingi kwa usalama na umakini.",
    summary_en: "Our team excavating and laying foundations with safety and care.",
    featured: false
  }
];

(function () {
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // Kadi moja ya mradi. mode = "featured" (homepage) au "all" (portfolio)
  function card(p, i, mode) {
    var num = String(i + 1).padStart(2, "0");
    var done = p.status === "Imekamilika";
    var detailUrl = "portfolio.html#" + p.id;
    var imgHref = mode === "all" ? p.image : detailUrl;
    var imgAttrs = mode === "all" ? ' target="_blank" rel="noopener"' : "";
    var button = mode === "all"
      ? '<a class="proj-link" href="' + esc(p.image) + '" target="_blank" rel="noopener">Tazama Picha &rarr;</a>'
      : '<a class="proj-link" href="' + detailUrl + '">Tazama Mradi &rarr;</a>';
    return (
      '<article class="proj-card reveal d' + ((i % 3) + 1) + '" id="' + esc(p.id) + '">' +
        '<a href="' + esc(imgHref) + '" class="proj-img"' + imgAttrs + '>' +
          '<img src="' + esc(p.image) + '" alt="' + esc(p.alt) + '" loading="lazy" decoding="async"' + (p.focus ? ' style="object-position:' + esc(p.focus) + '"' : '') + '>' +
          (p.gallery && p.gallery.length ? '<span class="proj-count">&#128247; ' + (p.gallery.length + 1) + '</span>' : '') +
          '<span class="proj-num">' + num + '</span>' +
        '</a>' +
        '<div class="proj-body">' +
          '<span class="proj-cat">' + esc(p.category) + '</span>' +
          '<h3>' + esc(p.name) + '</h3>' +
          '<p>' + esc(p.summary) + '</p>' +
          '<div class="proj-meta">' +
            '<span>&#128205; ' + esc(p.location) + '</span>' +
            '<span class="proj-tag ' + (done ? "complete" : "done") + '">' + esc(p.status) + '</span>' +
          '</div>' +
          (mode === "all" && p.gallery && p.gallery.length
            ? '<div class="proj-thumbs">' + p.gallery.map(function (g) {
                return '<a href="' + esc(g) + '" target="_blank" rel="noopener"><img src="' + esc(g) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"></a>';
              }).join("") + '</div>'
            : '') +
          button +
        '</div>' +
      '</article>'
    );
  }

  // Jaza kila <div data-projects="featured|all">
  var targets = document.querySelectorAll("[data-projects]");
  for (var t = 0; t < targets.length; t++) {
    var mode = targets[t].getAttribute("data-projects");
    var list = mode === "featured"
      ? HMC_PROJECTS.filter(function (p) { return p.featured; })
      : HMC_PROJECTS;
    targets[t].innerHTML = list.map(function (p, i) { return card(p, i, mode); }).join("");
  }

  // Takwimu za miradi (portfolio): zinahesabiwa kutoka kwenye data
  var stats = {
    total: HMC_PROJECTS.length,
    active: HMC_PROJECTS.filter(function (p) { return p.status === "Inaendelea"; }).length,
    done: HMC_PROJECTS.filter(function (p) { return p.status === "Imekamilika"; }).length
  };
  var statEls = document.querySelectorAll("[data-project-stat]");
  for (var k = 0; k < statEls.length; k++) {
    var key = statEls[k].getAttribute("data-project-stat");
    if (key in stats) statEls[k].textContent = stats[key];
  }

  // Ukifika kutoka "Tazama Mradi" (portfolio.html#id): nenda kwenye kadi na uiangazie
  if (location.hash.length > 1) {
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.classList.contains("proj-card")) {
      el.classList.add("in", "is-target");
      setTimeout(function () { el.scrollIntoView({ block: "center" }); }, 60);
    }
  }
})();
