/*
 * The share window. Any button with data-share opens it:
 *   <button data-share data-share-title="…" data-share-start="YYYY-MM-DDTHH:MM" data-share-story="name" data-share-url="…">
 *   start: optional, turns the text into an invitation; story: picture assets/share/story/<name>.jpg;
 *   url: optional, defaults to the page's own address.
 * Phones get a sheet from the bottom, computers a small window at the button.
 * Platforms come from share-platforms.js, texts from share-text.js. No scripts of Facebook, X & Co. are loaded:
 * nothing reaches a platform before the visitor picks it.
 */
(() => {
  "use strict";
  const lang = document.documentElement.lang;
  const L = {
    de: {
      title: "Teilen", close: "Schließen", back: "Zurück", copied: "Kopiert",
      groups: { message: "Nachricht senden", post: "Öffentlich posten", story: "Status und Story", copy: "Kopieren" },
      share: "Bild teilen", save: "Bild speichern",
      step1: "Tippe auf „Bild teilen“.", step1save: "Speichere das Bild und öffne die App.",
      step3: "Der Text ist kopiert: Füge ihn als Beschriftung ein.", phone: "Am Handy geht das in einem Schritt."
    },
    tr: {
      title: "Paylaş", close: "Kapat", back: "Geri", copied: "Kopyalandı",
      groups: { message: "Mesaj gönder", post: "Herkese açık paylaş", story: "Durum ve hikâye", copy: "Kopyala" },
      share: "Resmi paylaş", save: "Resmi kaydet",
      step1: "„Resmi paylaş“a dokun.", step1save: "Resmi kaydet ve uygulamayı aç.",
      step3: "Metin kopyalandı: açıklama olarak yapıştır.", phone: "Telefonda bu tek adımda olur."
    }
  }[lang];
  const ICONS = window.OKM_ICONS;
  const PLATFORMS = window.OKM_PLATFORMS;

  const svg = (name) => {
    const d = ICONS[name];
    const line = d.startsWith("s:");
    return `<svg viewBox="0 0 24 24" aria-hidden="true" ${line ? 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"' : 'fill="currentColor"'}><path d="${line ? d.slice(2) : d}"/></svg>`;
  };
  /* For buttons that app.js draws. */
  window.OKM_SHARE_ICON = svg("share");

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const nameOf = (p) => (typeof p.name === "string" ? p.name : p.name[lang]);
  const touch = matchMedia("(pointer: coarse)").matches;
  const narrow = matchMedia("(max-width: 640px)");

  const dlg = document.createElement("dialog");
  dlg.className = "sheet";
  dlg.setAttribute("aria-labelledby", "sheet-title");
  document.body.append(dlg);

  let texts, story, file, opener;

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* file:// and older browsers */
      const area = Object.assign(document.createElement("textarea"), { value: text });
      dlg.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
  };
  const say = (text) => { dlg.querySelector(".sh-status").textContent = text; };
  const canShareFile = () => Boolean(file && navigator.canShare && navigator.canShare({ files: [file] }));

  const frame = (body) => `
    <div class="sh-head"><h2 id="sheet-title">${L.title}</h2>
      <button class="sh-close" type="button" data-close aria-label="${L.close}">${svg("close")}</button></div>
    <div class="sh-body">${body}</div>
    <p class="sh-status" role="status"></p>`;

  /* WhatsApp for Windows and Mac turns emojis that arrive through a link into "?", so computers get the text without them. */
  const plainOnDesktop = (s) => (touch ? s : s.replace(/\p{Extended_Pictographic}\uFE0F?/gu, "").replace(/[ \t]+$/gm, "").replace(/^[ \t]+/gm, ""));

  const tile = (p) => {
    const inner = `<span class="sh-ico" style="--c:${p.color}">${svg(p.icon)}</span><span>${esc(nameOf(p))}</span>`;
    if (p.how !== "link") return `<button class="sh-tile" type="button" data-pick="${p.id}">${inner}</button>`;
    const href = p.href.replace(/\{(\w+)\}/g, (_, key) => encodeURIComponent(plainOnDesktop(texts[key])));
    const web = href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
    return `<a class="sh-tile" href="${esc(href)}"${web} data-pick="${p.id}">${inner}</a>`;
  };

  const showList = () => {
    const usable = PLATFORMS.filter((p) => (!p.touch || touch) && (p.how !== "system" || navigator.share) && (p.how !== "image" || story));
    const groups = [...new Set(usable.map((p) => p.group))];
    dlg.innerHTML = frame(groups.map((g) => `
      <section class="sh-group"><h3>${L.groups[g]}</h3>
        <div class="sh-grid">${usable.filter((p) => p.group === g).map(tile).join("")}</div></section>`).join(""));
  };

  const showImageSteps = (p) => {
    const direct = canShareFile();
    dlg.innerHTML = frame(`
      <div class="sh-step">
        <p class="sh-app"><span class="sh-ico" style="--c:${p.color}">${svg(p.icon)}</span><b>${esc(nameOf(p))}</b></p>
        <img src="${story}" width="1080" height="1920" alt="">
        <ol><li>${direct ? L.step1 : L.step1save}</li><li>${esc(p.hint[lang])}</li><li>${L.step3}</li></ol>
        <button class="btn btn-red" type="button" data-image>${direct ? L.share : L.save}</button>
        ${direct || touch ? "" : `<p class="note">${L.phone}</p>`}
        <button class="link" type="button" data-back>${L.back}</button>
      </div>`);
    dlg.querySelector("[data-image]").focus();
  };

  const place = (button) => {
    dlg.classList.toggle("is-sheet", narrow.matches);
    dlg.style.top = dlg.style.left = "";
    if (narrow.matches) return;
    const r = button.getBoundingClientRect();
    const h = dlg.offsetHeight;
    const below = r.bottom + 8 + h <= innerHeight - 8;
    dlg.style.top = `${Math.max(8, below ? r.bottom + 8 : r.top - 8 - h)}px`;
    dlg.style.left = `${Math.min(Math.max(8, r.left), innerWidth - dlg.offsetWidth - 8)}px`;
  };

  const open = (button) => {
    opener = button;
    const d = button.dataset;
    const url = d.shareUrl || document.querySelector('meta[property="og:url"]').content;
    texts = window.OKM_SHARE(lang, { title: d.shareTitle, start: d.shareStart }, url);
    story = d.shareStory ? `../assets/share/story/${d.shareStory}.jpg` : null;
    file = null;
    /* Fetched now, so the share menu can open straight from the next tap. */
    if (story) fetch(story).then((r) => r.blob()).then((b) => { file = new File([b], `${d.shareStory}.jpg`, { type: "image/jpeg" }); }).catch(() => {});
    showList();
    dlg.showModal();
    place(button);
    dlg.querySelector(".sh-tile").focus();
  };

  dlg.addEventListener("click", async (ev) => {
    if (ev.target === dlg || ev.target.closest("[data-close]")) return dlg.close();
    if (ev.target.closest("[data-back]")) { showList(); return place(opener); }
    if (ev.target.closest("[data-image]")) {
      if (canShareFile()) return navigator.share({ files: [file] }).catch(() => {});
      const a = Object.assign(document.createElement("a"), { href: story, download: story.split("/").pop() });
      dlg.append(a);
      a.click();
      return a.remove();
    }
    const pick = ev.target.closest("[data-pick]");
    if (!pick) return;
    const p = PLATFORMS.find((x) => x.id === pick.dataset.pick);
    if (p.how === "link") return setTimeout(() => dlg.close(), 300);
    if (p.how === "copy") { await copy(texts[p.copy]); return say(L.copied); }
    if (p.how === "system") { dlg.close(); return navigator.share({ text: texts.chat }).catch(() => {}); }
    if (p.how === "image") {
      copy(texts.caption);
      showImageSteps(p);
      place(opener);
    }
  });

  document.addEventListener("click", (ev) => {
    const button = ev.target.closest("[data-share]");
    if (button) open(button);
  });
})();
