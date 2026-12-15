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
      tickets: "Tickets kaufen", ticketsShort: "Tickets", route: "Route planen", calendar: "In den Kalender", cancelled: "Abgesagt", soldout: "Ausverkauft",
      own: "Eigenproduktion", guest: "Gastspiel", festival: "Festival",
      noDate: "Zurzeit ist kein neuer Termin angesetzt.", next: "Nächster Termin",
      over: "Diese Vorstellung ist vorbei.", off: "Diese Vorstellung findet nicht statt.", toProgramme: "Aktuelles Programm",
      share: "Teilen", poster: "Plakat",
      online: "Tickets online kaufen", venue: (p) => `oder ${p} im Haus`,
      yes: "Ja", noVoices: "Noch keine Stimmen. Sei die erste Stimme.", writeVoice: "Warst du dabei? Schreib uns.", post: "Beitrag ansehen",
      sample: "Beispiel", sampleName: "Vorname", sampleText: "Hier steht, was ein Gast über den Abend schreibt: was gefallen hat und worauf man sich einstellen kann.",
      photo: "Foto", video: "Video", photos: "Fotos", pickYear: "Jahr wählen",
      nPhotos: (n) => (n === 1 ? "1 Foto" : `${n} Fotos`), nVideos: (n) => (n === 1 ? "1 Video" : `${n} Videos`), close: "Schließen", prev: "Vorheriges", nextShot: "Nächstes",
      carousel: "Plakat, Fotos und Videos", slideOf: (i, n) => `Bild ${i} von ${n}`,
      reserve: (fee) => `Ticket reservieren · ${fee}`, reserveNote: (fee, door) => `Für ${fee} ist dir ein Ticket sicher. Du kaufst es an der Kasse zum normalen Preis${door ? ` (${door})` : ""}.`,
      resTitle: "Ticket reservieren (Demo, es wird nichts gebucht)", seats: "Tickets", fewer: "Ein Ticket weniger", more: "Ein Ticket mehr", firstName: "Vorname", email: "E-Mail",
      go: "Weiter", back: "Zurück", pay: (sum) => `${sum} bezahlen (Demo)`, yourCode: "Dein Code", payAtDoor: (n, each) => `An der Kasse kaufen: ${n} × ${each}`,
      payRest: "Das Ticket kaufst du an der Kasse.", howTo: "So geht's an der Kasse: Code zeigen, Ticket kaufen, fertig.", saveCode: "Code speichern",
      fee: "Reservierungsgebühr", feeNote: "Sie wird nicht auf den Ticketpreis angerechnet.", students: (p) => `Studierende ${p}`, proposal: "Vorschlag",
      roles: { author: "Autor", director: "Regie", cast: "Auf der Bühne", set: "Bühnenbild", costume: "Kostüm", light: "Licht", music: "Musik", ensemble: "Ensemble" },
      noPerson: "Foto und Infos folgen.", character: (x) => `Rolle: ${x}`, sampleCharacter: "Rolle im Stück",
      spoken: { tr: "auf Türkisch", de: "auf Deutsch", both: "auf Türkisch und Deutsch" },
      free: "frei", taken: "belegt", weekOf: (d) => `Woche ab ${d}`, help: "Ich helfe", urgent: "Dringend", thanks: "Danke!", needsNone: "Gerade nichts. Danke!", needSubject: "Wunschliste", needBody: (x) => `Ich möchte helfen: ${x}\n\nName:\nTelefon:\n`,
      shotAlt: (kind, title) => `${kind} von „${title}“`,
      empty: "Zurzeit sind keine weiteren Termine veröffentlicht. Neue Vorstellungen kündigen wir hier und auf Instagram an.",
      noneNext: "Der nächste Termin wird bald bekannt gegeben.", shows: (n) => (n === 1 ? "1 Termin" : `${n} Termine`), in: "in",
      genre: { comedy: "Komödie", standup: "Stand-up", sketch: "Interaktive Comedy", theatre: "Theater", storytelling: "Erzähltheater", party: "Party", festival: "Festival" }
    },
    tr: {
      today: "Bugün", tomorrow: "Yarın", time: (t) => t, from: (p) => `${p}'dan başlayan`,
      tickets: "Bilet al", ticketsShort: "Bilet", route: "Yol tarifi al", calendar: "Takvime ekle", cancelled: "İptal edildi", soldout: "Tükendi",
      own: "Kendi yapımımız", guest: "Konuk oyun", festival: "Festival",
      noDate: "Şu anda planlanmış yeni bir tarih yok.", next: "Sıradaki tarih",
      over: "Bu gösteri sona erdi.", off: "Bu gösteri yapılmayacak.", toProgramme: "Güncel program",
      share: "Paylaş", poster: "Afiş",
      online: "Online bilet al", venue: (p) => `ya da salonda ${p}`,
      yes: "Evet", noVoices: "Henüz yorum yok. İlk yorum sizden olsun.", writeVoice: "İzlediniz mi? Bize yazın.", post: "Gönderiyi gör",
      sample: "Örnek", sampleName: "Ad", sampleText: "Burada bir seyircinin gece hakkında yazdıkları yer alır: neyi beğendiği ve neye hazırlıklı olunabileceği.",
      photo: "Fotoğraf", video: "Video", photos: "Fotoğraflar", pickYear: "Yıl seçin",
      nPhotos: (n) => `${n} fotoğraf`, nVideos: (n) => `${n} video`, close: "Kapat", prev: "Önceki", nextShot: "Sonraki",
      carousel: "Afiş, fotoğraflar ve videolar", slideOf: (i, n) => `${n} görselden ${i}.`,
      reserve: (fee) => `Bilet ayırt · ${fee}`, reserveNote: (fee, door) => `${fee} ile biletiniz garanti. Biletinizi gişede normal fiyattan${door ? ` (${door})` : ""} satın alırsınız.`,
      resTitle: "Bilet ayırtma (demo, hiçbir şey ayrılmaz)", seats: "Bilet sayısı", fewer: "Bir bilet azalt", more: "Bir bilet artır", firstName: "Ad", email: "E-posta",
      go: "Devam", back: "Geri", pay: (sum) => `${sum} öde (demo)`, yourCode: "Kodunuz", payAtDoor: (n, each) => `Gişede satın alınacak: ${n} × ${each}`,
      payRest: "Biletinizi gişede satın alırsınız.", howTo: "Gişede: kodu gösterin, biletinizi alın, hazır.", saveCode: "Kodu kaydet",
      fee: "Ayırtma ücreti", feeNote: "Bilet fiyatından düşülmez.", students: (p) => `Öğrenci ${p}`, proposal: "Öneri",
      roles: { author: "Yazar", director: "Yönetmen", cast: "Sahnede", set: "Dekor", costume: "Kostüm", light: "Işık", music: "Müzik", ensemble: "Kadro" },
      noPerson: "Fotoğraf ve bilgiler yakında.", character: (x) => `Rol: ${x}`, sampleCharacter: "Oyundaki rol",
      spoken: { tr: "Türkçe", de: "Almanca", both: "Türkçe ve Almanca" },
      free: "boş", taken: "dolu", weekOf: (d) => `${d} haftası`, help: "Yardım ederim", urgent: "Acil", thanks: "Teşekkürler!", needsNone: "Şu anda bir şey yok. Teşekkürler!", needSubject: "İhtiyaç listesi", needBody: (x) => `Yardım etmek istiyorum: ${x}\n\nAd:\nTelefon:\n`,
      shotAlt: (kind, title) => `“${title}” gösterisinden ${kind.toLowerCase()}`,
      empty: "Şu anda duyurulmuş başka etkinlik yok. Yeni gösterileri burada ve Instagram'da duyuruyoruz.",
      noneNext: "Bir sonraki tarih yakında duyurulacak.", shows: (n) => `${n} etkinlik`, in: "",
      genre: { comedy: "Komedi", standup: "Stand-up", sketch: "İnteraktif komedi", theatre: "Tiyatro", storytelling: "Anlatı tiyatrosu", party: "Parti", festival: "Festival" }
    }
  }[lang];

  /* Icons from share-icons.js. They are decoration: the control needs its own text or aria-label. */
  const ico = (name) => {
    const path = window.OKM_ICONS[name];
    const line = path.startsWith("s:");
    return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" ${line ? 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"'}><path d="${line ? path.slice(2) : path}"/></svg>`;
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  /* ---------- dates: everything is compared as local Nuremberg time ---------- */
  const berlin = (ms) => new Intl.DateTimeFormat("sv-SE", {
    timeZone: ZONE, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
  }).format(ms).replace(" ", "T");

  /* Preview another day with ?date=2027-01-20 in the address. */
  const preview = new URLSearchParams(location.search).get("date");
  /* A pretend day must be a real date in a sensible year; half-typed years such as 0002 are ignored. */
  const isPreview = /^(20\d\d|21\d\d)-\d{2}-\d{2}$/.test(preview || "") && !Number.isNaN(Date.parse(preview));
  const now = isPreview ? `${preview}T12:00` : berlin(Date.now());
  const cutoff = isPreview ? `${preview}T09:00` : berlin(Date.now() - 3 * 36e5);
  const today = now.slice(0, 10);
  /* ?beispiel shows marked sample content and demo features. */
  const demo = new URLSearchParams(location.search).has("beispiel");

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

  /* ---------- language of a show: only what events.js says, a marked sample with ?beispiel ---------- */
  const spoken = (e, sample = false) => {
    const code = e.lang || (sample ? "tr" : "");
    if (!L.spoken[code]) return "";
    const flags = (code === "both" ? ["tr", "de"] : [code]).map((c) => window.OKM_FLAGS[c]).join("");
    return `<span class="spoken">${flags}${L.spoken[code]}</span>${e.lang ? "" : ` <span class="voice-tag">${L.sample}</span>`}`;
  };

  /* What a ticket costs at the house, with the price for students. */
  const venueLine = (e) => `${L.venue(eur(e.atVenue))}${e.studentPrice ? `<span class="students">${ico("school")}${L.students(eur(e.studentPrice))}${e.studentProposal ? ` <span class="voice-tag">${L.proposal}</span>` : ""}</span>` : ""}`;

  /* ---------- reservation: a small fee online for a sure ticket, bought at the box office ---------- */
  const reserveButton = (e) => {
    if (e.status || !(e.reserve || demo)) return "";
    const label = `${ico("ticket")}${L.reserve(eur(e.reserveFee ?? 3))}`;
    return e.reserve
      ? `<a class="btn btn-line" href="${esc(e.reserve)}" target="_blank" rel="noopener">${label}</a>`
      : `<button class="btn btn-line" type="button" data-reserve="${e.id}">${label}</button>`;
  };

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
        <a class="btn btn-light" href="${e.tickets}" target="_blank" rel="noopener">${ico("ticket")}${L.ticketsShort}<span>${price(e)}</span></a>`;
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
      : `<p class="ev-price">${price(e)}${e.atVenue ? `<small>${venueLine(e)}</small>` : ""}</p>
         <div class="ev-buttons">
           <a class="btn" href="${e.tickets}" target="_blank" rel="noopener" aria-label="${L.tickets}: ${esc(e.title)}">${ico("ticket")}${L.ticketsShort}</a>
           <button class="icon-btn" type="button" data-ics="${e.id}" aria-label="${L.calendar}: ${esc(e.title)}" title="${L.calendar}">${ico("calendar")}</button>
         </div>
         ${reserveButton(e)}`;
    return `
      <li class="ev${off ? " is-off" : ""}" id="${e.id}" data-kind="${e.kind}">
        <time class="ev-date" datetime="${e.start}">
          <span class="ev-day">${fmt(e.start, { day: "numeric" })}</span>
          <span class="ev-when"><b>${rel || fmt(e.start, { weekday: "long" })}</b>${off ? "" : `<br>${time(e)}`}</span>
        </time>
        <div class="ev-media">${media}</div>
        <div class="ev-main">
          <h3><a href="${e.id}.html">${esc(e.title)}</a></h3>
          <p class="ev-meta">${L.genre[e.genre]}, ${L[e.kind]} ${spoken(e)}</p>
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
    $$(".ev", box).forEach((li, i) => li.classList.toggle("is-alt", i % 2 === 1));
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
      ? `<a href="${e.id}.html">${L.next}: ${fmt(e.start, { day: "numeric", month: "long", year: "numeric" })}, ${time(e)}</a><a class="btn" href="${e.tickets}" target="_blank" rel="noopener">${ico("ticket")}${L.ticketsShort}</a>`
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
      : `<div class="buy-col"><a class="btn btn-red" href="${e.tickets}" target="_blank" rel="noopener">${ico("ticket")}${e.atVenue ? L.online : L.tickets}<span>${price(e)}</span></a>${e.atVenue ? `<span class="event-venue">${venueLine(e)}</span>` : ""}${reserveButton(e) ? `<div class="reserve" id="reservieren">${reserveButton(e)}<span class="note">${L.reserveNote(eur(e.reserveFee ?? 3), e.atVenue ? eur(e.atVenue) : "")}</span></div>` : ""}</div>`;
    const tools = `<div class="event-tools">
      ${e.status ? "" : `<button class="icon-btn" type="button" data-share data-share-title="${esc(e.title)}" data-share-start="${e.start}" data-share-story="${e.id}" aria-label="${L.share}" title="${L.share}">${ico("share")}</button>
      <button class="icon-btn" type="button" data-ics="${e.id}" aria-label="${L.calendar}" title="${L.calendar}">${ico("calendar")}</button>`}
      <a class="icon-btn" href="${esc(facts.dataset.map)}" target="_blank" rel="noopener" aria-label="${L.route}" title="${L.route}">${ico("pin")}</a>
    </div>`;
    facts.classList.toggle("is-off", off || past);
    $("[data-meta]").innerHTML = `${L.genre[e.genre]}, ${L[e.kind]} ${spoken(e, demo)}`;
    facts.innerHTML = `
      <p class="event-date"><time datetime="${e.start}">${rel ? `<b>${rel}</b>, ` : ""}${day}</time>${off ? "" : `<span>${time(e)}</span>`}</p>
      ${off || past
        ? `<p class="event-state">${off ? `<b>${L.cancelled}.</b> ${L.off}` : L.over}</p>
           <a class="btn" href="index.html#termine">${L.toProgramme}</a>`
        : `<div class="event-buy">${tools}${buy}</div>`}`;
    if (location.hash === "#reservieren") $("#reservieren")?.scrollIntoView({ block: "center" });
    const disc = $("[data-day]");
    if (disc) disc.innerHTML = `<b>${fmt(e.start, { day: "numeric" })}</b><span>${fmt(e.start, { month: "long" })}</span>`;
  }

  /* ---------- voices from the audience: only what data/voices.js lists, plus marked placeholders with ?beispiel ---------- */
  const subject = $("[data-voice-subject]");
  const titleOf = (key) => subject && [...subject.options].find((o) => o.value === key)?.text;
  const aboutFromAddress = () => {
    if (!subject || !location.hash.startsWith("#zu-")) return;
    subject.value = location.hash.slice(4);
    $("#formular").scrollIntoView();
  };
  aboutFromAddress();
  addEventListener("hashchange", aboutFromAddress);
  $$("[data-voices]").forEach((box) => {
    const key = box.dataset.voices;
    const list = (window.OKM_VOICES?.voices || []).filter((v) => key === "all" || v.about === key)
      .sort((a, b) => b.date.localeCompare(a.date));
    if (demo) list.push({ about: key, name: L.sampleName, date: today.slice(0, 7), text: L.sampleText, sample: true });
    if (!list.length) {
      box.innerHTML = box.hasAttribute("data-compact")
        ? `<p><a href="stuecke.html#zu-${key}">${L.writeVoice}</a></p>`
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
  const playOf = (id) => data.programme.find((x) => x.id === id)?.play;
  const shotsOf = (id, samples = demo, withPlay = true) => {
    const own = (window.OKM_GALLERY?.items || []).filter((m) => m.show === id || (withPlay && m.show && m.show === playOf(id))).map((m) => {
      const base = MEDIA + m.file.replace(/\.\w+$/, "");
      return { ...m, src: MEDIA + m.file, still: `${base}.webp`, thumb: `${base}-s.webp`, video: /\.mp4$/i.test(m.file) };
    });
    /* No sample copy of a cast photo that is already there for real. */
    return own.concat(samples ? SAMPLES.filter((x) => !(own.length && x.src.includes("entrikali-cast"))) : []);
  };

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
      <button class="lb-btn lb-next" type="button" data-lb="1" aria-label="${L.nextShot}">${ICON("M9 5l7 7-7 7")}</button>`;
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
    $("[data-lb-cap]", box).innerHTML = `<span>${m.label ? esc(m.label[lang]) : m.poster ? L.poster : m.sample ? L.sample : `${kind}: ${esc(m.by || "Objektif Kültür Merkezi")}${SOURCE[m.from] ? ` · ${SOURCE[m.from]}` : ""}`}${/^https:\/\//.test(m.link || "") ? ` <a href="${esc(m.link)}" target="_blank" rel="noopener">${L.post}</a>` : ""}</span>${shots.length > 1 ? `<span>${at + 1} / ${shots.length}</span>` : ""}`;
    box.classList.toggle("is-single", shots.length < 2);
  };

  const openViewer = (list, i) => {
    shots = list;
    viewer().showModal();
    show(i);
  };

  /* ---------- the poster of a show and its photos and videos in one row: swipe, arrows or dots ---------- */
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$("[data-carousel]").forEach((stage) => {
    const list = shotsOf(stage.dataset.carousel).filter((m) => !m.poster);
    if (!list.length) return;
    list.title = stage.dataset.galleryTitle;
    const track = $("[data-slides]", stage);
    const count = list.length + 1;
    const tag = (m) => (m.sample || m.label ? `<span class="voice-tag">${m.sample ? L.sample : esc(m.label[lang])}</span>` : "");
    const alt = (m) => esc(m.alt?.[lang] || L.shotAlt(m.video ? L.video : L.photo, list.title));
    track.insertAdjacentHTML("beforeend", list.map((m, i) => `
      <div class="slide slide-shot">
        ${m.video
          ? `<button type="button" data-play="${i}" aria-label="${L.video}: ${esc(list.title)}"><img src="${esc(m.still)}" alt="" loading="lazy"><span class="shot-play" aria-hidden="true"></span></button>`
          : `<button type="button" data-shot="${i}"><img src="${esc(m.src)}" alt="${alt(m)}" loading="lazy"></button>`}
        ${tag(m)}
      </div>`).join(""));
    stage.setAttribute("role", "group");
    stage.setAttribute("aria-roledescription", "carousel");
    stage.setAttribute("aria-label", L.carousel);
    stage.insertAdjacentHTML("beforeend", `
      <button class="car-btn car-prev" type="button" data-go="-1" aria-label="${L.prev}">${ICON("M15 5l-7 7 7 7")}</button>
      <button class="car-btn car-next" type="button" data-go="1" aria-label="${L.nextShot}">${ICON("M9 5l7 7-7 7")}</button>
      <div class="car-dots">${Array.from({ length: count }, (_, i) => `<button type="button" data-dot="${i}" aria-label="${L.slideOf(i + 1, count)}"></button>`).join("")}</div>`);
    $("[data-carousel-note]")?.removeAttribute("hidden");

    let now = 0;
    let frame = 0;
    const go = (i, instant = false) => track.scrollTo({ left: Math.max(0, Math.min(count - 1, i)) * track.clientWidth, behavior: instant || reduceMotion ? "auto" : "smooth" });
    const sync = () => {
      now = Math.round(track.scrollLeft / track.clientWidth);
      $$("[data-dot]", stage).forEach((d, i) => d.setAttribute("aria-current", String(i === now)));
      stage.classList.toggle("at-start", now === 0);
      stage.classList.toggle("at-end", now === count - 1);
      $$("video", track).forEach((v) => { if (v.closest(".slide") !== track.children[now]) v.pause(); });
    };
    track.addEventListener("scroll", () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(sync); }, { passive: true });
    addEventListener("resize", () => { go(now, true); });
    stage.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button");
      if (!btn) return;
      if (btn.dataset.go) go(now + Number(btn.dataset.go));
      else if (btn.dataset.dot) go(Number(btn.dataset.dot));
      else if (btn.dataset.shot) openViewer(list, Number(btn.dataset.shot));
      else if (btn.dataset.play) {
        const m = list[Number(btn.dataset.play)];
        btn.replaceWith(Object.assign(document.createElement("video"), { src: m.src, poster: m.still, controls: true, playsInline: true, autoplay: true }));
      }
    });
    stage.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") { ev.preventDefault(); go(now + (ev.key === "ArrowLeft" ? -1 : 1)); }
    });
    sync();
    /* A link to #galerie opens on the first photo. */
    if (location.hash === "#galerie") go(1, true);
  });

  /* ---------- what the house needs: data/needs.js, plus marked samples with ?beispiel ---------- */
  const sample = (kind, icon, de, tr, extra = {}) => ({ kind, icon, title: { de, tr }, sample: true, ...extra });
  const NEED_SAMPLES = [
    sample("hands", "ticket", "Kasse und Einlass an Vorstellungsabenden", "Gösteri akşamlarında gişe ve karşılama", { urgent: true }),
    sample("hands", "star", "Licht und Ton", "Işık ve ses"),
    sample("hands", "camera", "Fotos und kurze Videos für #ObjektifSahne", "#ObjektifSahne için fotoğraf ve kısa video"),
    sample("hands", "globe", "Übersetzen Deutsch–Türkisch", "Almanca–Türkçe çeviri"),
    sample("things", "box", "Zwei LED-Scheinwerfer", "İki LED spot", { urgent: true }),
    sample("things", "music", "Funkmikrofone", "Telsiz mikrofon"),
    sample("things", "users", "Klappstühle", "Katlanır sandalye"),
    sample("things", "star", "Requisiten aus den 70ern und 80ern", "70'ler ve 80'lerden dekor eşyası"),
    sample("things", "check", "Eine Nähmaschine für Kostüme", "Kostümler için dikiş makinesi", { done: true })
  ];
  const needs = window.OKM_NEEDS?.items.length ? window.OKM_NEEDS.items : demo ? NEED_SAMPLES : [];
  $$("[data-needs]").forEach((box) => {
    const list = needs.filter((n) => n.kind === box.dataset.needs);
    if (!list.length) { box.innerHTML = box.dataset.needs === "money" ? "" : `<p class="ev-empty">${L.needsNone}</p>`; return; }
    box.innerHTML = `<ul class="needs">${list.map((n) => `
      <li class="need${n.done ? " is-done" : ""}">
        ${ico(n.done ? "check" : n.icon || "hand")}
        <h3>${esc(n.title[lang])}</h3>
        ${n.text ? `<p>${esc(n.text[lang])}</p>` : ""}
        <p class="need-tags">${n.urgent && !n.done ? `<span class="badge">${L.urgent}</span>` : ""}${n.sample ? `<span class="voice-tag">${L.sample}</span>` : ""}</p>
        ${n.done ? `<p class="need-done">${L.thanks}</p>` : `<a class="btn" href="mailto:${box.dataset.mail}?subject=${encodeURIComponent(`${L.needSubject}: ${n.title[lang]}`)}&body=${encodeURIComponent(L.needBody(n.title[lang]))}">${ico("hand")}${L.help}</a>`}
      </li>`).join("")}</ul>`;
  });
  $$("[data-needs-count]").forEach((el) => {
    const count = needs.filter((n) => n.kind === el.dataset.needsCount && !n.done).length;
    el.textContent = count || "";
  });
  /* The cards make the page longer after the browser jumped to the section: jump again. */
  if (["#haende", "#dinge", "#geld"].includes(location.hash)) $(location.hash)?.scrollIntoView();

  /* ---------- room hire: the next eight weeks, a day is taken when a show is on ---------- */
  const freeBox = $("[data-free]");
  if (freeBox) {
    const taken = new Set(all.filter((e) => e.status !== "cancelled").map((e) => e.start.slice(0, 10)));
    const weeks = [];
    for (let i = 1; i <= 56; i++) {
      const day = addDays(today, i);
      const monday = addDays(day, -((utc(day).getUTCDay() + 6) % 7));
      if (weeks.at(-1)?.monday !== monday) weeks.push({ monday, days: [] });
      weeks.at(-1).days.push(day);
    }
    freeBox.innerHTML = weeks.map((w) => `
      <div class="free-week"><h3>${L.weekOf(fmt(w.monday, { day: "numeric", month: "long" }))}</h3><ul>${w.days.map((d) => {
        const busy = taken.has(d);
        return `<li style="grid-column-start:${((utc(d).getUTCDay() + 6) % 7) + 1}"><button type="button" data-free-day="${d}" aria-pressed="false"${busy ? " disabled" : ""} aria-label="${fmt(d, { weekday: "long", day: "numeric", month: "long" })}: ${busy ? L.taken : L.free}"><span>${fmt(d, { weekday: "short" })}</span><b>${fmt(d, { day: "numeric" })}</b>${busy ? `<small>${L.taken}</small>` : ""}</button></li>`;
      }).join("")}</ul></div>`).join("");
    freeBox.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-free-day]");
      if (!btn) return;
      $$("[data-free-day]", freeBox).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      $("[data-join] [name=date]").value = btn.dataset.freeDay;
      $("#anfrage").scrollIntoView();
    });
  }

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
  const mediaOf = (e) => shotsOf(e.id, demoIds.has(e.id), false);
  const count = (list) => {
    const v = list.filter((m) => m.video).length;
    return [list.length - v && L.nPhotos(list.length - v), v && L.nVideos(v)].filter(Boolean).join(" · ");
  };
  /* The same numbers with icons for the badge; the words stay in the button's aria-label. */
  const badge = (list) => {
    const v = list.filter((m) => m.video).length;
    return [list.length - v && `${ico("camera")}${list.length - v}`, v && `${ico("play")}${v}`].filter(Boolean).map((x) => `<span>${x}</span>`).join("");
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
          ? `<button type="button" class="past-cover${e.whole && cover === e.cover ? " is-whole" : ""}" data-open="${e.id}" aria-label="${esc(`${media.length ? count(media) : L.poster}: ${e.t}`)}">${face}${media.length ? `<span class="past-count" aria-hidden="true">${badge(media)}</span>` : ""}${media.some((m) => m.sample) ? `<span class="voice-tag">${L.sample}</span>` : ""}</button>`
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

  /* ---------- reservation demo: nothing is sent or stored ---------- */
  let res = null;
  let opener = null;
  const booking = { e: null, step: 1, seats: 2, name: "", email: "", code: "" };
  /* The fee is not taken off: at the door the guest pays the normal price. */
  const money = () => ({ fee: booking.e.reserveFee ?? 3, door: booking.e.atVenue ?? null });
  const atDoor = (n) => {
    const { door } = money();
    const { studentPrice } = booking.e;
    return door === null ? L.payRest : `${L.payAtDoor(n, eur(door))}${studentPrice ? ` (${L.students(eur(studentPrice))})` : ""}`;
  };
  const when2 = (e) => `${fmt(e.start, { weekday: "long", day: "numeric", month: "long" })}, ${time(e)}`;
  const makeCode = () => {
    /* No look-alikes like 0 and O or 1 and I: the box office reads the code aloud. */
    const letters = "ACDEFHJKMNPRTUVWXY3479";
    return `OKM-${[...crypto.getRandomValues(new Uint8Array(4))].map((n) => letters[n % letters.length]).join("")}`;
  };
  const drawBooking = () => {
    const { e, step, seats } = booking;
    const { fee } = money();
    const body = step === 1 ? `
      <div class="stepper" role="group" aria-label="${L.seats}">
        <span>${L.seats}</span>
        <button class="icon-btn" type="button" data-seats="-1" aria-label="${L.fewer}">${ico("minus")}</button>
        <output aria-live="polite">${seats}</output>
        <button class="icon-btn" type="button" data-seats="1" aria-label="${L.more}">${ico("plus")}</button>
      </div>
      <label class="full"><span>${L.firstName}</span><input name="first" autocomplete="given-name" required value="${esc(booking.name)}"></label>
      <label class="full"><span>${L.email}</span><input name="email" type="email" autocomplete="email" required value="${esc(booking.email)}"></label>
      <button class="btn btn-red" type="submit">${L.go}</button>`
      : step === 2 ? `
      <p class="res-sum">${L.fee}: ${seats} × ${eur(fee)} = <b>${eur(seats * fee)}</b></p>
      <p class="note">${L.feeNote}</p>
      <button class="btn btn-red" type="submit">${L.pay(eur(seats * fee))}</button>
      <button class="link" type="button" data-back>${L.back}</button>`
      : `
      <p class="res-label">${L.yourCode}</p>
      <p class="res-code">${booking.code}</p>
      <p><b>${esc(e.title)}</b><br>${when2(e)}<br>${L.seats}: ${seats}</p>
      <p>${atDoor(seats)}</p>
      <p class="note">${L.howTo}</p>
      <p class="cta-row"><button class="btn" type="button" data-save>${ico("download")}${L.saveCode}</button>
        <button class="icon-btn" type="button" data-ics="${e.id}" aria-label="${L.calendar}" title="${L.calendar}">${ico("calendar")}</button></p>`;
    res.innerHTML = `
      <div class="res-head"><h2 id="res-title">${L.resTitle}</h2><button class="icon-btn" type="button" data-res-close aria-label="${L.close}" title="${L.close}">${ico("close")}</button></div>
      <p class="res-show">${esc(e.title)}, ${when2(e)}</p>
      <form novalidate>${body}</form>`;
  };
  const bookingDialog = () => {
    if (res) return res;
    res = document.createElement("dialog");
    res.className = "res";
    res.setAttribute("aria-labelledby", "res-title");
    document.body.append(res);
    const keep = () => {
      if (booking.step !== 1) return;
      booking.name = $("[name=first]", res).value;
      booking.email = $("[name=email]", res).value;
    };
    res.addEventListener("click", (ev) => {
      if (ev.target === res || ev.target.closest("[data-res-close]")) return res.close();
      const seat = ev.target.closest("[data-seats]");
      if (seat) {
        keep();
        booking.seats = Math.min(6, Math.max(1, booking.seats + Number(seat.dataset.seats)));
        $("output", res).textContent = booking.seats;
        return;
      }
      if (ev.target.closest("[data-back]")) { booking.step = 1; drawBooking(); $("[name=first]", res).focus(); }
      if (ev.target.closest("[data-save]")) {
        const text = [L.resTitle, booking.code, booking.e.title, when2(booking.e), `${L.seats}: ${booking.seats}`, atDoor(booking.seats)].join("\r\n");
        const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([text], { type: "text/plain" })), download: `${booking.code}.txt` });
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }
    });
    res.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (booking.step === 1) {
        if (!ev.target.reportValidity()) return;
        keep();
        booking.step = 2;
      } else {
        booking.code = makeCode();
        booking.step = 3;
      }
      drawBooking();
      $(booking.step === 2 ? "[type=submit]" : "[data-save]", res).focus();
    });
    res.addEventListener("close", () => opener?.focus());
    return res;
  };
  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-reserve]");
    if (!btn) return;
    opener = btn;
    Object.assign(booking, { e: all.find((x) => x.id === btn.dataset.reserve), step: 1, seats: 2, name: "", email: "", code: "" });
    bookingDialog();
    drawBooking();
    res.showModal();
  });

  /* ---------- who is who: a click on a name opens a card with picture, role and accounts (data/people.js) ---------- */
  const SOCIAL = [["instagram", "Instagram"], ["facebook", "Facebook"], ["tiktok", "TikTok"], ["x", "X"], ["youtube", "YouTube"], ["web", "Web"]];
  let personCard = null;
  let chosen = null;
  const closeCard = (focus) => {
    if (!chosen) return;
    personCard.hidePopover();
    chosen.setAttribute("aria-expanded", "false");
    if (focus) chosen.focus();
    chosen = null;
  };
  /* Right of the name; left of it or below when there is no room. */
  const placeCard = () => {
    const r = chosen.getBoundingClientRect();
    const { offsetWidth: w, offsetHeight: h } = personCard;
    const room = document.documentElement.clientWidth;
    let x = r.right + 10;
    let y = r.top + r.height / 2 - h / 2;
    if (x + w > room - 8) x = r.left - w - 10;
    if (x < 8) {
      x = Math.max(8, Math.min(r.left, room - w - 8));
      y = r.bottom + 8 + h > innerHeight - 8 ? r.top - h - 8 : r.bottom + 8;
    }
    personCard.style.left = `${x}px`;
    personCard.style.top = `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`;
  };
  const openCard = (btn) => {
    if (!personCard) {
      personCard = document.createElement("div");
      personCard.className = "person-card";
      personCard.popover = "manual";
      personCard.setAttribute("role", "dialog");
    }
    const name = btn.dataset.person;
    const who = window.OKM_PEOPLE?.[name] || {};
    const sample = demo && !window.OKM_PEOPLE?.[name];
    const character = who.roles?.[btn.dataset.production]?.[lang];
    const job = btn.dataset.roleText || L.roles[btn.dataset.role] || "";
    const links = SOCIAL.filter(([k]) => /^https:\/\//.test(who[k] || ""))
      .map(([k, label]) => `<a href="${esc(who[k])}" target="_blank" rel="noopener" aria-label="${esc(name)}: ${label}" title="${label}">${ico(window.OKM_ICONS[k] ? k : "globe")}</a>`);
    const initials = name.split(" ").map((p) => p[0]).filter(Boolean).slice(0, 2).join("");
    personCard.setAttribute("aria-label", name);
    personCard.innerHTML = `
      ${who.photo ? `<img class="person-photo" src="${esc(MEDIA + who.photo)}" alt="${esc(name)}">` : `<span class="person-photo" aria-hidden="true">${esc(initials)}</span>`}
      <div class="person-info">
        <b>${esc(name)}</b>
        ${job ? `<span>${esc(job)}</span>` : ""}
        ${character ? `<span>${esc(L.character(character))}</span>` : ""}
        ${links.length ? `<p class="person-links">${links.join("")}</p>` : ""}
        ${sample ? `<span>${L.sampleCharacter} <span class="voice-tag">${L.sample}</span></span><p class="person-links is-sample" aria-hidden="true">${ico("instagram")}${ico("facebook")}${ico("tiktok")}</p>` : ""}
        ${who.photo ? "" : `<small>${L.noPerson}</small>`}
      </div>
      <button class="person-close" type="button" data-person-close aria-label="${L.close}" title="${L.close}">${ico("close")}</button>`;
    btn.after(personCard);
    chosen = btn;
    btn.setAttribute("aria-expanded", "true");
    personCard.showPopover();
    placeCard();
  };
  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-person]");
    if (btn) {
      const again = btn === chosen;
      closeCard();
      if (!again) openCard(btn);
    } else if (ev.target.closest("[data-person-close]")) closeCard(true);
    else if (chosen && !personCard.contains(ev.target)) closeCard();
  });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closeCard(true); });
  /* The card follows its name and closes when the name has left the screen. */
  addEventListener("scroll", () => {
    if (!chosen) return;
    const r = chosen.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) closeCard(); else placeCard();
  }, { passive: true });
  addEventListener("resize", () => closeCard());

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
    if (a && !a.hasAttribute("data-keep") && a.host === location.host && a.pathname.endsWith(".html")) a.search = location.search;
  });

  /* Demo bar of the preview: samples on or off, look at another day. */
  const goWith = (name, value) => {
    const url = new URL(location.href);
    if (value === null) url.searchParams.delete(name); else url.searchParams.set(name, value);
    location.href = url;
  };
  const samplesButton = $('[data-demo="samples"]');
  samplesButton?.setAttribute("aria-pressed", String(demo));
  samplesButton?.addEventListener("click", () => goWith("beispiel", demo ? null : ""));
  const dayInput = $('[data-demo="date"]');
  if (dayInput) {
    dayInput.value = isPreview ? preview : "";
    /* Typing 2026 passes through 0002, 0020, 0202: wait for a finished, sensible date, and leave the field alone until then. */
    let wait = 0;
    const apply = () => {
      const year = Number(dayInput.value.slice(0, 4));
      if (dayInput.value && year >= 2000 && year <= 2100 && dayInput.value !== preview) goWith("date", dayInput.value);
    };
    dayInput.addEventListener("change", () => { clearTimeout(wait); wait = setTimeout(apply, 900); });
    dayInput.addEventListener("blur", () => { clearTimeout(wait); apply(); });
    $('[data-demo="today"]').hidden = !isPreview;
    $('[data-demo="today"]').addEventListener("click", () => goWith("date", null));
  }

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

  /* Lists and pictures are drawn by this script and move things down: go to the addressed place again. */
  /* A year (#2019) stands for its tab in the Rückblick. */
  const target = /^#\d{4}$/.test(location.hash) ? "rueckblick" : location.hash.slice(1);
  const aimed = target && document.getElementById(target);
  if (aimed && location.hash !== "#reservieren") aimed.scrollIntoView({ behavior: "instant" });
  if (location.hash.startsWith("#zu-")) aboutFromAddress();
})();
