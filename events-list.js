(function () {
  const config = window.EVENTS_LIST_CONFIG;
  if (!config) return;

  const HUB = {
    bl: { href: "watch-parties.html" },
    kpop: { href: "kpop-crossover-nights.html" },
    collab: { href: "collaborations.html" },
    popup: { href: "popups-partnerships.html" }
  };

  const ALL_EVENTS = (window.BLXKPOP_EVENTS && window.BLXKPOP_EVENTS[config.category]) || [];

  let activeFilter = "all";
  let activeDate = "all";
  let searchQuery = "";
  let debounceTimer;

  const chipsEl = document.getElementById("wp-chips");
  const dateChipsEl = document.getElementById("wp-date-chips");
  const rowsEl = document.getElementById("wp-rows");
  const emptyEl = document.getElementById("wp-empty");
  const searchEl = document.getElementById("wp-search");
  const noticeEl = document.getElementById("wp-notice");

  function renderChips() {
    const filters = ["All", "Upcoming", "Past"];
    chipsEl.innerHTML = filters.map(f => {
      const val = f.toLowerCase();
      const active = activeFilter === val ? " wp-chip--active" : "";
      return `<button class="wp-chip${active}" data-filter="${val}">${f}</button>`;
    }).join("");
    chipsEl.querySelectorAll(".wp-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderChips();
        buildRows();
      });
    });
  }

  function yearOf(ev) {
    return (ev.sortKey || "").slice(0, 4);
  }

  function renderDateChips() {
    if (!dateChipsEl) return;
    const years = Array.from(new Set(ALL_EVENTS.map(yearOf).filter(Boolean))).sort((a, b) => b.localeCompare(a));
    if (years.length < 2) {
      dateChipsEl.hidden = true;
      dateChipsEl.innerHTML = "";
      return;
    }
    dateChipsEl.hidden = false;
    const options = ["all", ...years];
    dateChipsEl.innerHTML = options.map(y => {
      const label = y === "all" ? "All years" : y;
      const active = activeDate === y ? " wp-chip--active" : "";
      return `<button class="wp-chip${active}" data-year="${y}">${label}</button>`;
    }).join("");
    dateChipsEl.querySelectorAll(".wp-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        activeDate = btn.dataset.year;
        renderDateChips();
        buildRows();
      });
    });
  }

  function getVisible() {
    return ALL_EVENTS.filter(ev => {
      const matchFilter = activeFilter === "all" || ev.status === activeFilter;
      const matchDate = activeDate === "all" || yearOf(ev) === activeDate;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || [ev.title, ev.city, ev.venue, ev.tagline].some(f => f && f.toLowerCase().includes(q));
      return matchFilter && matchDate && matchSearch;
    });
  }

  function detailLink(ev) {
    return `event-detail.html?cat=${config.category}&slug=${encodeURIComponent(ev.slug)}`;
  }

  function renderCard(ev) {
    const el = document.createElement("a");
    el.className = "wp-card";
    el.href = detailLink(ev);
    el.setAttribute("role", "listitem");

    const badgeClass = { upcoming: "wp-badge--upcoming", past: "wp-badge--past" }[ev.status] || "wp-badge--upcoming";
    const badgeLabel = ev.status.charAt(0).toUpperCase() + ev.status.slice(1);
    const metaLine = config.showDate
      ? [ev.dateLabel, ev.city].filter(Boolean).join(" · ")
      : [config.cardMetaPrefix, ev.city].filter(Boolean).join(" · ");
    const desc = (ev.tagline || "").slice(0, 110);

    el.innerHTML = `
      <div class="wp-card-thumb">
        <img src="${ev.cover}" alt="" loading="lazy" />
        <span class="wp-badge ${badgeClass}">${badgeLabel}</span>
        <div class="wp-card-overlay">
          <span class="wp-ov-title">${ev.title}</span>
          <p class="wp-ov-meta">${metaLine}</p>
          <p class="wp-ov-desc">${desc}</p>
        </div>
      </div>
      <div class="wp-card-info">
        <p class="wp-card-title">${ev.title}</p>
        <p class="wp-card-meta">${metaLine}</p>
        <span class="wp-card-cta">View recap →</span>
      </div>`;
    return el;
  }

  function buildRows() {
    const visible = getVisible();
    rowsEl.innerHTML = "";

    if (!visible.length) {
      emptyEl.hidden = false;
      return;
    }
    emptyEl.hidden = true;

    const groups = [
      { label: "Coming Up", items: visible.filter(e => e.status === "upcoming") },
      { label: "Past Events", items: visible.filter(e => e.status === "past") }
    ].filter(g => g.items.length);

    groups.forEach(group => {
      const section = document.createElement("div");
      const scrollId = "scroll-" + group.label.replace(/\s+/g, "-").toLowerCase();

      section.innerHTML = `
        <div class="wp-row-header">
          <span class="wp-row-title">${group.label}</span>
          <div class="wp-row-arrows">
            <button class="wp-arrow" data-dir="-1" aria-label="Scroll left">&#8592;</button>
            <button class="wp-arrow" data-dir="1" aria-label="Scroll right">&#8594;</button>
          </div>
        </div>
        <div class="wp-scroll" id="${scrollId}"></div>`;

      const scroll = section.querySelector(".wp-scroll");
      group.items.forEach(ev => scroll.appendChild(renderCard(ev)));

      section.querySelectorAll(".wp-arrow").forEach(btn => {
        btn.addEventListener("click", () => {
          scroll.scrollBy({ left: parseInt(btn.dataset.dir) * 280, behavior: "smooth" });
        });
      });

      rowsEl.appendChild(section);
    });
  }

  function init() {
    const hero = document.getElementById("wp-hero");
    const featured = ALL_EVENTS[0];
    if (hero && featured) {
      hero.classList.add("wp-hero--has-image");
      hero.innerHTML = `
        <img class="wp-hero-img" src="${featured.cover}" alt="" loading="lazy" />
        <div class="wp-hero-gradient"></div>
        <div class="wp-hero-content page-shell">
          <p class="eyebrow">${config.eyebrow}</p>
          <h1 class="wp-hero-title">${config.heroTitle}</h1>
          <p class="wp-hero-desc">${config.heroDesc}</p>
        </div>`;
    }

    if (noticeEl && !ALL_EVENTS.some(e => e.status === "upcoming")) {
      noticeEl.hidden = false;
      noticeEl.textContent = config.noComingUpText || "No confirmed upcoming date yet — announcements coming soon.";
    }

    renderChips();
    renderDateChips();
    buildRows();

    if (searchEl) {
      searchEl.addEventListener("input", () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          searchQuery = searchEl.value.trim();
          buildRows();
        }, 200);
      });
    }
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
