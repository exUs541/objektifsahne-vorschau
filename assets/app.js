/* Renders the programme (next show, list, months, archive) from data/events.js. No dependencies. */
(() => {
  "use strict";

  const lang = document.documentElement.lang;
  const locale = { de: "de-DE", tr: "tr-TR" }[lang];
  const ZONE = "Europe/Berlin";
  const IMG = "../assets/img/";

  const L = {
    de: {
      today: "Heute", tomorrow: "Morgen", time: (t) => `${t} Uhr`, from: (p) => `ab ${p}`,
      tickets: "Tickets kaufen", calendar: "In den Kalender", cancelled: "Abgesagt", soldout: "Ausverkauft",
      own: "Eigenproduktion", guest: "Gastspiel", festival: "Festival",
      noDate: "Zurzeit ist kein neuer Termin angesetzt.", next: "Nächster Termin",
      over: "Diese Vorstellung ist vorbei.", off: "Diese Vorstellung findet nicht statt.", toProgramme: "Aktuelles Programm",
      share: "Teilen", poster: "Plakat",
      online: "Tickets online kaufen", venue: (p) => `oder ${p} im Haus`,
      yes: "Ja", noVoices: "Noch keine Stimmen. Sei die erste Stimme.", writeVoice: "Warst du dabei? Schreib uns.", post: "Beitrag ansehen",
      sample: "Beispiel", sampleName: "Vorname", sampleText: "Hier steht, was ein Gast über den Abend schreibt: was gefallen hat und worauf man sich einstellen kann.",
      photo: "Foto", video: "Video", photos: "Fotos", pickYear: "Jahr wählen",
      nPhotos: (n) => (n === 1 ? "1 Foto" : `${n} Fotos`), nVideos: (n) => (n === 1 ? "1 Video" : `${n} Videos`), close: "Schließen", prev: "Vorheriges", next: "Nächstes",
      soon: "Nach der Vorstellung erscheinen hier Fotos und Videos vom Abend.", noShots: "Von diesem Abend gibt es noch keine Fotos und Videos.",
      shotAlt: (kind, title) => `${kind} von „${title}“`,
      empty: "Zurzeit sind keine weiteren Termine veröffentlicht. Neue Vorstellungen kündigen wir hier und auf Instagram an.",
      noneNext: "Der nächste Termin wird bald bekannt gegeben.", shows: (n) => (n === 1 ? "1 Termin" : `${n} Termine`), in: "in",
      genre: { comedy: "Komödie", standup: "Stand-up", sketch: "Interaktive Comedy", theatre: "Theater", storytelling: "Erzähltheater", party: "Party", festival: "Festival" }
    },
    tr: {
      today: "Bugün", tomorrow: "Yarın", time: (t) => t, from: (p) => `${p}'dan başlayan`,
      tickets: "Bilet al", calendar: "Takvime ekle", cancelled: "İptal edildi", soldout: "Tükendi",
      own: "Kendi yapımımız", guest: "Konuk oyun", festival: "Festival",
      noDate: "Şu anda planlanmış yeni bir tarih yok.", next: "Sıradaki tarih",
      over: "Bu gösteri sona erdi.", off: "Bu gösteri yapılmayacak.", toProgramme: "Güncel program",
      share: "Paylaş", poster: "Afiş",
      online: "Online bilet al", venue: (p) => `ya da salonda ${p}`,
      yes: "Evet", noVoices: "Henüz yorum yok. İlk yorum sizden olsun.", writeVoice: "İzlediniz mi? Bize yazın.", post: "Gönderiyi gör",
      sample: "Örnek", sampleName: "Ad", sampleText: "Burada bir seyircinin gece hakkında yazdıkları yer alır: neyi beğendiği ve neye hazırlıklı olunabileceği.",
      photo: "Fotoğraf", video: "Video", photos: "Fotoğraflar", pickYear: "Yıl seçin",
      nPhotos: (n) => `${n} fotoğraf`, nVideos: (n) => `${n} video`, close: "Kapat", prev: "Önceki", next: "Sonraki",
      soon: "Gösteriden sonra akşamın fotoğraf ve videoları burada yer alacak.", noShots: "Bu akşamdan henüz fotoğraf ya da video yok.",
      shotAlt: (kind, title) => `“${title}” gösterisinden ${kind.toLowerCase()}`,
      empty: "Şu anda duyurulmuş başka etkinlik yok. Yeni gösterileri burada ve Instagram'da duyuruyoruz.",
      noneNext: "Bir sonraki tarih yakında duyurulacak.", shows: (n) => `${n} etkinlik`, in: "",
      genre: { comedy: "Komedi", standup: "Stand-up", sketch: "İnteraktif komedi", theatre: "Tiyatro", storytelling: "Anlatı tiyatrosu", party: "Parti", festival: "Festival" }
    }
  }[lang];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- dates: everything is compared as local Nuremberg time ---------- */
  const berlin = (ms) => new Intl.DateTimeFormat("sv-SE", {
    timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
  }).format(ms).replace(" ", "T");

  /* Preview another day with ?date=2027-01-20 in the address. */
  const preview = new URLSearchParams(location.search).get("date");
  const isPreview = /^\d{4}-\d{2}-\d{2}$/.test(preview || "");
  const now = isPreview ? `${preview}T12:00` : berlin(Date.now());
  const cutoff = isPreview ? `${preview}T09:00` : berlin(Date.now() - 3 * 36e5);
  const today = now.slice(0, 10);

  const utc = (iso) => new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  const addDays = (iso, n) => new Date(utc(iso).getTime() + n * 864e5).toISOString().slice(0, 10);
  const fmt = (iso, opts) => new Intl.DateTimeFormat(locale, { timeZone: "UTC", ...opts }).format(utc(iso));
  const time = (e) => L.time(e.start.slice(11, 16));
  /* 15 € stays "15 €", 16.52 becomes "16,52 €". */
  const eur = (n) => `${new Intl.NumberFormat(locale, { minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n)} €`;
  const price = (e) => (e.priceFrom ? L.from(eur(e.price)) : eur(e.price));
  const relative = (iso) => (iso.slice(0, 10) === today ? L.today : iso.slice(0, 10) === addDays(today, 1) ? L.tomorrow : "");

  /* Pages without dates do not load events.js. */
  const data = window.OKM_DATA || { programme: [], archive: [] };
  const all = [...data.programme].sort((a, b) => a.start.localeCompare(b.start));
  const upcoming = all.filter((e) => e.start > cutoff);
  /* Gallery id of a past entry: title and date. Keep in step with pastId in src/events.mjs. */
  const slug = (s) => s.toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const archive = [
    ...all.filter((e) => e.start <= cutoff && e.status !== "cancelled")
      .map((e) => ({ id: e.id, d: e.start.slice(0, 10), t: e.title, by: e.by || (e.kind === "own" ? "Objektif Sahne" : ""), page: e.id, cover: e.image ? IMG + e.image : "" })),
    ...(data.archive || []).map((a) => ({ ...a, id: a.id || `${slug(a.t)}-${a.d}`, cover: a.image ? IMG + a.image : a.img ? `${IMG}archive/${a.img}.webp` : "" }))
  ].sort((a, b) => b.d.localeCompare(a.d));

  /* ---------- next show ---------- */
  const nextBox = $("[data-next]");
  if (nextBox) {
    const e = upcoming.find((x) => !x.status);
    if (!e) {
      $("[data-next-body]", nextBox).innerHTML = `<p class="next-title">${L.noneNext}</p>`;
    } else {
      const rel = relative(e.start);
      $("[data-next-body]", nextBox).innerHTML = `
        <p class="next-date"><time datetime="${e.start}">${rel ? `<b>${rel}</b>, ` : ""}${fmt(e.start, { weekday: "long", day: "numeric", month: "long" })}<span>${time(e)}</span></time></p>
        <p class="next-title"><a href="${e.id}.html">${esc(e.title)}</a></p>
        <a class="btn btn-light" href="${e.tickets}" target="_blank" rel="noopener">${L.tickets}<span>${price(e)}</span></a>`;
    }
  }

  /* ---------- programme list ---------- */
  const row = (e) => {
    const off = e.status === "cancelled";
    const rel = relative(e.start);
    const media = e.image
      ? `<img src="${IMG}${e.image}" alt="" loading="lazy">`
      : `<span class="ev-noimg" aria-hidden="true"></span>`;
    const action = e.status
      ? `<p class="ev-status">${L[e.status]}</p>`
      : `<p class="ev-price">${price(e)}${e.atVenue ? `<small>${L.venue(eur(e.atVenue))}</small>` : ""}</p>
         <a class="btn" href="${e.tickets}" target="_blank" rel="noopener" aria-label="${L.tickets}: ${esc(e.title)}">${L.tickets}</a>
         <button class="link" type="button" data-ics="${e.id}" aria-label="${L.calendar}: ${esc(e.title)}">${L.calendar}</button>`;
    return `
      <li class="ev${off ? " is-off" : ""}" id="${e.id}" data-kind="${e.kind}">
        <time class="ev-date" datetime="${e.start}">
          <span class="ev-day">${fmt(e.start, { day: "numeric" })}</span>
          <span class="ev-when"><b>${rel || fmt(e.start, { weekday: "long" })}</b>${off ? "" : `<br>${time(e)}`}</span>
        </time>
        <div class="ev-media">${media}</div>
        <div class="ev-main">
          <h3><a href="${e.id}.html">${esc(e.title)}</a></h3>
          <p class="ev-meta">${L.genre[e.genre]}, ${L[e.kind]}</p>
          <p class="ev-text">${esc(e.text[lang])}</p>
        </div>
        <div class="ev-action">${action}</div>
      </li>`;
  };

  const renderList = (box, kind = "all") => {
    /* data-list="<id>" on the page of a show: list the other dates only. */
    const items = upcoming.filter((e) => (kind === "all" || e.kind === kind) && e.id !== box.dataset.list);
    if (!items.length) { box.innerHTML = `<p class="ev-empty">${L.empty}</p>`; return; }
    const months = Map.groupBy ? Map.groupBy(items, (e) => e.start.slice(0, 7)) : items.reduce((m, e) => {
      const k = e.start.slice(0, 7); m.set(k, [...(m.get(k) || []), e]); return m;
    }, new Map());
    box.innerHTML = [...months].map(([m, list]) => `
      <section class="ev-month" aria-label="${fmt(`${m}-01`, { month: "long", year: "numeric" })}">
        <h${box.dataset.level || 3} class="ev-month-name">${fmt(`${m}-01`, { month: "long" })} <span>${m.slice(0, 4)}</span></h${box.dataset.level || 3}>
        <ol>${list.map(row).join("")}</ol>
      </section>`).join("");
  };
  $$("[data-list]").forEach((box) => renderList(box));

  $$("[data-filter]").forEach((btn) => btn.addEventListener("click", () => {
    $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderList($("[data-list]"), btn.dataset.filter);
  }));

  /* ---------- plays page: next date of each production ---------- */
  $$("[data-play]").forEach((box) => {
    const e = upcoming.find((x) => x.title === box.dataset.play && !x.status);
    box.innerHTML = e
      ? `<a href="${e.id}.html">${L.next}: ${fmt(e.start, { day: "numeric", month: "long", year: "numeric" })}, ${time(e)}</a><a class="btn" href="${e.tickets}" target="_blank" rel="noopener">${L.tickets}</a>`
      : `<span class="note">${L.noDate}</span>`;
  });

  /* ---------- page of one show: date, price and state come from events.js, the rest is static ---------- */
  const facts = $("[data-event]");
  if (facts) {
    const e = all.find((x) => x.id === facts.dataset.event);
    const past = e.start <= cutoff;
    const off = e.status === "cancelled";
    const rel = past ? "" : relative(e.start);
    const day = fmt(e.start, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const buy = e.status
      ? `<p class="ev-status">${L[e.status]}</p>`
      : `<div class="buy-col"><a class="btn btn-red" href="${e.tickets}" target="_blank" rel="noopener">${e.atVenue ? L.online : L.tickets}<span>${price(e)}</span></a>${e.atVenue ? `<span class="event-venue">${L.venue(eur(e.atVenue))}</span>` : ""}</div>`;
    facts.classList.toggle("is-off", off || past);
    $("[data-meta]").textContent = `${L.genre[e.genre]}, ${L[e.kind]}`;
    facts.innerHTML = `
      <p class="event-date"><time datetime="${e.start}">${rel ? `<b>${rel}</b>, ` : ""}${day}</time>${off ? "" : `<span>${time(e)}</span>`}</p>
      ${off || past
        ? `<p class="event-state">${off ? `<b>${L.cancelled}.</b> ${L.off}` : L.over}</p>
           <a class="btn" href="programm.html">${L.toProgramme}</a>`
        : `<div class="event-buy">${buy}
             <button class="btn btn-line btn-share" type="button" data-share data-share-title="${esc(e.title)}" data-share-start="${e.start}" data-share-story="${e.id}">${window.OKM_SHARE_ICON}${L.share}</button>
             <button class="link" type="button" data-ics="${e.id}">${L.calendar}</button></div>`}`;
    const disc = $("[data-day]");
    if (disc) disc.innerHTML = `<b>${fmt(e.start, { day: "numeric" })}</b><span>${fmt(e.start, { month: "long" })}</span>`;
  }

  /* ---------- voices from the audience: only what data/voices.js lists, plus marked placeholders with ?beispiel ---------- */
  const demo = new URLSearchParams(location.search).has("beispiel");
  const subject = $("[data-voice-subject]");
  const titleOf = (key) => subject && [...subject.options].find((o) => o.value === key)?.text;
  if (subject && location.hash.startsWith("#zu-")) {
    subject.value = location.hash.slice(4);
    $("#formular").scrollIntoView();
  }
  $$("[data-voices]").forEach((box) => {
    const key = box.dataset.voices;
    const list = (window.OKM_VOICES?.voices || []).filter((v) => key === "all" || v.about === key)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (demo) list.push({ about: key, name: L.sampleName, date: today.slice(0, 7), text: L.sampleText, sample: true });
    if (!list.length) {
      box.innerHTML = box.hasAttribute("data-compact")
        ? `<p><a href="stimmen.html#zu-${key}">${L.writeVoice}</a></p>`
        : `<p class="ev-empty">${L.noVoices}</p>`;
      return;
    }
    box.innerHTML = `<ul class="voices">${list.map((v) => `
      <li${v.sample ? ' class="is-sample"' : ""}>${v.sample ? `<span class="voice-tag">${L.sample}</span>` : ""}
        <blockquote><p>${esc(v.text)}</p></blockquote>
        <p class="voice-by"><b>${esc(v.name)}</b>${[key === "all" && titleOf(v.about), fmt(`${v.date}-01`, { month: "long", year: "numeric" })].filter(Boolean).map((x) => `, ${esc(x)}`).join("")}</p>
        ${/^https:\/\//.test(v.link || "") ? `<a href="${esc(v.link)}" target="_blank" rel="noopener">${L.post}</a>` : ""}</li>`).join("")}</ul>`;
  });

  /* ---------- photos and videos of a show: only what data/gallery.js lists, plus marked samples with ?beispiel ---------- */
  const MEDIA = "../media/";
  const SOURCE = { instagram: "Instagram", tiktok: "TikTok", facebook: "Facebook", youtube: "YouTube" };
  const SAMPLES = ["curtain-call", "entrikali-cast", "audience", "makeup", "stage-ensemble"]
    .map((n) => ({ src: `${IMG}${n}.webp`, thumb: `${IMG}${n}.webp`, sample: true }))
    .concat({ src: "../assets/video/festival-2025.mp4", still: `${IMG}fest-scene.webp`, thumb: `${IMG}fest-scene.webp`, video: true, sample: true });
  const shotsOf = (id, samples = demo) => (window.OKM_GALLERY?.items || []).filter((m) => m.show === id).map((m) => {
    const base = MEDIA + m.file.replace(/\.\w+$/, "");
    return { ...m, src: MEDIA + m.file, still: `${base}.webp`, thumb: `${base}-s.webp`, video: /\.mp4$/i.test(m.file) };
  }).concat(samples ? SAMPLES : []);

  const ICON = (d) => `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let box = null;
  let shots = [];
  let at = 0;
  const viewer = () => {
    if (box) return box;
    box = document.createElement("dialog");
    box.className = "lb";
    box.innerHTML = `
      <div class="lb-stage" data-lb-stage></div>
      <p class="lb-cap" data-lb-cap></p>
      <button class="lb-btn lb-close" type="button" data-lb="close" aria-label="${L.close}">${ICON("M6 6l12 12M18 6L6 18")}</button>
      <button class="lb-btn lb-prev" type="button" data-lb="-1" aria-label="${L.prev}">${ICON("M15 5l-7 7 7 7")}</button>
      <button class="lb-btn lb-next" type="button" data-lb="1" aria-label="${L.next}">${ICON("M9 5l7 7-7 7")}</button>`;
    document.body.append(box);
    box.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-lb]");
      if (btn) btn.dataset.lb === "close" ? box.close() : show(at + Number(btn.dataset.lb));
      else if (ev.target === box || ev.target.matches("[data-lb-stage]")) box.close();
    });
    box.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") { ev.preventDefault(); show(at + (ev.key === "ArrowLeft" ? -1 : 1)); }
    });
    /* Swipe sideways on phones. */
    let x0 = null;
    box.addEventListener("pointerdown", (ev) => { x0 = ev.isPrimary && ev.pointerType !== "mouse" && ev.target.tagName !== "VIDEO" ? ev.clientX : null; });
    box.addEventListener("pointerup", (ev) => {
      if (x0 !== null && Math.abs(ev.clientX - x0) > 50) show(at + (ev.clientX < x0 ? 1 : -1));
      x0 = null;
    });
    box.addEventListener("close", () => { $("[data-lb-stage]", box).innerHTML = ""; });
    return box;
  };
  const show = (i) => {
    at = (i + shots.length) % shots.length;
    const m = shots[at];
    const kind = m.video ? L.video : L.photo;
    $("[data-lb-stage]", box).innerHTML = m.video
      ? `<video src="${esc(m.src)}" poster="${esc(m.still)}" controls playsinline autoplay></video>`
      : `<img src="${esc(m.src)}" alt="${esc(m.alt?.[lang] || (m.poster ? `${L.poster}: ${shots.title}` : L.shotAlt(kind, shots.title)))}">`;
    $("[data-lb-cap]", box).innerHTML = `<span>${m.poster ? L.poster : m.sample ? L.sample : `${kind}: ${esc(m.by || "Objektif Kültür Merkezi")}${SOURCE[m.from] ? ` · ${SOURCE[m.from]}` : ""}`}${/^https:\/\//.test(m.link || "") ? ` <a href="${esc(m.link)}" target="_blank" rel="noopener">${L.post}</a>` : ""}</span>${shots.length > 1 ? `<span>${at + 1} / ${shots.length}</span>` : ""}`;
    box.classList.toggle("is-single", shots.length < 2);
  };

  const openViewer = (list, i) => {
    shots = list;
    viewer().showModal();
    show(i);
  };

  $$("[data-gallery]").forEach((grid) => {
    const id = grid.dataset.gallery;
    const list = shotsOf(id);
    const e = all.find((x) => x.id === id);
    if (!list.length) { grid.innerHTML = `<p class="ev-empty">${e && e.start > cutoff ? L.soon : L.noShots}</p>`; return; }
    list.title = grid.dataset.galleryTitle;
    grid.innerHTML = `<ul class="shots">${list.map((m, i) => `
      <li${m.sample ? ' class="is-sample"' : ""}><button type="button" data-shot="${i}">
        <img src="${esc(m.thumb)}" alt="${esc(m.alt?.[lang] || L.shotAlt(m.video ? L.video : L.photo, list.title))}" loading="lazy">
        ${m.video ? `<span class="shot-play" aria-hidden="true"></span>` : ""}${m.sample ? `<span class="voice-tag">${L.sample}</span>` : ""}</button></li>`).join("")}
    </ul>`;
    grid.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-shot]");
      if (!btn) return;
      openViewer(list, Number(btn.dataset.shot));
    });
  });
  /* The pictures make the page longer after the browser jumped to #galerie: jump again. */
  if (location.hash === "#galerie") $("#galerie")?.scrollIntoView();

  /* ---------- month overview ---------- */
  const months = $("[data-months]");
  if (months) {
    const first = today.slice(0, 7);
    const last = upcoming.length ? upcoming.at(-1).start.slice(0, 7) : first;
    const keys = [];
    for (let [y, m] = first.split("-").map(Number); keys.length < 6; m === 12 ? (y++, m = 1) : m++) {
      const key = `${y}-${String(m).padStart(2, "0")}`;
      keys.push(key);
      if (key >= last && keys.length >= 2) break;
    }
    /* 2024-01-01 was a Monday: take the weekday names from that week. */
    const heads = Array.from({ length: 7 }, (_, i) => {
      const iso = `2024-01-0${i + 1}`;
      return `<th scope="col" abbr="${fmt(iso, { weekday: "long" })}">${fmt(iso, { weekday: "short" }).slice(0, 3)}</th>`;
    }).join("");
    months.innerHTML = keys.map((key) => {
      const [y, m] = key.split("-").map(Number);
      const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
      const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
      const cells = [...Array(lead).fill("<td></td>"), ...Array.from({ length: days }, (_, i) => {
        const iso = `${key}-${String(i + 1).padStart(2, "0")}`;
        const ev = upcoming.filter((e) => e.start.startsWith(iso));
        const cls = [iso === today && "is-today", iso < today && "is-past"].filter(Boolean).join(" ");
        const label = ev.map((e) => `${e.title}${e.status ? `, ${L[e.status]}` : `, ${time(e)}`}`).join("; ");
        const inner = ev.length
          ? `<a href="#${ev[0].id}" class="${ev.every((e) => e.status === "cancelled") ? "off" : ""}" title="${esc(label)}" aria-label="${fmt(iso, { day: "numeric", month: "long" })}: ${esc(label)}">${i + 1}</a>`
          : i + 1;
        return `<td class="${cls}">${inner}</td>`;
      })];
      while (cells.length % 7) cells.push("<td></td>");
      const rows = Array.from({ length: cells.length / 7 }, (_, r) => `<tr>${cells.slice(r * 7, r * 7 + 7).join("")}</tr>`).join("");
      return `<table class="month"><caption>${fmt(`${key}-01`, { month: "long", year: "numeric" })}</caption><thead><tr>${heads}</tr></thead><tbody>${rows}</tbody></table>`;
    }).join("");
    /* A calendar day may point at a row the filter has hidden: show all rows first. */
    months.addEventListener("click", (ev) => {
      const a = ev.target.closest("a");
      if (a && !document.getElementById(a.hash.slice(1))) $('[data-filter="all"]')?.click();
    });
  }

  /* ---------- past dates as cards: page "Rückblick" (all, by year) and programme (data-past="3", the latest) ---------- */
  const demoIds = new Set(demo ? archive.slice(0, 3).map((e) => e.id) : []);
  const mediaOf = (e) => shotsOf(e.id, demoIds.has(e.id));
  const count = (list) => {
    const v = list.filter((m) => m.video).length;
    return [list.length - v && L.nPhotos(list.length - v), v && L.nVideos(v)].filter(Boolean).join(" · ");
  };
  const when = (e) => (e.end
    ? `${fmt(e.d, { day: "numeric", month: "short" })} – ${fmt(e.end, { day: "numeric", month: "short", year: "numeric" })}`
    : fmt(e.d, { day: "numeric", month: "short", year: "numeric" }));
  const card = (e) => {
    const media = mediaOf(e);
    /* Cover: a released photo, else the poster, else a sample. */
    const real = media.filter((m) => !m.sample);
    const cover = (real.find((m) => !m.video) || real[0])?.thumb || e.cover || media[0]?.thumb;
    const href = e.page ? `${e.page}.html${media.length && e.page !== "festival" ? "#galerie" : ""}` : "";
    const face = cover ? `<img src="${esc(cover)}" alt="" loading="lazy">` : `<span class="past-type">${esc(e.t)}</span>`;
    const by = [e.by, e.at].filter(Boolean).join(", ");
    return `
      <li class="past-card">
        ${media.length || cover
          ? `<button type="button" class="past-cover${e.whole && cover === e.cover ? " is-whole" : ""}" data-open="${e.id}" aria-label="${esc(`${media.length ? count(media) : L.poster}: ${e.t}`)}">${face}${media.length ? `<span class="past-count">${count(media)}</span>` : ""}${media.some((m) => m.sample) ? `<span class="voice-tag">${L.sample}</span>` : ""}</button>`
          : `<div class="past-cover">${face}</div>`}
        <p class="past-date"><time datetime="${e.d}">${when(e)}</time></p>
        <h3>${href ? `<a href="${href}">${esc(e.t)}</a>` : esc(e.t)}</h3>
        ${by ? `<p class="past-by">${esc(by)}</p>` : ""}
      </li>`;
  };
  $$("[data-past]").forEach((box) => {
    const latest = Number(box.dataset.past);
    box.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-open]");
      if (!btn) return;
      const e = archive.find((x) => x.id === btn.dataset.open);
      const media = mediaOf(e);
      const list = media.length ? media : [{ src: e.cover, thumb: e.cover, poster: true }];
      list.title = e.t;
      openViewer(list, 0);
    });
    if (latest) { box.innerHTML = `<ul class="past">${archive.slice(0, latest).map(card).join("")}</ul>`; return; }
    const years = [...new Set(archive.map((e) => e.d.slice(0, 4)))];
    const pick = (y) => {
      $$("[data-year]", box).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.year === y)));
      const list = archive.filter((e) => e.d.startsWith(y));
      $("[data-past-list]", box).innerHTML = `<h2 class="past-year">${y} <span>${L.shows(list.length)}</span></h2><ul class="past">${list.map(card).join("")}</ul>`;
    };
    box.innerHTML = `
      <div class="filters past-years" role="group" aria-label="${L.pickYear}">${years.map((y) => `<button type="button" data-year="${y}" aria-pressed="false">${y}</button>`).join("")}</div>
      <div data-past-list aria-live="polite"></div>`;
    box.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-year]");
      if (!btn) return;
      pick(btn.dataset.year);
      history.replaceState(null, "", `${location.search}#${btn.dataset.year}`);
    });
    pick(years.includes(location.hash.slice(1)) ? location.hash.slice(1) : years[0]);
  });

  /* ---------- calendar file (.ics) ---------- */
  const toUtcStamp = (local) => {
    const guess = Date.parse(`${local}:00Z`);
    const offset = Date.parse(`${berlin(guess)}:00Z`) - guess;
    return new Date(guess - offset).toISOString().replace(/[-:]|\.\d{3}/g, "");
  };
  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-ics]");
    if (!btn) return;
    const e = all.find((x) => x.id === btn.dataset.ics);
    const start = toUtcStamp(e.start);
    const clean = (s) => s.replace(/([,;\\])/g, "\\$1");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Objektif Kultur Merkezi//Programme//EN", "BEGIN:VEVENT",
      `UID:${e.id}@objektifsahne.de`, `DTSTAMP:${start}`, `DTSTART:${start}`, "DURATION:PT2H",
      `SUMMARY:${clean(e.title)}`, `LOCATION:${clean("Objektif Kültür Merkezi, Sulzbacher Str. 80, 90489 Nürnberg")}`,
      `URL:${e.tickets}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = `${e.id}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  /* ---------- menu, language, form ---------- */
  const toggle = $("[data-menu]");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { toggle.click(); toggle.focus(); }
  });
  $$("[data-lang]").forEach((a) => {
    a.addEventListener("click", () => { try { localStorage.setItem("okm-lang", a.dataset.lang); } catch { /* storage blocked */ } });
  });

  /* Keep the previewed day while moving between pages. */
  if (isPreview || demo) document.addEventListener("click", (ev) => {
    const a = ev.target.closest("a");
    if (a && a.host === location.host && a.pathname.endsWith(".html")) a.search = location.search;
  });

  /* "Become a member" leads to the form with that topic already chosen. */
  $$("[data-topic]").forEach((a) => a.addEventListener("click", () => { $("[data-join] select").value = a.dataset.topic; }));

  /* The form opens the visitor's own mail program, so the concept needs no server. */
  $("[data-join]")?.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const form = ev.target;
    const body = $$("label", form).map((l) => {
      const field = $("input, select, textarea", l);
      const value = field.type === "checkbox" ? L.yes : field.tagName === "SELECT" ? field.selectedOptions[0].text : field.value;
      return `${$("span", l).textContent.replace(/\.$/, "")}: ${value}`;
    }).join("\n");
    location.href = `mailto:${form.dataset.join}?subject=${encodeURIComponent(`${form.dataset.subject}: ${$("select", form).selectedOptions[0].text}`)}&body=${encodeURIComponent(body)}`;
  });
})();
