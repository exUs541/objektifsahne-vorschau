/* The texts that sharing puts into a chat or post. Used by share.js and by src/chat-preview.mjs.
   item: { title, start? }. With a start ("YYYY-MM-DDTHH:MM") the text invites to that date.
   Returns
     chat      for WhatsApp: *stars* make text bold there and in Telegram
     telegram  the chat text without the page address (Telegram adds the link itself)
     plain     without stars, for e-mail, SMS and copying
     caption   for pictures (status, stories): links do not work there, so it names the website instead
     short     for X, which adds the page address itself
   The page address comes before the map link: chat apps build the preview picture from the first link. */
window.OKM_SHARE = (lang, item, url) => {
  const venue = "Objektif Kültür Merkezi";
  const address = "Sulzbacher Str. 80, 90489 Nürnberg";
  const maps = `https://maps.google.com/?q=${encodeURIComponent(address).replace(/%20/g, "+").replace(/%2C/g, ",")}`;
  const tag = window.OKM_VOICES ? `#${window.OKM_VOICES.hashtag}` : null;
  const T = {
    de: { go: "Lass uns gemeinsam hingehen! 🎭", look: "Schau dir das an! 🎭", clock: " Uhr" },
    tr: { go: "Haydi beraber buraya gidelim! 🎭", look: "Buna bir göz at! 🎭", clock: "" }
  }[lang];

  let when = null;
  if (item.start) {
    const date = new Date(`${item.start.slice(0, 10)}T12:00:00Z`);
    const fmt = (opts) => new Intl.DateTimeFormat({ de: "de-DE", tr: "tr-TR" }[lang], { timeZone: "UTC", ...opts }).format(date);
    const full = { day: "numeric", month: "long", year: "numeric" };
    /* Turkish names the weekday first: "Pazar günü, 13 Aralık 2026". */
    const day = lang === "tr" ? `${fmt({ weekday: "long" })} günü, ${fmt(full)}` : fmt({ weekday: "long", ...full });
    when = `${day}, ${item.start.slice(11, 16)}${T.clock}`;
  }
  const head = item.start ? T.go : T.look;
  const join = (lines) => lines.filter((l) => l !== null).join("\n");

  return {
    title: item.title,
    url,
    chat: join([head, `*${item.title}*`, when, url, "", `📍 *${venue}*`, address, maps]),
    telegram: join([head, `*${item.title}*`, when, "", `📍 *${venue}*`, address, maps]),
    plain: join([head, item.title, when, url, "", `📍 ${venue}`, address, maps]),
    caption: join([head, item.title, when, "", `📍 ${venue}`, address, "objektifsahne.de", tag && "", tag]),
    short: `${head} ${item.title}${when ? `, ${when}` : ""} 📍 ${venue}, Nürnberg${tag ? ` ${tag}` : ""}`
  };
};
