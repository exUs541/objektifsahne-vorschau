/*
 * Photos and videos of each show. Only what is listed here appears on the site, so the team decides.
 *
 * Where pictures come from:
 *   - the team's own photos and clips
 *   - posts of guests with #ObjektifSahne (Instagram, TikTok, Facebook ...): ask the guest first,
 *     then save their photo or clip and credit them with --by, --from and --link
 *
 * Add pictures (shrinks them, makes the small preview and adds the lines below):
 *   node src/add-media.mjs <show id or date> <file> [<file> ...] [--by "@name"] [--from instagram] [--link https://...]
 *   A date (2025-09-28) is enough when only one show was on that day, also for past shows in the archive.
 *   Photos: jpg, png, webp. Videos: mp4, mov, webm.
 *   Without --by the picture is credited to the house.
 *
 * Each item:
 *   show   id of the show in events.js; past entries: title and date, e.g. kabare-nostalji-2026-11-01
 *          or the id of a play (src/content.mjs): then it shows on every date of that play
 *   label  optional: { de: "...", tr: "..." } shown on the picture instead of the credit
 *   file   path inside site/media; a video (.mp4) also has <name>.webp as its still picture
 *   by     who took it: "@name" or a first name; leave out for the house
 *   from   instagram | tiktok | facebook | youtube; leave out for the team
 *   link   optional: address of the original post
 *   alt    optional: { de: "...", tr: "..." } what can be seen, for people who cannot see the picture
 *
 * Remove a picture: delete its line here (and its files in site/media). No build needed.
 * Add ?beispiel to the address of a show page to see marked sample pictures.
 */
window.OKM_GALLERY = {
  items: [
    { show: "entrikali-dolap", file: "entrikali-dolap/teaser.mp4", label: { de: "Teaser aus Fotos", tr: "Fotoğraflardan tanıtım" } },
    { show: "entrikali-dolap", file: "entrikali-dolap/cast.webp" },
    { show: "entrikali-dolap", file: "entrikali-dolap/poster.webp", poster: true },
    /* new items go above this line */
  ]
};
