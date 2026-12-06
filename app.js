/* Surprise Decor Studio — copy-5 "app": Home · Ideas feed · Packages · Book (uses PACKAGES, GALLERY, AREAS, ADDONS from data.js) */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const T = (k, fb) => (window.I18N ? window.I18N.t(k, fb) : fb);
  const refresh = (el) => window.I18N && window.I18N.refresh(el);
  const wa = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const thumb = (src) => src.replace("images/", "images/thumbs/");
  const track = (name, params) => { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: name }, params || {})); if (window.gtag) window.gtag("event", name, params || {}); } catch (e) { /* optional */ } };
  const GENERAL = "Hi Surprise Decor Studio! I'd like to book a decoration. Please share details.";

  const OCC = [
    { id: "all", name: "Everything", icon: "✨", cover: "images/birthday-055.webp" },
    { id: "birthday", name: "Birthday", icon: "🎂", cover: "images/birthday-066.webp" },
    { id: "anniversary", name: "Anniversary", icon: "💞", cover: "images/anniversary-019.webp" },
    { id: "couples", name: "Bride & room", icon: "💍", cover: "images/couples-103.webp" },
    { id: "baby", name: "Baby", icon: "👶", cover: "images/baby-106.webp" },
    { id: "haldi", name: "Haldi & mehndi", icon: "💛", cover: "images/haldi-010.webp" },
    { id: "pooja", name: "Festivals", icon: "🪔", cover: "images/pooja-213.webp" },
  ];
  const photoFor = (p) => p.image || (GALLERY.find((g) => g.cat === p.category) || {}).src || "images/birthday-126.webp";

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Saved looks ---------- */
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem("sds5-saved") || "[]").filter((s) => GALLERY.some((g) => g.src === s)); } catch (e) { /* ignore */ }
  const isSaved = (src) => saved.includes(src);
  function toggleSave(src) {
    saved = isSaved(src) ? saved.filter((s) => s !== src) : saved.concat(src);
    try { localStorage.setItem("sds5-saved", JSON.stringify(saved)); } catch (e) { /* ignore */ }
    toast(isSaved(src) ? T("save.added", "Saved — it will go with your booking") : T("save.removed", "Removed from saved looks"));
    drawSavedBadge(); drawSavedBox();
    track(isSaved(src) ? "look_save" : "look_unsave");
  }
  function drawSavedBadge() { const b = $("#savedBadge"); b.hidden = !saved.length; b.textContent = saved.length; }

  /* ---------- Tabs ---------- */
  const TABS = ["home", "ideas", "packages", "book"];
  let current = "";
  function show(tab, opts = {}) {
    if (!TABS.includes(tab)) tab = "home";
    if (tab !== current) {
      TABS.forEach((t) => { $("#tab-" + t).hidden = t !== tab; });
      $$(".tabbar a").forEach((a) => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      document.body.dataset.tab = tab;
      current = tab;
      if (!opts.keepScroll) window.scrollTo(0, 0);
      track("tab_view", { tab });
    }
    if (tab === "ideas") ensureFeed();
  }
  function fromHash() { show((location.hash || "#home").slice(1).split("?")[0]); }
  window.addEventListener("hashchange", fromHash);

  /* ---------- Home ---------- */
  $("#stories").innerHTML = OCC.map((o) => `<li><a href="#ideas" class="story" data-cat="${o.id}">
      <span class="ring"><img src="${thumb(o.cover)}" alt="" width="64" height="64" loading="lazy" /></span>
      <span class="story-name">${esc(o.name)}</span></a></li>`).join("");
  $("#stories").addEventListener("click", (e) => { const a = e.target.closest(".story"); if (a) { feedCat = a.dataset.cat; feedBuilt = false; } });
  $("#budgetRow").innerHTML = PACKAGES.filter((p) => p.price && p.price <= 2500).map((p) => `<li><button type="button" class="mini" data-pkg="${esc(p.name)}">
      <img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
      <span class="mini-name">${esc(p.name)}</span><span class="mini-price">${rupees(p.price)}</span></button></li>`).join("");
  $("#budgetRow").addEventListener("click", (e) => { const b = e.target.closest("[data-pkg]"); if (b) openSheet(b.dataset.pkg, b); });
  $$("[data-wa=general]").forEach((a) => (a.href = wa(GENERAL)));
  $("#year").textContent = new Date().getFullYear();
  $("#areaLine").textContent = "· " + AREAS.join(", ");

  /* ---------- Ideas feed (vertical swipe, one look per screen) ---------- */
  const feed = $("#feed");
  let feedCat = "all";
  let feedBuilt = false;
  let feedItems = [];
  let feedShown = 0;
  const BATCH = 12;
  $("#feedChips").innerHTML = OCC.map((o) => `<button type="button" class="fchip" data-cat="${o.id}">${o.icon} ${esc(o.name)}</button>`).join("");
  $("#feedChips").addEventListener("click", (e) => { const b = e.target.closest(".fchip"); if (!b) return; feedCat = b.dataset.cat; feedBuilt = false; ensureFeed(); });
  const catName = (c) => (OCC.find((o) => o.id === c) || OCC[0]).name;
  function ideaHTML(g, i) {
    return `<article class="idea" aria-label="${esc(g.title)}">
      <img src="${g.src}" alt="${esc(g.title)}" ${i < 2 ? "" : 'loading="lazy"'} />
      <div class="idea-shade"></div>
      <div class="idea-info"><span class="idea-cat">${esc(catName(g.cat))}</span><h2 class="idea-title">${esc(g.title)}</h2>
        <a class="btn btn-wa btn-small" target="_blank" rel="noopener" href="${wa(`Hi Surprise Decor Studio! I liked this setup: "${g.title}". Can you do something similar? Please share the price.`)}">Book this look</a></div>
      <div class="idea-acts">
        <button type="button" class="act save" data-src="${g.src}" aria-pressed="${isSaved(g.src)}" aria-label="Save this look"><span aria-hidden="true">${isSaved(g.src) ? "♥" : "♡"}</span><small>Save</small></button>
        <button type="button" class="act share" data-title="${esc(g.title)}" aria-label="Share this look"><span aria-hidden="true">↗</span><small>Share</small></button>
      </div>
    </article>`;
  }
  function more() {
    const next = feedItems.slice(feedShown, feedShown + BATCH);
    feed.insertAdjacentHTML("beforeend", next.map((g, i) => ideaHTML(g, feedShown + i)).join(""));
    feedShown += next.length;
    const old = $(".feed-end", feed); if (old) old.remove();
    feed.insertAdjacentHTML("beforeend", feedShown < feedItems.length
      ? `<div class="feed-end" aria-hidden="true"></div>`
      : `<div class="feed-done"><p>That's all for now.</p><a class="btn btn-wa" target="_blank" rel="noopener" href="https://www.instagram.com/surprise_decor_studio_amd/">See more on Instagram</a></div>`);
    refresh(feed);
    const end = $(".feed-end", feed);
    if (end && io) io.observe(end);
  }
  const io = "IntersectionObserver" in window ? new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); more(); } }, { root: feed, rootMargin: "200% 0px" }) : null;
  function ensureFeed() {
    $$("#feedChips .fchip").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === feedCat)));
    if (feedBuilt) return;
    feedItems = GALLERY.filter((g) => feedCat === "all" || g.cat === feedCat);
    feedShown = 0; feed.innerHTML = ""; feed.scrollTop = 0;
    if (io) io.disconnect();
    more();
    if (!io) while (feedShown < feedItems.length) more();
    feedBuilt = true;
    const chip = $(`#feedChips .fchip[data-cat="${feedCat}"]`); if (chip) chip.scrollIntoView({ inline: "center", block: "nearest" });
  }
  feed.addEventListener("click", async (e) => {
    const s = e.target.closest(".save");
    if (s) {
      toggleSave(s.dataset.src);
      s.setAttribute("aria-pressed", String(isSaved(s.dataset.src)));
      s.querySelector("span").textContent = isSaved(s.dataset.src) ? "♥" : "♡";
      return;
    }
    const sh = e.target.closest(".share");
    if (sh) {
      const url = location.href.split("#")[0] + "#ideas";
      const text = `${sh.dataset.title} – Surprise Decor Studio, Ahmedabad`;
      try {
        if (navigator.share) await navigator.share({ title: text, url });
        else if (navigator.clipboard) { await navigator.clipboard.writeText(url); toast(T("share.copied", "Link copied")); }
        else window.open(wa(text + " " + url), "_blank", "noopener");
      } catch (err) { /* share dismissed */ }
    }
  });
  // double-tap a photo to save it, like on Instagram
  let lastTap = 0;
  feed.addEventListener("click", (e) => {
    const img = e.target.closest(".idea img, .idea-shade"); if (!img) return;
    const now = Date.now();
    if (now - lastTap < 350) { const btn = $(".save", img.closest(".idea")); if (btn && !isSaved(btn.dataset.src)) btn.click(); }
    lastTap = now;
  });
  feed.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    feed.scrollBy({ top: (e.key === "ArrowDown" ? 1 : -1) * feed.clientHeight, behavior: "smooth" });
  });

  /* ---------- Packages ---------- */
  const PCATS = [["all", "Everything"], ["birthday", "Birthday"], ["anniversary", "Anniversary"], ["couples", "Couples"], ["baby", "Baby"], ["haldi", "Haldi & mehndi"], ["pooja", "Festivals"], ["custom", "Office"]];
  let pcat = "all";
  $("#pkgChips").innerHTML = PCATS.map((c, i) => `<button type="button" class="fchip light" data-cat="${c[0]}" aria-pressed="${i === 0}">${c[1]}</button>`).join("");
  $("#pkgChips").addEventListener("click", (e) => {
    const b = e.target.closest(".fchip"); if (!b) return;
    pcat = b.dataset.cat; $$("#pkgChips .fchip").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); drawPackages();
  });
  function drawPackages() {
    $("#plist").innerHTML = PACKAGES.filter((p) => pcat === "all" || p.category === pcat).map((p) => `<li><button type="button" class="prow" data-pkg="${esc(p.name)}">
      <img src="${thumb(photoFor(p))}" alt="" loading="lazy" width="440" height="440" />
      <span class="prow-body"><span class="prow-kind">${esc(p.label)}</span><span class="prow-name">${esc(p.name)}</span>
      <span class="prow-price">${p.price ? `<small>Starting from</small> ${rupees(p.price)}` : T("On request", "On request")}</span></span>
      <span class="chev" aria-hidden="true">›</span></button></li>`).join("");
    refresh($("#plist"));
  }
  $("#plist").addEventListener("click", (e) => { const b = e.target.closest("[data-pkg]"); if (b) openSheet(b.dataset.pkg, b); });

  /* ---------- Package sheet ---------- */
  const sheet = $("#sheet"), bg = $("#sheetBg");
  let sheetOpener = null;
  function openSheet(name, from) {
    const p = PACKAGES.find((x) => x.name === name); if (!p) return;
    sheetOpener = from;
    const msg = p.price
      ? `Hi Surprise Decor Studio! I'm interested in the "${p.name}" package (starting ${rupees(p.price)}). Please share details & availability.`
      : `Hi Surprise Decor Studio! I'd like a quote for "${p.name}". Please share details.`;
    $("#sheetBody").innerHTML = `
      <img class="sheet-img" src="${photoFor(p)}" alt="${esc(p.name)}" />
      <p class="prow-kind">${esc(p.label)}</p>
      <h2 id="sheetTitle">${esc(p.name)}</h2>
      <p class="sheet-price">${p.price ? `<small>Starting from</small> ${rupees(p.price)}` : T("On request", "On request")}</p>
      <ul class="incl">${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      <p class="muted small">Colours, theme and name can be changed. Setup and cleanup by our team.</p>
      <div class="sheet-acts">
        <a class="btn btn-wa" target="_blank" rel="noopener" href="${wa(msg)}">Ask on WhatsApp</a>
        <button type="button" class="btn btn-ink" id="sheetBook">Book with date &amp; area</button>
      </div>`;
    $("#sheetBook").addEventListener("click", () => { $("#pkgSelect").value = p.name; closeSheet(false); location.hash = "#book"; setTimeout(() => $("#dateIn").focus(), 50); });
    refresh($("#sheetBody"));
    sheet.hidden = false; bg.hidden = false;
    requestAnimationFrame(() => { sheet.classList.add("open"); bg.classList.add("open"); });
    document.body.classList.add("locked");
    $("#sheetClose").focus();
    track("package_open", { name: p.name });
  }
  function closeSheet(restore = true) {
    sheet.classList.remove("open"); bg.classList.remove("open");
    document.body.classList.remove("locked");
    setTimeout(() => { sheet.hidden = true; bg.hidden = true; }, 220);
    if (restore && sheetOpener) sheetOpener.focus();
  }
  $("#sheetClose").addEventListener("click", () => closeSheet());
  bg.addEventListener("click", () => closeSheet());
  document.addEventListener("keydown", (e) => {
    if (sheet.hidden) return;
    if (e.key === "Escape") closeSheet();
    if (e.key === "Tab") {
      const f = $$("button, a[href]", sheet); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // swipe the sheet down to close
  let sy = null;
  sheet.addEventListener("touchstart", (e) => { if (sheet.scrollTop <= 0) sy = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", (e) => { if (sy !== null && e.changedTouches[0].clientY - sy > 90) closeSheet(); sy = null; });

  /* ---------- Book ---------- */
  const form = $("#bookForm");
  function buildPkgSelect() {
    const sel = $("#pkgSelect"), keep = sel.value;
    sel.innerHTML = `<option value="">${T("Select occasion", "Select occasion")}</option>` +
      OCC.slice(1).map((o) => `<optgroup label="${esc(T(o.name, o.name))}">${PACKAGES.filter((p) => p.category === o.id).map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join("")}</optgroup>`).join("") +
      `<optgroup label="${T("Other", "Other")}"><option value="Office & Corporate Celebration">Office & Corporate Celebration</option><option value="Something else">${T("Something else / my own idea", "Something else / my own idea")}</option></optgroup>`;
    sel.value = keep;
  }
  buildPkgSelect();
  $("#areaSelect").innerHTML = `<option value="">Select area</option>` + AREAS.map((a) => `<option value="${a}">${a}</option>`).join("") + `<option value="Other area">Other area</option>`;
  const today = new Date();
  $("#dateIn").min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  function drawSavedBox() {
    const box = $("#savedBox");
    if (!saved.length) { box.innerHTML = `<p class="muted small">Tip: tap ♡ on the looks you like and they'll be added to this booking.</p><p class="small"><a href="#ideas">Open ideas</a></p>`; refresh(box); return; }
    const looks = saved.map((s) => GALLERY.find((g) => g.src === s)).filter(Boolean);
    box.innerHTML = `<p class="saved-h">${T("saved.count", "Your saved looks ({n}) will be sent with this booking").replace("{n}", looks.length)}</p>
      <ul class="saved-list">${looks.map((g) => `<li><img src="${thumb(g.src)}" alt="${esc(g.title)}" width="64" height="64" /><button type="button" class="unsave" data-src="${g.src}" aria-label="Remove ${esc(g.title)}">✕</button></li>`).join("")}</ul>`;
    refresh(box);
  }
  $("#savedBox").addEventListener("click", (e) => { const b = e.target.closest(".unsave"); if (b) { toggleSave(b.dataset.src); feedBuilt = false; } });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const err = $("#formError");
    $$(".invalid", form).forEach((x) => x.classList.remove("invalid"));
    const miss = ["pkg", "date", "area", "name", "phone"].filter((k) => !String(d[k] || "").trim());
    miss.forEach((k) => form.elements[k].classList.add("invalid"));
    if (miss.length) { err.textContent = T("form.required", "Please fill in all the required details (*)."); form.elements[miss[0]].focus(); return; }
    if (!/^[6-9]\d{9}$/.test(d.phone.trim())) { err.textContent = T("form.phone", "Please enter a valid 10-digit mobile number."); form.elements.phone.classList.add("invalid"); form.elements.phone.focus(); return; }
    err.textContent = "";
    const p = PACKAGES.find((x) => x.name === d.pkg);
    const date = new Date(d.date + "T00:00").toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
    const lines = ["Hi Surprise Decor Studio! I'd like to book a decoration:",
      `For: ${d.pkg}` + (p && p.price ? ` (starting ${rupees(p.price)})` : ""),
      `Date: ${date}` + (d.time ? ` at ${d.time}` : ""), `Area: ${d.area}`, `Name: ${d.name.trim()}`, `Phone: ${d.phone.trim()}`];
    if (d.notes.trim()) lines.push(`Request: ${d.notes.trim()}`);
    const looks = saved.map((s) => GALLERY.find((g) => g.src === s)).filter(Boolean);
    if (looks.length) lines.push("Looks I liked:", ...looks.map((g) => `– ${g.title}`));
    track("booking_submit", { pkg: d.pkg, looks: looks.length });
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- Install (PWA) ---------- */
  let deferred = null;
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferred = e; $("#installBtn").hidden = false; });
  $("#installBtn").addEventListener("click", async () => { if (!deferred) return; deferred.prompt(); await deferred.userChoice; deferred = null; $("#installBtn").hidden = true; });
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

  /* ---------- Start ---------- */
  document.addEventListener("langchange", () => { buildPkgSelect(); drawPackages(); drawSavedBox(); feedBuilt = false; if (current === "ideas") ensureFeed(); });
  drawPackages(); drawSavedBadge(); drawSavedBox();
  fromHash();
  if (window.I18N) window.I18N.init();
})();
