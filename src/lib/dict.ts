export type Lang = "en" | "ms";
export const DEFAULT_LANG: Lang = "en";

/** Replace {name} placeholders. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}

const en = {
  meta: {
    title: "Ayasha Blooms · Eternal flower brick bouquets",
    description:
      "Hand-built flower brick bouquets and flower boxes from Bangi, Selangor. Gifts that never wilt, for birthdays, graduations, anniversaries and the days in between.",
  },
  nav: {
    collection: "Collection",
    how: "How to order",
    studio: "3D Studio",
    faq: "FAQ",
    contact: "Contact",
    order: "Order now",
    langLabel: "Language",
    skip: "Skip to content",
  },
  hero: {
    eyebrow: "Flower brick bouquets · Bangi, Selangor",
    title: "Flowers that stay.",
    lead: "Every bloom is built by hand from bricks, petal by petal. No water, no wilting, just a gift they can keep on the shelf for years.",
    primary: "Browse the catalogue",
    secondary: "Chat on WhatsApp",
    fact1: "From",
    fact2: "Ready in",
    fact2Value: "{n} days",
    fact3: "Pickup",
    fact3Value: "Bangi · Putrajaya",
  },
  why: {
    eyebrow: "Why brick blooms",
    title: "A bouquet that outlives the occasion",
    items: [
      { title: "Never wilts", body: "Fresh flowers last a week. Ours last as long as the memory does." },
      { title: "Built by hand", body: "Each piece is assembled in our Bangi studio, one stem at a time." },
      { title: "Gift-ready", body: "Wrapped in paper and satin, with a free printed gift card." },
    ],
  },
  collection: {
    eyebrow: "The collection",
    title: "Bouquets and flower boxes",
    lead: "Prices and availability come straight from our order system, so what you see here is what you can order today.",
    view: "View & order",
    all: "See the full catalogue",
    from: "from",
    empty: "Our catalogue is being refreshed. Browse it directly or message us on WhatsApp.",
    customTitle: "Custom order",
    customBody: "Your colours, your theme, your occasion. Tell us the idea and we'll build it.",
  },
  studio: {
    eyebrow: "Interactive 3D studio",
    title: "Design your own bouquet",
    body: "Mix brick flowers, wrapper patterns, satin ribbons and bouquet styles, then spin it 360° before you order.",
    cta: "Open the 3D Studio",
  },
  how: {
    eyebrow: "How to order",
    title: "Four simple steps",
    steps: [
      { title: "Choose a design", body: "Pick a bouquet or flower box from the catalogue, or design your own in 3D." },
      { title: "Pick your date", body: "Order at least {n} days ahead. The catalogue shows the next open slot." },
      { title: "Pay {p}% deposit", body: "Lock your slot via DuitNow QR or bank transfer. Balance on collection." },
      { title: "Collect or deliver", body: "Self-pickup in Bangi or Putrajaya, or delivery by Lalamove." },
    ],
    track: "After ordering you get a link to track your order status.",
  },
  occasions: {
    title: "For every occasion",
    items: ["Birthdays", "Graduations", "Anniversaries", "Teachers' Day", "Mother's Day", "Get well soon", "Thank you", "Just because"],
  },
  faq: {
    eyebrow: "Questions",
    title: "Good to know",
    items: [
      { q: "What are flower brick bouquets?", a: "Bouquets made from small interlocking building bricks, shaped into realistic flowers and wrapped like a real bouquet. They never wilt and need no care besides an occasional dusting." },
      { q: "How early should I order?", a: "At least {n} days before you need it. Popular dates (graduations, Mother's Day) fill up quickly, so earlier is better." },
      { q: "Do you deliver?", a: "Yes, by Lalamove at your cost. You can also self-pickup in Bangi or Putrajaya." },
      { q: "Can I customise a bouquet?", a: "Yes. Try the 3D Studio to build your own, or message us on WhatsApp with your idea, colours or theme." },
      { q: "How do I pay?", a: "A {p}% deposit via DuitNow QR or bank transfer confirms your slot. The balance is paid on collection or before delivery." },
    ],
  },
  contact: {
    eyebrow: "Say hello",
    title: "Questions or a custom idea?",
    body: "We usually reply within the day. Send us a photo, a colour palette or just the occasion and we'll suggest something.",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    location: "Studio",
    locationValue: "Bangi, Selangor",
    waMessage: "Hi Ayasha Blooms! I'd like to ask about a bouquet.",
  },
  footer: {
    tagline: "Eternal flower brick bouquets, hand-built in Bangi.",
    staff: "Staff login",
    rights: "All rights reserved.",
  },
};

export type Dict = typeof en;

const ms: Dict = {
  meta: {
    title: "Ayasha Blooms · Jambangan bunga bata yang kekal",
    description:
      "Jambangan dan kotak bunga bata buatan tangan dari Bangi, Selangor. Hadiah yang tak layu, untuk hari jadi, konvokesyen, ulang tahun dan setiap hari istimewa.",
  },
  nav: {
    collection: "Koleksi",
    how: "Cara tempah",
    studio: "Studio 3D",
    faq: "Soalan lazim",
    contact: "Hubungi",
    order: "Tempah sekarang",
    langLabel: "Bahasa",
    skip: "Langkau ke kandungan",
  },
  hero: {
    eyebrow: "Jambangan bunga bata · Bangi, Selangor",
    title: "Bunga yang kekal.",
    lead: "Setiap kuntum dibina dengan tangan daripada bata, kelopak demi kelopak. Tak perlu air, tak layu, hadiah yang boleh disimpan bertahun-tahun.",
    primary: "Lihat katalog",
    secondary: "WhatsApp kami",
    fact1: "Dari",
    fact2: "Siap dalam",
    fact2Value: "{n} hari",
    fact3: "Ambil sendiri",
    fact3Value: "Bangi · Putrajaya",
  },
  why: {
    eyebrow: "Kenapa bunga bata",
    title: "Jambangan yang kekal lebih lama daripada majlisnya",
    items: [
      { title: "Tak layu", body: "Bunga segar tahan seminggu. Bunga kami kekal selama kenangan itu." },
      { title: "Buatan tangan", body: "Setiap satu dipasang di studio kami di Bangi, satu tangkai demi satu tangkai." },
      { title: "Sedia dihadiahkan", body: "Dibalut kertas dan reben satin, dengan kad ucapan bercetak percuma." },
    ],
  },
  collection: {
    eyebrow: "Koleksi",
    title: "Jambangan dan kotak bunga",
    lead: "Harga dan kekosongan diambil terus dari sistem tempahan kami, jadi apa yang anda lihat di sini boleh ditempah hari ini.",
    view: "Lihat & tempah",
    all: "Lihat katalog penuh",
    from: "dari",
    empty: "Katalog sedang dikemas kini. Lihat terus di katalog atau mesej kami di WhatsApp.",
    customTitle: "Tempahan khas",
    customBody: "Warna anda, tema anda, majlis anda. Ceritakan idea anda dan kami akan binakannya.",
  },
  studio: {
    eyebrow: "Studio 3D interaktif",
    title: "Reka jambangan anda sendiri",
    body: "Gabungkan bunga bata, corak pembalut, reben satin dan gaya jambangan, kemudian pusing 360° sebelum menempah.",
    cta: "Buka Studio 3D",
  },
  how: {
    eyebrow: "Cara tempah",
    title: "Empat langkah mudah",
    steps: [
      { title: "Pilih reka bentuk", body: "Pilih jambangan atau kotak bunga dari katalog, atau reka sendiri dalam 3D." },
      { title: "Pilih tarikh", body: "Tempah sekurang-kurangnya {n} hari awal. Katalog menunjukkan slot kosong terdekat." },
      { title: "Bayar deposit {p}%", body: "Kunci slot anda melalui DuitNow QR atau pindahan bank. Baki semasa ambil." },
      { title: "Ambil atau hantar", body: "Ambil sendiri di Bangi atau Putrajaya, atau penghantaran Lalamove." },
    ],
    track: "Selepas menempah, anda dapat pautan untuk jejak status tempahan.",
  },
  occasions: {
    title: "Untuk setiap majlis",
    items: ["Hari jadi", "Konvokesyen", "Ulang tahun", "Hari Guru", "Hari Ibu", "Semoga sembuh", "Terima kasih", "Saja-saja"],
  },
  faq: {
    eyebrow: "Soalan",
    title: "Perlu tahu",
    items: [
      { q: "Apa itu jambangan bunga bata?", a: "Jambangan yang dibuat daripada bata binaan kecil yang dicantum, dibentuk seperti bunga sebenar dan dibalut seperti jambangan biasa. Ia tak layu dan hanya perlu dilap habuk sesekali." },
      { q: "Berapa awal perlu tempah?", a: "Sekurang-kurangnya {n} hari sebelum tarikh diperlukan. Tarikh popular (konvokesyen, Hari Ibu) cepat penuh, jadi lebih awal lebih baik." },
      { q: "Ada penghantaran?", a: "Ya, melalui Lalamove atas kos pelanggan. Boleh juga ambil sendiri di Bangi atau Putrajaya." },
      { q: "Boleh ubah suai jambangan?", a: "Boleh. Cuba Studio 3D untuk reka sendiri, atau WhatsApp kami idea, warna atau tema anda." },
      { q: "Bagaimana cara bayar?", a: "Deposit {p}% melalui DuitNow QR atau pindahan bank untuk sahkan slot. Baki dibayar semasa ambil atau sebelum penghantaran." },
    ],
  },
  contact: {
    eyebrow: "Hubungi kami",
    title: "Ada soalan atau idea tersendiri?",
    body: "Kami biasanya balas pada hari yang sama. Hantar gambar, palet warna atau beritahu majlisnya, kami akan cadangkan sesuatu.",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    location: "Studio",
    locationValue: "Bangi, Selangor",
    waMessage: "Hai Ayasha Blooms! Saya nak tanya tentang jambangan.",
  },
  footer: {
    tagline: "Jambangan bunga bata yang kekal, buatan tangan di Bangi.",
    staff: "Log masuk staf",
    rights: "Hak cipta terpelihara.",
  },
};

export const dict: Record<Lang, Dict> = { en, ms };
