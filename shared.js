/* ============================================================
   GRC Revision Guide — shared layout, flashcards, checklists
   Vanilla JS, no build step.
   ============================================================ */

const NAV_LINKS = [
  { href: "index.html", label: "Home" },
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

function renderHeader() {
  const active = currentPage();
  const links = NAV_LINKS.map(
    (l) =>
      `<a href="${l.href}"${l.href === active ? ' class="active" aria-current="page"' : ""}>${l.label}</a>`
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
