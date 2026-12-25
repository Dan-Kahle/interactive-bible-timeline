// Interactive Bible Timeline - renderer
//
// The page is a sequence of era "chapters". Each chapter draws a horizontal
// lifespan chart: one row per person, event or book, sharing a year axis for
// that era. A "Cards" view shows the same people as a grid of summaries.
// Selecting anything opens the detail panel.

(function () {
  "use strict";

  const BT = BibleTimeline;
  const $ = (id) => document.getElementById(id);

  // ── Eras ────────────────────────────────────────────────────────────────
  // from/to bound the era proper; people may be born before or die after.
  const ERAS = [
    { id: "primeval", num: "I", title: "The Primeval Age", nav: "Primeval", from: -4000, to: -2100,
      blurb: "Creation, the Fall, the Flood and Babel. Genesis 1-11 gives ten generations from Adam to Noah and ten more from Noah to Abraham, with lifespans that shrink from nine centuries to two." },
    { id: "patriarchal", num: "II", title: "The Patriarchs", nav: "Patriarchs", from: -2100, to: -1450,
      blurb: "Abraham leaves Mesopotamia on a promise of land, descendants and blessing. Four generations later his great-grandsons are settled in Egypt as the guests of a pharaoh." },
    { id: "exodus", num: "III", title: "Egypt, Exodus and Wilderness", nav: "Exodus", from: -1450, to: -1210,
      blurb: "Guests become slaves. Moses leads Israel out through the sea to Sinai, where a nation receives its law, its priesthood and its tabernacle - and then spends forty years in the desert." },
    { id: "conquest", num: "IV", title: "The Conquest of Canaan", nav: "Conquest", from: -1210, to: -1180,
      blurb: "Joshua takes Israel across the Jordan. Jericho and Ai fall, the land is divided among the tribes, and the covenant is renewed at Shechem." },
    { id: "judges", num: "V", title: "The Time of the Judges", nav: "Judges", from: -1180, to: -1050,
      blurb: "A loose league of tribes with no king. Again and again Israel falls away, is oppressed by a neighbour, cries out, and is rescued by a judge - 'everyone did what was right in his own eyes'." },
    { id: "united-monarchy", num: "VI", title: "The United Kingdom", nav: "United Kingdom", from: -1050, to: -931,
      blurb: "Saul, David and Solomon. Jerusalem becomes the capital, the ark comes home, the temple is built, and Israel reaches the height of its power - for about seventy years." },
    { id: "divided-monarchy", num: "VII", title: "The Divided Kingdom", nav: "Divided Kingdom", from: -931, to: -586,
      blurb: "Ten tribes break away. Israel in the north runs through nine dynasties before Assyria ends it in 722 BC; Judah in the south keeps David's line until Babylon burns Jerusalem in 586. This is the age of the prophets." },
    { id: "exile", num: "VIII", title: "The Babylonian Exile", nav: "Exile", from: -586, to: -538,
      blurb: "Temple, king and land are gone. In Babylon the exiles collect their scriptures, learn to worship without sacrifice, and wait." },
    { id: "post-exile", num: "IX", title: "Return and Restoration", nav: "Return", from: -538, to: -400,
      blurb: "Cyrus of Persia sends the exiles home. A second, smaller temple goes up, Ezra teaches the law, Nehemiah rebuilds the walls, and the voice of prophecy falls silent." },
    { id: "second-temple", num: "X", title: "Between the Testaments", nav: "Between the Testaments", from: -400, to: -6,
      blurb: "Four centuries the Protestant Old Testament does not narrate: Alexander, the Ptolemies and Seleucids, the Maccabean revolt, a century of Jewish independence, and then Rome and Herod." },
    { id: "nt-gospels", num: "XI", title: "The Life of Jesus", nav: "Life of Jesus", from: -6, to: 31,
      blurb: "Born under Augustus, crucified under Tiberius. A public ministry of about three years in Galilee and Judea, told four times over." },
    { id: "early-church", num: "XII", title: "The Early Church", nav: "Early Church", from: 31, to: 100,
      blurb: "From a room in Jerusalem to the capital of the empire in thirty years. Peter, Paul and the others carry the message across the Roman world; the New Testament is written; the temple falls." }
  ];
  const eraById = {};
  ERAS.forEach((e) => { eraById[e.id] = e; });
  const EVENT_ERA = { "judges-period": "judges", "pentecost": "early-church", "intertestamental": "second-temple" };

  function eraOfYear(y) {
    let hit = ERAS[0];
    for (const e of ERAS) if (y >= e.from) hit = e;
    return hit.id;
  }

  // ── Categories ──────────────────────────────────────────────────────────
  const CATS = {
    "patriarch":    { label: "Patriarch",      plural: "Patriarchs" },
    "matriarch":    { label: "Matriarch",      plural: "Matriarchs" },
    "judge":        { label: "Judge",          plural: "Judges" },
    "priest":       { label: "Priest",         plural: "Priests" },
    "prophet":      { label: "Prophet",        plural: "Prophets" },
    "king-judah":   { label: "King of Judah",  plural: "Kings of Judah" },
    "king-israel":  { label: "King of Israel", plural: "Kings of Israel" },
    "queen":        { label: "Queen",          plural: "Queens" },
    "foreign-king": { label: "Foreign ruler",  plural: "Foreign rulers" },
    "apostle":      { label: "Apostle",        plural: "Apostles" },
    "messiah":      { label: "Messiah",        plural: "Messiah" },
    "other":        { label: "Other figure",   plural: "Other figures" }
  };
  const CAT_ORDER = Object.keys(CATS);

  // Row groups inside a chart, in display order.
  const GROUPS = [
    { id: "family",  title: "Family line",              cats: ["patriarch", "matriarch"] },
    { id: "jesus",   title: "Jesus and the apostles",   cats: ["messiah", "apostle"] },
    { id: "judges",  title: "Judges",                   cats: ["judge"] },
    { id: "kj",      title: "Kings of Judah",           cats: ["king-judah"] },
    { id: "ki",      title: "Kings of Israel",          cats: ["king-israel"] },
    { id: "prophet", title: "Prophets",                 cats: ["prophet"] },
    { id: "priest",  title: "Priests",                  cats: ["priest"] },
    { id: "other",   title: "Other figures",            cats: ["other", "queen"] },
    { id: "foreign", title: "Rulers of the nations",    cats: ["foreign-king"] }
  ];
  function groupsFor(eraId) {
    if (eraId !== "united-monarchy") return GROUPS;
    return GROUPS.filter((g) => g.id !== "ki").map((g) =>
      g.id === "kj" ? { id: "kj", title: "Kings of all Israel", cats: ["king-judah", "king-israel"] } : g);
  }

  const CERTAINTY = {
    firm:        { label: "Firm date",        text: "Fixed to within a few years by evidence outside the Bible as well as within it." },
    approximate: { label: "Approximate",      text: "A mainstream scholarly estimate. The era is secure; the exact years are debated." },
    estimated:   { label: "Best guess",       text: "The text gives no dates or ages for this person. The years are placed by genealogy and context." },
    textual:     { label: "From the text",    text: "Taken from the Bible's own figures rather than independent historical evidence." },
    legendary:   { label: "Not datable",      text: "Not attested outside the text and not tied to a datable event. The placement is conventional." }
  };

  const SECTION_LABELS = {
    "torah": "Torah", "history": "History", "wisdom": "Wisdom and poetry",
    "major-prophets": "Major prophet", "minor-prophets": "Minor prophet",
    "gospels": "Gospel", "history-nt": "History", "epistles": "Letter", "apocalypse": "Apocalypse"
  };

  // ── Formatting ──────────────────────────────────────────────────────────
  function fmt(y) {
    if (y == null) return "?";
    return y < 0 ? Math.abs(y) + " BC" : "AD " + y;
  }
  function fmtSpan(a, b, qa, qb) {
    const A = a < 0 ? Math.abs(a) : a, B = b < 0 ? Math.abs(b) : b;
    const sa = A + (qa ? "?" : ""), sb = B + (qb ? "?" : "");
    if (a < 0 && b < 0) return sa + "\u2013" + sb + " BC";
    if (a > 0 && b > 0) return "AD " + sa + "\u2013" + sb;
    return sa + " BC \u2013 AD " + sb;
  }
  function yearsBetween(a, b) {
    return b - a - (a < 0 && b > 0 ? 1 : 0);   // there is no year 0
  }
  function circa(p) {
    return (p.dateCertainty === "firm" || p.dateCertainty === "textual") ? "" : "c. ";
  }
  function lifeText(p) {
    return circa(p) + fmtSpan(p.birthYear, p.deathYear, p.birthEst, p.deathEst);
  }
  function ageText(p) {
    if (p.textualAge) return p.textualAge + " years";
    const n = yearsBetween(p.birthYear, p.deathYear);
    return (p.dateCertainty === "firm" && !p.birthEst && !p.deathEst ? "" : "about ") + n + " years";
  }
  function eventDateText(ev) {
    const c = ev.dateCertainty === "firm" || ev.dateCertainty === "textual" ? "" : "c. ";
    if (ev.endYear != null && ev.endYear !== ev.year) return c + fmtSpan(ev.year, ev.endYear);
    return c + fmt(ev.year);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  // ── Data index ──────────────────────────────────────────────────────────
  const byId = {}, eventById = {}, bookById = {};
  BT.people.forEach((p) => { byId[p.id] = p; });
  BT.events.forEach((ev) => {
    eventById[ev.id] = ev;
    ev._era = EVENT_ERA[ev.id] || eraOfYear(ev.year);
  });
  function isWorld(ev) { return ev.category === "world-empire" || ev.category === "world-event"; }

  function bookSpan(b) {
    let from = b.coversFrom, to = b.coversTo != null ? b.coversTo : b.coversFrom, written = false;
    if (from == null || to - from < 2) {
      from = b.writtenFrom != null ? b.writtenFrom : from;
      to = b.writtenTo != null ? b.writtenTo : from;
      written = true;
    }
    return { from, to: Math.max(to, from + 1), written };
  }
  (BT.books || []).forEach((b) => {
    bookById[b.id] = b;
    b._span = bookSpan(b);
    b._era = eraOfYear(b._span.from);
  });

  // Search haystacks, built once
  BT.people.forEach((p) => {
    p._hay = [p.name, p.alsoKnownAs, p.tribe, p.place, p.role, p.meaning, p.book,
      (CATS[p.category] || {}).label, (p.tags || []).join(" "), p.description].join(" ").toLowerCase();
  });
  BT.events.forEach((ev) => {
    ev._hay = [ev.name, ev.location, (ev.tags || []).join(" "), ev.description].join(" ").toLowerCase();
  });
  (BT.books || []).forEach((b) => {
    b._hay = [b.name, b.author, SECTION_LABELS[b.section], b.description].join(" ").toLowerCase();
  });

  // ── State ───────────────────────────────────────────────────────────────
  const state = {
    search: "", view: "chart",
    hiddenEras: new Set(), hiddenCats: new Set(),
    showEvents: true, showWorld: true, showBooks: true, showEst: true,
    showOT: true, showNT: true
  };
  let selected = null;   // { kind, id }

  function matchPerson(p) {
    if (state.hiddenCats.has(p.category)) return false;
    if (!state.showOT && p.testament === "OT") return false;
    if (!state.showNT && p.testament === "NT") return false;
    if (!state.showEst && p.dateCertainty === "estimated") return false;
    if (state.search && p._hay.indexOf(state.search) === -1) return false;
    return true;
  }
  function matchEvent(ev) {
    if (isWorld(ev) ? !state.showWorld : !state.showEvents) return false;
    if (!state.showOT && ev.testament === "OT") return false;
    if (!state.showNT && ev.testament === "NT") return false;
    if (state.search && ev._hay.indexOf(state.search) === -1) return false;
    return true;
  }
  function matchBook(b) {
    if (!state.showBooks) return false;
    if (!state.showOT && b.testament === "OT") return false;
    if (!state.showNT && b.testament === "NT") return false;
    if (state.search && b._hay.indexOf(state.search) === -1) return false;
    return true;
  }
  function filtersActive() {
    return state.hiddenEras.size || state.hiddenCats.size || !state.showEvents || !state.showWorld ||
      !state.showBooks || !state.showEst || !state.showOT || !state.showNT;
  }

  // ── Axis ticks ──────────────────────────────────────────────────────────
  function tickStep(span) {
    const steps = [5, 10, 20, 25, 50, 100, 200, 250, 500];
    for (const s of steps) if (span / s <= 9) return s;
    return 1000;
  }
  function ticksFor(d0, d1) {
    const step = tickStep(d1 - d0), out = [];
    for (let y = Math.ceil(d0 / step) * step; y <= d1; y += step) {
      const yy = y === 0 ? 1 : y;
      if ((yy - d0) / (d1 - d0) > 0.985) continue;
      out.push(yy);
    }
    return out;
  }

  // ── Chart building ──────────────────────────────────────────────────────
  function pct(v) { return (Math.round(v * 1000) / 10) + "%"; }

  function buildRow(kind, id, cls, name, sub, mark) {
    const row = el("div", "row " + cls);
    row.dataset.kind = kind;
    row.dataset.id = id;
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    const label = el("div", "row-label");
    label.appendChild(el("span", "row-name", name));
    if (sub) label.appendChild(el("span", "row-sub", sub));
    const track = el("div", "row-track");
    track.appendChild(mark);
    row.appendChild(label);
    row.appendChild(track);
    return row;
  }

  function buildChart(era, people, events, books) {
    // Domain: the era itself, widened to hold every life shown in it.
    let d0 = era.from, d1 = era.to;
    people.forEach((p) => { d0 = Math.min(d0, p.birthYear); d1 = Math.max(d1, p.deathYear); });
    events.forEach((ev) => { if (!isWorld(ev)) { d0 = Math.min(d0, ev.year); } });
    const pad = (d1 - d0) * 0.015;
    d0 -= pad; d1 += pad;
    const span = d1 - d0;
    const X = (y) => Math.min(1, Math.max(0, (y - d0) / span));

    const chart = el("div", "chart");
    chart.setAttribute("role", "group");
    chart.setAttribute("aria-label", "Lifespans in " + era.title);

    // Axis (sticky)
    const axis = el("div", "chart-axis");
    axis.appendChild(el("div", "chart-axis-label", "Year"));
    const axisTrack = el("div", "chart-axis-track");
    const ticks = ticksFor(d0, d1);
    ticks.forEach((y) => {
      const t = el("span", "tick", fmt(y));
      t.style.left = pct(X(y));
      axisTrack.appendChild(t);
    });
    axis.appendChild(axisTrack);
    chart.appendChild(axis);

    const body = el("div", "chart-body");

    // Background layer: era band, gridlines, event hairlines
    const grid = el("div", "chart-grid");
    grid.setAttribute("aria-hidden", "true");
    const band = el("div", "era-band");
    band.style.left = pct(X(era.from));
    band.style.width = pct(X(era.to) - X(era.from));
    grid.appendChild(band);
    ticks.forEach((y) => {
      const g = el("div", "gridline");
      g.style.left = pct(X(y));
      grid.appendChild(g);
    });
    events.forEach((ev) => {
      if (isWorld(ev) || (ev.endYear != null && ev.endYear !== ev.year)) return;
      const g = el("div", "eventline");
      g.dataset.event = ev.id;
      g.style.left = pct(X(ev.year));
      grid.appendChild(g);
    });
    body.appendChild(grid);

    function addGroup(title, rows, cls) {
      if (!rows.length) return;
      const g = el("div", "group " + (cls || ""));
      const h = el("h3", "group-title");
      h.appendChild(el("span", null, title));
      h.appendChild(el("span", "group-count", String(rows.length)));
      g.appendChild(h);
      rows.forEach((r) => g.appendChild(r));
      body.appendChild(g);
    }

    function eventRow(ev) {
      const isSpan = ev.endYear != null && ev.endYear !== ev.year;
      let mark;
      if (isSpan) {
        mark = el("div", "span-mark");
        const a = X(ev.year), b = X(ev.endYear);
        mark.style.left = pct(a);
        mark.style.width = pct(Math.max(b - a, 0.004));
        if (ev.endYear > d1) mark.classList.add("open-end");
        if (ev.year < d0) mark.classList.add("open-start");
      } else {
        mark = el("div", "point-mark");
        mark.style.left = pct(X(ev.year));
      }
      return buildRow("event", ev.id, "row--event" + (isWorld(ev) ? " row--world" : ""),
        ev.name, eventDateText(ev), mark);
    }

    // 1. Biblical events
    addGroup("Events", events.filter((ev) => !isWorld(ev)).sort((a, b) => a.year - b.year).map(eventRow), "group--events");

    // 2. People, grouped by role
    groupsFor(era.id).forEach((g) => {
      const list = people.filter((p) => g.cats.indexOf(p.category) !== -1)
        .sort((a, b) => (a.reignStart != null && b.reignStart != null && g.id !== "foreign")
          ? a.reignStart - b.reignStart || a.birthYear - b.birthYear
          : a.birthYear - b.birthYear);
      addGroup(g.title, list.map((p) => {
        const bar = el("div", "bar cert-" + p.dateCertainty);
        const a = X(p.birthYear), b = X(p.deathYear);
        bar.style.left = pct(a);
        bar.style.width = pct(b - a);
        if (p.birthEst) bar.classList.add("est-start");
        if (p.deathEst) bar.classList.add("est-end");
        if (p.reignStart != null && p.reignEnd != null) {
          bar.classList.add("has-reign");
          const r = el("div", "reign");
          const w = (b - a) || 1;
          r.style.left = pct((X(p.reignStart) - a) / w);
          r.style.width = pct(Math.max((X(p.reignEnd) - X(p.reignStart)) / w, 0.02));
          bar.appendChild(r);
        }
        return buildRow("person", p.id, "row--person cat-" + p.category, p.name, lifeText(p), bar);
      }));
    });

    // 3. World history
    addGroup("World history", events.filter(isWorld).sort((a, b) => a.year - b.year).map(eventRow), "group--world");

    // 4. Books
    addGroup("Books of the Bible", books.slice().sort((a, b) => a.order - b.order).map((b) => {
      const s = b._span;
      const mark = el("div", "book-mark" + (s.written ? " book-mark--written" : ""));
      const a = X(s.from), z = X(s.to);
      mark.style.left = pct(a);
      mark.style.width = pct(Math.max(z - a, 0.004));
      if (s.to > d1) mark.classList.add("open-end");
      return buildRow("book", b.id, "row--book", b.name,
        (s.written ? "written " : "covers ") + "c. " + fmtSpan(s.from, s.to), mark);
    }), "group--books");

    chart.appendChild(body);
    return chart;
  }

  // ── Cards view ──────────────────────────────────────────────────────────
  function clip(s, n) { return s && s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "\u2026" : (s || ""); }

  function buildCards(era, people, events, books) {
    const wrap = el("div", "cards-wrap");

    const evs = events.slice().sort((a, b) => a.year - b.year);
    if (evs.length) {
      const list = el("ol", "event-list");
      evs.forEach((ev) => {
        const li = el("li", "event-item" + (isWorld(ev) ? " event-item--world" : ""));
        li.dataset.kind = "event"; li.dataset.id = ev.id; li.tabIndex = 0;
        li.setAttribute("role", "button");
        li.appendChild(el("span", "event-item-date", eventDateText(ev)));
        li.appendChild(el("span", "event-item-name", ev.name));
        list.appendChild(li);
      });
      wrap.appendChild(list);
    }

    if (books.length) {
      const bl = el("div", "book-chips");
      bl.appendChild(el("span", "book-chips-label", "Books"));
      books.slice().sort((a, b) => a.order - b.order).forEach((b) => {
        const c = el("button", "book-chip", b.name);
        c.type = "button"; c.dataset.kind = "book"; c.dataset.id = b.id;
        bl.appendChild(c);
      });
      wrap.appendChild(bl);
    }

    const grid = el("div", "cards");
    people.slice().sort((a, b) => a.birthYear - b.birthYear).forEach((p) => {
      const card = el("article", "card cat-" + p.category);
      card.dataset.kind = "person"; card.dataset.id = p.id; card.tabIndex = 0;
      card.setAttribute("role", "button");
      const top = el("div", "card-top");
      top.appendChild(el("span", "swatch"));
      top.appendChild(el("span", "card-cat", p.role ? p.role.split(";")[0] : CATS[p.category].label));
      card.appendChild(top);
      card.appendChild(el("h3", "card-name", p.name));
      card.appendChild(el("div", "card-dates", lifeText(p) + " \u00b7 " + ageText(p)));
      card.appendChild(el("p", "card-desc", clip(p.description, 170)));
      const meta = [];
      if (p.tribe) meta.push(p.tribe);
      if (p.place) meta.push(p.place.split(";")[0]);
      if (meta.length) card.appendChild(el("div", "card-meta", meta.join(" \u00b7 ")));
      grid.appendChild(card);
    });
    wrap.appendChild(grid);
    return wrap;
  }

  // ── Render ──────────────────────────────────────────────────────────────
  const chaptersEl = $("chapters");
  const eraNav = $("eraNav");
  const resultNote = $("resultNote");
  let spy = null;

  function render() {
    chaptersEl.innerHTML = "";
    eraNav.innerHTML = "";
    let nPeople = 0, nEvents = 0, nBooks = 0;
    const shown = [];

    ERAS.forEach((era) => {
      if (state.hiddenEras.has(era.id)) return;
      const people = BT.people.filter((p) => p.era === era.id && matchPerson(p));
      const events = BT.events.filter((ev) => ev._era === era.id && matchEvent(ev));
      const books = (BT.books || []).filter((b) => b._era === era.id && matchBook(b));
      if (!people.length && !events.length && !books.length) return;
      nPeople += people.length; nEvents += events.length; nBooks += books.length;
      shown.push(era);

      const sec = el("section", "chapter");
      sec.id = "era-" + era.id;
      sec.dataset.era = era.id;

      const head = el("header", "chapter-head");
      head.appendChild(el("div", "chapter-num", era.num));
      const ht = el("div", "chapter-titles");
      ht.appendChild(el("h2", null, era.title));
      ht.appendChild(el("p", "chapter-range", (era.id === "primeval" ? "before " + fmt(era.to) : "c. " + fmtSpan(era.from, era.to))));
      head.appendChild(ht);
      const counts = [];
      if (people.length) counts.push(people.length + (people.length === 1 ? " person" : " people"));
      if (events.length) counts.push(events.length + (events.length === 1 ? " event" : " events"));
      if (books.length) counts.push(books.length + (books.length === 1 ? " book" : " books"));
      head.appendChild(el("p", "chapter-count", counts.join(" \u00b7 ")));
      sec.appendChild(head);
      sec.appendChild(el("p", "chapter-blurb", era.blurb));

      sec.appendChild(state.view === "chart"
        ? buildChart(era, people, events, books)
        : buildCards(era, people, events, books));
      chaptersEl.appendChild(sec);

      const a = el("a", "era-link", era.nav);
      a.href = "#era-" + era.id;
      a.dataset.era = era.id;
      eraNav.appendChild(a);
    });

    if (!shown.length) {
      const empty = el("div", "empty");
      empty.appendChild(el("h2", null, "Nothing matches"));
      empty.appendChild(el("p", null, state.search
        ? "No person, event or book matches \u201c" + state.search + "\u201d with the current filters."
        : "Every era or role is switched off. Turn some back on in Filters."));
      const b = el("button", "btn", "Clear search and filters");
      b.type = "button";
      b.addEventListener("click", resetAll);
      empty.appendChild(b);
      chaptersEl.appendChild(empty);
    }

    if (state.search || filtersActive()) {
      resultNote.hidden = false;
      resultNote.textContent = "Showing " + nPeople + " people, " + nEvents + " events and " + nBooks + " books" +
        (state.search ? " matching \u201c" + state.search + "\u201d" : " with filters applied") + ".";
    } else {
      resultNote.hidden = true;
    }
    $("filterDot").hidden = !filtersActive();

    applySelection();
    setupSpy();
  }

  // ── Scroll spy for the era nav ──────────────────────────────────────────
  function setupSpy() {
    if (spy) spy.disconnect();
    if (!("IntersectionObserver" in window)) return;
    const top = topbar.offsetHeight + 8;
    spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        setActiveEra(en.target.dataset.era);
      });
    }, { rootMargin: "-" + top + "px 0px -60% 0px", threshold: 0 });
    chaptersEl.querySelectorAll(".chapter").forEach((c) => spy.observe(c));
  }
  function setActiveEra(id) {
    eraNav.querySelectorAll(".era-link").forEach((a) => {
      const on = a.dataset.era === id;
      a.classList.toggle("active", on);
      if (on) {
        const target = a.offsetLeft - (eraNav.clientWidth - a.offsetWidth) / 2;
        eraNav.scrollTo({ left: target, behavior: "smooth" });
      }
    });
    $("currentEra").textContent = id ? eraById[id].title : "Adam to the Apostles";
  }

  // ── Selection ───────────────────────────────────────────────────────────
  function applySelection() {
    document.querySelectorAll(".is-selected, .is-related").forEach((n) => {
      n.classList.remove("is-selected", "is-related");
    });
    if (!selected) return;
    const mark = (kind, id, cls) => {
      document.querySelectorAll('[data-kind="' + kind + '"][data-id="' + CSS.escape(id) + '"]')
        .forEach((n) => n.classList.add(cls));
    };
    mark(selected.kind, selected.id, "is-selected");
    if (selected.kind === "person") {
      const p = byId[selected.id];
      [].concat(p.parents || [], p.spouses || [], p.children || []).forEach((id) => mark("person", id, "is-related"));
    } else if (selected.kind === "event") {
      (eventById[selected.id].participants || []).forEach((id) => mark("person", id, "is-related"));
      document.querySelectorAll('.eventline[data-event="' + CSS.escape(selected.id) + '"]')
        .forEach((n) => n.classList.add("is-selected"));
    }
  }

  function select(kind, id, opts) {
    const item = kind === "person" ? byId[id] : kind === "event" ? eventById[id] : bookById[id];
    if (!item) return;
    selected = { kind, id };
    applySelection();
    openDetail(kind === "person" ? personHTML(item) : kind === "event" ? eventHTML(item) : bookHTML(item));
    try { history.replaceState(null, "", "#" + kind + "/" + id); } catch (e) {}
    if (opts && opts.scroll) scrollToItem(kind, id);
  }
  function scrollToItem(kind, id) {
    const n = document.querySelector('#chapters [data-kind="' + kind + '"][data-id="' + CSS.escape(id) + '"]');
    if (!n) return;
    const r = n.getBoundingClientRect();
    const y = window.scrollY + r.top - topbar.offsetHeight - Math.min(180, window.innerHeight * 0.25);
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  // Click / keyboard on any [data-kind] element
  function activateFrom(target, opts) {
    const n = target.closest("[data-kind]");
    if (!n) return false;
    select(n.dataset.kind, n.dataset.id, opts);
    return true;
  }
  chaptersEl.addEventListener("click", (e) => { activateFrom(e.target); });
  chaptersEl.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-kind]")) {
      e.preventDefault();
      activateFrom(e.target);
    }
  });

  // ── Tooltip ─────────────────────────────────────────────────────────────
  const tip = $("tooltip");
  const canHover = window.matchMedia("(hover: hover)").matches;
  function tipHTML(kind, id) {
    if (kind === "person") {
      const p = byId[id];
      return '<strong>' + esc(p.name) + '</strong>' +
        '<span>' + esc(lifeText(p)) + ' \u00b7 ' + esc(ageText(p)) + '</span>' +
        (p.reignStart != null ? '<span>Reigned ' + esc(fmtSpan(p.reignStart, p.reignEnd)) + '</span>' : '') +
        '<span class="tip-muted">' + esc(p.role || CATS[p.category].label) + (p.tribe ? ' \u00b7 ' + esc(p.tribe) : '') + '</span>';
    }
    if (kind === "event") {
      const ev = eventById[id];
      return '<strong>' + esc(ev.name) + '</strong><span>' + esc(eventDateText(ev)) + '</span>' +
        (ev.location ? '<span class="tip-muted">' + esc(ev.location) + '</span>' : '');
    }
    const b = bookById[id];
    return '<strong>' + esc(b.name) + '</strong><span>' + esc(SECTION_LABELS[b.section] || "") + ' \u00b7 ' + b.chapters + ' chapters</span>';
  }
  if (canHover) {
    chaptersEl.addEventListener("mousemove", (e) => {
      const row = e.target.closest(".row");
      if (!row) { tip.hidden = true; return; }
      if (tip.dataset.for !== row.dataset.kind + row.dataset.id) {
        tip.innerHTML = tipHTML(row.dataset.kind, row.dataset.id);
        tip.dataset.for = row.dataset.kind + row.dataset.id;
      }
      tip.hidden = false;
      const w = tip.offsetWidth, h = tip.offsetHeight;
      let x = e.clientX + 14, y = e.clientY + 16;
      if (x + w > window.innerWidth - 8) x = e.clientX - w - 14;
      if (y + h > window.innerHeight - 8) y = e.clientY - h - 12;
      tip.style.transform = "translate(" + Math.max(8, x) + "px," + y + "px)";
    });
    chaptersEl.addEventListener("mouseleave", () => { tip.hidden = true; });
    window.addEventListener("scroll", () => { tip.hidden = true; }, { passive: true });
  }

  // ── Detail panel ────────────────────────────────────────────────────────
  const detailPanel = $("detailPanel");
  const detailContent = $("detailContent");
  const detailScrim = $("detailScrim");

  function fact(k, v) {
    return v ? '<div class="fact"><dt>' + esc(k) + '</dt><dd>' + v + '</dd></div>' : "";
  }
  function personChip(id) {
    const p = byId[id];
    if (!p) return "";
    return '<button type="button" class="rel cat-' + p.category + '" data-kind="person" data-id="' + esc(id) + '">' +
      '<span class="swatch"></span>' + esc(p.name) + '</button>';
  }
  function chipRow(label, ids) {
    ids = (ids || []).filter((id) => byId[id]);
    if (!ids.length) return "";
    return '<div class="rel-row"><span class="rel-label">' + esc(label) + '</span><div class="rel-chips">' +
      ids.map(personChip).join("") + '</div></div>';
  }
  function section(title, inner) {
    return inner ? '<section class="d-section"><h3>' + esc(title) + '</h3>' + inner + '</section>' : "";
  }
  function refLink(r) {
    if (/^[1-3]?\s?[A-Z][a-z]+(\s[A-Z][a-z]+)*\s\d/.test(r) && !/background/.test(r)) {
      return '<a href="https://www.biblegateway.com/passage/?search=' + encodeURIComponent(r.replace(/\s-\s/g, "-")) +
        '" target="_blank" rel="noopener">' + esc(r) + '</a>';
    }
    return esc(r);
  }
  function refList(refs) {
    return refs && refs.length ? '<ul class="refs">' + refs.map((r) => '<li>' + refLink(r) + '</li>').join("") + '</ul>' : "";
  }
  function tagList(list) {
    return list && list.length ? '<div class="tags">' + list.map((t) =>
      '<button type="button" class="tag" data-search="' + esc(t.replace(/-/g, " ")) + '">' + esc(t.replace(/-/g, " ")) + '</button>').join("") + '</div>' : "";
  }

  function overlap(a, b) {
    return Math.min(a.deathYear, b.deathYear) - Math.max(a.birthYear, b.birthYear);
  }

  function personHTML(p) {
    const cat = CATS[p.category];
    const era = eraById[p.era];
    const cert = CERTAINTY[p.dateCertainty] || CERTAINTY.approximate;

    const family = new Set([].concat(p.parents || [], p.spouses || [], p.children || [], [p.id]));
    const siblings = [];
    (p.parents || []).forEach((pid) => (byId[pid].children || []).forEach((c) => {
      if (c !== p.id && siblings.indexOf(c) === -1) siblings.push(c);
    }));
    siblings.forEach((s) => family.add(s));

    // Contemporaries: longest overlap, weighted toward the same era
    const life = p.deathYear - p.birthYear;
    const contemporaries = BT.people
      .filter((q) => !family.has(q.id))
      .map((q) => ({ q, o: overlap(p, q) / Math.max(1, Math.min(life, q.deathYear - q.birthYear)) + (q.era === p.era ? 0.5 : 0) }))
      .filter((x) => overlap(p, x.q) >= Math.min(10, life / 2))
      .sort((a, b) => b.o - a.o).slice(0, 8).map((x) => x.q.id);

    const lifeEvents = BT.events
      .filter((ev) => ev.year >= p.birthYear && ev.year <= p.deathYear && !(ev.endYear && ev.endYear - ev.year > 150))
      .map((ev) => ({ ev, w: ((ev.participants || []).indexOf(p.id) !== -1 ? 0 : 2) + (isWorld(ev) ? 1 : 0) }))
      .sort((a, b) => a.w - b.w || a.ev.year - b.ev.year).slice(0, 7)
      .sort((a, b) => a.ev.year - b.ev.year);

    const book = (BT.books || []).find((b) => b.name === p.book);
    const reign = p.reignStart != null
      ? esc(fmtSpan(p.reignStart, p.reignEnd)) + (p.reignEnd - p.reignStart >= 1 ? ' <span class="muted">(' + (p.reignEnd - p.reignStart) + ' years)</span>' : ' <span class="muted">(under a year)</span>')
      : "";

    return '' +
      '<header class="d-head cat-' + p.category + '">' +
        '<div class="d-kicker"><span class="swatch"></span>' + esc(cat.label) + ' \u00b7 ' + esc(era.title) + '</div>' +
        '<h2>' + esc(p.name) + '</h2>' +
        (p.alsoKnownAs ? '<p class="d-aka">also called ' + esc(p.alsoKnownAs) + '</p>' : '') +
        (p.meaning ? '<p class="d-meaning">\u201c' + esc(p.meaning) + '\u201d</p>' : '') +
      '</header>' +
      '<dl class="facts">' +
        fact("Lived", esc(lifeText(p))) +
        fact("Age", esc(ageText(p)) + (p.textualAge ? ' <span class="muted">(as recorded)</span>' : '')) +
        fact("Reign", reign) +
        fact("Role", esc(p.role || "")) +
        fact("Tribe / people", esc(p.tribe || "")) +
        fact("Places", esc(p.place || "")) +
        fact("Main source", book
          ? '<button type="button" class="link" data-kind="book" data-id="' + esc(book.id) + '">' + esc(p.book) + '</button>'
          : esc(p.book || "")) +
      '</dl>' +
      (p.keyVerse ? '<blockquote class="verse"><p>' + esc(p.keyVerse.text) + '</p><cite>' + esc(p.keyVerse.ref) + ' \u00b7 KJV</cite></blockquote>' : '') +
      (p.description ? '<p class="d-desc">' + esc(p.description) + '</p>' : '') +
      section("Known for", p.knownFor ? '<ul class="known">' + p.knownFor.map((k) => '<li>' + esc(k) + '</li>').join("") + '</ul>' : "") +
      section("Family", chipRow("Parents", p.parents) + chipRow("Married", p.spouses) + chipRow("Siblings", siblings) + chipRow("Children", p.children)) +
      section("In their lifetime", lifeEvents.length ? '<ul class="life-events">' + lifeEvents.map((x) =>
        '<li><button type="button" class="life-event' + (isWorld(x.ev) ? ' is-world' : '') + '" data-kind="event" data-id="' + esc(x.ev.id) + '">' +
        '<span class="le-date">' + esc(fmt(x.ev.year)) + '</span><span class="le-name">' + esc(x.ev.name) + '</span>' +
        '<span class="le-age">' + (yearsBetween(p.birthYear, x.ev.year) > 0 ? 'age ' + yearsBetween(p.birthYear, x.ev.year) : '') + '</span></button></li>').join("") + '</ul>' : "") +
      section("Contemporaries", contemporaries.length ? '<div class="rel-chips">' + contemporaries.map(personChip).join("") + '</div>' : "") +
      section("How we date this",
        '<p class="cert cert-' + p.dateCertainty + '"><span class="cert-badge">' + esc(cert.label) + '</span> ' + esc(cert.text) + '</p>' +
        (p.dateNote ? '<p class="d-note">' + esc(p.dateNote) + '</p>' : '')) +
      section("Read the story", refList(p.references)) +
      section("Topics", tagList(p.tags));
  }

  function eventHTML(ev) {
    const era = eraById[ev._era];
    const during = BT.people.filter((p) => (ev.participants || []).indexOf(p.id) !== -1).map((p) => p.id);
    return '' +
      '<header class="d-head d-head--event' + (isWorld(ev) ? ' is-world' : '') + '">' +
        '<div class="d-kicker"><span class="swatch swatch--event"></span>' +
          esc(isWorld(ev) ? "World history" : "Event") + ' \u00b7 ' + esc(era.title) + '</div>' +
        '<h2>' + esc(ev.name) + '</h2>' +
      '</header>' +
      '<dl class="facts">' +
        fact("Date", esc(eventDateText(ev))) +
        fact("Place", esc(ev.location || "")) +
        fact("Kind", esc((ev.category || "event").replace(/-/g, " "))) +
      '</dl>' +
      (ev.description ? '<p class="d-desc">' + esc(ev.description) + '</p>' : '') +
      section("People involved", during.length ? '<div class="rel-chips">' + during.map(personChip).join("") + '</div>' : "") +
      section("Read the story", refList(ev.references)) +
      section("Topics", tagList(ev.tags));
  }

  function bookHTML(b) {
    const people = BT.people.filter((p) => p.book === b.name).sort((a, c) => a.birthYear - c.birthYear).slice(0, 24).map((p) => p.id);
    return '' +
      '<header class="d-head d-head--book">' +
        '<div class="d-kicker"><span class="swatch swatch--book"></span>' +
          esc(SECTION_LABELS[b.section] || b.section) + ' \u00b7 ' + (b.testament === "OT" ? "Old Testament" : "New Testament") + '</div>' +
        '<h2>' + esc(b.name) + '</h2>' +
        '<p class="d-aka">Book ' + b.order + ' of 66 \u00b7 ' + b.chapters + (b.chapters === 1 ? ' chapter' : ' chapters') + '</p>' +
      '</header>' +
      '<dl class="facts">' +
        fact("Covers", b.coversFrom != null && b.coversTo != null && b.coversTo - b.coversFrom >= 2 ? esc("c. " + fmtSpan(b.coversFrom, b.coversTo)) : "") +
        fact("Written", b.writtenFrom != null ? esc("c. " + (b.writtenTo != null && b.writtenTo !== b.writtenFrom ? fmtSpan(b.writtenFrom, b.writtenTo) : fmt(b.writtenFrom))) : "") +
        fact("Author", esc(b.author || "")) +
      '</dl>' +
      (b.description ? '<p class="d-desc">' + esc(b.description) + '</p>' : '') +
      section("People whose story is told here", people.length ? '<div class="rel-chips">' + people.map(personChip).join("") + '</div>' : "") +
      section("Read it", '<ul class="refs"><li><a href="https://www.biblegateway.com/passage/?search=' + encodeURIComponent(b.name + " 1") +
        '" target="_blank" rel="noopener">' + esc(b.name) + ' 1</a></li></ul>');
  }

  function openDetail(html) {
    detailContent.innerHTML = html;
    detailContent.scrollTop = 0;
    detailPanel.scrollTop = 0;
    detailPanel.classList.add("open");
    detailPanel.setAttribute("aria-hidden", "false");
    detailScrim.classList.add("open");
    document.body.classList.add("detail-open");
  }
  function closeDetail() {
    detailPanel.classList.remove("open");
    detailPanel.setAttribute("aria-hidden", "true");
    detailScrim.classList.remove("open");
    document.body.classList.remove("detail-open");
    selected = null;
    applySelection();
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
  }
  detailContent.addEventListener("click", (e) => {
    const tag = e.target.closest("[data-search]");
    if (tag) {
      searchInput.value = tag.dataset.search;
      setSearch(tag.dataset.search);
      if (window.innerWidth < 900) closeDetail();
      return;
    }
    activateFrom(e.target, { scroll: true });
  });
  $("closeDetail").addEventListener("click", closeDetail);
  detailScrim.addEventListener("click", closeDetail);

  // ── Filter drawer ───────────────────────────────────────────────────────
  const filterDrawer = $("filterDrawer");
  const drawerScrim = $("drawerScrim");
  const menuToggle = $("menuToggle");
  function setDrawer(open) {
    filterDrawer.classList.toggle("open", open);
    filterDrawer.setAttribute("aria-hidden", String(!open));
    drawerScrim.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }
  menuToggle.addEventListener("click", () => setDrawer(!filterDrawer.classList.contains("open")));
  $("closeDrawer").addEventListener("click", () => setDrawer(false));
  drawerScrim.addEventListener("click", () => setDrawer(false));

  function buildChips(container, items, hiddenSet) {
    container.innerHTML = "";
    items.forEach((it) => {
      const chip = el("button", "chip active" + (it.cls ? " " + it.cls : ""));
      chip.type = "button";
      chip.setAttribute("aria-pressed", "true");
      if (it.swatch) chip.appendChild(el("span", "swatch"));
      chip.appendChild(document.createTextNode(it.label));
      chip.addEventListener("click", () => {
        const on = hiddenSet.has(it.value);
        if (on) hiddenSet.delete(it.value); else hiddenSet.add(it.value);
        chip.classList.toggle("active", on);
        chip.setAttribute("aria-pressed", String(on));
        render();
      });
      container.appendChild(chip);
    });
  }
  function buildFilterChips() {
    buildChips($("categoryFilters"), CAT_ORDER.map((c) => ({ value: c, label: CATS[c].plural, cls: "cat-" + c, swatch: true })), state.hiddenCats);
    buildChips($("eraFilters"), ERAS.map((e) => ({ value: e.id, label: e.nav })), state.hiddenEras);
  }
  buildFilterChips();

  const TOGGLES = { toggleEvents: "showEvents", toggleWorld: "showWorld", toggleBooks: "showBooks",
    toggleEst: "showEst", toggleOT: "showOT", toggleNT: "showNT" };
  Object.keys(TOGGLES).forEach((id) => {
    $(id).addEventListener("change", (e) => { state[TOGGLES[id]] = e.target.checked; render(); });
  });

  function resetAll() {
    state.search = ""; searchInput.value = "";
    state.hiddenEras.clear(); state.hiddenCats.clear();
    Object.keys(TOGGLES).forEach((id) => { state[TOGGLES[id]] = true; $(id).checked = true; });
    buildFilterChips();
    render();
  }
  $("resetFilters").addEventListener("click", resetAll);

  // ── Search ──────────────────────────────────────────────────────────────
  const searchInput = $("search");
  let searchTimer;
  function setSearch(q) {
    state.search = q.trim().toLowerCase();
    render();
    if (state.search) {
      const first = chaptersEl.querySelector(".chapter");
      if (first) window.scrollTo({ top: Math.max(0, resultNote.offsetTop - topbar.offsetHeight - 12) });
    }
  }
  searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => setSearch(searchInput.value), 160);
  });

  // ── View toggle ─────────────────────────────────────────────────────────
  const viewToggle = $("viewToggle");
  function setView(v, keepScroll) {
    const anchor = keepScroll ? currentChapter() : null;
    state.view = v;
    viewToggle.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
    try { localStorage.setItem("bt-view", v); } catch (e) {}
    render();
    if (anchor) {
      const n = $("era-" + anchor);
      if (n) window.scrollTo({ top: n.offsetTop - topbar.offsetHeight - 8 });
    }
  }
  function currentChapter() {
    const a = eraNav.querySelector(".era-link.active");
    return a && window.scrollY > 300 ? a.dataset.era : null;
  }
  viewToggle.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-view]");
    if (b && b.dataset.view !== state.view) setView(b.dataset.view, true);
  });

  // ── Era nav: smooth scroll with topbar offset ───────────────────────────
  eraNav.addEventListener("click", (e) => {
    const a = e.target.closest(".era-link");
    if (!a) return;
    e.preventDefault();
    const n = $("era-" + a.dataset.era);
    if (n) window.scrollTo({ top: n.offsetTop - topbar.offsetHeight - 8, behavior: "smooth" });
  });
  $("brandLink").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ── Theme ───────────────────────────────────────────────────────────────
  const themeChips = $("themeChips");
  function applyTheme(t) {
    if (t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("bt-theme", t); } catch (e) {}
    themeChips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.themeValue === t));
  }
  function effectiveTheme() {
    return document.documentElement.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  $("themeToggle").addEventListener("click", () => applyTheme(effectiveTheme() === "dark" ? "light" : "dark"));
  themeChips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-theme-value]");
    if (b) applyTheme(b.dataset.themeValue);
  });
  let savedTheme = "auto";
  try { savedTheme = localStorage.getItem("bt-theme") || "auto"; } catch (e) {}
  applyTheme(savedTheme);

  // ── Keyboard ────────────────────────────────────────────────────────────
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (filterDrawer.classList.contains("open")) setDrawer(false);
      else if (detailPanel.classList.contains("open")) closeDetail();
      else if (document.activeElement === searchInput) searchInput.blur();
    } else if (e.key === "/" && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // ── Scroll-driven chrome ────────────────────────────────────────────────
  const topbar = $("topbar");
  const scrollProgress = $("scrollProgress");
  const scrollTopBtn = $("scrollTopBtn");
  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    topbar.classList.toggle("scrolled", window.scrollY > 8);
    scrollTopBtn.classList.toggle("show", window.scrollY > 900);
    if (window.scrollY < 200) setActiveEra(null);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  function syncTopbarHeight() {
    document.documentElement.style.setProperty("--topbar-h", topbar.offsetHeight + "px");
  }
  if ("ResizeObserver" in window) new ResizeObserver(syncTopbarHeight).observe(topbar);
  window.addEventListener("resize", syncTopbarHeight);

  // ── Hero: stats and legend ──────────────────────────────────────────────
  function buildHero() {
    const stats = [
      [BT.people.length, "people"],
      [BT.events.length, "events"],
      [(BT.books || []).length, "books"],
      ["4,100", "years"]
    ];
    $("stats").innerHTML = stats.map((s) => '<div><dt>' + esc(s[1]) + '</dt><dd>' + esc(s[0]) + '</dd></div>').join("");

    const cats = [["patriarch", "Patriarchs and matriarchs"], ["judge", "Judges"], ["king-judah", "Kings of Judah"],
      ["king-israel", "Kings of Israel"], ["prophet", "Prophets"], ["priest", "Priests"], ["apostle", "Jesus and the apostles"],
      ["queen", "Queens"], ["foreign-king", "Foreign rulers and others"]];
    $("legend").innerHTML =
      '<div class="legend-block"><h2>Who</h2><ul class="legend-list">' +
        cats.map((c) => '<li class="cat-' + c[0] + '"><span class="swatch"></span>' + esc(c[1]) + '</li>').join("") +
      '</ul></div>' +
      '<div class="legend-block"><h2>How to read a bar</h2><ul class="legend-list legend-marks">' +
        '<li><span class="lg lg-life"></span>Lifetime</li>' +
        '<li><span class="lg lg-reign"></span>Years on the throne</li>' +
        '<li><span class="lg lg-est"></span>Faded end: best-guess year</li>' +
        '<li><span class="lg lg-text"></span>Hatched: ages from Genesis</li>' +
        '<li><span class="lg lg-event"></span>Event</li>' +
        '<li><span class="lg lg-book"></span>Book of the Bible</li>' +
      '</ul></div>';
  }

  // ── Boot ────────────────────────────────────────────────────────────────
  function boot() {
    let v = null;
    try { v = localStorage.getItem("bt-view"); } catch (e) {}
    state.view = v === "chart" || v === "cards" ? v : "chart";
    viewToggle.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    buildHero();
    syncTopbarHeight();
    render();
    onScroll();

    const m = /^#(person|event|book)\/(.+)$/.exec(location.hash);
    if (m) {
      const id = decodeURIComponent(m[2]);
      select(m[1], id);
      requestAnimationFrame(() => {
        const n = document.querySelector('#chapters [data-kind="' + m[1] + '"][data-id="' + CSS.escape(id) + '"]');
        if (n) window.scrollTo({ top: Math.max(0, window.scrollY + n.getBoundingClientRect().top - topbar.offsetHeight - 160) });
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
