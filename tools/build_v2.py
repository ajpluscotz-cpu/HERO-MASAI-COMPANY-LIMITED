#!/usr/bin/env python3
"""HMC v2 (muundo mpya) — inajenga kurasa za ndani za /mpya/ kutoka kiolezo kimoja.

- Header na footer zinashirikiwa na kurasa zote 4 (pia zinabadilishwa ndani ya mpya/index.html).
- Kiswahili kiko ndani ya HTML; Kiingereza kiko kwenye data-en (js/v2.js inabadilisha).
Endesha (kutoka kwenye repo):  python3 tools/build_v2.py .
"""
import re
import sys
from pathlib import Path

REPO = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
OUT = REPO / "mpya"

PHONE_TEL = "+255754769757"
PHONE = "+255 754 769 757"
WA = "https://wa.me/255754769757"
EMAIL = "info@heromasai.co.tz"

ICON = {
    "building": '<path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M3 21h18M8 8h3M8 12h3M8 16h3"/>',
    "civil": '<path d="M3 20h18M5 20v-6h14v6M7 14V9h10v5M10 9V5h4v4"/>',
    "road": '<path d="M8 3 4 21M16 3l4 18M12 4v2M12 10v3M12 17v3"/>',
    "mining": '<path d="M3 18h18M5 18v-2a7 7 0 0 1 14 0v2M10 9V5h4v4"/>',
    "pm": '<path d="M9 3h6v3H9zM7 4.5H5V21h14V4.5h-2M9 13l2 2 4-4"/>',
    "phone": '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    "wa": '<path d="M20 11.5A8.5 8.5 0 0 1 7.6 19L4 20l1.1-3.4A8.5 8.5 0 1 1 20 11.5z"/><path d="M9.2 8.6c-.3.9.2 2.4 1.6 3.8 1.4 1.4 2.9 1.9 3.8 1.6l.8-1.3-1.7-.9-.8.7a4 4 0 0 1-2-2l.7-.8-.9-1.7z"/>',
    "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    "pin": '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    "arrow": '<path d="M5 12h14M13 6l6 6-6 6"/>',
}


def svg(name, sw="2"):
    return ('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" '
            'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (sw, ICON[name]))


ARROW = svg("arrow", "2.4")

# ---------------------------------------------------------------- header / footer
NAV = [
    ("huduma", "huduma.html", "Huduma", "Services"),
    ("miradi", "miradi.html", "Miradi", "Projects"),
    ("mchakato", "index.html#mchakato", "Jinsi Tunavyofanya Kazi", "How We Work"),
    ("kuhusu", "index.html#kuhusu", "Kuhusu", "About"),
    ("wasiliana", "wasiliana.html", "Wasiliana", "Contact"),
]


def header(active=None):
    links = []
    for key, href, sw, en in NAV:
        if active is None and href.startswith("index.html#"):
            href = href[len("index.html"):]  # kwenye ukurasa wa mbele: shuka moja kwa moja
        cur = ' aria-current="page"' if key == active else ""
        links.append('      <a href="%s"%s data-en="%s">%s</a>' % (href, cur, en, sw))
    return """<!-- ================= HEADER ================= -->
<header class="site-head">
  <div class="wrap head-row">
    <a href="index.html" class="brand" aria-label="Hero Masai Company Ltd">
      <img src="../assets/logo.jpg" alt="Logo ya Hero Masai Company Ltd">
      <span><b>Hero Masai</b><small>Company Ltd</small></span>
    </a>
    <nav class="main-nav" aria-label="Menyu kuu">
%s
      <a href="wasiliana.html#fomu" class="btn btn-red nav-mobile-cta" data-en="Request a Quote">Omba Quotation</a>
    </nav>
    <div class="lang-switch" role="group" aria-label="Lugha / Language">
      <button type="button" data-lang="sw" aria-pressed="true">SW</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>
    <div class="head-cta">
      <a href="tel:%s" class="head-phone">%s</a>
      <a href="wasiliana.html#fomu" class="btn btn-red" data-en="Request a Quote">Omba Quotation</a>
    </div>
    <button class="nav-toggle" type="button" aria-label="Fungua menyu" aria-expanded="false"><span></span></button>
  </div>
</header>
""" % ("\n".join(links), PHONE_TEL, PHONE)


FOOTER = """<!-- ================= FOOTER ================= -->
<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a href="index.html" class="brand" style="margin-bottom:14px"><img src="../assets/logo.jpg" alt="Logo ya HMC"><span><b>Hero Masai</b><small>Company Ltd</small></span></a>
        <p style="max-width:300px" data-en="Building your vision with confidence. CRB Class 6 registered contractor for Building and Civil Works.">Tunajenga ndoto zako kwa uhakika. Mkandarasi aliyesajiliwa CRB Class 6 kwa Building na Civil Works.</p>
      </div>
      <div>
        <h4 data-en="Pages">Kurasa</h4>
        <ul><li><a href="index.html" data-en="Home">Nyumbani</a></li><li><a href="huduma.html" data-en="Services">Huduma</a></li><li><a href="miradi.html" data-en="Projects">Miradi</a></li><li><a href="index.html#kuhusu" data-en="About">Kuhusu</a></li><li><a href="wasiliana.html" data-en="Contact">Wasiliana</a></li></ul>
      </div>
      <div>
        <h4 data-en="Services">Huduma</h4>
        <ul><li><a href="huduma.html#ujenzi-nyumba" data-en="Building">Majengo</a></li><li><a href="huduma.html#sekta" data-en="Civil Works &amp; Roads">Civil Works &amp; Barabara</a></li><li><a href="huduma.html#sekta" data-en="Mining">Migodi</a></li><li><a href="huduma.html#sekta" data-en="Project Management">Usimamizi wa Miradi</a></li></ul>
      </div>
      <div>
        <h4 data-en="Contact">Mawasiliano</h4>
        <ul><li><a href="tel:%s">%s</a></li><li><a href="mailto:%s">%s</a></li><li><p data-en="Masaiti &ndash; Tegeta, Dar es Salaam">Masaiti &ndash; Tegeta, Dar es Salaam</p></li></ul>
      </div>
    </div>
    <div class="foot-bottom">
      <span>&copy; <span id="year"></span> Hero Masai Company Ltd &middot; BRELA Reg. No. 141277456</span>
      <a href="../admin/login.html">Admin</a>
    </div>
  </div>
</footer>
""" % (PHONE_TEL, PHONE, EMAIL, EMAIL)

WA_FLOAT = """<a href="%s" class="wa-float" target="_blank" rel="noopener" aria-label="WhatsApp HMC">
  %s
</a>
""" % (WA, svg("wa"))

CTA = """<!-- ================= CTA ================= -->
<section class="section section-soft">
  <div class="wrap">
    <div class="cta-card rise">
      <div style="position:relative;z-index:1">
        <h2 data-en="Have a construction project? Let&rsquo;s talk.">Una mradi wa ujenzi? Tuzungumze.</h2>
        <p data-en="Get free advice and a quote before you start.">Pata ushauri na quotation bure kabla hujaanza.</p>
      </div>
      <div class="cta-actions">
        <a href="%s" target="_blank" rel="noopener" class="btn btn-red" data-en="Send a WhatsApp">Tuma WhatsApp</a>
        <a href="tel:%s" class="btn btn-ghost-white" data-en="Call %s">Piga %s</a>
        <a href="wasiliana.html#fomu" class="btn btn-white" data-en="Fill in the Quote Form">Jaza Fomu ya Quotation</a>
      </div>
    </div>
  </div>
</section>
""" % (WA, PHONE_TEL, PHONE, PHONE)


def page(title_sw, title_en, desc, body, scripts):
    return """<!DOCTYPE html>
<html lang="sw">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%s</title>
<meta name="description" content="%s">
<!-- Ukurasa wa majaribio (muundo mpya). Usionekane kwenye Google hadi uidhinishwe. -->
<meta name="robots" content="noindex">
<link rel="icon" href="../assets/logo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../css/v2.css">
</head>
<body class="v2" data-title-en="%s">
<!-- Faili hili limetengenezwa na tools/build_v2.py (header/footer zinashirikiwa). Kiingereza kiko kwenye data-en. -->

%s
<main>
%s
</main>

%s
%s
%s
</body>
</html>
""" % (title_sw, desc, title_en, header(ACTIVE[0]), body, FOOTER, WA_FLOAT, scripts)


ACTIVE = [None]

STEPS = """    <div class="steps">
      <div class="step rise"><span class="n">1</span><h3 data-en="Consultation">Mazungumzo</h3><p data-en="We listen to your needs, site and budget.">Tunasikiliza mahitaji yako, eneo na bajeti.</p></div>
      <div class="step rise d2"><span class="n">2</span><h3 data-en="Design &amp; Quotation">Mchoro &amp; Quotation</h3><p data-en="We prepare plans and transparent costs.">Tunaandaa ramani na gharama zilizo wazi.</p></div>
      <div class="step rise d3"><span class="n">3</span><h3 data-en="Construction">Ujenzi</h3><p data-en="We build with close supervision at every step.">Tunajenga kwa usimamizi wa karibu wa kila hatua.</p></div>
      <div class="step rise d4"><span class="n">4</span><h3 data-en="Handover">Makabidhiano</h3><p data-en="We hand over finished work, ready to use.">Tunakukabidhi kazi iliyokamilika, tayari kutumika.</p></div>
    </div>"""

# ---------------------------------------------------------------- HUDUMA
SECTORS = [
    ("building", "Ujenzi wa Majengo", "Building Construction", "Building",
     "Majengo ya makazi, biashara na taasisi, kuanzia msingi hadi umaliziaji.",
     "Residential, commercial and institutional buildings, from foundation to finishing.", "CRB Building Class 6"),
    ("civil", "Kazi za Kihandisi", "Civil Works", "Civil Works",
     "Kazi za kihandisi za miundombinu kwa miradi ya umma na binafsi.",
     "Engineering and infrastructure works for public and private projects.", "CRB Civil Class 6"),
    ("road", "Ujenzi wa Barabara", "Road Construction", "Road Construction",
     "Ujenzi wa barabara na miundombinu ya usafiri.",
     "Roads and transport infrastructure.", None),
    ("mining", "Migodi", "Mining", "Mining",
     "Kazi za ujenzi na miundombinu kwa sekta ya madini.",
     "Construction and infrastructure works for the mining sector.", None),
    ("pm", "Usimamizi wa Miradi", "Project Management", "Project Management",
     "Kupanga, kusimamia na kuratibu miradi ya ujenzi hadi makabidhiano.",
     "Planning, supervising and coordinating construction projects through to handover.", None),
]

SERVICES = [
    ("michoro", "Michoro ya Majengo", "Building Drawings", "Michoro ya Majengo",
     "Tunachora ramani za majengo zinazokidhi mahitaji yako na masharti ya vibali, kuanzia nyumba za makazi hadi majengo ya biashara. Mchoro sahihi ni msingi wa ujenzi wenye nguvu na gharama inayodhibitiwa.",
     "We draw building plans that meet your needs and permit requirements, from homes to commercial buildings. An accurate drawing is the foundation of a strong build with controlled costs.",
     [("Ramani", "Plans"), ("Vibali", "Permits"), ("Makazi", "Residential"), ("Biashara", "Commercial")]),
    ("ujenzi-nyumba", "Ujenzi wa Nyumba Aina Zote", "All Types of Houses", "Ujenzi wa Nyumba",
     "Tunajenga nyumba za ghorofa moja na nyingi, nyumba za kupangisha, na majengo ya biashara &mdash; kuanzia msingi hadi umaliziaji, kwa kuzingatia ubora na muda uliopangwa.",
     "We build single and multi-storey houses, rental units and commercial buildings &mdash; from foundation to finishing, with a focus on quality and agreed timelines.",
     [("Msingi", "Foundation"), ("Ghorofa", "Multi-storey"), ("Kupangisha", "Rental"), ("Umaliziaji", "Finishing")]),
    ("ushauri", "Ushauri wa Ujenzi", "Construction Consulting", "Ushauri wa Ujenzi",
     "Una eneo na unataka kujenga lakini hujui kuanzia wapi? Tunakushauri kuhusu mpango, bajeti, vifaa na hatua za ujenzi kabla na wakati wa kazi.",
     "Have a plot and want to build, but not sure where to start? We advise on planning, budget, materials and construction stages before and during the work.",
     [("Mpango", "Planning"), ("Bajeti", "Budget"), ("Vifaa", "Materials")]),
    ("marekebisho", "Marekebisho ya Nyumba", "House Renovation", "Marekebisho ya Nyumba",
     "Tunafanya ukarabati, upanuzi na uboreshaji wa nyumba zilizopo &mdash; kuanzia mabadiliko madogo hadi miradi mikubwa ya kuongeza vyumba au ghorofa.",
     "We renovate, extend and upgrade existing houses &mdash; from small changes to major projects adding rooms or floors.",
     [("Ukarabati", "Renovation"), ("Upanuzi", "Extension"), ("Kuongeza ghorofa", "Adding floors")]),
    ("paving", "Kuweka Paving Blocks", "Paving Blocks", "Paving Blocks",
     "Tunaweka paving blocks kwa njia za kutembea, maegesho ya magari na viwanja vya nyumba na biashara, kwa umaliziaji safi na unaodumu.",
     "We lay paving blocks for walkways, car parks and home and business compounds, with a clean, durable finish.",
     [("Njia", "Walkways"), ("Maegesho", "Parking"), ("Viwanja", "Compounds")]),
    ("geti", "Geti Aina Mbalimbali", "Gates of All Types", "Geti",
     "Tunatengeneza na kufunga geti za chuma kwa miundo na ukubwa tofauti, kulingana na mahitaji ya usalama na muonekano wa eneo lako.",
     "We fabricate and install steel gates in different designs and sizes, to suit your security needs and the look of your property.",
     [("Chuma", "Steel"), ("Miundo tofauti", "Custom designs"), ("Ufungaji", "Installation")]),
]


def url_q(s):
    return s.replace(" ", "%20")


def build_huduma():
    minis = []
    for i, (ico, sw, en, _sub, psw, pen, badge) in enumerate(SECTORS):
        d = " d%d" % (i % 4 + 1) if i % 4 else ""
        minis.append(
            '      <div class="mini rise%s">\n'
            '        <span class="ico">%s</span>\n'
            '        <h3 data-en="%s">%s</h3>\n'
            '        <p data-en="%s">%s</p>\n%s'
            '      </div>' % (d, svg(ico), en, sw, pen, psw,
                              ('        <span class="badge">%s</span>\n' % badge) if badge else ""))
    rows = []
    for i, (sid, sw, en, form_val, psw, pen, chips) in enumerate(SERVICES):
        chip_html = "".join('<li data-en="%s">%s</li>' % (ce, cs) for cs, ce in chips)
        rows.append(
            '      <article class="svc-row rise" id="%s">\n'
            '        <span class="svc-num">%02d</span>\n'
            '        <div>\n'
            '          <h3 data-en="%s">%s</h3>\n'
            '          <p data-en="%s">%s</p>\n'
            '        </div>\n'
            '        <div class="svc-side">\n'
            '          <ul class="chips">%s</ul>\n'
            '          <a class="link-arrow" href="wasiliana.html?huduma=%s#fomu"><span data-en="Request a quote for this">Omba quotation ya huduma hii</span>%s</a>\n'
            '        </div>\n'
            '      </article>' % (sid, i + 1, en, sw, pen, psw, chip_html, url_q(form_val), ARROW))

    body = """
<!-- ================= PAGE HERO ================= -->
<section class="page-hero">
  <div class="wrap page-hero-grid">
    <div>
      <p class="kicker rise" data-en="Our services">Huduma zetu</p>
      <h1 class="rise d2" data-en="Every stage of construction, <span>one team.</span>">Kila hatua ya ujenzi, <span>timu moja.</span></h1>
      <p class="lead rise d3" data-en="We serve small and large projects &mdash; from the first drawing to the final gate.">Tunahudumia miradi midogo na mikubwa &mdash; kuanzia mchoro wa kwanza hadi geti la mwisho.</p>
      <div class="hero-actions rise d4">
        <a href="wasiliana.html#fomu" class="btn btn-red"><span data-en="Get a Free Quote">Omba Quotation Bure</span>%s</a>
        <a href="#huduma-zote" class="btn btn-line" data-en="See all services">Tazama huduma zote</a>
      </div>
      <div class="trust rise d4">
        <div><b class="num">6</b><span data-en="Core services">Huduma kuu</span></div>
        <div><b class="num">5</b><span data-en="Sectors">Sekta</span></div>
        <div><b class="num">2020</b><span data-en="Building since">Tunajenga tangu</span></div>
      </div>
    </div>
    <div class="page-frame rise d3">
      <img src="../assets/hmc-kuta-mafundi.jpg" width="1200" height="1600" alt="Mafundi wa HMC wakijenga kuta za matofali kwenye site" data-en-alt="HMC builders laying block walls on site">
      <span class="frame-tag"><i></i><span data-en="HMC builders at work">Mafundi wa HMC kazini</span></span>
    </div>
  </div>
</section>

<!-- ================= SEKTA ================= -->
<section class="section section-soft" id="sekta">
  <div class="wrap">
    <div class="sec-head rise">
      <p class="kicker" data-en="Sectors we serve">Sekta tunazohudumia</p>
      <h2 data-en="Capable of building more than one kind of project.">Uwezo wa kujenga zaidi ya aina moja ya mradi.</h2>
      <p data-en="From buildings to infrastructure &mdash; five sectors, one team.">Kuanzia majengo hadi miundombinu &mdash; sekta tano, timu moja.</p>
    </div>
    <div class="mini-grid">
%s
    </div>
  </div>
</section>

<!-- ================= HUDUMA 6 ================= -->
<section class="section" id="huduma-zote">
  <div class="wrap">
    <div class="sec-head rise">
      <p class="kicker" data-en="Services in detail">Huduma kwa undani</p>
      <h2 data-en="Six services, delivered with care.">Huduma sita, kwa weledi mmoja.</h2>
      <p data-en="Choose a service and ask for a free quote &mdash; your request opens on WhatsApp, ready to send.">Chagua huduma kisha omba quotation bure &mdash; ombi lako linafunguka kwenye WhatsApp likiwa tayari kutumwa.</p>
    </div>
    <div class="svc-list">
%s
    </div>
  </div>
</section>

<!-- ================= MCHAKATO ================= -->
<section class="section section-soft" id="mchakato">
  <div class="wrap">
    <div class="sec-head rise">
      <p class="kicker" data-en="How we work">Jinsi tunavyofanya kazi</p>
      <h2 data-en="Four steps, no hassle.">Hatua nne, bila usumbufu.</h2>
    </div>
%s
  </div>
</section>

%s""" % (ARROW, "\n".join(minis), "\n".join(rows), STEPS, CTA)
    ACTIVE[0] = "huduma"
    return page("Huduma | Hero Masai Company Ltd", "Services | Hero Masai Company Ltd",
                "Huduma za Hero Masai Company Ltd: michoro ya majengo, ujenzi wa nyumba, ushauri, marekebisho, paving blocks na geti; pamoja na civil works, barabara, migodi na usimamizi wa miradi.",
                body, '<script src="../js/v2.js"></script>')


# ---------------------------------------------------------------- MIRADI
def build_miradi():
    body = """
<!-- ================= PAGE HERO ================= -->
<section class="page-hero page-hero-slim">
  <div class="wrap">
    <p class="kicker rise" data-en="Our projects">Miradi yetu</p>
    <h1 class="rise d2" data-en="Our work <span>speaks for itself.</span>">Kazi zetu <span>zinajieleza.</span></h1>
    <p class="lead rise d3" data-en="Real photos from HMC sites &mdash; from the first foundation markings to homes at the finishing stage.">Picha halisi kutoka kwenye site za HMC &mdash; kuanzia alama za kwanza za msingi hadi nyumba kwenye hatua ya umaliziaji.</p>
    <div class="trust rise d4">
      <div><b class="num" data-project-stat="total">&ndash;</b><span data-en="Projects on the site">Miradi kwenye tovuti</span></div>
      <div><b class="num" data-project-stat="photos">&ndash;</b><span data-en="Real photos">Picha halisi</span></div>
      <div><b class="num" data-project-stat="active">&ndash;</b><span data-en="Ongoing now">Inaendelea sasa</span></div>
    </div>
  </div>
</section>

<!-- ================= MIRADI YOTE (kutoka js/projects.js) ================= -->
<section class="section section-soft section-tight" id="miradi-yote">
  <div class="wrap">
    <div class="filters rise" role="group" aria-label="Chuja miradi" id="v2-filters"></div>
    <div class="proj-grid" id="v2-all-projects">
      <noscript><p>Washa JavaScript kuona miradi, au <a href="wasiliana.html">wasiliana nasi</a>.</p></noscript>
    </div>
    <p class="grid-note rise" data-en="Tap a photo to see it full size and browse the gallery.">Gusa picha kuiona kwa ukubwa na kupitia picha zaidi.</p>
  </div>
</section>

<!-- ================= MCHAKATO ================= -->
<section class="section" id="mchakato">
  <div class="wrap">
    <div class="sec-head rise">
      <p class="kicker" data-en="How we work">Jinsi tunavyofanya kazi</p>
      <h2 data-en="Four steps, no hassle.">Hatua nne, bila usumbufu.</h2>
    </div>
%s
  </div>
</section>

%s
<!-- Lightbox ya picha -->
<div class="lb" id="v2-lightbox" role="dialog" aria-modal="true" aria-label="Picha za mradi" hidden>
  <button type="button" class="lb-btn lb-close" aria-label="Funga">&times;</button>
  <button type="button" class="lb-btn lb-prev" aria-label="Picha iliyotangulia">&#8249;</button>
  <figure>
    <img alt="">
    <figcaption><b></b><small></small></figcaption>
  </figure>
  <button type="button" class="lb-btn lb-next" aria-label="Picha inayofuata">&#8250;</button>
</div>
""" % (STEPS, CTA)
    ACTIVE[0] = "miradi"
    return page("Miradi | Hero Masai Company Ltd", "Projects | Hero Masai Company Ltd",
                "Miradi ya Hero Masai Company Ltd: picha halisi kutoka kwenye site za HMC, kuanzia msingi hadi umaliziaji.",
                body, '<script src="../js/projects.js"></script>\n<script src="../js/v2.js"></script>')


# ---------------------------------------------------------------- WASILIANA
FORM_OPTIONS = [
    ("Michoro ya Majengo", "Building Drawings"), ("Ujenzi wa Nyumba", "House Construction"),
    ("Ushauri wa Ujenzi", "Construction Consulting"), ("Marekebisho ya Nyumba", "House Renovation"),
    ("Paving Blocks", "Paving Blocks"), ("Geti", "Gates"), ("Civil Works", "Civil Works"),
    ("Ujenzi wa Barabara", "Road Construction"), ("Mining", "Mining"),
    ("Usimamizi wa Miradi", "Project Management"), ("Nyingine", "Other"),
]


def build_wasiliana():
    opts = "".join('<option value="%s" data-en="%s">%s</option>' % (v, e, v) for v, e in FORM_OPTIONS)
    cards = [
        ("phone", "Simu", "Phone", PHONE, "tel:" + PHONE_TEL, ""),
        ("wa", "WhatsApp", "WhatsApp", PHONE, WA, ' target="_blank" rel="noopener"'),
        ("mail", "Email", "Email", EMAIL, "mailto:" + EMAIL, ""),
    ]
    c_html = []
    for i, (ico, sw, en, val, href, extra) in enumerate(cards):
        c_html.append('      <a class="c-card rise%s" href="%s"%s><span class="ico">%s</span><small data-en="%s">%s</small><b>%s</b></a>'
                      % (" d%d" % (i + 1) if i else "", href, extra, svg(ico), en, sw, val))
    c_html.append('      <div class="c-card rise d4"><span class="ico">%s</span><small data-en="Office">Ofisi</small>'
                  '<b data-en="Masaiti &ndash; Tegeta, behind Kibo Complex, Dar es Salaam">Masaiti &ndash; Tegeta, nyuma ya Kibo Complex, Dar es Salaam</b></div>' % svg("pin"))

    body = """
<!-- ================= PAGE HERO ================= -->
<section class="page-hero page-hero-slim">
  <div class="wrap">
    <p class="kicker rise" data-en="Contact us">Wasiliana nasi</p>
    <h1 class="rise d2" data-en="Tell us about <span>your project.</span>">Tuambie kuhusu <span>mradi wako.</span></h1>
    <p class="lead rise d3" data-en="Call, send a WhatsApp or fill in the form &mdash; we will get back to you quickly.">Piga simu, tuma WhatsApp au jaza fomu &mdash; tutakujibu haraka.</p>
    <div class="contact-cards">
%s
    </div>
  </div>
</section>

<!-- ================= FOMU + RAMANI ================= -->
<section class="section section-soft section-tight" id="fomu">
  <div class="wrap contact-grid">
    <div class="form-card rise">
      <p class="kicker" data-en="Request a quote">Omba quotation</p>
      <h2 data-en="Fill in the form, we&rsquo;ll reply on WhatsApp.">Jaza fomu, tutakujibu kwa WhatsApp.</h2>
      <p class="form-intro" data-en="Your message opens in WhatsApp, ready to send to HMC.">Ujumbe wako unafunguka kwenye WhatsApp ukiwa tayari kutumwa kwa HMC.</p>
      <form id="v2-form" novalidate>
        <div class="field-row">
          <div class="field">
            <label for="f-name" data-en="Your name">Jina lako</label>
            <input type="text" id="f-name" name="name" autocomplete="name" required placeholder="Mfano: Juma Mwita" data-en-ph="e.g. John Mwita">
          </div>
          <div class="field">
            <label for="f-phone" data-en="Phone number">Namba ya simu</label>
            <input type="tel" id="f-phone" name="phone" autocomplete="tel" required placeholder="+255 712 345 678" data-en-ph="+255 712 345 678">
          </div>
        </div>
        <div class="field">
          <label for="f-service" data-en="Service you need">Huduma unayohitaji</label>
          <select id="f-service" name="service">%s</select>
        </div>
        <div class="field">
          <label for="f-message" data-en="Message">Ujumbe</label>
          <textarea id="f-message" name="message" rows="5" required placeholder="Elezea mradi wako kwa ufupi: eneo, ukubwa, na unapotaka kuanza..." data-en-ph="Briefly describe your project: location, size, and when you want to start..."></textarea>
        </div>
        <p class="form-note" role="status" aria-live="polite"></p>
        <button type="submit" class="btn btn-red">%s<span data-en="Send via WhatsApp">Tuma kupitia WhatsApp</span></button>
      </form>
    </div>
    <div class="map-card rise d2">
      <!-- Ramani: inaonyesha Kibo Complex, Tegeta (ofisi iko nyuma yake). Pin kamili ikipatikana, badilisha q= -->
      <iframe src="https://www.google.com/maps?q=Kibo%%20Complex%%2C%%20Tegeta%%2C%%20Dar%%20es%%20Salaam&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Ramani ya ofisi ya HMC, Tegeta"></iframe>
      <div class="map-cap">
        <span class="ico">%s</span>
        <span><b data-en="Our office">Ofisi yetu</b><small data-en="Masaiti &ndash; Tegeta, behind Kibo Complex, Dar es Salaam">Masaiti &ndash; Tegeta, nyuma ya Kibo Complex, Dar es Salaam</small></span>
      </div>
    </div>
  </div>
</section>
""" % ("\n".join(c_html), opts, svg("wa"), svg("pin"))
    ACTIVE[0] = "wasiliana"
    return page("Wasiliana | Hero Masai Company Ltd", "Contact | Hero Masai Company Ltd",
                "Wasiliana na Hero Masai Company Ltd: simu/WhatsApp +255 754 769 757, info@heromasai.co.tz, Masaiti – Tegeta, Dar es Salaam.",
                body, '<script src="../js/v2.js"></script>')


# ---------------------------------------------------------------- index.html: header/footer sawa
def patch_index():
    p = OUT / "index.html"
    s = p.read_text()
    ACTIVE[0] = None
    s = re.sub(r"<!-- =+ HEADER =+ -->.*?</header>\n", lambda m: header(None), s, count=1, flags=re.S)
    s = re.sub(r"<!-- =+ FOOTER =+ -->.*?</footer>\n", lambda m: FOOTER, s, count=1, flags=re.S)
    p.write_text(s)


if __name__ == "__main__":
    (OUT / "huduma.html").write_text(build_huduma())
    (OUT / "miradi.html").write_text(build_miradi())
    (OUT / "wasiliana.html").write_text(build_wasiliana())
    patch_index()
    print("OK: mpya/huduma.html, mpya/miradi.html, mpya/wasiliana.html, mpya/index.html (header/footer)")
