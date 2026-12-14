/*
 * What the share window offers, group by group and in this order. Add, remove or reorder entries freely.
 *
 *   group  message | post | story | copy (headings are in share.js)
 *   name   one name, or { de, tr }
 *   icon   a key of share-icons.js; color is the circle behind it
 *   how    "link"    opens href. {chat} {telegram} {plain} {short} {url} {title} are filled in (see share-text.js)
 *          "image"   copies the caption and hands the 1080 x 1920 picture to the phone's share menu,
 *                    where the visitor picks the app; hint says what to pick there
 *          "copy"    copies the text named in copy
 *          "system"  the phone's own share menu with the chat text (only where the browser has one)
 *   touch  true: phones and tablets only, because the link needs the installed app
 *
 * Websites cannot post into status, stories, Instagram or TikTok directly: those apps only take
 * pictures from the phone's share menu. That is why they are "image".
 */
window.OKM_PLATFORMS = [
  { group: "message", id: "whatsapp", name: "WhatsApp", icon: "whatsapp", color: "#25D366", how: "link", href: "https://wa.me/?text={chat}" },
  { group: "message", id: "messenger", name: "Messenger", icon: "messenger", color: "#0866FF", how: "link", href: "fb-messenger://share/?link={url}", touch: true },
  { group: "message", id: "telegram", name: "Telegram", icon: "telegram", color: "#26A5E4", how: "link", href: "https://t.me/share/url?url={url}&text={telegram}" },
  { group: "message", id: "sms", name: "SMS", icon: "sms", color: "#4c4b49", how: "link", href: "sms:?&body={plain}", touch: true },
  { group: "message", id: "email", name: { de: "E-Mail", tr: "E-posta" }, icon: "mail", color: "#4c4b49", how: "link", href: "mailto:?subject={title}&body={plain}" },

  { group: "post", id: "facebook", name: { de: "Facebook-Beitrag", tr: "Facebook gönderisi" }, icon: "facebook", color: "#0866FF", how: "link", href: "https://www.facebook.com/sharer/sharer.php?u={url}" },
  { group: "post", id: "x", name: "X", icon: "x", color: "#000", how: "link", href: "https://x.com/intent/post?text={short}&url={url}" },

  { group: "story", id: "whatsapp-status", name: { de: "WhatsApp-Status", tr: "WhatsApp durumu" }, icon: "whatsapp", color: "#25D366", how: "image",
    hint: { de: "Wähle WhatsApp und dann „Mein Status“.", tr: "WhatsApp'ı, ardından „Durumum“u seç." } },
  { group: "story", id: "instagram", name: "Instagram", icon: "instagram", color: "#E4405F", how: "image",
    hint: { de: "Wähle Instagram und dann Story, Beitrag oder Nachricht.", tr: "Instagram'ı, ardından Hikâye, Gönderi veya Mesaj'ı seç." } },
  { group: "story", id: "facebook-story", name: { de: "Facebook-Story", tr: "Facebook hikâyesi" }, icon: "facebook", color: "#0866FF", how: "image",
    hint: { de: "Wähle Facebook und dann „Story“.", tr: "Facebook'u, ardından „Hikâye“yi seç." } },
  { group: "story", id: "tiktok", name: "TikTok", icon: "tiktok", color: "#000", how: "image",
    hint: { de: "Wähle TikTok und poste das Bild als Beitrag oder Story.", tr: "TikTok'u seç ve resmi gönderi ya da hikâye olarak paylaş." } },

  { group: "copy", id: "copy-link", name: { de: "Link kopieren", tr: "Bağlantıyı kopyala" }, icon: "link", color: "#4c4b49", how: "copy", copy: "url" },
  { group: "copy", id: "copy-text", name: { de: "Text kopieren", tr: "Metni kopyala" }, icon: "text", color: "#4c4b49", how: "copy", copy: "plain" },
  { group: "copy", id: "more", name: { de: "Weitere Apps", tr: "Diğer uygulamalar" }, icon: "more", color: "#4c4b49", how: "system" }
];
