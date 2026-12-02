/* DSA Notes viewer (pure static: reads notes/index.json + notes/*.md) */

const $ = (s) => document.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

let tree = [];          // nested tree: {type:'folder'|'file', title, path, children?, mtime?}
let flat = [];          // sirf files, sidebar ke order mein
let current = null;     // abhi khula note ka path
let query = "";
let done = store.get("done", {});
let openState = store.get("open", {});
let theme = store.get("theme", matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
let lang = store.get("lang", "hinglish");

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hashFor = (p) => "#/" + encodeURI(p);
const noteUrl = (p, l = lang) => {
  const target = l === "english" ? p.replace(/\.md$/i, ".en.md") : p;
  return "notes/" + target.split("/").map(encodeURIComponent).join("/");
};

function applyLang() {
  const wrap = $("#lang-toggle");
  if (!wrap) return;
  wrap.querySelectorAll("button[data-lang]").forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
}
$("#lang-toggle").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-lang]");
  if (!btn || btn.dataset.lang === lang) return;
  lang = btn.dataset.lang;
  store.set("lang", lang);
  applyLang();
  route({ keepScroll: true });
});

/* ---------- Theme ---------- */
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $("#hl-light").disabled = theme === "dark";
  $("#hl-dark").disabled = theme !== "dark";
  mermaid.initialize({ startOnLoad: false, theme: theme === "dark" ? "dark" : "neutral", securityLevel: "loose" });
}
$("#theme-btn").addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  store.set("theme", theme);
  applyTheme();
  route({ keepScroll: true });
});

/* ---------- Tree loading ---------- */
function walkFiles(nodes, out = []) {
  nodes.forEach((n) => (n.type === "file" ? out.push(n) : walkFiles(n.children, out)));
  return out;
}

async function loadTree() {
  const r = await fetch("notes/index.json", { cache: "no-store" });
  if (!r.ok) throw new Error(r.status);
  const d = await r.json();
  tree = d.tree || [];
  flat = walkFiles(tree);
  const title = d.title || "DSA Notes";
  document.title = title;
  $("#site-title").textContent = title;
}

/* ---------- Sidebar ---------- */
function countDone(node) {
  const files = walkFiles(node.children);
  return { total: files.length, done: files.filter((f) => done[f.path]).length };
}

function buildNav(nodes, depth, q) {
  const frag = document.createDocumentFragment();
  for (const n of nodes) {
    if (n.type === "file") {
      if (q && !n.title.toLowerCase().includes(q)) continue;
      const a = document.createElement("a");
      a.className = "nav-item" + (n.path === current ? " active" : "");
      a.href = hashFor(n.path);
      a.style.setProperty("--d", depth);
      a.innerHTML = `<span class="tick">${done[n.path] ? "✓" : ""}</span><span>${esc(n.title)}</span>`;
      frag.appendChild(a);
    } else {
      const kids = buildNav(n.children, depth + 1, q);
      if (q && !kids.childNodes.length) continue;
      const d = document.createElement("details");
      d.className = "nav-folder";
      d.style.setProperty("--d", depth);
      d.open = q ? true : n.path in openState ? openState[n.path] : depth === 0;
      const c = countDone(n);
      d.innerHTML = `<summary><span class="folder-name">${esc(n.title)}</span>` +
        (c.total ? `<span class="folder-count">${c.done}/${c.total}</span>` : "") + `</summary>`;
      if (kids.childNodes.length) d.appendChild(kids);
      else {
        const e = document.createElement("div");
        e.className = "nav-empty";
        e.style.setProperty("--d", depth);
        e.textContent = "Empty folder";
        d.appendChild(e);
      }
      d.addEventListener("toggle", () => { if (!query) { openState[n.path] = d.open; store.set("open", openState); } });
      frag.appendChild(d);
    }
  }
  return frag;
}

function renderNav() {
  const nav = $("#nav");
  nav.innerHTML = "";
  const frag = buildNav(tree, 0, query.trim().toLowerCase());
  if (frag.childNodes.length) nav.appendChild(frag);
  else {
    const p = document.createElement("p");
    p.className = "nav-none";
    p.textContent = query ? "No results found." : "No notes yet.";
    nav.appendChild(p);
  }
  const n = flat.filter((f) => done[f.path]).length;
  $("#progress-text").textContent = flat.length ? `${n} / ${flat.length} complete` : "";
}

$("#search").addEventListener("input", (e) => { query = e.target.value; renderNav(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("#search").focus(); }
  if (e.key === "Escape") { closeMenu(); document.activeElement.blur(); }
});

/* menu: mobile pe drawer, desktop pe collapse */
const isMobile = () => matchMedia("(max-width: 860px)").matches;
const closeMenu = () => document.body.classList.remove("menu-open");
document.body.classList.toggle("collapsed", store.get("collapsed", false));
$("#menu-btn").addEventListener("click", () => {
  if (isMobile()) document.body.classList.toggle("menu-open");
  else { const c = document.body.classList.toggle("collapsed"); store.set("collapsed", c); }
});
$("#scrim").addEventListener("click", closeMenu);

/* ---------- Routing + rendering ---------- */
function showEmpty() {
  current = null;
  $("#crumb").textContent = "";
  $("#toc").hidden = true;
  $("#pager").innerHTML = "";
  $("#content").innerHTML =
    "<h1>No notes yet</h1><p>Add a <code>.md</code> file in <code>notes/</code> and run <code>node build.js</code>.</p>";
}

function openAncestors(p) {
  const parts = p.split("/");
  parts.pop();
  let acc = "";
  parts.forEach((s) => { acc = acc ? acc + "/" + s : s; openState[acc] = true; });
  store.set("open", openState);
}

async function route(opts = {}) {
  closeMenu();
  let file = decodeURI(location.hash.slice(2));
  $("#tracker-link").classList.toggle("active", file === "tracker");
  $("#lang-toggle").hidden = file === "tracker";
  if (file === "tracker") {
    current = "tracker";
    renderNav();
    return renderTracker(opts);
  }
  if (!file) {
    if (!flat.length) return showEmpty();
    file = flat[0].path;
    history.replaceState(null, "", hashFor(file));
  }
  if (file !== current) openAncestors(file);
  current = file;
  renderNav();

  const idx = flat.findIndex((f) => f.path === file);
  $("#crumb").textContent = file.replace(/\.md$/i, "").split("/").join("  /  ");
  const y = window.scrollY;

  let md;
  try {
    let res = await fetch(noteUrl(file, lang), { cache: "no-store" });
    if (!res.ok && lang === "english") res = await fetch(noteUrl(file, "hinglish"), { cache: "no-store" });
    if (!res.ok) throw new Error(res.status);
    md = await res.text();
  } catch {
    $("#toc").hidden = true;
    $("#content").innerHTML = `<h1>Note not found</h1><p><code>notes/${esc(file)}</code> does not exist. Choose another note from the sidebar.</p>`;
    return renderPager(idx);
  }

  const el = $("#content");
  el.innerHTML = marked.parse(md, { gfm: true });
  if (idx >= 0) addDoneButton(el, file);
  await enhance(el);
  buildToc(el);
  renderPager(idx);
  window.scrollTo(0, opts.keepScroll ? y : 0);
}
window.addEventListener("hashchange", () => route());

function addDoneButton(el, file) {
  const btn = document.createElement("button");
  btn.id = "done-btn";
  const paint = () => {
    btn.classList.toggle("done", !!done[file]);
    btn.textContent = done[file] ? "✓ Complete" : "Mark as complete";
  };
  btn.addEventListener("click", () => {
    if (done[file]) delete done[file]; else done[file] = true;
    store.set("done", done);
    paint();
    renderNav();
  });
  paint();
  const h1 = el.querySelector("h1");
  if (h1) h1.after(btn); else el.prepend(btn);
}

async function enhance(root) {
  /* mermaid */
  const nodes = [];
  root.querySelectorAll("pre > code.language-mermaid").forEach((code) => {
    const div = document.createElement("div");
    div.className = "mermaid";
    div.textContent = code.textContent;
    code.parentElement.replaceWith(div);
    nodes.push(div);
  });
  if (nodes.length) {
    try { await mermaid.run({ nodes }); }
    catch (e) {
      nodes.forEach((n) => {
        if (!n.querySelector("svg")) n.innerHTML = `<pre><code>Mermaid syntax error:\n${esc(String((e && e.message) || e))}</code></pre>`;
      });
    }
  }

  /* code highlight + copy */
  root.querySelectorAll("pre > code").forEach((code) => {
    if (code.className && !/language-(text|txt|plain)\b/.test(code.className)) hljs.highlightElement(code);
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(code.textContent); btn.textContent = "Copied"; }
      catch { btn.textContent = "Failed"; }
      setTimeout(() => (btn.textContent = "Copy"), 1200);
    });
    code.parentElement.appendChild(btn);
  });

  /* tables scroll wrapper */
  root.querySelectorAll("table").forEach((t) => {
    const w = document.createElement("div");
    w.className = "table-wrap";
    t.replaceWith(w);
    w.appendChild(t);
  });

  /* callouts: > [!NOTE] / [!TIP] / [!WARNING] / [!DANGER] */
  const labels = { note: "Note", tip: "Tip", warning: "Warning", danger: "Be Careful" };
  root.querySelectorAll("blockquote").forEach((bq) => {
    const p = bq.querySelector("p");
    const m = p && p.innerHTML.match(/^\s*\[!(NOTE|TIP|WARNING|DANGER)\]\s*(<br>)?\s*/i);
    if (!m) return;
    const kind = m[1].toLowerCase();
    p.innerHTML = p.innerHTML.slice(m[0].length);
    bq.classList.add("callout", kind);
    const t = document.createElement("span");
    t.className = "callout-title";
    t.textContent = labels[kind];
    bq.prepend(t);
  });

  root.querySelectorAll("a[href^='http']").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
}

/* ---------- On-page contents ---------- */
let spy = null;
function buildToc(root) {
  const toc = $("#toc");
  if (spy) spy.disconnect();
  const hs = [...root.querySelectorAll("h2, h3")];
  if (hs.length < 2) { toc.hidden = true; toc.innerHTML = ""; return; }
  toc.hidden = false;
  toc.innerHTML = "";
  const links = hs.map((h, i) => {
    h.id = "sec-" + i;
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = h.textContent;
    if (h.tagName === "H3") a.className = "sub";
    a.addEventListener("click", (e) => { e.preventDefault(); h.scrollIntoView(); });
    toc.appendChild(a);
    return a;
  });
  spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        links.forEach((l) => l.classList.remove("on"));
        links[hs.indexOf(en.target)].classList.add("on");
      }
    });
  }, { rootMargin: "-70px 0px -70% 0px" });
  hs.forEach((h) => spy.observe(h));
}

function renderPager(idx) {
  const p = $("#pager");
  p.innerHTML = "";
  if (idx < 0) return;
  if (idx > 0) p.innerHTML += `<a class="prev" href="${hashFor(flat[idx - 1].path)}"><small>Previous</small>${esc(flat[idx - 1].title)}</a>`;
  if (idx < flat.length - 1) p.innerHTML += `<a class="next" href="${hashFor(flat[idx + 1].path)}"><small>Next</small>${esc(flat[idx + 1].title)}</a>`;
}

/* ---------- Live refresh ---------- */
let timer = null;
function scheduleRefresh() { clearTimeout(timer); timer = setTimeout(refresh, 250); }

async function refresh() {
  const prev = flat.find((f) => f.path === current);
  try { await loadTree(); } catch { return; }
  if (current === "tracker") return renderNav();
  const now = flat.find((f) => f.path === current);
  if (!current) return route();                              // pehle khaali tha, ab kuch aaya
  if (!now || (prev && now.mtime !== prev.mtime)) return route({ keepScroll: true });   // note badla ya hata
  renderNav();
  renderPager(flat.indexOf(now));
}

function startLive() {
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (!local) return;
  setInterval(refresh, 2000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) scheduleRefresh(); });
}

/* ---------- Progress Tracker (sheet.json) ---------- */
let sheetCache = null;
let sheetDone = store.get("sheet_done", {});
let sheetStar = store.get("sheet_star", {});
let sheetOpen = store.get("sheet_open", {});
let trkFilter = { q: "", diff: "all", status: "all" };

async function renderTracker(opts = {}) {
  $("#crumb").textContent = "Striver A2Z Progress Tracker";
  $("#toc").hidden = true;
  $("#pager").innerHTML = "";
  const el = $("#content");

  if (!sheetCache) {
    el.innerHTML = "<p>Loading A2Z sheet…</p>";
    try {
      const r = await fetch("sheet.json", { cache: "no-store" });
      if (!r.ok) throw new Error(r.status);
      sheetCache = await r.json();
    } catch {
      el.innerHTML = "<h1>Could not load sheet</h1><p><code>sheet.json</code> was not found.</p>";
      return;
    }
  }

  const allProblems = sheetCache.sections.flatMap((s) => s.problems);
  const total = allProblems.length;
  const solved = allProblems.filter((p) => sheetDone[p.id]).length;
  const pct = total ? Math.round((solved / total) * 100) : 0;

  const byDiff = ["Basic", "Easy", "Medium", "Hard"].map((d) => {
    const list = allProblems.filter((p) => p.difficulty === d);
    const doneCount = list.filter((p) => sheetDone[p.id]).length;
    return { label: d, done: doneCount, total: list.length };
  });

  // Group sections by topic (Step)
  const steps = [];
  const stepMap = new Map();
  for (const sec of sheetCache.sections) {
    if (!stepMap.has(sec.topic)) {
      const group = { topic: sec.topic, lectures: [] };
      stepMap.set(sec.topic, group);
      steps.push(group);
    }
    stepMap.get(sec.topic).lectures.push(sec);
  }

  const q = trkFilter.q.trim().toLowerCase();
  const matchProblem = (p) => {
    if (q && !p.title.toLowerCase().includes(q)) return false;
    if (trkFilter.diff !== "all" && p.difficulty !== trkFilter.diff) return false;
    if (trkFilter.status === "solved" && !sheetDone[p.id]) return false;
    if (trkFilter.status === "unsolved" && sheetDone[p.id]) return false;
    if (trkFilter.status === "starred" && !sheetStar[p.id]) return false;
    return true;
  };

  let html = `
    <div class="trk-head">
      <h1>${esc(sheetCache.title)}</h1>
      <p class="trk-sub">${esc(sheetCache.creator)} — <strong>${solved} / ${total}</strong> solved (${pct}%)</p>
      <div class="trk-bar-wrap"><div class="trk-bar" style="width:${pct}%"></div></div>
      <div class="trk-stats">
        ${byDiff.map((d) => `<span class="trk-stat">${d.label}: <strong>${d.done}/${d.total}</strong></span>`).join("")}
      </div>
      <div class="trk-controls">
        <input id="trk-q" type="search" placeholder="Search problems..." value="${esc(trkFilter.q)}">
        <select id="trk-diff" aria-label="Filter by difficulty">
          <option value="all"${trkFilter.diff === "all" ? " selected" : ""}>All Difficulties</option>
          <option value="Basic"${trkFilter.diff === "Basic" ? " selected" : ""}>Basic</option>
          <option value="Easy"${trkFilter.diff === "Easy" ? " selected" : ""}>Easy</option>
          <option value="Medium"${trkFilter.diff === "Medium" ? " selected" : ""}>Medium</option>
          <option value="Hard"${trkFilter.diff === "Hard" ? " selected" : ""}>Hard</option>
        </select>
        <select id="trk-status" aria-label="Filter by status">
          <option value="all"${trkFilter.status === "all" ? " selected" : ""}>All Status</option>
          <option value="unsolved"${trkFilter.status === "unsolved" ? " selected" : ""}>Unsolved</option>
          <option value="solved"${trkFilter.status === "solved" ? " selected" : ""}>Solved</option>
          <option value="starred"${trkFilter.status === "starred" ? " selected" : ""}>Starred (Revision)</option>
        </select>
      </div>
    </div>`;

  const filtering = !!(q || trkFilter.diff !== "all" || trkFilter.status !== "all");
  let shownSteps = 0;

  for (const st of steps) {
    const stepProblems = st.lectures.flatMap((l) => l.problems);
    const stepSolved = stepProblems.filter((p) => sheetDone[p.id]).length;
    const lecHtml = [];

    for (const lec of st.lectures) {
      const probs = lec.problems.filter(matchProblem);
      if (!probs.length) continue;
      const lecSolved = lec.problems.filter((p) => sheetDone[p.id]).length;
      const lecKey = st.topic + "::" + lec.subTopic;
      const lecOpen = filtering || !!sheetOpen[lecKey];

      const rows = probs.map((p) => {
        const isDone = !!sheetDone[p.id];
        const isStar = !!sheetStar[p.id];
        const diffCls = (p.difficulty || "").toLowerCase();
        return `<div class="trk-row${isDone ? " solved" : ""}" data-id="${esc(p.id)}">
          <input type="checkbox"${isDone ? " checked" : ""} aria-label="Mark ${esc(p.title)} solved">
          ${p.url ? `<a class="trk-name" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : `<span class="trk-name">${esc(p.title)}</span>`}
          <span class="trk-badge ${diffCls}">${esc(p.difficulty)}</span>
          ${p.video ? `<a class="trk-vid" href="${esc(p.video)}" target="_blank" rel="noopener" title="Video solution">▶</a>` : ""}
          <button class="trk-star${isStar ? " on" : ""}" title="Bookmark for revision" aria-label="Star problem">${isStar ? "★" : "☆"}</button>
        </div>`;
      }).join("");

      lecHtml.push(`
        <details class="trk-lec" data-key="${esc(lecKey)}"${lecOpen ? " open" : ""}>
          <summary><span class="trk-step-title">${esc(lec.subTopic)}</span><span class="trk-count">${lecSolved}/${lec.problems.length}</span></summary>
          <div class="trk-list">${rows}</div>
        </details>`);
    }

    if (!lecHtml.length) continue;
    shownSteps++;
    const stepOpen = filtering || !!sheetOpen[st.topic];
    const stepPct = stepProblems.length ? Math.round((stepSolved / stepProblems.length) * 100) : 0;
    html += `
      <details class="trk-step" data-key="${esc(st.topic)}"${stepOpen ? " open" : ""}>
        <summary><span class="trk-step-title">${esc(st.topic)}</span><span class="trk-count">${stepSolved}/${stepProblems.length}</span><span class="trk-mini-bar"><i style="width:${stepPct}%"></i></span></summary>
        ${lecHtml.join("")}
      </details>`;
  }

  if (!shownSteps) html += `<p class="nav-none">No matching problems.</p>`;

  const y = window.scrollY;
  el.innerHTML = html;

  const qInput = $("#trk-q");
  qInput.addEventListener("input", (e) => {
    trkFilter.q = e.target.value;
    const pos = e.target.selectionStart;
    renderTracker({ keepScroll: true }).then(() => {
      const inp = $("#trk-q");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
  });
  $("#trk-diff").addEventListener("change", (e) => { trkFilter.diff = e.target.value; renderTracker({ keepScroll: true }); });
  $("#trk-status").addEventListener("change", (e) => { trkFilter.status = e.target.value; renderTracker({ keepScroll: true }); });

  el.querySelectorAll("details[data-key]").forEach((d) => {
    d.addEventListener("toggle", () => {
      if (!filtering) { sheetOpen[d.dataset.key] = d.open; store.set("sheet_open", sheetOpen); }
    });
  });

  el.querySelectorAll(".trk-row input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const id = e.target.closest(".trk-row").dataset.id;
      if (e.target.checked) sheetDone[id] = true; else delete sheetDone[id];
      store.set("sheet_done", sheetDone);
      renderTracker({ keepScroll: true });
    });
  });

  el.querySelectorAll(".trk-star").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.target.closest(".trk-row").dataset.id;
      if (sheetStar[id]) delete sheetStar[id]; else sheetStar[id] = true;
      store.set("sheet_star", sheetStar);
      renderTracker({ keepScroll: true });
    });
  });

  if (opts.keepScroll) window.scrollTo(0, y);
  else window.scrollTo(0, 0);
}

/* ---------- Start ---------- */
(async function init() {
  applyTheme();
  applyLang();
  try { await loadTree(); }
  catch {
    $("#content").innerHTML =
      "<h1>Could not load notes</h1>" +
      "<p><code>notes/index.json</code> was not found. Run <code>node build.js</code> in your terminal and use <code>npm start</code> for local preview.</p>";
    return;
  }
  startLive();
  route();
})();
