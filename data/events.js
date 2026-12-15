/*
 * All dates of the house live in this one file.
 *
 * Change a date, price or status: edit it here, save, reload the page.
 * Add a show: copy a block in `programme`, change the values, then run
 *   node src/build.mjs    writes the page of the show in German and Turkish
 *   node src/cards.mjs    draws the picture that appears when its link is shared
 * The site sorts by date itself. Three hours after a show starts it moves from
 * "coming up" to the archive, so nothing has to be deleted.
 *
 *   id      also the address of the page: de/<id>.html
 *   start   "YYYY-MM-DDTHH:MM", local time in Nuremberg
 *   play    own productions: id of the play in src/content.mjs (text, cast, photo)
 *   details longer text for the page of a guest show
 *   genre   comedy | standup | sketch | theatre | storytelling | party | festival
 *   kind    own (own ensemble) | guest (visiting company) | festival
 *   price   online price at Eventim in euros, as the buyer pays it; add priceFrom: true for "from ..."
 *   atVenue optional: price when the ticket is bought at the house
 *   status  leave out, or "cancelled" / "soldout"
 *   studentPrice optional: price at the house for students with their ID
 *           studentProposal: true shows it as "Vorschlag" until the team has decided
 *   reserve optional: link to the reservation at the ticket provider (small fee, not taken off the price;
 *           the guest buys the ticket at the door and is sure to get one)
 *   reserveFee optional: that fee in euros, 3 if left out
 *   lang    optional: language of the show, "tr", "de" or "both". Only fill in what you know.
 *
 * After changing a date, price or status run node src/build.mjs again, so the data for Google follows.
 */
window.OKM_DATA = {
  programme: [
    {
      id: "entrikali-dolap-2026-12-13",
      start: "2026-12-13T18:00",
      title: "Entrikalı Dolap Komedyası",
      genre: "comedy",
      kind: "own",
      price: 17,
      atVenue: 15,
      studentPrice: 10,
      studentProposal: true,
      play: "entrikali-dolap",
      image: "poster-entrikali-dolap.webp",
      tickets: "https://www.eventim-light.com/de/a/627bbd5a4a6dfb00f403b47c/e/6b194e53c29714bfdbaef498",
      text: {
        de: "Komödie in zwei Akten von Yunus Emre Gümüş. Regie: Harun Türköz. Gespielt vom eigenen Ensemble.",
        tr: "Yunus Emre Gümüş'ün yazdığı iki perdelik komedi. Yöneten: Harun Türköz. Kendi ekibimizin oyunu."
      }
    },
    {
      id: "cehov-2026-12-19",
      start: "2026-12-19T20:30",
      title: "Anton Çehov Öyküleri: Her Şey Hikâye",
      genre: "storytelling",
      kind: "guest",
      price: 16.52,
      priceFrom: true,
      image: "poster-cehov.webp",
      tickets: "https://www.eventim-light.com/de/a/627bbd5a4a6dfb00f403b47c/e/6b207f42d98645fb4cc03ccb",
      text: {
        de: "Erzähltheater mit Geschichten von Anton Tschechow, nüchtern und eindringlich: Stimme und Raum verweben Alltag und Sehnsucht in klaren Bildern. Zwei Akte, Regie: Harun Türköz.",
        tr: "Anton Çehov'un öyküleriyle anlatı tiyatrosu: ses ve mekân, gündelik hayatı ve özlemi sade, çarpıcı imgelerde buluşturuyor. İki perde, yöneten: Harun Türköz."
      }
    },
    {
      id: "yilbasi-2026-12-31",
      start: "2026-12-31T20:30",
      title: "Objektif Yılbaşı Partisi 2027",
      by: "Kâbus Kerim & DJ Toprak",
      genre: "party",
      kind: "own",
      price: 32.04,
      atVenue: 30,
      image: "poster-yilbasi.webp",
      tickets: "https://www.eventim-light.com/de/a/627bbd5a4a6dfb00f403b47c/e/6b207799f9d2eceb8f756671",
      text: {
        de: "Jahresausklang im Theater mit DJ-Sets, Tanz, Sketchen und interaktiven Spielen. Warme und kalte Snacks sowie alkoholfreie Getränke sind im Preis enthalten.",
        tr: "Tiyatroda yılbaşı: DJ setleri, dans, skeçler ve interaktif yarışmalar. Sıcak ve soğuk atıştırmalıklar ile alkolsüz içecekler fiyata dahil."
      },
      details: {
        de: "Kâbus Kerim und DJ Toprak bringen Musik auf die Bühne, dazu gibt es Sketche, Tanz und interaktive Spiele. Einlass ab 20:30 Uhr. Im Preis sind warme und kalte Snacks und alkoholfreie Getränke enthalten. Laut Plakat ist eine Reservierung erforderlich.",
        tr: "Kâbus Kerim ve DJ Toprak sahnede müzik yapıyor, ayrıca skeçler, dans ve interaktif yarışmalar var. Giriş saat 20:30. Fiyata sıcak ve soğuk atıştırmalıklar ile alkolsüz içecekler dahildir. Afişe göre rezervasyon gereklidir."
      }
    },
    {
      id: "cinar-sevim-2027-01-15",
      start: "2027-01-15T20:00",
      title: "Aydın Çınar & Aytaç Sevim",
      genre: "sketch",
      kind: "guest",
      price: 41.29,
      priceFrom: true,
      image: "guest-cinar-sevim.webp",
      tickets: "https://www.eventim.de/event/aydin-cinar-aytac-sevim-interakif-komedi-objektif-theaterhaus-e-v-22062360/",
      text: {
        de: "Neue Sketche aus dem Alltag, mit viel Improvisation und Beteiligung des Publikums. Freie Platzwahl.",
        tr: "Günlük hayattan yeni skeçler, bol doğaçlama ve seyirci katılımı. Serbest oturma düzeni."
      },
      details: {
        de: "Nach „Ben Jobcenterdeyim“ und „Geldik, Gördük, Dönemedik“ kommt das Duo mit seinem dritten Programm: vier neue Sketche aus dem Alltag, dazwischen Szenen mit dem Publikum. Weil viel improvisiert wird, ist jeder Abend anders. Freie Platzwahl.",
        tr: "“Ben Jobcenterdeyim” ve “Geldik, Gördük, Dönemedik” turnelerinin ardından ikili üçüncü gösterisiyle geliyor: günlük hayattan dört yeni skeç ve aralarda seyircinin de katıldığı bölümler. Bol doğaçlama olduğu için her gece farklı. Serbest oturma düzeni."
      }
    },
    {
      id: "olay-yeri-2027-01-23",
      start: "2027-01-23T19:30",
      title: "Olay Yeri İnceleme",
      by: "Yunus Yılmaz",
      genre: "standup",
      kind: "guest",
      price: 33.5,
      priceFrom: true,
      image: "guest-olay-yeri.webp",
      tickets: "https://www.eventim.de/event/olay-yeri-inceleme-stand-up-show-yunus-yilmaz-objektif-theaterhaus-e-v-22360645/",
      text: {
        de: "Stand-up-Show mit Yunus Yılmaz. Plätze in vier Kategorien.",
        tr: "Yunus Yılmaz ile stand-up gösterisi. Dört farklı koltuk kategorisi."
      },
      details: {
        de: "Stand-up-Show mit Yunus Yılmaz. Plätze gibt es in vier Kategorien von 33,50 € bis 59,61 €, den eigenen Platz wählen Sie beim Kauf im Saalplan.",
        tr: "Yunus Yılmaz ile stand-up gösterisi. 33,50 € ile 59,61 € arasında dört koltuk kategorisi var, yerinizi bilet alırken salon planından seçebilirsiniz."
      }
    }
  ],

  /*
   * Past dates, shown on the page "Rückblick". Short form:
   *   d = date, end = last day, t = title, by = company or performers, at = place if not in the house,
   *   page = page to link to, img = poster in assets/img/archive, image = picture in assets/img instead,
   *   whole: true = show the whole picture (logos) instead of filling the card.
   * Photos and videos of a past date: node src/add-media.mjs <date> <files>, see data/gallery.js.
   * Its gallery id is title and date, e.g. "kabare-nostalji-2026-11-01". Changing the title or
   * date of a past entry with photos? Give it id: "<old id>" so the photos stay with it.
   */
  archive: [
    { d: "2026-11-01", t: "Kabare Nostalji", by: "Objektif Sahne", image: "poster-kabare-nostalji.webp" },
    { d: "2026-10-25", t: "Kurtuluş Destanı", by: "Objektif Sahne", image: "poster-kurtulus-destani.webp" },
    { d: "2026-04-30", end: "2026-05-10", t: "2. Objektif Tiyatro Festivali", page: "festival", image: "fest-logo.webp", whole: true },
    { d: "2025-10-28", t: "Seyfi Bey", by: "Armağan Çağlayan", at: "Stadthalle Fürth" },
    { d: "2025-10-25", t: "Heygidi Günler", by: "Behzat Uygur, Süheyl Uygur" },
    { d: "2025-10-19", t: "Kadınlar Matinesi", by: "DJ'ane Mehtap" },
    { d: "2025-10-18", t: "Sabotaj", by: "Barış Atay, Bülent Emrah Parlak" },
    { d: "2025-10-11", t: "Turkish Delight", by: "Tiyatro Yüz Yüze Berlin" },
    { d: "2025-10-03", t: "Kurulu Düzen", by: "Ferhat Kaya, Sinan Berksöz, Tuğçe Kep, Yusuf Sarıkaya" },
    { d: "2025-09-28", t: "Entrikalı Dolap Komedyası", by: "Objektif Sahne", image: "entrikali-cast.webp" },
    { d: "2025-05-23", end: "2025-06-01", t: "1. Objektif Tiyatro Festivali", page: "festival", image: "fest-scene.webp" },
    { d: "2022-06-16", t: "Entrikalı Dolap Komedyası", by: "Objektif Sahne" },
    { d: "2022-04-03", t: "Hacivat ve Karagöz", by: "Objektif Sahne" },
    { d: "2022-03-20", t: "Karthoroz", by: "Objektif Sahne" },
    { d: "2022-03-12", t: "Bir Destandır Çanakkale", by: "Objektif Sahne" },
    { d: "2020-02-27", t: "Verabschiedung von Oberbürgermeister Dr. Ulrich Maly", img: "01" },
    { d: "2020-02-21", t: "Burda Olan Burda Kalır", by: "Can Yılmaz, Zafer Algöz", img: "02" },
    { d: "2020-02-09", t: "Görçek", by: "Sunay Akın", img: "03" },
    { d: "2020-01-11", t: "Tut Elimden Düşmeyelim", by: "Koray Ergun", img: "04" },
    { d: "2019-12-01", t: "Hayat Kime Güzel?", by: "İstanbul Meydan Sahnesi", img: "05" },
    { d: "2019-10-27", t: "Kim Geldi?", by: "Tiyatro Frankfurt", img: "06" },
    { d: "2019-06-19", t: "Aşkım Kapışmak", img: "07" },
    { d: "2019-05-01", t: "Kadınlar Hayır Derse", by: "Objektif Sahne", at: "Augsburg" },
    { d: "2019-04-28", t: "Ran", by: "Yurdaer Okur", img: "08" },
    { d: "2019-04-21", t: "Fena Eser" },
    { d: "2019-04-07", t: "Karagöz Öğreniyor", by: "Objektif Sahne", at: "Gallus Theater, Frankfurt" },
    { d: "2019-03-30", t: "Bir Destandır Çanakkale", by: "Objektif Sahne", at: "Bürgergesellschaft Hof" },
    { d: "2019-01-12", t: "Dualarla Çanakkale", by: "Objektif Sahne", at: "Das Zentrum, Bayreuth" },
    { d: "2018-11-17", t: "Vay Sen misin Ben Olan?", by: "İstanbul Meydan Sahnesi", img: "09" },
    { d: "2018-10-27", t: "Hanım & Efendi", img: "10" },
    { d: "2018-10-06", t: "Sınır", by: "Objektif Sahne", at: "Das Zentrum, Bayreuth" },
    { d: "2018-07-08", t: "12 Numaralı Adam", img: "11" },
    { d: "2018-06-24", t: "İnternette Tanışan Son Çift", img: "12" },
    { d: "2018-06-10", t: "Çuçu ve Kirpik", img: "13" },
    { d: "2018-05-19", t: "K Harfi Yeterlidir", img: "14" },
    { d: "2018-05-19", t: "Karthoroz", by: "Objektif Sahne", at: "Tettau" },
    { d: "2018-04-28", t: "Ölü'n Bizi Ayırana Dek", by: "Hakan Yılmaz, Ebru Cündübeyoğlu", img: "15" },
    { d: "2018-03-24", t: "Kocasını Pişiren Kadın", img: "16" },
    { d: "2018-03-18", t: "Ömürsün Doktor", by: "Cem Özer", img: "17" },
    { d: "2018-01-07", t: "Üstü Kalsın", by: "Tiyatro Frankfurt", img: "18" },
    { d: "2017-12-24", t: "Karagöz & Hacivat", img: "19" },
    { d: "2017-09-29", t: "Lafını Esirgemeyenler", img: "20" },
    { d: "2017-05-13", t: "Yastık Adam", img: "21" },
    { d: "2017-02-04", t: "Yetersiz Bakiye", img: "22" },
    { d: "2016-04-09", t: "Taşra Kabare: Temizlik İşleri", img: "23" },
    { d: "2016-03-19", end: "2016-03-20", t: "Geç Kalanlar", by: "Antalya Büyükşehir Belediye Tiyatrosu", img: "24" },
    { d: "2016-01-31", t: "Hak Dostum Hak", by: "İstanbul Meydan Sahnesi", img: "25" },
    { d: "2015-12-12", t: "Oyun İçinde Oyun", by: "Antalya Büyükşehir Belediye Tiyatrosu", img: "26" },
    { d: "2015-05-30", t: "Yolcu", by: "Adana Seyhan Belediye Tiyatrosu", img: "27" },
    { d: "2015-04-25", t: "Tek Kişilik Şehir", by: "Tiyatro Perest", img: "28" },
    { d: "2015-03-01", t: "Aşk Olsun", by: "Objektif Sahne", at: "Ingolstadt" },
    { d: "2015-02-14", t: "Pijamalı Adamlar", by: "İstanbul Meydan Sahnesi", img: "29" },
    { d: "2014-01-25", t: "Carmela ve Paolino", by: "Antalya Büyükşehir Belediye Tiyatrosu", img: "30" },
    { d: "2013-12-21", t: "Benimle Delirir misin", by: "İstanbul Meydan Sahnesi", img: "31" },
    { d: "2013-11-17", t: "Aşk-ı Kabare", by: "Objektif Sahne", at: "Forchheim" },
    { d: "2013-10-12", t: "Aşk-ı Kabare", by: "Objektif Sahne", at: "Weißenburg" },
    { d: "2013-03-10", t: "Karthoroz", by: "Objektif Sahne", at: "Augsburg" },
    { d: "2013-03-09", t: "Karthoroz", by: "Objektif Sahne", at: "Weißenburg" },
    { d: "2012-12-09", t: "Buzlar Çözülmeden", by: "Objektif Sahne", at: "Forchheim" },
    { d: "2012-10-28", t: "Buzlar Çözülmeden", by: "Objektif Sahne", at: "Erlangen" },
    { d: "2012-10-27", t: "Buzlar Çözülmeden", by: "Objektif Sahne", at: "München" },
    { d: "2013-11-23", t: "Theaterball zum 10-jährigen Bestehen", img: "32" },
    { d: "2013-05-19", t: "Her Yöne 90 Dk", by: "İstanbul Meydan Sahnesi", img: "33" },
    { d: "2013-04-20", t: "Ayıp Ettik", by: "Tiyatro Keyfi München", img: "34" },
    { d: "2013-03-10", t: "Konzert mit türkischer Volksmusik", by: "Group E-5, TEK-DER", img: "35" },
    { d: "2013-03-02", t: "Kekeç Show", img: "36" },
    { d: "2013-02-13", t: "Arkadaşım Hoşgeldin", by: "Tolga Çevik", at: "Stadthalle Fürth", img: "37" },
    { d: "2013-01-27", t: "Internationale Folklore, Tanz und Livemusik", img: "38" },
    { d: "2012-12-01", t: "İnadına Yaşamak", by: "Antalya Belediye Tiyatrosu", img: "39" },
    { d: "2012-11-02", t: "Konzert", by: "Ferhat Göçer", at: "Meistersingerhalle Nürnberg", img: "40" },
    { d: "2010-01-30", t: "Kuvay-i Milliye Kadınları", by: "Erkan Yücel Tiyatrosu" },
    { d: "2009-01-24", t: "Theaterball zum 5-jährigen Bestehen" },
    { d: "2007-12-01", t: "Theaterball zum 4-jährigen Bestehen" },
    { d: "2007-06-02", t: "Ocak", by: "Trabzon Devlet Tiyatrosu" },
    { d: "2007-05-18", t: "Fername", by: "Ferhan Şensoy", img: "41" },
    { d: "2007-05-12", t: "Sevgili Doktor", by: "Kemer Belediye Tiyatrosu" },
    { d: "2007-04-21", t: "Otobüs Durağında Üç Bencil", img: "42" },
    { d: "2007-04-18", t: "Stand-up-Show", by: "Ata Demirer", at: "Meistersingerhalle Nürnberg", img: "43" },
    { d: "2007-03-02", t: "Rumuz Goncagül", by: "Sivas Devlet Tiyatrosu" },
    { d: "2006-12-02", t: "Theaterball zum 3-jährigen Bestehen" },
    { d: "2006-10-28", t: "Konzert", by: "Tolga Çandar" },
    { d: "2006-06-03", t: "Kekeçoğlan" },
    { d: "2006-05-19", t: "Nalınlar", by: "Diyarbakır Devlet Tiyatrosu" },
    { d: "2006-04-15", t: "Benim Matrak Ailem", by: "Kemer Belediye Tiyatrosu" },
    { d: "2005-12-10", t: "Theaterball zum 2-jährigen Bestehen" },
    { d: "2005-02-05", t: "Yaşar Ne Yaşar Ne Yaşamaz", by: "Ankara Ekin Tiyatrosu" },
    { d: "2004-12-26", t: "Ne Memetler Geçti", by: "Mehmet Ulay" },
    { d: "2004-12-03", t: "Mehmet daş Vatandaş" },
    { d: "2004-11-27", t: "Kanlı Nigar", by: "Kemer Belediye Tiyatrosu" },
    { d: "2004-11-27", t: "Tarzan the Taşeron", by: "Erkan Yücel Halk Tiyatrosu" },
    { d: "2004-05-10", t: "Gastspiel", by: "Hadi Çaman Yeditepe Oyuncuları" },
    { d: "2004-04-20", t: "Komşu Köyün Delisi", by: "Ankara Devlet Tiyatrosu" },
    { d: "2004-04-17", t: "Kumbaramdaki Zürafa", by: "Sunay Akın" },
    { d: "2004-01-30", t: "Sığıntılar", by: "Antalya Büyükşehir Belediye Tiyatrosu" }
  ]
};
