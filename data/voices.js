/*
 * "Voices from the audience". Only what is listed here appears on the site, so the team decides.
 *
 * Publish a voice: the guest sends it through the form (arrives by e-mail) or posts with the hashtag.
 * Ask for consent, then add a block to `voices` and save. No build needed.
 *
 *   about  id of a play in src/content.mjs (own productions) or id of a show in events.js
 *   name   first name or nickname
 *   date   "YYYY-MM"
 *   text   the guest's own words, unchanged apart from shortening
 *   link   optional: address of the public post
 *
 * Example:
 *   { about: "entrikali-dolap", name: "…", date: "2026-12", text: "…", link: "https://www.instagram.com/p/…" },
 *
 * Add ?beispiel to any page address to see where voices appear (marked placeholders, never real voices).
 */
window.OKM_VOICES = {
  hashtag: "ObjektifSahne",
  voices: []
};
