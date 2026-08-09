(function () {
  const HUB = {
    bl: { href: "watch-parties.html", label: "BL Community Meetups", eyebrow: "BL Community Meetup" },
    kpop: { href: "kpop-crossover-nights.html", label: "K-pop Crossover Nights", eyebrow: "K-pop Crossover Night" },
    collab: { href: "collaborations.html", label: "Collaborations", eyebrow: "Collaboration" },
    popup: { href: "popups-partnerships.html", label: "Pop-ups & Partnerships", eyebrow: "Pop-up & Partnership" }
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNotFound(main) {
    main.innerHTML = `
      <section class="section-block" style="padding-top:2.5rem">
        <a class="event-detail-back" href="events.html">&larr; Back to Events</a>
        <h1>Event not found</h1>
        <p style="color:var(--muted)">This recap may have moved. Head back to the events hub to find it.</p>
        <div class="button-row" style="margin-top:1rem"><a class="btn" href="events.html">Browse events</a></div>
      </section>`;
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const category = params.get("cat");
    const slug = params.get("slug");
    const main = document.getElementById("main");
    const hub = HUB[category];
    const ev = hub ? window.BLXKPOP_findEvent(category, slug) : null;

    if (!hub || !ev) {
      renderNotFound(main);
      return;
    }

    document.title = `${ev.title} | BLxKpopCrew`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", `${ev.title} — recap with photos from BLxKpopCrew.`);

    const pills = [hub.eyebrow, ev.dateLabel, ev.city, ev.venue]
      .filter(Boolean)
      .map(p => `<span class="pill">${esc(p)}</span>`)
      .join("");

    const descHtml = ev.description.map(p => `<p style="color:var(--muted)">${p}</p>`).join("");

    const photosHtml = ev.photos.map((src, i) => `
      <figure class="photo${i === 0 ? " logo-photo" : ""}" style="transition-delay:${Math.min(i, 10) * 70}ms">
        <img loading="lazy" src="${src}" alt="${esc(ev.title)} photo ${i + 1}" />
      </figure>`).join("");

    main.innerHTML = `
      <section class="section-block" style="padding-top:2.5rem">
        <a class="event-detail-back" href="${hub.href}">&larr; Back to ${esc(hub.label)}</a>
        <p class="eyebrow">${esc(hub.eyebrow)}${ev.dateLabel ? " · " + esc(ev.dateLabel) : ""}</p>
        <h1>${esc(ev.title)}</h1>
        <div class="event-detail-meta">${pills}</div>
        <div class="split" style="margin-bottom:3rem">
          <div>
            <h2 style="font-size:1.5rem;margin-bottom:0.75rem">About this event</h2>
            ${descHtml}
          </div>
          <figure class="hero-media" style="max-height:420px">
            <img src="${ev.cover}" alt="${esc(ev.title)}" />
            <figcaption class="hero-note">
              <strong>${esc(ev.title)}</strong>
              <span>${[ev.city, ev.dateLabel].filter(Boolean).join(" · ")}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section class="section-block" aria-labelledby="photos-title">
        <div class="section-head">
          <div>
            <p class="eyebrow">Event photos</p>
            <h2 id="photos-title">Moments from the day.</h2>
          </div>
        </div>
        <div class="event-photos-grid">${photosHtml}</div>
      </section>

      <section class="section-block" aria-labelledby="rsvp-title">
        <div class="event-rsvp-band">
          <p class="eyebrow">More from the crew</p>
          <h2 id="rsvp-title">See every ${esc(hub.label)}.</h2>
          <div class="button-row" style="justify-content:center">
            <a class="btn" href="${hub.href}">Back to ${esc(hub.label)}</a>
            <a class="btn secondary" href="index.html#contact">Contact us</a>
          </div>
        </div>
      </section>`;

    revealPhotos(main);
  }

  function revealPhotos(main) {
    const photos = main.querySelectorAll(".event-photos-grid .photo");
    if (!("IntersectionObserver" in window)) {
      photos.forEach(p => p.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    photos.forEach(p => observer.observe(p));
  }

  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", init) : init();
})();
