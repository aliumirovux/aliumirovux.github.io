/*! Ali Umirov — Portfolio | main.js
 *  i18n (EN/RU/UZ), pill nav & scroll-spy, auto experience durations,
 *  case-study modals, recommendations, and small UI enhancements. */

(function() {
  var docEl = document.documentElement;

  /* ---- i18n (EN in the static DOM for crawlers / ATS; UZ kept in data-uz) ---- */
  var lang = "en";
  var nodes = document.querySelectorAll("[data-en]");
  nodes.forEach(function(el) {
    if (!el.hasAttribute("data-uz")) el.setAttribute("data-uz", el.textContent);
  });
  var langBtns = document.querySelectorAll(".langseg-btn");
  /* ---- total experience (auto): from earliest job start to now, one decimal ---- */
  function totalExpYears() {
    var starts = [];
    document.querySelectorAll(".rdate[data-s]").forEach(function(el) {
      starts.push(el.getAttribute("data-s"));
    });
    if (!starts.length) return "3.4";
    starts.sort();
    var sp = starts[0].split("-"),
      sy = +sp[0],
      sm = +sp[1];
    var d = new Date(),
      months = (d.getFullYear() - sy) * 12 + (d.getMonth() + 1 - sm);
    if (months < 0) months = 0;
    var yrs = Math.floor((months / 12) * 10) / 10; /* one decimal, floor so "{Y}+" stays truthful */
    return yrs.toFixed(1);
  }

  function fillYears() {
    var num = totalExpYears();
    var loc = (docEl.lang === "en") ? num : num.replace(".", ","); /* ru/uz use comma */
    document.querySelectorAll(".yexp").forEach(function(el) {
      el.textContent = el.textContent.replace(/\{Y\}/g, loc);
    });
  }

  function setLang(l) {
    lang = l;
    docEl.lang = l;
    nodes.forEach(function(el) {
      var t = el.getAttribute("data-" + l);
      if (t !== null) el.textContent = t;
    });
    fillYears();
    langBtns.forEach(function(b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === l);
    });
  }
  setLang("en");

  /* ---- hero language wave (experiment, Nov 2026) ----
     Switching Uz/Ru/En sends a colour wave from the pressed button across the
     hero and carries it into the new language. Library: distortion-waves
     (MIT, libraries.dev/waves), bundled in js/distortion-waves.js without React.
     The real hero lives in the wave's second view; a hidden copy of it, made
     once so its photo is already decoded, is the first view. On a switch the
     copy is set to the old language, the page switches at once (so every
     other language listener sees the new language), and the wave runs from
     the copy to the real hero. Plain switch when the hero is off-screen,
     with reduced motion, or when the library is missing.
     To remove: delete this block, the distortion-waves <script> and the .hw CSS. */
  var heroWave = (function() {
    var DW = window.DistortionWaves,
      hero = document.querySelector(".hero2"),
      wrap = hero && hero.querySelector(".wrap");
    if (!DW || !DW.WaveController || !wrap) return null;
    var still = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var from = document.createElement("div"),
      to = document.createElement("div");
    from.className = to.className = "hw-layer";
    hero.classList.add("hw");
    hero.insertBefore(from, wrap);
    hero.insertBefore(to, wrap);
    to.appendChild(wrap);
    var copy = wrap.cloneNode(true),
      copyNodes = copy.querySelectorAll("[data-en]"),
      copyClock = copy.querySelector(".h2-clock"),
      clock = wrap.querySelector(".h2-clock");
    from.setAttribute("data-nosnippet", ""); /* keep the copy out of search snippets */
    from.setAttribute("aria-hidden", "true"); /* the copy is only a picture for the wave: hide it from screen readers and keyboard */
    from.inert = true;
    copy.querySelectorAll("[id]").forEach(function(n) { n.removeAttribute("id"); });
    from.appendChild(copy);
    var wave;
    try {
      wave = new DW.WaveController(hero, from, to);
      wave.update({
        revealed: true, /* at rest the real hero shows */
        type: "center", /* a ring out from the pressed button */
        palette: "ocean", /* blues, close to the site accent */
        /* the hero is full-bleed, not a card: keep the edge colour and the
           hairline round its box faint and short, and the whole run ~2 s */
        waveStyle: {
          travel: 2.6,
          rimStrength: 0.4,
          rimFade: 1.4,
          hairlineOpacity: 0.3,
          hairlineLinger: 0.4,
          hairlineFade: 1.2,
          particleCount: 60,
          particleLife: 1.8
        },
        live: false /* nothing in the hero changes mid-run: skip re-pictures */
      });
    } catch (err) {
      hero.insertBefore(wrap, from);
      from.remove();
      to.remove();
      hero.classList.remove("hw");
      return null;
    }
    /* call before setLang: returns the starter, or false for a plain switch */
    return function(btn) {
      var r = hero.getBoundingClientRect();
      if ((still && still.matches) || r.bottom < 160 || r.top > window.innerHeight * 0.5) return false;
      copyNodes.forEach(function(el) {
        var t = el.getAttribute("data-" + lang); /* lang: still the old one here */
        if (t !== null) el.textContent = t;
      });
      if (copyClock && clock) copyClock.textContent = clock.textContent;
      return function() { wave.play({ source: btn }); };
    };
  })();

  langBtns.forEach(function(b) {
    b.addEventListener("click", function(e) {
      var l = b.getAttribute("data-lang");
      var startWave = (heroWave && l !== lang) ? heroWave(b) : false;
      setLang(l);
      if (startWave) startWave();
      segSlide();
      if (e.detail) b.blur();
    });
  });

  /* ---- CV: the PDF follows the site language ---- */
  function cvPdf() {
    var a = document.querySelector(".cv-pdf"), l = docEl.lang || "en";
    if (!a) return;
    a.setAttribute("href", "assets/cv/cv-" + l + ".pdf");
    a.setAttribute("download", "Ali-Umirov-CV" + (l === "en" ? "" : "-" + l.toUpperCase()) + ".pdf");
  }
  cvPdf();
  langBtns.forEach(function(b) {
    b.addEventListener("click", cvPdf);
  });

  /* ---- lang switcher: sliding selection chip ---- */
  var seg = document.getElementById("lang"),
    segInd = null,
    segRaf = 0,
    segUntil = 0,
    segSlideUntil = 0;

  function segPlace(slide) {
    if (!seg || !segInd) return;
    var a = seg.querySelector(".langseg-btn.active");
    if (!a) return;
    var sr = seg.getBoundingClientRect(),
      r = a.getBoundingClientRect();
    if (sr.width === 0) return;
    var cs = getComputedStyle(seg),
      bl = parseFloat(cs.borderLeftWidth) || 0,
      bt = parseFloat(cs.borderTopWidth) || 0;
    if (!slide) {
      segInd.style.transition = "none";
    }
    segInd.style.top = (r.top - sr.top - bt) + "px";
    segInd.style.height = r.height + "px";
    segInd.style.width = r.width + "px";
    segInd.style.transform = "translateX(" + (r.left - sr.left - bl) + "px)";
    if (!slide) {
      void segInd.offsetWidth;
      segInd.style.transition = "";
    }
  }

  function segFollow(ms) {
    segUntil = performance.now() + ms;
    if (segRaf) return;
    (function loop() {
      if (performance.now() >= segSlideUntil) segPlace(false);
      if (performance.now() < segUntil) {
        segRaf = requestAnimationFrame(loop);
      } else {
        segRaf = 0;
      }
    })();
  }

  function segSlide() {
    segSlideUntil = performance.now() + 460;
    segPlace(true);
  }
  if (seg) {
    segInd = document.createElement("span");
    segInd.className = "langseg-ind";
    segInd.setAttribute("aria-hidden", "true");
    seg.insertBefore(segInd, seg.firstChild);
    seg.addEventListener("mouseenter", function() {
      segFollow(800);
    });
    seg.addEventListener("mouseleave", function() {
      segFollow(1000);
    });
    seg.addEventListener("focusin", function() {
      segFollow(800);
    });
    seg.addEventListener("focusout", function() {
      segFollow(1000);
    });
    window.addEventListener("resize", function() {
      segPlace(false);
    }, {
      passive: true
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function() {
        segPlace(false);
      });
    }
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        segPlace(false);
      });
    });
  }

  /* ---- job duration (auto) ----
     LinkedIn-style: start and end months both count (Jun 2026 → Nov 2026 = 6 mo).
     .rtotal = company total, a union of its roles' months (overlaps counted once). */
  function monthIdx(v) {
    if (v === "present") {
      var d = new Date();
      return d.getFullYear() * 12 + d.getMonth();
    }
    var p = v.split("-");
    return (+p[0]) * 12 + (+p[1]) - 1;
  }

  function fmtDur(months, U) {
    if (months < 1) months = 1;
    var y = Math.floor(months / 12),
      m = months % 12,
      parts = [];
    if (y > 0) parts.push(y + " " + U[0]);
    if (m > 0) parts.push(m + " " + U[1]);
    return parts.join(" ");
  }

  function renderDur() {
    var l = docEl.lang || "en";
    var U = {
      uz: ["yil", "oy"],
      ru: ["г", "мес"],
      en: ["yr", "mo"]
    } [l] || ["yr", "mo"];
    document.querySelectorAll(".rdate[data-s]").forEach(function(el) {
      var months = monthIdx(el.getAttribute("data-e")) - monthIdx(el.getAttribute("data-s")) + 1;
      var old = el.querySelector(".rdur");
      if (old) old.remove();
      var span = document.createElement("span");
      span.className = "rdur";
      span.textContent = fmtDur(months, U);
      el.appendChild(span);
      /* a project inside a longer job: also show the whole time at that company */
      var old2 = el.querySelector(".rdur-co");
      if (old2) old2.remove();
      if (el.hasAttribute("data-cs")) {
        var cm = monthIdx(el.getAttribute("data-ce")) - monthIdx(el.getAttribute("data-cs")) + 1,
          co = el.getAttribute("data-co"), d = fmtDur(cm, U),
          T = { uz: co + "’dagi " + d + " ichida", ru: "из " + d + " в " + co, en: "within " + d + " at " + co } [l] || ("within " + d + " at " + co);
        var s2 = document.createElement("span");
        s2.className = "rdur rdur-co";
        s2.textContent = T;
        el.appendChild(s2);
      }
    });
    document.querySelectorAll(".co .rtotal").forEach(function(t) {
      var seen = {}, n = 0;
      t.closest(".co").querySelectorAll(".rdate[data-s]").forEach(function(el) {
        for (var i = monthIdx(el.getAttribute("data-s")), e = monthIdx(el.getAttribute("data-e")); i <= e; i++) {
          if (!seen[i]) { seen[i] = 1; n++; }
        }
      });
      t.textContent = fmtDur(n, U);
    });
  }
  renderDur();
  langBtns.forEach(function(b) {
    b.addEventListener("click", renderDur);
  });

  /* ---- case meta: time on the project, drawn inside the time at the company ---- */
  function renderCaseTime() {
    var l = docEl.lang || "en";
    var MN = {
      en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      uz: ["Yan","Fev","Mar","Apr","May","Iyun","Iyul","Avg","Sen","Okt","Noy","Dek"],
      ru: ["янв","фев","мар","апр","май","июн","июл","авг","сен","окт","ноя","дек"]
    } [l] || [];
    var U = { uz: ["yil","oy"], ru: ["г","мес"], en: ["yr","mo"] } [l] || ["yr","mo"];
    function ru(n, one, few, many) { var a = n % 10, b = n % 100; return (a === 1 && b !== 11) ? one : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? few : many; }
    function long(n) {
      var y = Math.floor(n / 12), m = n % 12, o = [];
      if (l === "ru") { if (y) o.push(y + " " + ru(y, "год", "года", "лет")); if (m) o.push(m + " " + ru(m, "месяц", "месяца", "месяцев")); }
      else if (l === "uz") { if (y) o.push(y + " yil"); if (m) o.push(m + " oy"); }
      else { if (y) o.push(y + (y > 1 ? " years" : " year")); if (m) o.push(m + (m > 1 ? " months" : " month")); }
      return o.join(" ");
    }
    function lab(v) {
      if (v === "present") return { en: "today", uz: "bugun", ru: "сегодня" } [l] || "today";
      var p = v.split("-"), t = MN[+p[1] - 1] + " " + p[0];
      return t.charAt(0).toUpperCase() + t.slice(1);
    }
    document.querySelectorAll(".cm-time").forEach(function(el) {
      var ps = el.dataset.ps, pe = el.dataset.pe, cs = el.dataset.cs, ce = el.dataset.ce, co = el.dataset.co;
      var n = monthIdx(pe) - monthIdx(ps) + 1, span = monthIdx(ce) - monthIdx(cs) + 1;
      var inside = ps !== cs || pe !== ce, open = pe === "present";
      var dates = el.getAttribute("data-d" + l) || el.dataset.den;
      var whole = fmtDur(span, U);
      var of = inside ? ({ en: " · of " + whole + " at " + co, uz: " · " + co + "’dagi " + whole + " ichida", ru: " · из " + whole + " в " + co } [l]) : "";
      var left = (monthIdx(ps) - monthIdx(cs)) / span * 100, w = n / span * 100;
      var ticks;
      if (inside) {
        ticks = '<span class="l" style="left:0">' + lab(cs) + "</span>";
        for (var y = Math.floor(monthIdx(cs) / 12) + 1; y <= Math.floor(monthIdx(ce) / 12); y++) {
          var x = (y * 12 - monthIdx(cs)) / span * 100;
          if (x > 12 && x < 88) ticks += '<span class="y" style="left:' + x + '%">' + y + "</span>";
        }
        ticks += '<span class="r" style="left:100%">' + lab(ce) + "</span>";
      } else {
        ticks = '<span class="l" style="left:0">' + lab(ps) + '</span><span class="r" style="left:100%">' + lab("present") + "</span>";
      }
      var cap = inside
        ? ({ en: "The bar is my whole time at <b>" + co + "</b>: " + lab(cs) + " — " + lab(ce) + ", " + whole + ". Blue is this project.",
             uz: "Chiziq — <b>" + co + "</b>’dagi butun vaqtim: " + lab(cs) + " — " + lab(ce) + ", " + whole + ". Ko‘k qism — shu loyiha.",
             ru: "Полоса — всё моё время в <b>" + co + "</b>: " + lab(cs) + " — " + lab(ce) + ", " + whole + ". Синим — этот проект." } [l])
        : ({ en: "Ongoing — this project is my whole time there so far.",
             uz: "Davom etmoqda — u yerdagi butun vaqtim shu loyihada.",
             ru: "Продолжается — всё моё время там пока на этом проекте." } [l]);
      var aria = inside
        ? ({ en: "This project, " + dates + ", inside " + whole + " at " + co, uz: "Shu loyiha, " + dates + ", " + co + "’dagi " + whole + " ichida", ru: "Этот проект, " + dates + ", из " + whole + " в " + co } [l])
        : ({ en: "Ongoing since " + lab(ps), uz: lab(ps) + " dan davom etmoqda", ru: "Продолжается с " + lab(ps) } [l]);
      el.innerHTML = '<div class="cm-dur"><b>' + long(n) + "</b><span>" + dates + of + "</span></div>" +
        '<div class="cm-track" role="img" aria-label="' + aria.replace(/"/g, "&quot;") + '"><span class="cm-seg' + (open && !inside ? " open" : "") + '" style="left:' + left + "%;width:" + w + '%"></span></div>' +
        '<div class="cm-ticks" aria-hidden="true">' + ticks + "</div>" +
        '<p class="cm-cap">' + cap + "</p>";
    });
  }
  renderCaseTime();
  langBtns.forEach(function(b) {
    b.addEventListener("click", renderCaseTime);
  });

  /* ---- theme follows the system preference; handled by js/theme.js in <head> ---- */

  /* ---- mobile menu ---- */
  var burger = document.getElementById("burger"),
    overlay = document.getElementById("overlay");
  var menuScrollY = 0;

  function openMenu() {
    menuScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.classList.add("menu-open");
    document.body.style.top = (-menuScrollY) + "px";
    document.body.classList.add("scroll-lock");
  }

  function closeMenu() {
    if (!document.body.classList.contains("menu-open")) return;
    document.body.classList.remove("menu-open");
    document.body.classList.remove("scroll-lock");
    document.body.style.top = "";
    var pb = docEl.style.scrollBehavior;
    docEl.style.scrollBehavior = "auto";
    window.scrollTo(0, menuScrollY);
    docEl.style.scrollBehavior = pb;
  }
  burger.addEventListener("click", function() {
    if (document.body.classList.contains("menu-open")) closeMenu();
    else openMenu();
  });
  overlay.querySelectorAll("a").forEach(function(a) {
    a.addEventListener("click", closeMenu);
  });

  /* ---- pill nav: active pill + hover pill + scroll-spy ---- */
  (function() {
    var navEl = document.getElementById("pillnav");
    if (!navEl) return;
    var indA = navEl.querySelector(".pill-ind-active");
    var indH = navEl.querySelector(".pill-ind-hover");
    var items = Array.prototype.slice.call(navEl.querySelectorAll(".pill-item"));
    if (!indA || !indH || !items.length) return;
    var activeItem = items[0],
      hoverItem = null,
      raf = 0;
    var spyLocked = false,
      spySettle = 0,
      spySafety = 0;

    function lockSpy() {
      spyLocked = true;
      clearTimeout(spySettle);
      clearTimeout(spySafety);
      spySafety = setTimeout(unlockSpy, 1800);
    }

    function unlockSpy() {
      spyLocked = false;
      clearTimeout(spySettle);
      clearTimeout(spySafety);
    }

    function visible() {
      return navEl.offsetParent !== null && navEl.getClientRects().length > 0;
    }

    function place(ind, item, slide) {
      if (!item || !visible()) return;
      var nr = navEl.getBoundingClientRect(),
        r = item.getBoundingClientRect();
      if (!slide) {
        ind.style.transition = "none";
      }
      ind.style.width = r.width + "px";
      ind.style.transform = "translateX(" + (r.left - nr.left) + "px)";
      if (!slide) {
        void ind.offsetWidth;
        ind.style.transition = "";
      }
    }

    items.forEach(function(it) {
      it.addEventListener("mouseenter", function() {
        hoverItem = it;
        if (it === activeItem) {
          indH.classList.remove("on");
          return;
        }
        place(indH, it, indH.classList.contains("on"));
        indH.classList.add("on");
      });
      it.addEventListener("click", function() {
        setActive(it);
        lockSpy();
      });
    });
    navEl.addEventListener("mouseleave", function() {
      hoverItem = null;
      indH.classList.remove("on");
    });

    function clearActive() {
      if (!activeItem) return;
      activeItem.classList.remove("active");
      activeItem = null;
      indA.classList.remove("on");
    }

    function setActive(item) {
      if (!item || item === activeItem) return;
      if (activeItem) activeItem.classList.remove("active");
      activeItem = item;
      item.classList.add("active");
      place(indA, item, indA.classList.contains("on"));
      indA.classList.add("on");
      if (hoverItem === item) indH.classList.remove("on");
    }

    var map = {};
    items.forEach(function(it) {
      var id = (it.getAttribute("href") || "").replace("#", "");
      if (id) map[id] = it;
    });
    if (map["top"] && !map["about"]) map["about"] = map["top"];
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function(entries) {
        if (spyLocked) return;
        if ((window.scrollY || window.pageYOffset || 0) < 8) { setActive(items[0]); return; } /* at the very top it is always the first item */
        entries.forEach(function(e) {
          if (!e.isIntersecting) return;
          if (map[e.target.id]) setActive(map[e.target.id]);
          else clearActive();
        });
      }, {
        rootMargin: "-50% 0px -45% 0px",
        threshold: 0
      });
      var spied = {};
      Object.keys(map).forEach(function(id) {
        var s = document.getElementById(id);
        if (s) { io.observe(s); spied[id] = 1; }
      });
      /* page sections with no nav item of their own (e.g. process) */
      document.querySelectorAll("main > section[id]").forEach(function(s) {
        if (!spied[s.id]) io.observe(s);
      });
    }

    window.addEventListener("scroll", function() {
      if (spyLocked) {
        clearTimeout(spySettle);
        spySettle = setTimeout(unlockSpy, 140);
        return;
      }
      var sh = document.documentElement.scrollHeight,
        y = window.scrollY || window.pageYOffset || 0;
      if (y < 8) {
        setActive(items[0]);
      } else if (y + window.innerHeight >= sh - 8) {
        setActive(items[items.length - 1]);
      } else {
        /* the section under the middle of the screen decides; IntersectionObserver alone misses
           a section that is already in the band when the page loads (Work right under the hero) */
        var mid = y + window.innerHeight * 0.5, cur = null;
        document.querySelectorAll("main > section[id], main > header[id]").forEach(function(sec) {
          if (sec.getBoundingClientRect().top + y <= mid) cur = sec;
        });
        if (cur) { if (map[cur.id]) setActive(map[cur.id]); else clearActive(); }
      }
    }, {
      passive: true
    });

    document.querySelectorAll(".overlay a, .brand").forEach(function(a) {
      a.addEventListener("click", function() {
        var id = (a.getAttribute("href") || "").replace("#", "");
        if (map[id]) {
          setActive(map[id]);
          lockSpy();
        }
      });
    });

    function schedule() {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function() {
        place(indA, activeItem, false);
        indH.classList.remove("on");
      });
    }
    window.addEventListener("resize", schedule, {
      passive: true
    });
    window.addEventListener("load", schedule);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(schedule);
    }
    langBtns.forEach(function(b) {
      b.addEventListener("click", function() {
        requestAnimationFrame(schedule);
      });
    });

    activeItem.classList.add("active");
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        place(indA, activeItem, false);
        indA.classList.add("on");
      });
    });
  })();

  /* ---- marquee ---- */
  var skills = ["UI/UX Design", "Prototyping", "Design Systems", "User Flow & Journey Mapping", "User Research", "A/B Testing", "Product Design", "Usability Testing", "Product Thinking", "Design QA"];
  var mq = document.getElementById("mq");
  var html = "";
  for (var r = 0; r < 2; r++) {
    skills.forEach(function(s) {
      html += '<span class="it">' + s + '</span>';
    });
  }
  if (mq) {
    mq.innerHTML = html;
  }

  /* ---- tools ---- */
  var tools = [
    ["Figma", "assets/img/tools/figma.png"],
    ["Metrica", "assets/img/tools/yandex-metrica.png"],
    ["Miro", "assets/img/tools/miro.png"],
    ["Notion", "assets/img/tools/notion.png"],
    ["Jira", "assets/img/tools/jira.png"],
    ["Asana", "assets/img/tools/asana.png"],
    ["Claude & ChatGPT", ["assets/img/tools/claude.png", "assets/img/tools/openai.png"]],
    ["Sketch", "assets/img/tools/sketch.png"],
    ["Hotjar", "assets/img/tools/hotjar.png"],
    ["VS Code", "assets/img/tools/vs-code.png"]
  ];
  var tg = document.getElementById("tools"),
    th = "";
  if (tg) {
  tools.forEach(function(t) {
    var imgs = Array.isArray(t[1]) ? t[1] : [t[1]];
    var multi = imgs.length > 1;
    var ics = imgs.map(function(src) {
      return '<img class="ic' + (multi ? ' ic-wl' : '') + '" src="' + src + '" alt="" loading="lazy" decoding="async">';
    }).join('');
    th += '<span class="tool">' + (multi ? '<span class="ic-pair">' + ics + '</span>' : ics) + '<span class="tool-name">' + t[0] + '</span></span>';
  });
  tg.innerHTML = th;
  }

  /* ---- reveal on scroll ---- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) {
          e.target.classList.add("vis");
          io.unobserve(e.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -12% 0px"
    });
    document.querySelectorAll(".reveal").forEach(function(el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el) {
      el.classList.add("vis");
    });
  }

  /* ---- impact sparklines ---- */
  (function() {
    var stats = document.querySelectorAll(".impact .stat");
    if (!stats.length) return;
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function(es) {
        es.forEach(function(e) {
          if (e.isIntersecting) {
            e.target.classList.add("spark-play");
            io.unobserve(e.target);
          }
        });
      }, {
        threshold: .4
      });
      stats.forEach(function(s) {
        io.observe(s);
      });
    } else {
      stats.forEach(function(s) {
        s.classList.add("spark-play");
      });
    }
  })();

  /* ---- impact count-up ---- */
  (function() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var nums = document.querySelectorAll(".impact .stat .n[data-num]");
    if (!nums.length) return;

    function prep(el) {
      var s = el.getAttribute("data-sign") || "",
        f = el.getAttribute("data-suf") || "";
      el.textContent = "";
      if (s) el.appendChild(document.createTextNode(s));
      var t = document.createTextNode("0");
      el.appendChild(t);
      var em = document.createElement("em");
      em.textContent = f;
      el.appendChild(em);
      el.__cnt = t;
      return t;
    }

    function render(el, val) {
      (el.__cnt || prep(el)).data = String(val);
    }

    function run(el) {
      var target = parseInt(el.getAttribute("data-num"), 10) || 0;
      if (reduce) {
        render(el, target);
        return;
      }
      var dur = 1150,
        start = null;

      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var e = 1 - Math.pow(1 - p, 3);
        render(el, Math.round(target * e));
        if (p < 1) requestAnimationFrame(step);
        else render(el, target);
      }
      requestAnimationFrame(step);
    }
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function(es) {
        es.forEach(function(e) {
          if (e.isIntersecting) {
            run(e.target);
            io2.unobserve(e.target);
          }
        });
      }, {
        threshold: .45
      });
      nums.forEach(function(n) {
        render(n, 0);
        io2.observe(n);
      });
    } else {
      nums.forEach(run);
    }
  })();

  /* ---- case study modals ---- */
  /* ---- back to top ---- */
  (function() {
    var bt = document.querySelector(".to-top");
    if (!bt) return;
    var shown = false,
      raf = 0;

    function check() {
      raf = 0;
      var need = (window.scrollY || window.pageYOffset || 0) > 700;
      if (need !== shown) {
        shown = need;
        bt.classList.toggle("show", need);
      }
    }
    window.addEventListener("scroll", function() {
      if (!raf) raf = requestAnimationFrame(check);
    }, {
      passive: true
    });
    check();
    bt.addEventListener("click", function() {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  })();

  /* ---- scroll lock (works on iOS too: position:fixed body) ---- */
  var scrollLockY = 0,
    scrollLocked = false;

  function lockScroll() {
    if (scrollLocked) return;
    scrollLocked = true;
    scrollLockY = window.scrollY || window.pageYOffset || 0;
    var b = document.body.style;
    b.position = "fixed";
    b.top = (-scrollLockY) + "px";
    b.left = "0";
    b.right = "0";
    b.width = "100%";
    b.overflow = "hidden";
  }

  function unlockScroll() {
    if (!scrollLocked) return;
    scrollLocked = false;
    var b = document.body.style;
    b.position = "";
    b.top = "";
    b.left = "";
    b.right = "";
    b.width = "";
    b.overflow = "";
    var html = document.documentElement,
      prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, scrollLockY);
    html.style.scrollBehavior = prev;
  }

  var caseTrigger = null;
  function closeCases() {
    var had = false;
    document.querySelectorAll(".case-modal.open").forEach(function(m) {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
      had = true;
    });
    if (!had) return;
    unlockScroll();
    if (caseTrigger && caseTrigger.focus) { try { caseTrigger.focus({ preventScroll: true }); } catch (e) {} }
    caseTrigger = null;
  }
  document.querySelectorAll(".case-modal").forEach(function(m) {
    m.setAttribute("role", "dialog");
    m.setAttribute("aria-modal", "true");
    var h1 = m.querySelector(".case-h1");
    if (h1) { if (!h1.id) h1.id = m.id + "-title"; m.setAttribute("aria-labelledby", h1.id); }
    m.addEventListener("keydown", function(e) {
      if (e.key !== "Tab" || !m.classList.contains("open")) return;
      var f = Array.prototype.filter.call(m.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"],video[controls]'), function(x) { return x.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  });
  document.querySelectorAll("[data-case]").forEach(function(btn) {
    btn.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
    btn.addEventListener("click", function() {
      openCase(btn.getAttribute("data-case"), btn, true);
    });
  });

  /* each case has its own address (#case-iwon): shareable, and Back closes it */
  function caseFromHash() {
    var id = (location.hash || "").replace("#", "");
    if (!id) return null;
    var m = document.getElementById(id);
    return m && m.classList.contains("case-modal") ? m : null;
  }
  function openCase(id, trigger, push) {
    var m = document.getElementById(id);
    if (!m || !m.classList.contains("case-modal")) return;
    var wasOpen = m.classList.contains("open");
    if (!wasOpen && trigger) caseTrigger = trigger;
    document.querySelectorAll(".case-modal.open").forEach(function(o) { if (o !== m) { o.classList.remove("open"); o.setAttribute("aria-hidden", "true"); } });
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    if (!wasOpen) m.scrollTop = 0;
    lockScroll();
    if (push && window.history && history.pushState && location.hash !== "#" + id) {
      try {
        if (caseFromHash()) history.replaceState({ caseOpen: true }, "", "#" + id);
        else history.pushState({ caseOpen: true }, "", "#" + id);
      } catch (e) {}
    }
    var cb = m.querySelector(".case-close");
    if (cb && !wasOpen) setTimeout(function() { try { cb.focus({ preventScroll: true }); } catch (e) { cb.focus(); } }, 60);
  }
  function dismissCase() {
    if (caseFromHash() && window.history && history.pushState) {
      /* opened by a click here -> Back returns to the same spot;
         opened from a shared link -> just clear the hash */
      if (history.state && history.state.caseOpen) { history.back(); return; }
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    }
    closeCases();
  }
  function syncCaseToHash() {
    var m = caseFromHash();
    if (m) openCase(m.id, null, false);
    else closeCases();
  }
  window.addEventListener("popstate", syncCaseToHash);
  window.addEventListener("hashchange", syncCaseToHash);
  if (caseFromHash()) syncCaseToHash();

  document.querySelectorAll(".case-close,.js-close").forEach(function(b) {
    b.addEventListener("click", dismissCase);
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape" && document.querySelector(".case-modal.open")) dismissCase();
  });

  /* ---- coverflow modal (skills + tools) ---- */
  function initCoverflow(modalId, anchorList) {
    var modal = document.getElementById(modalId);
    if (!modal || !anchorList || !anchorList.length) return;
    var stage = modal.querySelector(".skill-stage");
    var closeBtn = modal.querySelector(".skill-close");
    var prevBtn = modal.querySelector(".skill-arrow-prev");
    var nextBtn = modal.querySelector(".skill-arrow-next");
    var cards = Array.prototype.slice.call(stage.querySelectorAll(".skill-card"));
    var keys = cards.map(function(c) {
      return c.getAttribute("data-skill");
    });
    var pillByKey = {},
      lastAnchor = null,
      cur = 0,
      zoomTimer = 0;
    var goo = modal.querySelector(".skill-goo"),
      gMain = goo ? goo.querySelector(".goo-main") : null,
      gDrops = goo ? Array.prototype.slice.call(goo.querySelectorAll(".goo-drop")) : [],
      gooTimer = 0,
      meltTimer = 0;
    var canAnim = typeof Element !== "undefined" && Element.prototype.animate;
    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var COARSE = window.matchMedia && window.matchMedia("(hover:none)").matches;
    var contentFills = [],
      closeAnims = [],
      isClosing = false;

    function cancelCloseAnims() {
      closeAnims.forEach(function(a) {
        try {
          a.cancel();
        } catch (e) {}
      });
      closeAnims = [];
    }

    function gooT(x, y, s) {
      return "translate(-50%,-50%) translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + s + ")";
    }

    function setGooBox(L, T, W, H) {
      /* shrink the filtered layer to just the action area (cheap to rasterize) */
      goo.style.inset = "auto";
      goo.style.left = Math.round(L) + "px";
      goo.style.top = Math.round(T) + "px";
      goo.style.width = Math.round(W) + "px";
      goo.style.height = Math.round(H) + "px";
      return {
        x: L + W / 2,
        y: T + H / 2
      };
    }

    function cancelContentFills() {
      contentFills.forEach(function(a) {
        try {
          a.cancel();
        } catch (e) {}
      });
      contentFills = [];
    }

    function gooMelt(tgt) {
      /* close: empty card melts into its chip as a taffy strand.
            All animations are created up-front (delays included) — creating them mid-close stalls. */
      var card = cards[cur],
        cr = card.getBoundingClientRect(),
        sr = stage.getBoundingClientRect();
      var pr = lastAnchor.getBoundingClientRect();
      var L = Math.min(cr.left, pr.left) - sr.left - 150,
        T = Math.min(cr.top, pr.top) - sr.top - 150;
      var R = Math.max(cr.right, pr.right) - sr.left + 150,
        B = Math.max(cr.bottom, pr.bottom) - sr.top + 150;
      var gc = setGooBox(L, T, R - L, B - T);
      var cx = (cr.left - sr.left + cr.width / 2) - gc.x,
        cy = (cr.top - sr.top + cr.height / 2) - gc.y;
      gMain.style.width = Math.round(cr.width - 10) + "px";
      gMain.style.height = Math.round(cr.height - 10) + "px";
      gMain.style.borderRadius = "36px";
      clearTimeout(gooTimer);
      goo.style.transition = "none";
      goo.style.opacity = "1";
      var tx = (pr.left - sr.left + pr.width / 2) - gc.x,
        ty = (pr.top - sr.top + pr.height / 2) - gc.y;
      var accel = "cubic-bezier(.6,.05,.75,.35)";
      var chain = [gMain].concat(gDrops);
      var sizes = [0, cr.width * .4, cr.width * .26, cr.width * .16];
      chain.forEach(function(el, i) {
        el.getAnimations().forEach(function(a) {
          try {
            a.cancel();
          } catch (e) {}
        });
        if (i > 0) {
          el.style.width = Math.round(sizes[i]) + "px";
          el.style.height = Math.round(sizes[i]) + "px";
        }
        el.style.transition = "none";
        el.style.transform = "";
        var s0 = i === 0 ? 1 : (i === 1 ? .95 : .85);
        closeAnims.push(el.animate(
          [{
            transform: gooT(cx, cy, s0)
          }, {
            transform: gooT(tx, ty, i === 0 ? .08 : 0)
          }], {
            duration: 360,
            delay: 150 + i * 40,
            easing: accel,
            fill: "both"
          }));
      });
      closeAnims.push(goo.animate([{
        opacity: 1
      }, {
        opacity: 0
      }], {
        duration: 140,
        delay: 610,
        easing: "ease-out",
        fill: "forwards"
      }));
    }

    function fadeContentOut(card) {
      /* close prelude: content dissolves so the card empties first */
      if (!canAnim) return;
      var parts = card.querySelectorAll(".skill-quote,.skill-eyebrow,.skill-item");
      Array.prototype.forEach.call(parts, function(el, i) {
        contentFills.push(el.animate([{
          opacity: 1,
          transform: "translateY(0)"
        }, {
          opacity: 0,
          transform: "translateY(8px)"
        }], {
          duration: 130,
          delay: i * 28,
          easing: "ease-out",
          fill: "forwards"
        }));
      });
    }

    function popContent() {
      /* open: content pours in staggered */
      if (!canAnim) return;
      cancelContentFills();
      var card = cards[cur];
      var parts = card.querySelectorAll(".skill-quote,.skill-eyebrow,.skill-ava,.skill-item h3,.skill-item .skill-role,.skill-item p,.skill-item > .hwm-item,.skill-item > ul > li");
      Array.prototype.forEach.call(parts, function(el, i) {
        el.animate([{
          opacity: 0,
          transform: "translateY(12px)"
        }, {
          opacity: 1,
          transform: "translateY(0)"
        }], {
          duration: 380,
          delay: 130 + i * 34,
          easing: "cubic-bezier(.16,1,.3,1)",
          fill: "backwards"
        });
      });
    }

    function anchorFor(k) {
      return pillByKey[k];
    }

    function slotTransform(off) {
      var a = Math.abs(off),
        sign = off < 0 ? -1 : 1;
      var t = "translate(-50%,-50%)";
      if (off !== 0) {
        var d = a === 1 ? "min(440px,34vw)" : a === 2 ? "min(660px,50vw)" : "min(820px,62vw)";
        t += " translateX(calc(" + d + " * " + sign + "))";
        t += " rotateY(" + ((-sign) * (a === 1 ? 52 : 58)) + "deg)";
        t += " scale(" + (a === 1 ? .86 : a === 2 ? .74 : .66) + ")";
      }
      return t;
    }
    /* entrance start for side cards: pushed further out to the two sides + faded */
    function farStart(off) {
      var a = Math.abs(off),
        sign = off < 0 ? -1 : 1;
      var d = a === 1 ? "min(780px,62vw)" : a === 2 ? "min(1040px,84vw)" : "min(1280px,98vw)";
      return "translate(-50%,-50%) translateX(calc(" + d + " * " + sign + ")) rotateY(" + ((-sign) * (a === 1 ? 62 : 68)) + "deg) scale(" + (a === 1 ? .68 : a === 2 ? .58 : .5) + ")";
    }

    function layout(instant) {
      cards.forEach(function(c, i) {
        var off = i - cur,
          a = Math.abs(off);
        if (instant) {
          c.style.transition = "none";
        }
        var lightTheme = document.documentElement.getAttribute("data-theme") === "light";
        c.style.transform = slotTransform(off);
        c.style.opacity = a >= 3 ? 0 : (off === 0 ? 1 : (lightTheme ? (a === 1 ? .6 : .4) : 1));
        c.style.filter = off === 0 || lightTheme ? "none" : "brightness(" + (a === 1 ? .72 : .5) + ")";
        c.style.zIndex = Math.max(0, 30 - a * 10);
        c.style.pointerEvents = a >= 3 ? "none" : "auto";
        c.classList.toggle("cur", off === 0);
        if (instant) {
          void c.offsetWidth;
          c.style.transition = "";
        }
      });
      if (prevBtn) prevBtn.disabled = cur === 0;
      if (nextBtn) nextBtn.disabled = cur === cards.length - 1;
    }

    function goTo(i) {
      if (isClosing || i < 0 || i >= cards.length || i === cur) return;
      cur = i;
      cards.forEach(function(c) {
        c.style.transition = "";
      }); /* default coverflow easing */
      layout(false);
      var a = anchorFor(keys[cur]);
      if (a) lastAnchor = a;
      cards[cur].scrollTop = 0;
    }

    function fromTransform(el) {
      var pr = el.getBoundingClientRect(),
        cr = stage.getBoundingClientRect();
      if (!pr.width || !cr.width) return null;
      var dx = (pr.left + pr.width / 2) - (cr.left + cr.width / 2);
      var dy = (pr.top + pr.height / 2) - (cr.top + cr.height / 2);
      var s = Math.max(.08, Math.min(.3, pr.width / cr.width));
      return "translate(" + dx + "px," + dy + "px) scale(" + s + ")";
    }

    function openModal(k, src) {
      var i = keys.indexOf(k);
      if (i < 0) return;
      cur = i;
      clearTimeout(zoomTimer);
      clearTimeout(meltTimer);
      isClosing = false;
      cancelCloseAnims();
      if (goo) goo.style.opacity = "0";
      lastAnchor = src || anchorFor(k) || null;
      stage.style.transition = "none";
      stage.style.transform = "";
      layout(true); /* establish slots + cur class instantly */
      /* set each card to its ENTRANCE START: the clicked one at the pill, the rest far out to the sides */
      var from = lastAnchor ? fromTransform(lastAnchor) : null;
      cards.forEach(function(c, idx) {
        var off = idx - cur;
        c.style.transition = "none";
        if (off === 0) {
          c.style.transform = "translate(-50%,-50%) " + (from || "scale(.18)");
          c.style.opacity = "1";
          c.style.filter = "none";
        } else {
          c.style.transform = farStart(off);
          c.style.opacity = "0";
        }
        void c.offsetWidth;
      });
      modal.classList.remove("closing");
      modal.classList.add("open");
      cards[cur].scrollTop = 0;
      lockScroll();
      requestAnimationFrame(function() {
        cards.forEach(function(c, idx) {
          var off = idx - cur,
            a = Math.abs(off);
          if (off === 0) {
            c.style.transition = "transform .6s var(--spring)";
          } else {
            var delay = (0.16 + (a - 1) * 0.08).toFixed(2);
            c.style.transition = "transform .58s var(--ease-soft) " + delay + "s, opacity .5s var(--ease) " + delay + "s, filter .58s var(--ease-soft) " + delay + "s";
          }
        });
        layout(false); /* animate every card to its slot */
        popContent();
      });
      zoomTimer = setTimeout(function() {
        if (modal.classList.contains("open")) cards.forEach(function(c) {
          c.style.transition = "";
        });
      }, 900);
      closeBtn.focus({
        preventScroll: true
      });
    }

    function closeModal() {
      if (!modal.classList.contains("open") || isClosing) return;
      var card = cards[cur];
      /* close target = the CURRENT card's own chip (updated by goTo on arrow nav) */
      var a0 = anchorFor(keys[cur]);
      if (a0) lastAnchor = a0;
      var tgt = null;
      if (lastAnchor) {
        var pr = lastAnchor.getBoundingClientRect(),
          sr = stage.getBoundingClientRect();
        if (pr.width && sr.width) tgt = {
          dx: (pr.left + pr.width / 2) - (sr.left + sr.width / 2),
          dy: (pr.top + pr.height / 2) - (sr.top + sr.height / 2)
        };
      }
      var ez = "cubic-bezier(.22,.68,0,1)";
      if (canAnim && !reducedMotion && tgt && goo) {
        isClosing = true;
        cancelCloseAnims();
        /* the whole sequence is built NOW; .open is only removed at the very end */
        var maxA = 0;
        cards.forEach(function(c, idx) {
          var a = Math.abs(idx - cur);
          if (a < 3 && a > maxA) maxA = a;
        });
        cards.forEach(function(c, idx) {
          var off = idx - cur,
            a = Math.abs(off);
          if (off === 0 || a >= 3) return;
          closeAnims.push(c.animate(
            [{
              transform: slotTransform(off),
              opacity: 1
            }, {
              transform: farStart(off),
              opacity: 0
            }], {
              duration: 380,
              delay: (maxA - a) * 50,
              easing: ez,
              fill: "both"
            }));
        });
        fadeContentOut(card); /* 1) content dissolves      */
        closeAnims.push(card.animate([{
          opacity: 1
        }, {
          opacity: 0
        }], {
          duration: 60,
          delay: 150,
          easing: "linear",
          fill: "forwards"
        })); /* 2) card -> blob swap */
        gooMelt(tgt); /* 3) taffy strand into chip */
        closeAnims.push(closeBtn.animate([{
          opacity: 1
        }, {
          opacity: 0
        }], {
          duration: 160,
          easing: "ease-out",
          fill: "forwards"
        }));
        var arrowsWrap = modal.querySelector(".skill-arrows");
        if (arrowsWrap) closeAnims.push(arrowsWrap.animate([{
          opacity: 1
        }, {
          opacity: 0
        }], {
          duration: 160,
          easing: "ease-out",
          fill: "forwards"
        }));
        var bd = modal.querySelector(".skill-backdrop");
        var bdKf = COARSE ? [{
          opacity: 1
        }, {
          opacity: 0
        }] : [{
            opacity: 1,
            backdropFilter: "blur(16px)",
            webkitBackdropFilter: "blur(16px)"
          },
          {
            opacity: 0,
            backdropFilter: "blur(0px)",
            webkitBackdropFilter: "blur(0px)"
          }
        ];
        closeAnims.push(bd.animate(bdKf, {
          duration: 500,
          delay: 120,
          easing: "cubic-bezier(.16,1,.3,1)",
          fill: "forwards"
        }));
        unlockScroll();
        clearTimeout(zoomTimer);
        zoomTimer = setTimeout(function() {
          /* 4) real teardown at the end */
          modal.classList.remove("open");
          isClosing = false;
          cancelCloseAnims();
          cancelContentFills();
          cards.forEach(function(c) {
            c.style.transition = "";
          });
          layout(true);
          goo.style.opacity = "0";
        }, 780);
      } else {
        /* fallback: simple shrink back to the chip */
        var from = lastAnchor ? fromTransform(lastAnchor) : null;
        var maxA2 = 0;
        cards.forEach(function(c, idx) {
          var a = Math.abs(idx - cur);
          if (c.style.opacity !== "0" && a > maxA2) maxA2 = a;
        });
        cards.forEach(function(c, idx) {
          var off = idx - cur,
            a = Math.abs(off);
          if (off === 0) {
            c.style.transition = "transform .42s var(--ease-soft), opacity .3s var(--ease) .18s";
            c.style.transform = "translate(-50%,-50%) " + (from || "scale(.18)");
            c.style.opacity = "0";
          } else {
            var delay = ((maxA2 - a) * 0.05).toFixed(2);
            c.style.transition = "transform .4s var(--ease) " + delay + "s, opacity .32s var(--ease) " + delay + "s";
            c.style.transform = farStart(off);
            c.style.opacity = "0";
          }
        });
        modal.classList.remove("open");
        unlockScroll();
        clearTimeout(zoomTimer);
        zoomTimer = setTimeout(function() {
          cards.forEach(function(c) {
            c.style.transition = "";
          });
          layout(true);
        }, 560);
      }
      if (lastAnchor) {
        lastAnchor.focus({
          preventScroll: true
        });
      }
    }
    anchorList.forEach(function(a) {
      var el = a.el;
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      pillByKey[a.key] = el;
      el.addEventListener("click", function() {
        openModal(a.key, el);
      });
      el.addEventListener("keydown", function(e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(a.key, el);
        }
      });
    });
    cards.forEach(function(c, i) {
      c.addEventListener("click", function() {
        if (dragMoved) {
          dragMoved = false;
          return;
        }
        if (i !== cur) goTo(i);
      });
    });
    if (prevBtn) prevBtn.addEventListener("click", function() {
      goTo(cur - 1);
    });
    if (nextBtn) nextBtn.addEventListener("click", function() {
      goTo(cur + 1);
    });
    /* mouse drag (desktop) */
    var dragX = null,
      dragMoved = false;
    stage.addEventListener("pointerdown", function(e) {
      if (isClosing || (e.pointerType !== "mouse" && e.pointerType !== "pen")) return;
      dragX = e.clientX;
      dragMoved = false;
      stage.classList.add("dragging");
      e.preventDefault();
    });
    window.addEventListener("pointermove", function(e) {
      if (dragX === null) return;
      var dx = e.clientX - dragX;
      if (Math.abs(dx) > 6) dragMoved = true;
      stage.style.transform = "translateX(" + (dx * 0.22) + "px)";
    });
    window.addEventListener("pointerup", function(e) {
      if (dragX === null) return;
      var dx = e.clientX - dragX;
      dragX = null;
      stage.classList.remove("dragging");
      stage.style.transition = "transform .35s var(--ease)";
      stage.style.transform = "";
      setTimeout(function() {
        if (modal.classList.contains("open")) stage.style.transition = "";
      }, 380);
      if (Math.abs(dx) > 70) goTo(cur + (dx < 0 ? 1 : -1));
    });
    var tx0 = null;
    stage.addEventListener("touchstart", function(e) {
      tx0 = e.touches[0].clientX;
    }, {
      passive: true
    });
    stage.addEventListener("touchend", function(e) {
      if (tx0 === null) return;
      var dx = e.changedTouches[0].clientX - tx0;
      tx0 = null;
      if (Math.abs(dx) > 48) {
        goTo(cur + (dx < 0 ? 1 : -1));
      }
    }, {
      passive: true
    });
    modal.querySelector(".skill-backdrop").addEventListener("click", closeModal);
    closeBtn.addEventListener("click", closeModal);
    document.addEventListener("keydown", function(e) {
      if (!modal.classList.contains("open") || isClosing) return;
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowRight") goTo(cur + 1);
      else if (e.key === "ArrowLeft") goTo(cur - 1);
    });
    layout(true);
  }
  (function() {
    function kf(t) {
      return (t || "").trim().toLowerCase().replace(/[^a-z]/g, "");
    }
    var sa = [];
    document.querySelectorAll(".orbit .opill").forEach(function(pl) {
      sa.push({
        el: pl,
        key: kf(pl.textContent)
      });
    });
    var core = document.querySelector(".orbit .orbit-core");
    if (core) {
      core.setAttribute("aria-label", "About Ali Umirov");
      sa.push({
        el: core,
        key: "aboutme"
      });
    }
    initCoverflow("skillModal", sa);
    var ta = [];
    document.querySelectorAll("#tools .tool").forEach(function(t) {
      ta.push({
        el: t,
        key: kf(t.textContent)
      });
    });
    initCoverflow("toolModal", ta);
    var aboutCard = document.querySelector(".about-card");
    if (aboutCard && document.getElementById("howModal")) initCoverflow("howModal", [{
      el: aboutCard,
      key: "howiwork"
    }]);
  })();


  /* ---- experience: preview + view more ---- */
  var COLLAPSED = 76;
  document.querySelectorAll(".role").forEach(function(d) {
    var body = d.querySelector(".rbody"),
      btn = d.querySelector(".vmore"),
      sum = d.querySelector("summary");
    if (!body || !btn) return;
    d.open = true;
    body.style.maxHeight = COLLAPSED + "px";

    function toggle() {
      if (d.classList.contains("expanded")) {
        body.style.maxHeight = body.scrollHeight + "px";
        requestAnimationFrame(function() {
          requestAnimationFrame(function() {
            body.style.maxHeight = COLLAPSED + "px";
          });
        });
        d.classList.remove("expanded");
      } else {
        d.classList.add("expanded");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    }
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      toggle();
    });
    if (sum) {
      sum.addEventListener("click", function(e) {
        e.preventDefault();
      });
    }
  });

  /* ---- recommendations: preview + view more + open LinkedIn ---- */
  var QCOL = 132;

  function collapseQuotes() {
    document.querySelectorAll(".quote").forEach(function(q) {
      var body = q.querySelector(".qbody");
      if (body && !q.classList.contains("expanded")) body.style.height = QCOL + "px";
    });
  }
  document.querySelectorAll(".quote").forEach(function(q) {
    var body = q.querySelector(".qbody"),
      btn = q.querySelector(".vmore");
    if (body && btn) {
      body.style.height = QCOL + "px";
      btn.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        if (q.classList.contains("expanded")) {
          body.style.height = body.scrollHeight + "px";
          requestAnimationFrame(function() {
            requestAnimationFrame(function() {
              body.style.height = QCOL + "px";
            });
          });
          q.classList.remove("expanded");
        } else {
          q.classList.add("expanded");
          body.style.height = body.scrollHeight + "px";
        }
      });
    }
  });
  window.addEventListener("load", collapseQuotes);


})();

(function() {
  if (window.matchMedia('(hover:none)').matches || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  function tilt(card, max, persp, glow) {
    var raf = null,
      tx = 0,
      ty = 0,
      mx = '50%',
      my = '50%';
    if (glow) {
      var g = document.createElement('i');
      g.className = 'tilt-glow';
      card.insertBefore(g, card.firstChild);
    }

    function apply() {
      card.style.transform = 'perspective(' + persp + 'px) rotateY(' + tx + 'deg) rotateX(' + ty + 'deg)';
      if (glow) {
        card.style.setProperty('--mx', mx);
        card.style.setProperty('--my', my);
      }
      raf = null;
    }
    card.addEventListener('mouseenter', function() {
      card.classList.add('tilt');
    });
    card.addEventListener('mousemove', function(e) {
      var r = card.getBoundingClientRect();
      var fx = (e.clientX - r.left) / r.width,
        fy = (e.clientY - r.top) / r.height;
      tx = (fx - .5) * max * 2;
      ty = -(fy - .5) * max * 2;
      mx = (fx * 100) + '%';
      my = (fy * 100) + '%';
      if (!raf) raf = requestAnimationFrame(apply);
    });
    card.addEventListener('mouseleave', function() {
      card.classList.remove('tilt');
      card.style.transform = '';
    });
  }

  var about = document.querySelector('.about-card');
  if (about) tilt(about, 7, 1100, true);
  document.querySelectorAll('.impact .stat').forEach(function(s) {
    tilt(s, 6, 900, true);
  });
  var orbit = document.querySelector('.orbit');
  if (orbit) tilt(orbit, 9, 1200, false);
  var contact = document.querySelector('.contact-card');
  if (contact) tilt(contact, 6, 1100, true);
})();

/* hero portrait follows the cursor across the page + a springy poke on click (koboyo-style) */
(function() {
  var core = document.querySelector('.orbit .orbit-core');
  if (!core) return;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  if (fine && !reduce) {
    var MAX = 14, /* max px the face drifts toward the cursor */
      REACH = 520, /* distance at which the pull reaches full strength */
      tx = 0, ty = 0, cx = 0, cy = 0, raf = null;

    function frame() {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      core.style.setProperty('--fx', cx.toFixed(2) + 'px');
      core.style.setProperty('--fy', cy.toFixed(2) + 'px');
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = null;
      }
    }

    function kick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    window.addEventListener('mousemove', function(e) {
      var r = core.getBoundingClientRect();
      var ex = e.clientX - (r.left + r.width / 2),
        ey = e.clientY - (r.top + r.height / 2),
        d = Math.hypot(ex, ey) || 1,
        pull = Math.min(d / REACH, 1);
      tx = (ex / d) * MAX * pull;
      ty = (ey / d) * MAX * pull;
      kick();
    }, {
      passive: true
    });
    document.addEventListener('mouseleave', function() {
      tx = 0;
      ty = 0;
      kick();
    });
  }

  core.addEventListener('click', function() {
    if (reduce || typeof core.animate !== 'function') return;
    core.animate([{
      transform: 'scale(1)'
    }, {
      transform: 'scale(.86)'
    }, {
      transform: 'scale(1.06)'
    }, {
      transform: 'scale(1)'
    }], {
      duration: 480,
      easing: 'cubic-bezier(.34,1.56,.64,1)',
      composite: 'add'
    });
  });
})();

/* perf: pause infinite animations while their section is off screen (no visual change) */
(function() {
  if (!("IntersectionObserver" in window)) return;
  var targets = document.querySelectorAll(".about-card,.contact-card,.marquee,.orbit,.impact .stat");
  if (!targets.length) return;
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(en) {
      en.target.classList.toggle("offview", !en.isIntersecting);
    });
  }, {
    rootMargin: "120px 0px"
  });
  targets.forEach(function(t) {
    io.observe(t);
  });
})();

/* copy protection: block copy/cut, right-click menu, selection & drag (allows form fields) */
(function() {
  function inField(t) {
    return t && (t.closest && t.closest('input,textarea,[contenteditable="true"]'));
  }
  ['copy', 'cut'].forEach(function(ev) {
    document.addEventListener(ev, function(e) {
      if (!inField(e.target)) {
        e.preventDefault();
      }
    }, true);
  });
  document.addEventListener('contextmenu', function(e) {
    if (!inField(e.target)) {
      e.preventDefault();
    }
  });
  document.addEventListener('selectstart', function(e) {
    if (!inField(e.target)) {
      e.preventDefault();
    }
  });
  document.addEventListener('dragstart', function(e) {
    if (!inField(e.target)) {
      e.preventDefault();
    }
  });
})();

/* ---- nav: reveal glass background after scrolling past threshold ---- */
(function() {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  var THRESHOLD = 120;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    nav.classList.toggle('scrolled', y > THRESHOLD);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ---- analytics events: clicks, section views, dwell time, scroll depth ---- */
(function() {
  /* Metrica: a goal (reachGoal) + a visit parameter tree (params) — the latter needs no dashboard setup */
  function track(name, data) {
    var METRICA_ID = window.METRICA_ID;
    if (!METRICA_ID || typeof window.ym !== 'function') return;
    var p = {}; p[name] = data || {};
    try {
      window.ym(METRICA_ID, 'reachGoal', name, data || {});
      window.ym(METRICA_ID, 'params', p);
    } catch (e) {}
  }

  /* 1) Clicks (delegated, capture phase so existing handlers are untouched) */
  document.addEventListener('click', function(e) {
    var t = e.target, el;
    if (!t || !t.closest) return;
    if ((el = t.closest('[data-case]'))) {
      track('case-open', { case: (el.getAttribute('data-case') || '').replace(/^case-/, '') }); return;
    }
    if ((el = t.closest('.cv-pdf'))) { track('cv-download', { lang: document.documentElement.lang || 'en' }); return; }
    if ((el = t.closest('.cta-row a[href^="mailto:"]'))) { track('contact-email'); return; }
    if ((el = t.closest('a.soc'))) {
      var h = el.getAttribute('href') || '';
      track('social-click', { network: /linkedin/.test(h) ? 'linkedin' : /t\.me/.test(h) ? 'telegram' : 'other' });
      return;
    }
    if ((el = t.closest('#pillnav .pill-item, #overlay a'))) {
      track('nav-click', { section: (el.getAttribute('href') || '').replace('#', '') || 'top' }); return;
    }
    if ((el = t.closest('.langseg-btn'))) { track('lang-switch', { lang: el.getAttribute('data-lang') || '' }); return; }
    if ((el = t.closest('.vmore'))) {
      track('view-more', { where: el.closest('.role') ? 'experience' : el.closest('.quote') ? 'recommendation' : 'other' }); return;
    }
    if ((el = t.closest('.quote'))) {
      var nm = el.querySelector('.nm');
      track('recommendation-open', { person: nm ? nm.textContent.trim() : '' }); return;
    }
    if ((el = t.closest('details.role summary'))) {
      var rt = el.querySelector('.rtitle');
      track('experience-expand', { role: rt ? rt.textContent.trim().slice(0, 60) : '' }); return;
    }
  }, true);

  /* 2) Section views + dwell time per section */
  var sections = [].slice.call(document.querySelectorAll('section[id]'));
  var seen = {}, enterAt = {};
  function flush(id) {
    if (!enterAt[id]) return;
    var secs = Math.round((performance.now() - enterAt[id]) / 1000);
    enterAt[id] = 0;
    if (secs >= 3) track('section-time', { section: id, seconds: secs });
  }
  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(function(entries) {
      entries.forEach(function(en) {
        var id = en.target.id; if (!id) return;
        if (en.isIntersecting) {
          if (!seen[id]) { seen[id] = true; track('section-view', { section: id }); }
          if (!enterAt[id]) enterAt[id] = performance.now();
        } else { flush(id); }
      });
    }, { threshold: 0.1 });
    sections.forEach(function(s) { io.observe(s); });
    document.addEventListener('visibilitychange', function() {
      if (document.visibilityState === 'hidden') Object.keys(enterAt).forEach(flush);
    });
  }

  /* 3) Scroll depth milestones */
  var marks = [25, 50, 75, 100], hit = {}, ticking = false;
  function depth() {
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return 100;
    return Math.round(((window.scrollY || window.pageYOffset || 0) / scrollable) * 100);
  }
  window.addEventListener('scroll', function() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function() {
      ticking = false;
      var d = depth();
      marks.forEach(function(m) { if (!hit[m] && d >= m) { hit[m] = true; track('scroll-depth', { depth: m }); } });
    });
  }, { passive: true });
})();

/* ---- recommendations: per-card translation (original stays verbatim) ---- */
(function() {
  var LANGS = ['uz', 'ru', 'en'];
  var LABEL = { uz: 'Uz', ru: 'Ru', en: 'En' };
  var TIP = {
    uz: 'Bu inson tavsiyani asl holida shu tilda yozgan. Xohlasangiz, o‘zingizga qulay tilga o‘tkazing.',
    ru: 'Этот человек написал рекомендацию на этом языке. При желании переключите на удобный вам язык.',
    en: 'This person wrote the recommendation in this language. Switch it to one you’re comfortable with if you like.'
  };
  var INFO_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/></svg>';

  /* shown while a card displays a translation instead of the original */
  var TIP_TR = {
    uz: 'Bu tarjima. Tavsiya asli {L} tilida yozilgan — aslini o‘qish uchun o‘sha tilni tanlang.',
    ru: 'Это перевод. Рекомендация написана на {L} — выберите этот язык, чтобы прочитать оригинал.',
    en: 'This is a translation. The recommendation was written in {L} — pick that language to read the original.'
  };
  var LNAME = {
    uz: { uz: 'o‘zbek', ru: 'rus', en: 'ingliz' },
    ru: { uz: 'узбекском', ru: 'русском', en: 'английском' },
    en: { uz: 'Uzbek', ru: 'Russian', en: 'English' }
  };
  var cardsApi = [];

  function siteLang() { return document.documentElement.lang || 'en'; }
  function tipText() { return TIP[siteLang()] || TIP.en; }
  function tipFor(shown, origLang) {
    var sl = siteLang();
    if (shown === origLang) return tipText();
    return (TIP_TR[sl] || TIP_TR.en).replace('{L}', (LNAME[sl] || LNAME.en)[origLang] || origLang);
  }

  function toParas(text) {
    return text.split(/\n\n+/).map(function(s) {
      return '<p>' + s.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</p>';
    }).join('');
  }

  document.querySelectorAll('.quote').forEach(function(q) {
    var body = q.querySelector('.qbody');
    var vmore = q.querySelector('.vmore');
    if (!body || !vmore) return;
    var origLang = body.getAttribute('data-lang');
    if (!origLang) return;
    var trans = {};
    LANGS.forEach(function(l) {
      if (l === origLang) return;
      var v = body.getAttribute('data-t-' + l);
      if (v) trans[l] = v;
    });
    if (!Object.keys(trans).length) return;

    var orig = body.innerHTML;
    var foot = document.createElement('div');
    foot.className = 'rec-foot';
    vmore.parentNode.insertBefore(foot, vmore);
    foot.appendChild(vmore);

    var langs = document.createElement('div');
    langs.className = 'rec-langs';
    var html = '';
    LANGS.forEach(function(l) {
      if (l !== origLang && !trans[l]) return;
      html += '<button class="rl-btn' + (l === origLang ? ' on' : '') + '" type="button" data-l="' + l + '">' + LABEL[l] + '</button>';
    });
    langs.innerHTML = html;

    var group = document.createElement('div');
    group.className = 'rec-lang-group';
    group.appendChild(langs);

    var info = document.createElement('span');
    info.className = 'rec-info';
    info.setAttribute('tabindex', '0');
    info.setAttribute('role', 'img');
    info.setAttribute('aria-label', tipText());
    var tip = document.createElement('span');
    tip.className = 'rec-tip';
    tip.textContent = tipText();
    info.innerHTML = INFO_SVG;
    info.appendChild(tip);
    /* per-card language switch and info tip are not shown: the card follows the site language */

    var shown = origLang;
    function show(l) {
      if (l !== origLang && !trans[l]) l = origLang;
      shown = l;
      langs.querySelectorAll('.rl-btn').forEach(function(x) { x.classList.toggle('on', x.getAttribute('data-l') === l); });
      body.innerHTML = (l === origLang) ? orig : toParas(trans[l]);
      if (q.classList.contains('expanded')) { body.style.height = 'auto'; body.style.height = body.scrollHeight + 'px'; }
      refreshTip();
    }
    function refreshTip() {
      var t = tipFor(shown, origLang);
      tip.textContent = t;
      info.setAttribute('aria-label', t);
    }
    cardsApi.push({ show: show });
    show(siteLang()); /* open in the page language; the original is one tap away */

    langs.addEventListener('click', function(e) {
      var b = e.target.closest ? e.target.closest('.rl-btn') : null;
      if (!b) return;
      var l = b.getAttribute('data-l');
      show(l);
      var M = window.METRICA_ID;
      if (M && typeof window.ym === 'function') {
        try { window.ym(M, 'reachGoal', 'rec-translate', { lang: l }); } catch (er) {}
      }
    });
  });

  /* cards follow the site language (and the tooltip with them) */
  document.querySelectorAll('.langseg-btn').forEach(function(b) {
    b.addEventListener('click', function() {
      var l = siteLang();
      cardsApi.forEach(function(c) { c.show(l); });
    });
  });
})();



/* ---- recommendation person modal (single card) ---- */
(function() {
  var modal = document.getElementById('recModal');
  if (!modal) return;
  var cards = [].slice.call(modal.querySelectorAll('.skill-card'));
  var closeBtn = modal.querySelector('.skill-close');
  var backdrop = modal.querySelector('.skill-backdrop');
  var arrows = modal.querySelector('.skill-arrows');
  if (arrows) arrows.parentNode.removeChild(arrows);

  function open(slug) {
    clearTimeout(closeTimer);
    modal.classList.remove('closing');
    cards.forEach(function(c) {
      var on = c.getAttribute('data-skill') === slug;
      c.classList.toggle('rec-show', on);
      c.classList.toggle('cur', on); /* .cur so children stay interactive (coverflow CSS) */
      if (on && closeBtn) c.appendChild(closeBtn); /* close sits in the card's corner */
    });
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  var closeTimer;
  function close() {
    if (!modal.classList.contains('open')) return;
    modal.classList.add('closing');
    modal.classList.remove('open');
    document.body.style.overflow = '';
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function() {
      modal.classList.remove('closing');
      cards.forEach(function(c) { c.classList.remove('rec-show', 'cur'); });
    }, 460);
  }

  document.querySelectorAll('.quote').forEach(function(q) {
    var who = q.querySelector('.who'),
      img = q.querySelector('.av img');
    if (!who || !img) return;
    var m = (img.getAttribute('src') || '').match(/([^\/]+)\.webp$/);
    if (!m) return;
    var slug = m[1];
    who.setAttribute('role', 'button');
    who.setAttribute('tabindex', '0');
    who.addEventListener('click', function() { open(slug, who); });
    who.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(slug, who); }
    });
  });
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (backdrop) backdrop.addEventListener('click', close);
  /* click anywhere outside the card closes the modal */
  modal.addEventListener('click', function(e) {
    if (!e.target.closest('.skill-card')) close();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });
})();


/* hero v2: Tashkent local time */
(function() {
  var els = document.querySelectorAll(".h2-clock");
  if (!els.length) return;
  function tick() {
    var t = "";
    try { t = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tashkent" }).format(new Date()); } catch (e) {}
    els.forEach(function(el) { el.textContent = t; });
  }
  tick();
  setInterval(tick, 30000);
})();


/* case videos: play only when visible; respect Reduce Motion */
(function() {
  var vids = document.querySelectorAll("video[data-auto]");
  if (!vids.length) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  vids.forEach(function(v) {
    if (reduce) { v.controls = true; return; }
    if (!("IntersectionObserver" in window)) { v.play().catch(function() {}); return; }
    new IntersectionObserver(function(es) {
      es.forEach(function(e) {
        if (e.isIntersecting) { v.play().catch(function() {}); } else { v.pause(); }
      });
    }, { threshold: 0.4 }).observe(v);
  });
})();

/* ---- case study: table of contents (jump + active section) ---- */
(function() {
  document.querySelectorAll(".case-toc").forEach(function(nav) {
    var modal = nav.closest(".case-modal");
    if (!modal) return;
    var btns = Array.prototype.slice.call(nav.querySelectorAll("[data-jump]"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function setActive(id) {
      btns.forEach(function(b) {
        var on = b.getAttribute("data-jump") === id;
        b.setAttribute("aria-current", on ? "true" : "false");
        if (on && b.scrollIntoView) {
          var r = b.getBoundingClientRect(), pr = nav.getBoundingClientRect();
          if (r.left < pr.left || r.right > pr.right) b.parentNode.scrollLeft += r.left - pr.left - 16;
        }
      });
    }
    btns.forEach(function(b) {
      b.addEventListener("click", function() {
        var el = document.getElementById(b.getAttribute("data-jump"));
        if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      });
    });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function(es) {
      es.forEach(function(e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { root: modal, rootMargin: "-140px 0px -65% 0px", threshold: 0 });
    btns.forEach(function(b) {
      var el = document.getElementById(b.getAttribute("data-jump"));
      if (el) io.observe(el);
    });
  });
})();


/* ---- How I work with AI: layers (tabs + lifted card) ---- */
(function() {
  var root = document.querySelector(".proc.ly");
  if (!root) return;
  var tabs = [].slice.call(root.querySelectorAll(".ly-tab")),
    cards = [].slice.call(root.querySelectorAll(".ly-card")),
    panels = [].slice.call(root.querySelectorAll(".ly-who"));
  function pick(i, focus) {
    tabs.forEach(function(t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
    panels.forEach(function(p, k) { p.hidden = k !== i; });
    cards.forEach(function(c, k) {
      /* the chosen layer rises above the whole stack, so it is never covered */
      c.style.transform = "translateZ(" + (k === i ? cards.length * 56 + 24 : k * 56) + "px)";
      c.classList.toggle("dim", k !== i);
      c.classList.toggle("on", k === i);
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function(t, i) {
    t.addEventListener("click", function() { pick(i); });
    t.addEventListener("keydown", function(e) {
      var n = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); pick(n, true); }
    });
  });
  pick(tabs.length - 1);
})();

/* ---- case images: click or Enter to see them full size ---- */
(function() {
  var box = null, img = null, back = null;
  var L = { en: "Enlarge image", ru: "Увеличить изображение", uz: "Rasmni kattalashtirish" };
  var C = { en: "Close", ru: "Закрыть", uz: "Yopish" };
  function lang() { return document.documentElement.lang || "en"; }
  function build() {
    box = document.createElement("div");
    box.className = "lbx";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.innerHTML = '<button class="lbx-x" type="button"></button><img alt="">';
    img = box.querySelector("img");
    box.addEventListener("click", close);
    document.body.appendChild(box);
  }
  function open(src) {
    if (!box) build();
    back = document.activeElement;
    img.src = src.currentSrc || src.src;
    img.alt = src.alt || "";
    box.setAttribute("aria-label", src.alt || L[lang()] || L.en);
    box.querySelector(".lbx-x").setAttribute("aria-label", C[lang()] || C.en);
    box.classList.add("on");
    box.querySelector(".lbx-x").focus();
  }
  function close() {
    if (!box || !box.classList.contains("on")) return;
    box.classList.remove("on");
    if (back && back.focus) back.focus();
  }
  document.addEventListener("keydown", function(e) {
    if (box && box.classList.contains("on") && (e.key === "Escape" || e.key === "Tab")) {
      if (e.key === "Escape") { e.stopImmediatePropagation(); close(); }
      else e.preventDefault();
    }
  }, true);
  function arm(el) {
    if (el.dataset.lbx) return;
    el.dataset.lbx = "1";
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", (L[lang()] || L.en) + (el.alt ? ": " + el.alt : ""));
    el.addEventListener("click", function() { open(el); });
    el.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el); }
    });
  }
  document.querySelectorAll(".case-modal .pn-shot img, .case-modal .pn-phones img").forEach(arm);
})();
