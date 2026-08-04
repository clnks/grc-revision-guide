/* ============================================================
   GRC Revision Guide — shared layout, flashcards, checklists
   Vanilla JS, no build step.
   ============================================================ */

const NAV_LINKS = [
  { href: "index.html", label: "Home" },
  { href: "paths.html", label: "Learning Paths" },
  { href: "fundamentals.html", label: "Fundamentals" },
  { href: "risk-management.html", label: "Risk" },
  { href: "iso27001.html", label: "ISO 27001" },
  { href: "cyber-essentials.html", label: "Cyber Essentials" },
  { href: "pci-dss.html", label: "PCI DSS" },
  { href: "nist-csf.html", label: "NIST CSF" },
  { href: "data-protection.html", label: "Data Protection" },
  { href: "vendor-management.html", label: "Vendor Risk" },
  { href: "audit.html", label: "Audit" },
  { href: "interview.html", label: "Interview Bank" },
  { href: "glossary.html", label: "Glossary" },
  { href: "roadmap.html", label: "6-Month Plan" },
];

function currentPage() {
  const path = window.location.pathname.split("/").pop();
  return path === "" ? "index.html" : path;
}

function isNavActive(href, active) {
  if (href === active) return true;
  if (href === "paths.html" && /^path-/.test(active)) return true;
  return false;
}

function renderHeader() {
  const active = currentPage();
  const links = NAV_LINKS.map(
    (l) =>
      `<a href="${l.href}"${isNavActive(l.href, active) ? ' class="active" aria-current="page"' : ""}>${l.label}</a>`
  ).join("");

  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="nav-inner">
      <a class="brand" href="index.html"><span class="dot">●</span> GRC Revision Guide</a>
      <button class="menu-toggle" id="menuToggle" aria-label="Toggle menu">☰</button>
      <nav class="main-nav" id="mainNav">${links}</nav>
    </div>
  `;
  document.body.prepend(header);

  const toggle = header.querySelector("#menuToggle");
  const nav = header.querySelector("#mainNav");
  toggle.addEventListener("click", () => nav.classList.toggle("open"));
}

function renderFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <p>Personal revision notes for breaking into GRC &amp; data protection roles.
    Built for active recall — not a substitute for the official ISO/NIST/ICO texts.</p>
  `;
  document.body.appendChild(footer);
}

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
});

/* ============================================================
   Flashcard deck
   usage: <div class="flashcard-deck" data-deck="iso27001-clauses"></div>
   plus FLASHCARD_DECKS["iso27001-clauses"] = [{q, a}, ...] in data.js
   ============================================================ */
function initFlashcardDecks() {
  document.querySelectorAll(".flashcard-deck[data-deck]").forEach((el) => {
    const deckId = el.dataset.deck;
    const cards = (window.FLASHCARD_DECKS && window.FLASHCARD_DECKS[deckId]) || [];
    if (!cards.length) return;

    let order = shuffleArray([...cards.keys()]);
    let idx = 0;
    let showingAnswer = false;
    const lsKey = `grc.flash.${deckId}.known`;
    let known = new Set(JSON.parse(localStorage.getItem(lsKey) || "[]"));

    el.innerHTML = `
      <div class="flashcard" tabindex="0" role="button" aria-label="Flip card"></div>
      <div class="flashcard-controls">
        <span class="counter"></span>
        <div class="btns">
          <button class="ghost" data-act="known">Mark known ✓</button>
          <button class="ghost" data-act="shuffle">Shuffle</button>
          <button class="primary" data-act="next">Next →</button>
        </div>
      </div>
    `;

    const cardEl = el.querySelector(".flashcard");
    const counterEl = el.querySelector(".counter");

    function render() {
      const cardIdx = order[idx];
      const card = cards[cardIdx];
      const knownTag = known.has(cardIdx) ? " · known" : "";
      cardEl.classList.toggle("is-answer", showingAnswer);
      cardEl.innerHTML = `
        <span class="face-label">${showingAnswer ? "Answer" : "Question"}</span>
        <span>${showingAnswer ? card.a : card.q}</span>
      `;
      counterEl.textContent = `Card ${idx + 1} of ${cards.length}${knownTag}`;
    }

    function flip() { showingAnswer = !showingAnswer; render(); }
    function next() {
      showingAnswer = false;
      idx = (idx + 1) % order.length;
      render();
    }
    function reshuffle() {
      order = shuffleArray([...cards.keys()]);
      idx = 0;
      showingAnswer = false;
      render();
    }
    function markKnown() {
      known.add(order[idx]);
      localStorage.setItem(lsKey, JSON.stringify([...known]));
      next();
    }

    cardEl.addEventListener("click", flip);
    cardEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    });
    el.querySelector('[data-act="next"]').addEventListener("click", next);
    el.querySelector('[data-act="shuffle"]').addEventListener("click", reshuffle);
    el.querySelector('[data-act="known"]').addEventListener("click", markKnown);

    render();
  });
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ============================================================
   Checklist with localStorage persistence + progress bar
   usage: <ul class="checklist" data-checklist="month1">
            <li data-id="m1-1"><input type="checkbox"><label>...</label></li>
          </ul>
          <div class="progress-row"><div class="progress-track">
            <div class="progress-fill" data-progress-for="month1"></div>
          </div><span class="pct" data-pct-for="month1"></span></div>
   ============================================================ */
function initChecklists() {
  document.querySelectorAll(".checklist[data-checklist]").forEach((list) => {
    const groupId = list.dataset.checklist;
    const lsKey = `grc.checklist.${groupId}`;
    const saved = new Set(JSON.parse(localStorage.getItem(lsKey) || "[]"));
    const items = [...list.querySelectorAll("li[data-id]")];

    items.forEach((li) => {
      const id = li.dataset.id;
      const checkbox = li.querySelector('input[type="checkbox"]');
      const labelText = li.querySelector("label")?.textContent || "";
      checkbox.id = checkbox.id || `${groupId}-${id}`;
      const label = li.querySelector("label");
      if (label) label.setAttribute("for", checkbox.id);

      checkbox.checked = saved.has(id);
      li.classList.toggle("done", checkbox.checked);

      checkbox.addEventListener("change", () => {
        if (checkbox.checked) saved.add(id); else saved.delete(id);
        localStorage.setItem(lsKey, JSON.stringify([...saved]));
        li.classList.toggle("done", checkbox.checked);
        updateProgress();
      });
    });

    function updateProgress() {
      const total = items.length;
      const done = items.filter((li) => saved.has(li.dataset.id)).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      document.querySelectorAll(`[data-progress-for="${groupId}"]`).forEach((bar) => {
        bar.style.transform = 'scaleX(' + pct / 100 + ')';
      });
      document.querySelectorAll(`[data-pct-for="${groupId}"]`).forEach((el) => {
        el.textContent = `${pct}% (${done}/${total})`;
      });
    }

    updateProgress();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initFlashcardDecks();
  initChecklists();
});

/* ============================================================
   Accordions (interview bank)
   usage: <div class="acc">
            <button class="acc-head">
              <span><span class="acc-tag">…</span><span class="acc-q">…</span></span>
              <span class="acc-arr">+</span>
            </button>
            <div class="acc-body"><div class="acc-inner"><div class="acc-pad">…</div></div></div>
          </div>
   ============================================================ */
function initAccordions() {
  document.querySelectorAll(".acc .acc-head").forEach((head) => {
    head.addEventListener("click", () => {
      head.closest(".acc").classList.toggle("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", initAccordions);

/* ============================================================
   Glossary search filter
   usage: <input class="search-input" data-glossary-search>
   ============================================================ */
function initGlossarySearch() {
  const input = document.querySelector("[data-glossary-search]");
  if (!input) return;
  const rows = [...document.querySelectorAll(".acronym-row")];
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    rows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(q) ? "" : "none";
    });
  });
}

document.addEventListener("DOMContentLoaded", initGlossarySearch);

/* ============================================================
   Learning paths (from Privacy in Practice practice areas)
   usage: <main class="wrap" id="path-root" data-path="dp"></main>
          + learning-paths.js
   ============================================================ */
function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getLearningPath(id) {
  return (window.LEARNING_PATHS || []).find((p) => p.id === id) || null;
}

function renderPathsLanding(root) {
  const paths = window.LEARNING_PATHS || [];
  if (!root || !paths.length) return;

  root.innerHTML = `
    <section class="hero">
      <span class="eyebrow">Study tracks</span>
      <h1>Practice-area learning paths</h1>
      <p class="lead">
        Structured curricula for each compliance discipline — study phases you can check off,
        certification ladders, portfolio artefacts to build, and reading lists.
        Use these when topic notes alone feel too surface-level.
      </p>
    </section>
    <h2>Choose a path</h2>
    <div class="grid">
      ${paths
        .map(
          (p) => `
        <div class="card">
          <a class="card-link" href="path-${escHtml(p.id)}.html">
            <span class="card-icon">${escHtml(p.glyph)}</span>
            <span class="tag">${escHtml(p.kicker)}</span>
            <h3>${escHtml(p.label)}</h3>
            <p>${escHtml(p.oneliner)}</p>
          </a>
        </div>`
        )
        .join("")}
    </div>
    <div class="note-box">
      <p><strong>How to use:</strong> pick one path, work the phase checklists in order, build at least two portfolio artefacts, then drill the related topic flashcards. Progress is saved in this browser.</p>
    </div>
  `;
}

function renderLearningPath(root) {
  const id = root?.dataset?.path;
  const path = getLearningPath(id);
  if (!root || !path) {
    if (root) {
      root.innerHTML = `<section class="hero"><h1>Path not found</h1><p class="lead"><a href="paths.html">Back to learning paths</a></p></section>`;
    }
    return;
  }

  document.title = `${path.label} path — GRC Revision Guide`;

  const topicLinks = (window.PATH_TOPIC_LINKS && window.PATH_TOPIC_LINKS[id]) || [];
  const phaseBlocks = path.phases
    .map((phase) => {
      const checklistId = `path-${path.id}-phase-${phase.n}`;
      const items = (phase.beats || [])
        .map(
          (beat, i) =>
            `<li data-id="b${i}"><input type="checkbox"><label>${escHtml(beat)}</label></li>`
        )
        .join("");
      return `
        <div class="month-block path-phase">
          <h3>Phase ${escHtml(phase.n)} — ${escHtml(phase.title)} <span class="month-tag">${escHtml(phase.blurb)}</span></h3>
          <div class="progress-row">
            <span class="label">Phase ${escHtml(phase.n)}</span>
            <div class="progress-track"><div class="progress-fill" data-progress-for="${checklistId}"></div></div>
            <span class="pct" data-pct-for="${checklistId}"></span>
          </div>
          <ul class="checklist" data-checklist="${checklistId}">${items}</ul>
        </div>`;
    })
    .join("");

  const certRows = (path.certs || [])
    .map(
      (c) => `
      <tr>
        <td><strong>${escHtml(c.name)}</strong><div class="muted-line">${escHtml(c.issuer)}</div></td>
        <td>${escHtml(c.level)}</td>
        <td>${escHtml(c.cost)}</td>
        <td>${escHtml(c.note)}</td>
      </tr>`
    )
    .join("");

  const portfolioCards = (path.portfolio || [])
    .map(
      (item) => `
      <div class="card path-artefact">
        <span class="tag">Portfolio</span>
        <h3>${escHtml(item.name)}</h3>
        <p>${escHtml(item.purpose)}</p>
        <p class="artefact-contents"><strong>Include:</strong> ${escHtml(item.contents)}</p>
      </div>`
    )
    .join("");

  const differentiate = (path.differentiate || [])
    .map(
      (d) => `
      <div class="note-box">
        <h3>${escHtml(d.head)}</h3>
        <p>${escHtml(d.body)}</p>
      </div>`
    )
    .join("");

  const pubs = (path.publications || [])
    .map((pub) => {
      const title = pub.url
        ? `<a href="${escHtml(pub.url)}" target="_blank" rel="noopener">${escHtml(pub.title)}</a>`
        : escHtml(pub.title);
      return `
        <tr>
          <td>${title}</td>
          <td>${escHtml(pub.author)}</td>
          <td>${escHtml(pub.type)}</td>
          <td>${escHtml(pub.note)}</td>
        </tr>`;
    })
    .join("");

  const faqs = (path.faq || [])
    .map(
      (f) => `
      <div class="acc">
        <button class="acc-head" type="button">
          <span><span class="acc-tag">FAQ</span><span class="acc-q">${escHtml(f.q)}</span></span>
          <span class="acc-arr">+</span>
        </button>
        <div class="acc-body"><div class="acc-inner"><div class="acc-pad"><p>${escHtml(f.a)}</p></div></div></div>
      </div>`
    )
    .join("");

  const topicBlock = topicLinks.length
    ? `
      <h2>Related topic guides</h2>
      <p>Revision notes and flashcards that support this path:</p>
      <ul class="path-related">
        ${topicLinks
          .map((t) => `<li><a href="${escHtml(t.href)}">${escHtml(t.label)}</a></li>`)
          .join("")}
      </ul>`
    : "";

  root.innerHTML = `
    <section class="hero">
      <span class="eyebrow">${escHtml(path.kicker)}</span>
      <h1>${escHtml(path.glyph)} ${escHtml(path.label)}</h1>
      <p class="lead">${escHtml(path.oneliner)}</p>
      <p class="path-back"><a href="paths.html">← All learning paths</a></p>
    </section>

    <h2>Why this path</h2>
    <div class="two-col">
      <div class="note-box"><h3>Why it matters</h3><p>${escHtml(path.about.why)}</p></div>
      <div class="note-box"><h3>Who it's for</h3><p>${escHtml(path.about.who)}</p></div>
    </div>
    <div class="note-box warn"><h3>Shape of the work</h3><p>${escHtml(path.about.shape)}</p></div>

    ${topicBlock}

    <h2>Study phases</h2>
    <p>Work these in order. Each beat is a checklist item — tick as you learn or practise it.</p>
    ${phaseBlocks}

    <h2>Certification ladder</h2>
    <table>
      <thead><tr><th>Certification</th><th>Level</th><th>Cost</th><th>Notes</th></tr></thead>
      <tbody>${certRows}</tbody>
    </table>

    <h2>Portfolio artefacts</h2>
    <p>Build proof employers can open — not just certificates. Aim for two strong pieces before applying.</p>
    <div class="grid">${portfolioCards}</div>

    <h2>How to stand out</h2>
    ${differentiate}

    <h2>Reading &amp; signals</h2>
    <table>
      <thead><tr><th>Source</th><th>Author</th><th>Type</th><th>Why</th></tr></thead>
      <tbody>${pubs}</tbody>
    </table>

    <h2>FAQ</h2>
    ${faqs}
  `;

  initChecklists();
  initAccordions();
}

document.addEventListener("DOMContentLoaded", () => {
  const pathRoot = document.getElementById("path-root");
  if (pathRoot) {
    if (pathRoot.dataset.path) renderLearningPath(pathRoot);
    else renderPathsLanding(pathRoot);
  }
});
