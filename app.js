/* Surprise Decor Studio — copy-5 v2 "app": Home · Ideas · Packages · Book
   Uses PACKAGES, GALLERY, AREAS, ADDONS, REELS, SEASONS from data.js.
   Links: #home  #ideas  #ideas/<photo>  #packages  #package/<slug>  #book  #book/<slug>  #reel/<id> */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const T = (k, fb) => (window.I18N ? window.I18N.t(k, fb) : fb);
  const lang = () => (window.I18N ? window.I18N.lang : "en");
  const refresh = (el) => window.I18N && window.I18N.refresh(el);
  const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (s) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const thumb = (src) => src.replace("images/", "images/thumbs/");
  const photoId = (src) => src.split("/").pop().replace(/\.\w+$/, "");
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const track = (name, params) => { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); if (window.gtag) window.gtag("event", name, params || {}); } catch (e) { /* optional */ } };
  const buzz = () => { try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) { /* not supported */ } };
  const BASE_URL = location.href.split("#")[0];
  const GENERAL = "Hi Surprise Decor Studio! I'd like to book a decoration. Please share details.";

  PACKAGES.forEach((p) => { p.slug = slug(p.name); });
  const bySlug = (s) => PACKAGES.find((p) => p.slug === s);
  const photoFor = (p) => p.image || (GALLERY.find((g) => g.cat === p.category) || {}).src || "images/birthday-126.webp";
  const priceHTML = (p) => (p.price ? `<small>Starting from</small> ${rupees(p.price)}` : T("On request", "On request"));
  const minIn = (cat) => { const ps = PACKAGES.filter((p) => p.category === cat && p.price).map((p) => p.price); return ps.length ? Math.min(...ps) : null; };

  const OCC = [
    { id: "all", name: "Everything", icon: "✨", cover: "images/birthday-055.webp" },
    { id: "birthday", name: "Birthday", icon: "🎂", cover: "images/birthday-066.webp" },
    { id: "anniversary", name: "Anniversary", icon: "💞", cover: "images/anniversary-019.webp" },
    { id: "couples", name: "Bride & room", icon: "💍", cover: "images/couples-103.webp" },
    { id: "baby", name: "Baby", icon: "👶", cover: "images/baby-106.webp" },
    { id: "haldi", name: "Haldi & mehndi", icon: "💛", cover: "images/haldi-010.webp" },
    { id: "pooja", name: "Festivals", icon: "🪔", cover: "images/pooja-213.webp" },
  ];
  /* One page per occasion (laptop menu, event tiles, shared links) */
  const EVENTS = [
    { id: "birthday", name: "Birthday", icon: "🎂", cover: "images/birthday-066.webp", line: "Balloons, neon names, kids themes and milestone birthdays", col: "#ff3d8b", dark: "#b3205f" },
    { id: "anniversary", name: "Anniversary", icon: "💞", cover: "images/anniversary-019.webp", line: "Balloon rings, hearts and couple name boards", col: "#d7263d", dark: "#9c1a2c" },
    { id: "couples", name: "Proposal & room", icon: "💍", cover: "images/couples-103.webp", line: "Marry-me setups, romantic rooms and bride-to-be nights", col: "#b8336a", dark: "#8a2650" },
    { id: "baby", name: "Baby shower & naming", icon: "👶", cover: "images/baby-106.webp", line: "Baby shower, welcome home and naming ceremony", col: "#2f8fe0", dark: "#1d5f99" },
    { id: "haldi", name: "Haldi & mehndi", icon: "💛", cover: "images/haldi-010.webp", line: "Marigold backdrops, umbrellas, seating and swings", col: "#c98a00", dark: "#835a00" },
    { id: "pooja", name: "Navratri & Ganpati", icon: "🪔", cover: "images/pooja-213.webp", line: "Mata ki chowki, mandap and floral darbar", col: "#e8590c", dark: "#a33c06" },
    { id: "custom", name: "Office & corporate", icon: "🏢", cover: "images/birthday-126.webp", line: "Your company name and colours, at your office or banquet", col: "#10343b", dark: "#10343b" },
  ];
  const isDesk = () => window.matchMedia("(min-width: 1024px)").matches;
  const pcount = (n) => (n === 1 && lang() === "en" ? "1 package" : T("pkg.count", "{n} packages").replace("{n}", n));
  const catName = (c) => (OCC.find((o) => o.id === c) || OCC[0]).name;

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Share ---------- */
  async function share(title, url) {
    const text = `${title} – Surprise Decor Studio, Ahmedabad`;
    try {
      if (navigator.share) { await navigator.share({ title: text, url }); return; }
      if (navigator.clipboard) { await navigator.clipboard.writeText(url); toast(T("share.copied", "Link copied")); return; }
    } catch (err) { if (err && err.name === "AbortError") return; }
    window.open(wa(text + " " + url), "_blank", "noopener");
  }

  /* ---------- Saved looks + recently viewed ---------- */
  let saved = store.get("sds5-saved", []).filter((s) => GALLERY.some((g) => g.src === s));
  const isSaved = (src) => saved.includes(src);
  function toggleSave(src) {
    saved = isSaved(src) ? saved.filter((s) => s !== src) : saved.concat(src);
    store.set("sds5-saved", saved);
    if (isSaved(src)) buzz();
    toast(isSaved(src) ? T("save.added", "Saved — it will go with your booking") : T("save.removed", "Removed from saved looks"));
    $$(`.save[data-src="${src}"]`).forEach((b) => { b.setAttribute("aria-pressed", String(isSaved(src))); b.querySelector("span").textContent = isSaved(src) ? "♥" : "♡"; });
    drawSaved(); drawSummary();
    track(isSaved(src) ? "look_save" : "look_unsave", { id: photoId(src) });
  }
  let recent = store.get("sds5-recent", []).filter((s) => bySlug(s));
  function addRecent(s) { recent = [s].concat(recent.filter((x) => x !== s)).slice(0, 6); store.set("sds5-recent", recent); drawRecent(); }

  /* ---------- Tabs + routing ---------- */
  const TABS = ["home", "event", "ideas", "packages", "book"];
  let current = "";
  function show(tab) {
    if (!TABS.includes(tab)) tab = "home";
    if (tab === current) return;
    TABS.forEach((t) => { $("#tab-" + t).hidden = t !== tab; });
    $$(".tabbar a, .top-nav a").forEach((a) => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.body.dataset.tab = tab;
    if (tab !== "event") document.title = "Surprise Decor Studio | Decoration ideas & booking, Ahmedabad";
    current = tab;
    window.scrollTo(0, 0);
    if (tab === "ideas") ensureFeed();
    track("tab_view", { tab });
  }
  function route() {
    const [base, arg] = (location.hash || "#home").slice(1).split("/");
    if (base === "package" || base === "reel") {
      if (!current) show(base === "package" ? "packages" : "home");
      if (base === "package") openPackage(arg); else openReel(arg);
      return;
    }
    if (!sheet.hidden) hideSheet();
    $("#occMenuWrap").open = false;
    if (base === "event") { if (!renderEvent(arg)) { history.replaceState(null, "", "#home"); return route(); } current = ""; }
    show(base);
    if (base === "packages" && arg && PCATS.some((c) => c[0] === arg)) { pcat = arg; syncPkgChips(); drawPackages(); }
    if (base === "ideas" && arg) focusPhoto(arg);
    if (base === "book" && arg) { const p = bySlug(arg); if (p) { $("#pkgSelect").value = p.name; saveDraft(); drawSummary(); } }
  }
  window.addEventListener("hashchange", route);
  const go = (hash) => { if (location.hash === hash) route(); else location.hash = hash; };

  /* ---------- Season banner (dates from data.js) ---------- */
  const SEASON_TEXT = {
    "season.xmas": "🎄 Christmas & New Year surprise setups",
    "season.valentine": "💝 Valentine's room & proposal surprises",
  };
  (function season() {
    const d = new Date(); const md = (d.getMonth() + 1) * 100 + d.getDate();
    const on = SEASONS.find((s) => {
      const a = s.from[0] * 100 + s.from[1], b = s.to[0] * 100 + s.to[1];
      return a <= b ? md >= a && md <= b : md >= a || md <= b;
    });
    if (!on || !SEASON_TEXT[on.key]) return;
    const el = $("#season");
    el.innerHTML = `<span>${SEASON_TEXT[on.key]}</span> <a href="#book">Book your date early</a>`;
    el.hidden = false;
  })();

  /* ---------- Home ---------- */
  $("#stories").innerHTML = OCC.map((o) => `<li><a href="#ideas" class="story" data-cat="${o.id}">
      <span class="ring"><img src="${thumb(o.cover)}" alt="" width="64" height="64" loading="lazy" /></span>
      <span class="story-name">${esc(o.name)}</span></a></li>`).join("");
  $("#stories").addEventListener("click", (e) => { const a = e.target.closest(".story"); if (a) { feedCat = a.dataset.cat; feedBuilt = false; } });
  const evMeta = (cat) => { const n = PACKAGES.filter((p) => p.category === cat).length, f = minIn(cat); return `<span class="ev-count">${pcount(n)}</span>` + (f ? ` · ${T("from", "from")} ${rupees(f)}` : ` · ${T("Price on request", "Price on request")}`); };
  function drawTiles() {
    $("#occTiles").innerHTML = EVENTS.map((e) => `<li style="--occ: ${e.col}; --occ-dark: ${e.dark}"><a class="occ-tile" href="#event/${e.id}">
        <img src="${thumb(e.cover)}" alt="" loading="lazy" width="440" height="550" />
        <span class="occ-info"><span class="occ-name">${e.icon} ${esc(e.name)}</span><span class="occ-line">${esc(e.line)}</span><span class="occ-meta">${evMeta(e.id)}</span></span></a></li>`).join("");
    $("#occMenu").innerHTML = EVENTS.map((e) => `<li><a href="#event/${e.id}" style="--occ: ${e.col}"><span aria-hidden="true">${e.icon}</span> ${esc(e.name)}</a></li>`).join("");
    refresh($("#occTiles")); refresh($("#occMenu"));
  }
  function renderEvent(cat) {
    const e = EVENTS.find((x) => x.id === cat);
    if (!e) return false;
    const pk = PACKAGES.filter((p) => p.category === cat);
    const photos = GALLERY.filter((g) => g.cat === cat);
    const pics = [e.cover].concat(photos.map((g) => g.src).filter((s) => s !== e.cover)).slice(0, 3);
    const ask = `Hi Surprise Decor Studio! I'm planning a ${e.name} decoration. Please share ideas and prices.`;
    $("#eventBody").innerHTML = `
      <nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(e.name)}</span></nav>
      <div class="ev-banner" style="--occ: ${e.col}; --occ-dark: ${e.dark}">
        <div class="ev-text">
          <p class="ev-icon" aria-hidden="true">${e.icon}</p>
          <h1 id="evH">${esc(e.name)}</h1>
          <p class="ev-line">${esc(e.line)}</p>
          <p class="ev-meta">${evMeta(cat)}</p>
          <div class="ev-btns">
            <button type="button" class="btn btn-ink" id="evToPk">See packages</button>
            <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(ask)}">Ask on WhatsApp</a>
          </div>
        </div>
        <div class="ev-pics" aria-hidden="true">${pics.map((s, i) => `<img src="${i ? thumb(s) : s}" alt="" ${i ? 'loading="lazy"' : ""} />`).join("")}</div>
      </div>
      <h2 class="ev-h" id="evPk">Packages</h2>
      <ul class="ev-cards">${pk.map((p) => `<li><a class="ev-card" href="#package/${p.slug}">
        <span class="ev-card-pic"><img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />${p.badge ? `<span class="tag">${esc(p.badge)}</span>` : ""}</span>
        <span class="ev-card-body"><span class="prow-kind">${esc(p.label)}</span><span class="prow-name">${esc(p.name)}</span>
        <span class="ev-items">${p.items.slice(0, 3).map((i) => `<span>${esc(i)}</span>`).join("")}</span>
        <span class="prow-price">${priceHTML(p)}</span><span class="ev-view">View &amp; book</span></span></a></li>`).join("")}</ul>
      ${photos.length ? `<h2 class="ev-h">Real setups by our team</h2>
      <ul class="ev-photos">${photos.slice(0, 12).map((g) => `<li><a href="#ideas/${photoId(g.src)}"><img src="${thumb(g.src)}" alt="${esc(g.title)}" loading="lazy" width="440" height="550" /></a></li>`).join("")}</ul>
      ${photos.length > 12 ? `<p class="center"><button type="button" class="btn btn-line" id="evAll">${T("See all {n} photos", "See all {n} photos").replace("{n}", photos.length)}</button></p>` : ""}` : ""}
      <h2 class="ev-h">Other occasions</h2>
      <ul class="ev-others">${EVENTS.filter((x) => x.id !== cat).map((x) => `<li style="--occ: ${x.col}"><a href="#event/${x.id}"><span aria-hidden="true">${x.icon}</span> ${esc(x.name)}</a></li>`).join("")}</ul>`;
    $("#evToPk").addEventListener("click", () => $("#evPk").scrollIntoView({ behavior: "smooth", block: "start" }));
    const all = $("#evAll"); if (all) all.addEventListener("click", () => { feedCat = cat; feedBuilt = false; go("#ideas"); });
    refresh($("#eventBody"));
    document.title = T(e.name, e.name) + " | Surprise Decor Studio Ahmedabad";
    track("event_view", { cat });
    return true;
  }
  const mini = (p) => `<li><a class="mini" href="#package/${p.slug}">
      <img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
      <span class="mini-name">${esc(p.name)}</span><span class="mini-price">${p.price ? rupees(p.price) : T("On request", "On request")}</span></a></li>`;
  $("#budgetRow").innerHTML = PACKAGES.filter((p) => p.price && p.price <= 2500).map(mini).join("");
  function drawRecent() {
    $("#recentWrap").hidden = !recent.length;
    $("#recentRow").innerHTML = recent.map((s) => mini(bySlug(s))).join("");
    refresh($("#recentRow"));
  }
  const REEL_COVERS = Object.fromEntries(REELS.map((id) => [id, `images/reels/${id}.webp`])); // covers saved from the studio's own Instagram reels
  $("#reelRow").innerHTML = REELS.map((id, i) => `<li><a class="reel" href="#reel/${id}" aria-label="Watch reel ${i + 1}">
      ${REEL_COVERS[id] ? `<img src="${REEL_COVERS[id]}" alt="" loading="lazy" width="320" height="568" />` : ""}
      <span class="reel-play" aria-hidden="true">▶</span></a></li>`).join("");
  $$("[data-wa=general]").forEach((a) => (a.href = wa(GENERAL)));
  $$("[data-wa=idea]").forEach((a) => (a.href = wa("Hi Surprise Decor Studio! I have my own decoration idea. Here are the details:")));
  $("#year").textContent = new Date().getFullYear();
  $("#areaLine").textContent = "· " + AREAS.join(", ");

  /* ---------- Ideas feed ---------- */
  const feed = $("#feed");
  let feedCat = "all", feedBuilt = false, feedItems = [], feedShown = 0;
  const BATCH = 12;
  $("#feedChips").innerHTML = OCC.map((o) => `<button type="button" class="fchip" data-cat="${o.id}">${o.icon} ${esc(o.name)}</button>`).join("");
  $("#feedChips").addEventListener("click", (e) => { const b = e.target.closest(".fchip"); if (!b) return; feedCat = b.dataset.cat; feedBuilt = false; ensureFeed(); });
  function ideaHTML(g, i) {
    const from = minIn(g.cat);
    return `<article class="idea" id="photo-${photoId(g.src)}" aria-label="${esc(g.title)}">
      <img src="${g.src}" alt="${esc(g.title)}" ${i < 2 ? "" : 'loading="lazy"'} />
      <div class="idea-shade"></div>
      <div class="idea-info">
        <span class="idea-cat">${esc(catName(g.cat))}</span>
        <h2 class="idea-title">${esc(g.title)}</h2>
        <div class="idea-btns">
          <a class="btn btn-wa btn-small" target="_blank" rel="noopener" href="${wa(`Hi Surprise Decor Studio! I liked this setup: "${g.title}". Can you do something similar? Please share the price.`)}">Book this look</a>
          ${from ? `<button type="button" class="btn btn-glass btn-small idea-pk" data-cat="${g.cat}"><span>Packages from</span> ${rupees(from)}</button>` : ""}
        </div>
      </div>
      <div class="idea-acts">
        <button type="button" class="act save" data-src="${g.src}" aria-pressed="${isSaved(g.src)}" aria-label="Save this look"><span aria-hidden="true">${isSaved(g.src) ? "♥" : "♡"}</span><small>Save</small></button>
        <button type="button" class="act share" data-id="${photoId(g.src)}" data-title="${esc(g.title)}" aria-label="Share this look"><span aria-hidden="true">↗</span><small>Share</small></button>
      </div>
    </article>`;
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); more(); } }, { root: feed, rootMargin: "200% 0px" }) : null;
  function more() {
    const next = feedItems.slice(feedShown, feedShown + BATCH);
    const old = $(".feed-end", feed); if (old) old.remove();
    feed.insertAdjacentHTML("beforeend", next.map((g, i) => ideaHTML(g, feedShown + i)).join(""));
    feedShown += next.length;
    feed.insertAdjacentHTML("beforeend", feedShown < feedItems.length
      ? `<div class="feed-end" aria-hidden="true"></div>`
      : `<div class="feed-done"><p>That's all for now.</p><a class="btn btn-wa" target="_blank" rel="noopener" href="https://www.instagram.com/surprise_decor_studio_amd/">See more on Instagram</a></div>`);
    refresh(feed);
    const end = $(".feed-end", feed);
    if (end && io) io.observe(end);
  }
  function ensureFeed() {
    $$("#feedChips .fchip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === feedCat)));
    if (!feedBuilt) {
      feedItems = GALLERY.filter((g) => feedCat === "all" || g.cat === feedCat);
      feedShown = 0; feed.innerHTML = ""; feed.scrollTop = 0;
      if (io) io.disconnect();
      more();
      if (!io) while (feedShown < feedItems.length) more();
      feedBuilt = true;
      const chip = $(`#feedChips .fchip[data-cat="${feedCat}"]`); if (chip) chip.scrollIntoView({ inline: "center", block: "nearest" });
    }
    if (!store.get("sds5-hint", false)) { $("#swipeHint").hidden = false; }
  }
  function visibleIdea() {
    const items = $$(".idea", feed); let best = null, d = 1e9;
    items.forEach((el) => { const x = Math.abs(el.offsetTop - feed.scrollTop); if (x < d) { d = x; best = el; } });
    return best ? best.id.replace(/^photo-/, "") : null;
  }
  function focusPhoto(id) {
    const g = GALLERY.find((x) => photoId(x.src) === id);
    if (!g) return;
    if (feedCat !== "all" && feedCat !== g.cat) { feedCat = g.cat; feedBuilt = false; }
    ensureFeed();
    const idx = feedItems.indexOf(g);
    while (feedShown <= idx) more();
    const el = $("#photo-" + id);
    if (!el) return;
    if (feed.scrollHeight > feed.clientHeight + 4) feed.scrollTop = el.offsetTop; // phone: swipe feed
    else setTimeout(() => el.scrollIntoView({ block: "center" }), 50); // laptop: photo grid
  }
  feed.addEventListener("scroll", () => { if (feed.scrollTop > 40 && !$("#swipeHint").hidden) { $("#swipeHint").hidden = true; store.set("sds5-hint", true); } }, { passive: true });
  feed.addEventListener("click", (e) => {
    const s = e.target.closest(".save"); if (s) return toggleSave(s.dataset.src);
    const sh = e.target.closest(".share"); if (sh) return share(sh.dataset.title, BASE_URL + "#ideas/" + sh.dataset.id);
    const pk = e.target.closest(".idea-pk"); if (pk) { pcat = pk.dataset.cat; syncPkgChips(); drawPackages(); go("#packages"); }
  });
  let lastTap = 0; // double-tap a photo to save it
  feed.addEventListener("click", (e) => {
    const hit = e.target.closest(".idea img, .idea-shade"); if (!hit) return;
    const now = Date.now();
    if (now - lastTap < 350) {
      const card = hit.closest(".idea"); const btn = $(".save", card);
      if (btn && !isSaved(btn.dataset.src)) toggleSave(btn.dataset.src);
      card.classList.remove("pop"); void card.offsetWidth; card.classList.add("pop");
    }
    lastTap = now;
  });
  feed.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    feed.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * feed.clientHeight, behavior: "smooth" });
  });

  /* ---------- Packages ---------- */
  const PCATS = [["all", "Everything"], ["birthday", "Birthday"], ["anniversary", "Anniversary"], ["couples", "Couples"], ["baby", "Baby"], ["haldi", "Haldi & mehndi"], ["pooja", "Festivals"], ["custom", "Office"]];
  const BUDGETS = [["any", "Any budget", 0, 1e9], ["u2", "Under ₹2,000", 0, 1999], ["2to4", "₹2,000 – ₹4,000", 2000, 4000], ["4plus", "Above ₹4,000", 4001, 1e9]];
  let pcat = "all", budget = "any", query = "", sort = "rec";
  $("#pkgChips").innerHTML = PCATS.map((c) => `<button type="button" class="fchip light" data-cat="${c[0]}">${c[1]}</button>`).join("");
  $("#budgetChips").innerHTML = BUDGETS.map((b) => `<button type="button" class="fchip light small" data-b="${b[0]}">${b[1]}</button>`).join("");
  function syncPkgChips() {
    $$("#pkgChips .fchip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.cat === pcat)));
    $$("#budgetChips .fchip").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.b === budget)));
  }
  $("#pkgChips").addEventListener("click", (e) => { const b = e.target.closest(".fchip"); if (!b) return; pcat = b.dataset.cat; syncPkgChips(); drawPackages(); });
  $("#budgetChips").addEventListener("click", (e) => { const b = e.target.closest(".fchip"); if (!b) return; budget = b.dataset.b; syncPkgChips(); drawPackages(); });
  $("#pkgSearch").addEventListener("input", (e) => { query = e.target.value.trim().toLowerCase(); drawPackages(); });
  $("#pkgSort").addEventListener("change", (e) => { sort = e.target.value; drawPackages(); });
  function drawPackages() {
    const b = BUDGETS.find((x) => x[0] === budget);
    let list = PACKAGES.filter((p) => (pcat === "all" || p.category === pcat)
      && (budget === "any" || (p.price && p.price >= b[2] && p.price <= b[3]))
      && (!query || (p.name + " " + p.label + " " + p.items.join(" ") + " " + catName(p.category)).toLowerCase().includes(query)));
    if (sort !== "rec") list = list.slice().sort((a, c) => (!a.price) - (!c.price) || (a.price - c.price) * (sort === "low" ? 1 : -1)); // "on request" always last
    $("#plist").innerHTML = list.length ? list.map((p) => `<li><a class="prow" href="#package/${p.slug}">
      <img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
      <span class="prow-body"><span class="prow-kind">${esc(p.label)}${p.badge ? ` <span class="tag">${esc(p.badge)}</span>` : ""}</span><span class="prow-name">${esc(p.name)}</span>
      <span class="prow-price">${priceHTML(p)}</span></span>
      <span class="chev" aria-hidden="true">›</span></a></li>`).join("")
      : `<li class="none">No package matches. Try another filter, or send us your idea on WhatsApp.</li>`;
    const n = list.length;
    $("#pkgCount").textContent = n === 1 && lang() === "en" ? "1 package" : T("pkg.count", "{n} packages").replace("{n}", n);
    refresh($("#plist"));
  }

  /* ---------- Sheet (package / reel / install help) ---------- */
  const sheet = $("#sheet"), bg = $("#sheetBg");
  let sheetOpener = null, sheetKey = "";
  function showSheet(html, key) {
    if (sheet.hidden) sheetOpener = document.activeElement;
    sheetKey = key;
    sheet.dataset.kind = key.split(":")[0];
    $("#sheetBody").innerHTML = html;
    refresh($("#sheetBody"));
    sheet.scrollTop = 0;
    sheet.hidden = false; bg.hidden = false;
    requestAnimationFrame(() => { sheet.classList.add("open"); bg.classList.add("open"); });
    document.body.classList.add("locked");
    $("#sheetClose").focus({ preventScroll: true });
  }
  function hideSheet() {
    if (sheet.hidden) return;
    sheet.classList.remove("open"); bg.classList.remove("open");
    document.body.classList.remove("locked");
    sheetKey = "";
    $("#sheetBody").querySelectorAll("iframe").forEach((f) => f.remove());
    setTimeout(() => { if (!sheet.classList.contains("open")) { sheet.hidden = true; bg.hidden = true; } }, 220);
    if (sheetOpener && document.contains(sheetOpener)) sheetOpener.focus({ preventScroll: true });
  }
  function closeSheet() {
    const h = location.hash;
    if (/^#(package|reel)\//.test(h)) {
      if (history.state && history.state.sds) history.back();
      else { history.replaceState(null, "", "#" + (current || "home")); hideSheet(); }
    } else hideSheet();
  }
  // mark entries we create so "close" can step back instead of piling up history
  window.addEventListener("hashchange", () => { if (/^#(package|reel)\//.test(location.hash) && !(history.state && history.state.sds)) history.replaceState({ sds: 1 }, ""); });
  $("#sheetClose").addEventListener("click", closeSheet);
  bg.addEventListener("click", closeSheet);
  document.addEventListener("keydown", (e) => {
    if (sheet.hidden) return;
    if (e.key === "Escape") closeSheet();
    if (e.key === "Tab") {
      const f = $$("button, a[href], iframe", sheet).filter((x) => x.offsetParent !== null); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sy = null; // swipe the sheet down to close
  sheet.addEventListener("touchstart", (e) => { sy = sheet.scrollTop <= 0 && !e.target.closest(".carousel") ? e.touches[0].clientY : null; }, { passive: true });
  sheet.addEventListener("touchend", (e) => { if (sy !== null && e.changedTouches[0].clientY - sy > 90) closeSheet(); sy = null; });

  function openPackage(s) {
    const p = bySlug(s);
    if (!p) { history.replaceState(null, "", "#packages"); route(); return; }
    if (sheetKey === "pkg:" + s) return;
    const pics = [{ src: photoFor(p), title: p.name }].concat(GALLERY.filter((g) => g.cat === p.category && g.src !== p.image).slice(0, 5));
    let similar = PACKAGES.filter((x) => x !== p && x.category === p.category);
    if (similar.length < 3) similar = similar.concat(PACKAGES.filter((x) => x !== p && x.category !== p.category && x.price).sort((a, b) => Math.abs(a.price - (p.price || 3000)) - Math.abs(b.price - (p.price || 3000)))).slice(0, 4);
    const msg = p.price
      ? `Hi Surprise Decor Studio! I'm interested in the "${p.name}" package (starting ${rupees(p.price)}). Please share details & availability.`
      : `Hi Surprise Decor Studio! I'd like a quote for "${p.name}". Please share details.`;
    showSheet(`
      <div class="carousel" tabindex="0" aria-label="Photos">
        ${pics.map((g, i) => `<img src="${i ? thumb(g.src) : g.src}" alt="${esc(g.title)}" ${i ? 'loading="lazy"' : ""} />`).join("")}
      </div>
      <p class="car-count" aria-hidden="true"><span id="carNow">1</span> / ${pics.length}</p>
      <p class="prow-kind">${esc(p.label)}${p.badge ? ` <span class="tag">${esc(p.badge)}</span>` : ""}</p>
      <h2 id="sheetTitle">${esc(p.name)}</h2>
      <p class="sheet-price">${priceHTML(p)}</p>
      <h3 class="sh-h">What's included</h3>
      <ul class="incl">${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <p class="muted small">Colours, theme and name can be changed. Setup and cleanup by our team.</p>
      ${pics.length > 1 ? `<p class="muted small">Photo 1 is this package. The others are more setups like it by our team.</p>` : ""}
      <h3 class="sh-h">Add-ons</h3>
      <p class="addon-line">${ADDONS.map((a) => `<span>${a}</span>`).join("")}</p>
      <div class="sheet-acts">
        <a class="btn btn-ink" href="#book/${p.slug}" id="sheetBook">Book with date &amp; area</a>
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msg)}">Ask on WhatsApp</a>
        <button type="button" class="btn btn-line" id="sheetShare">Share</button>
      </div>
      <h3 class="sh-h">Similar packages</h3>
      <ul class="hscroll in-sheet">${similar.map(mini).join("")}</ul>`, "pkg:" + s);
    const car = $(".carousel", sheet);
    car.addEventListener("scroll", () => { $("#carNow").textContent = Math.round(car.scrollLeft / car.clientWidth) + 1; }, { passive: true });
    $("#sheetBook").addEventListener("click", (e) => { e.preventDefault(); history.replaceState(null, "", "#book/" + p.slug); route(); });
    $$(".in-sheet a", sheet).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); history.replaceState({ sds: 1 }, "", a.getAttribute("href")); route(); }));
    $("#sheetShare").addEventListener("click", () => share(p.name, BASE_URL + "#package/" + p.slug));
    addRecent(p.slug);
    track("package_open", { name: p.name });
  }
  function openReel(id) {
    if (!REELS.includes(id)) { history.replaceState(null, "", "#home"); route(); return; }
    showSheet(`<h2 id="sheetTitle" class="sr-only">Instagram reel</h2>
      <div class="reel-frame"><iframe src="https://www.instagram.com/reel/${id}/embed" title="Instagram reel from Surprise Decor Studio" allowtransparency="true" allow="autoplay; encrypted-media"></iframe></div>
      <div class="sheet-acts two-acts">
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(`Hi Surprise Decor Studio! I saw your reel (instagram.com/reel/${id}). Can you do a setup like this? Please share the price.`)}">Book a setup like this</a>
        <a class="btn btn-line" target="_blank" rel="noopener" href="https://www.instagram.com/reel/${id}/">Open in Instagram</a>
      </div>`, "reel:" + id);
    track("reel_open", { id });
  }

  /* ---------- Book ---------- */
  const form = $("#bookForm");
  const SLOTS = [["morning", "Morning", "8 am – 12 pm"], ["afternoon", "Afternoon", "12 – 4 pm"], ["evening", "Evening", "4 – 8 pm"], ["night", "Night", "8 – 11 pm"]];
  const VENUES = [["Home", "🏠 Home"], ["Hotel room", "🏨 Hotel room"], ["Café / restaurant", "☕ Café / restaurant"], ["Office", "🏢 Office"], ["Banquet hall", "🏛️ Banquet hall"], ["Society / outdoor", "🌳 Society / outdoor"]];
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const addDays = (n) => { const d = new Date(today); d.setDate(d.getDate() + n); return d; };
  function buildPkgSelect() {
    const sel = $("#pkgSelect"), keep = sel.value;
    sel.innerHTML = `<option value="">${T("Select occasion", "Select occasion")}</option>` +
      OCC.slice(1).map((o) => `<optgroup label="${esc(T(o.name, o.name))}">${PACKAGES.filter((p) => p.category === o.id).map((p) => `<option value="${esc(p.name)}">${esc(p.name)}${p.price ? " – " + rupees(p.price) : ""}</option>`).join("")}</optgroup>`).join("") +
      `<optgroup label="${T("Other", "Other")}"><option value="Office & Corporate Celebration">Office & Corporate Celebration</option><option value="Something else">${T("Something else / my own idea", "Something else / my own idea")}</option></optgroup>`;
    sel.value = keep;
  }
  function buildDateChips() {
    const days = [[0, "Today"], [1, "Tomorrow"]];
    for (let i = 2; i < 9 && days.length < 4; i++) { const d = addDays(i).getDay(); if (d === 6 || d === 0) days.push([i, null]); }
    const loc = { hi: "hi-IN", gu: "gu-IN" }[lang()] || "en-IN";
    $("#dateChips").innerHTML = days.map(([n, label]) => {
      const d = addDays(n);
      const txt = label ? T(label, label) : d.toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short" });
      return `<button type="button" class="chip" data-date="${iso(d)}" aria-pressed="false">${esc(txt)}</button>`;
    }).join("");
    syncDateChips();
  }
  function syncDateChips() { $$("#dateChips .chip").forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.date === $("#dateIn").value))); }
  $("#dateChips").addEventListener("click", (e) => { const c = e.target.closest(".chip"); if (!c) return; $("#dateIn").value = c.dataset.date; syncDateChips(); saveDraft(); drawSummary(); });
  $("#slotChips").innerHTML = SLOTS.map((s) => `<label class="chip-r"><input type="radio" name="slot" value="${s[0]}" /><span><b>${s[1]}</b><small>${s[2]}</small></span></label>`).join("");
  $("#venueChips").innerHTML = VENUES.map((v) => `<label class="chip-r"><input type="radio" name="venue" value="${v[0]}" /><span>${v[1]}</span></label>`).join("");
  $("#addonChips").innerHTML = ADDONS.map((a) => { const v = a.replace(/^\S+\s/, ""); return `<label class="chip-r"><input type="checkbox" name="addons" value="${v}" /><span>${a}</span></label>`; }).join("");
  $("#areaSelect").innerHTML = `<option value="">Select area</option>` + AREAS.map((a) => `<option value="${a}">${a}</option>`).join("") + `<option value="Other area">Other area</option>`;
  $("#dateIn").min = iso(today);

  function readForm() {
    const f = form.elements;
    return {
      pkg: f.pkg.value, date: f.date.value, slot: (form.querySelector("[name=slot]:checked") || {}).value || "",
      area: f.area.value, venue: (form.querySelector("[name=venue]:checked") || {}).value || "",
      backdrop: f.backdrop.value, addons: $$("[name=addons]:checked", form).map((x) => x.value),
      name: f.name.value, phone: f.phone.value, notes: f.notes.value,
    };
  }
  function saveDraft() { store.set("sds5-draft", readForm()); }
  function loadDraft() {
    const d = store.get("sds5-draft", null); if (!d) return;
    const f = form.elements;
    if (d.pkg) f.pkg.value = d.pkg;
    if (d.date && d.date >= iso(today)) f.date.value = d.date;
    ["area", "backdrop", "name", "phone", "notes"].forEach((k) => { if (d[k]) f[k].value = d[k]; });
    if (d.slot) { const r = form.querySelector(`[name=slot][value="${d.slot}"]`); if (r) r.checked = true; }
    if (d.venue) { const r = form.querySelector(`[name=venue][value="${d.venue}"]`); if (r) r.checked = true; }
    (d.addons || []).forEach((a) => { const c = form.querySelector(`[name=addons][value="${a}"]`); if (c) c.checked = true; });
  }
  const looksList = () => saved.map((s) => GALLERY.find((g) => g.src === s)).filter(Boolean);
  function drawSaved() {
    const looks = looksList();
    const b = $("#savedBadge"); b.hidden = !looks.length; b.textContent = looks.length;
    $("#savedWrap").hidden = !looks.length;
    $("#savedRow").innerHTML = looks.map((g) => `<li><a href="#ideas/${photoId(g.src)}" class="saved-tile"><img src="${thumb(g.src)}" alt="${esc(g.title)}" width="440" height="550" loading="lazy" /></a></li>`).join("");
    const box = $("#savedBox");
    box.innerHTML = looks.length
      ? `<p class="saved-h">${T("saved.count", "Your saved looks ({n}) will be sent with this booking").replace("{n}", looks.length)}</p>
        <ul class="saved-list">${looks.map((g) => `<li><img src="${thumb(g.src)}" alt="${esc(g.title)}" width="64" height="64" /><button type="button" class="unsave" data-src="${g.src}" aria-label="Remove ${esc(g.title)}">✕</button></li>`).join("")}</ul>`
      : `<p class="muted small">Tip: tap ♡ on the looks you like and they'll be added to this booking.</p><p class="small"><a href="#ideas">Open ideas</a></p>`;
    refresh(box);
  }
  $("#savedBox").addEventListener("click", (e) => { const b = e.target.closest(".unsave"); if (b) toggleSave(b.dataset.src); });

  const prettyDate = (v, loc) => new Date(v + "T00:00").toLocaleDateString(loc, { weekday: "short", day: "numeric", month: "short", year: loc === "en-IN" ? "numeric" : undefined });
  function drawSummary() {
    const d = readForm();
    const p = PACKAGES.find((x) => x.name === d.pkg);
    const loc = { hi: "hi-IN", gu: "gu-IN" }[lang()] || "en-IN";
    const slot = SLOTS.find((s) => s[0] === d.slot);
    const rows = [
      [T("Package", "Package"), d.pkg ? (d.pkg === "Something else" ? T("Something else / my own idea", "Something else / my own idea") : d.pkg) : ""],
      [T("Date", "Date"), d.date ? prettyDate(d.date, loc) + (slot ? ", " + T(slot[1], slot[1]).toLowerCase() : "") : ""],
      [T("Area", "Area"), d.area ? T(d.area, d.area) + (d.venue ? " · " + T(d.venue, d.venue) : "") : ""],
      [T("Backdrop", "Backdrop"), d.backdrop.trim()],
      [T("Add-ons", "Add-ons"), d.addons.map((a) => T(a, a)).join(", ")],
      [T("Saved looks", "Saved looks"), looksList().length ? String(looksList().length) : ""],
    ];
    $("#summary").innerHTML = `<p class="sum-h">Your booking</p>
      <dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd${v ? "" : ' class="empty"'}>${v ? esc(v) : "—"}</dd>`).join("")}</dl>
      ${p && p.price ? `<p class="sum-total"><span>Starting from</span> <strong>${rupees(p.price)}</strong></p>` : ""}
      <p class="muted small">Add-on prices and the final total are confirmed on WhatsApp.</p>`;
    refresh($("#summary"));
  }
  form.addEventListener("input", () => { syncDateChips(); saveDraft(); drawSummary(); });
  form.addEventListener("change", () => { syncDateChips(); saveDraft(); drawSummary(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = readForm();
    const err = $("#formError");
    $$(".invalid", form).forEach((x) => x.classList.remove("invalid"));
    const miss = ["pkg", "date", "area", "name", "phone"].filter((k) => !String(d[k] || "").trim());
    miss.forEach((k) => form.elements[k].classList.add("invalid"));
    if (miss.length) { err.textContent = T("form.required", "Please fill in all the required details (*)."); form.elements[miss[0]].focus(); return; }
    if (!/^[6-9]\d{9}$/.test(d.phone.trim())) { err.textContent = T("form.phone", "Please enter a valid 10-digit mobile number."); form.elements.phone.classList.add("invalid"); form.elements.phone.focus(); return; }
    err.textContent = "";
    const p = PACKAGES.find((x) => x.name === d.pkg);
    const slot = SLOTS.find((s) => s[0] === d.slot);
    const lines = ["Hi Surprise Decor Studio! I'd like to book a decoration:",
      `For: ${d.pkg === "Something else" ? "My own idea" : d.pkg}` + (p && p.price ? ` (starting ${rupees(p.price)})` : ""),
      `Date: ${prettyDate(d.date, "en-IN")}` + (slot ? ` – ${slot[1]} (${slot[2]})` : ""),
      `Area: ${d.area}` + (d.venue ? ` – ${d.venue}` : "")];
    if (d.backdrop.trim()) lines.push(`Name on backdrop: ${d.backdrop.trim()}`);
    if (d.addons.length) lines.push(`Add-ons: ${d.addons.join(", ")}`);
    lines.push(`Name: ${d.name.trim()}`, `Phone: ${d.phone.trim()}`);
    if (d.notes.trim()) lines.push(`Note: ${d.notes.trim()}`);
    const looks = looksList();
    if (looks.length) lines.push("Looks I liked:", ...looks.map((g) => `– ${g.title} (${BASE_URL}#ideas/${photoId(g.src)})`));
    const url = wa(lines.join("\n"));
    track("booking_submit", { pkg: d.pkg, looks: looks.length });
    window.open(url, "_blank", "noopener");
    $("#sentAgain").href = url;
    form.hidden = true; $("#sentPanel").hidden = false; $("#sentPanel").focus();
  });
  $("#sentEdit").addEventListener("click", () => { $("#sentPanel").hidden = true; form.hidden = false; form.elements.pkg.focus(); });

  /* ---------- Install (PWA) ---------- */
  let deferred = null;
  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; $("#installBtn").hidden = false; });
  if (ios && !standalone) $("#installBtn").hidden = false;
  $("#installBtn").addEventListener("click", async () => {
    if (deferred) { deferred.prompt(); await deferred.userChoice; deferred = null; $("#installBtn").hidden = true; return; }
    showSheet(`<h2 id="sheetTitle">Add to your home screen</h2>
      <ol class="howto install-steps"><li><b>1</b><span>Tap the <strong>Share</strong> button in Safari.</span></li><li><b>2</b><span>Choose <strong>Add to Home Screen</strong>.</span></li><li><b>3</b><span>Tap <strong>Add</strong>. Surprise Decor opens like an app.</span></li></ol>`, "install");
  });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

  document.addEventListener("click", (e) => { const m = $("#occMenuWrap"); if (m.open && !m.contains(e.target)) m.open = false; });

  /* ---------- Start ---------- */
  document.addEventListener("langchange", () => {
    buildPkgSelect(); buildDateChips(); drawPackages(); drawSaved(); drawRecent(); drawSummary(); drawTiles();
    if (current === "event") { const c = (location.hash.split("/")[1] || ""); renderEvent(c); }
    const top = current === "ideas" ? visibleIdea() : null;
    feedBuilt = false; if (current === "ideas") { ensureFeed(); if (top) focusPhoto(top); }
  });
  buildPkgSelect(); buildDateChips(); loadDraft(); syncDateChips(); syncPkgChips();
  drawPackages(); drawSaved(); drawRecent(); drawSummary(); drawTiles();
  route();
  if (window.I18N) window.I18N.init();
})();
