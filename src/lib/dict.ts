export type Lang = "en" | "ms";
export const DEFAULT_LANG: Lang = "en";

/** Replace {name} placeholders. */
export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
}

const en = {
  meta: {
    title: "Ayasha Blooms · Flowers in their finest form",
    description:
      "Ayasha Blooms builds flower brick bouquets and flower boxes by hand in Bangi, Selangor. Gifts that never wilt, for birthdays, graduations, anniversaries and the days in between.",
  },
  nav: {
    story: "Our story",
    craft: "The craft",
    collections: "Collections",
    studio: "3D Studio",
    visit: "Order & pickup",
    shop: "Shop",
    langLabel: "Language",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close menu",
  },
  hero: {
    kicker: "Flower brick atelier · Bangi, Selangor",
    line1: "Flowers",
    line2: "that stay.",
    lead: "We build bouquets from tiny bricks, petal by petal, so the flowers you give are still on the shelf long after the day itself.",
    primary: "Shop the collection",
    secondary: "Design your own in 3D",
    tab: "Est. in Bangi",
    note: "Arranged by hand",
    metaFrom: "From {price}",
    metaLead: "Ready in {n} days",
    metaPickup: "Bangi · Putrajaya",
  },
  marquee: ["Never wilts", "Hand-built", "Gift-ready", "Made to order", "Bangi · Putrajaya"],
  story: {
    eyebrow: "Our story",
    quote: "Fresh flowers fade in a week. We wanted to give something that keeps the moment, so we started building them.",
    body: "Ayasha Blooms is a small studio in Bangi. Every bouquet is assembled by hand from interlocking bricks, shaped into peonies, roses, daisies and wildflowers, then wrapped in paper and satin the way a florist would. No water, no wilting, nothing to throw away.",
    sign: "Ayasha Blooms studio",
  },
  craft: {
    eyebrow: "The craft",
    title: "From a few hundred bricks to one bouquet",
    steps: [
      { title: "Design", body: "We choose the blooms and colours, or start from your idea or a 3D design." },
      { title: "Build", body: "Each stem is built by hand, petal by petal, then shaped into the arrangement." },
      { title: "Wrap", body: "Wrapped in textured paper with a satin or organza ribbon, the way a florist would." },
      { title: "Gift", body: "Finished with a free printed gift card, ready for pickup or delivery." },
    ],
  },
  collections: {
    eyebrow: "Collections",
    title: "Two ways to say it",
    items: [
      { no: "Collection I", name: "Bouquets", body: "Hand-tied and wrapped, ready to give." },
      { no: "Collection II", name: "Flower Boxes", body: "Arranged in a keepsake hat box. No vase needed." },
    ],
    explore: "Explore",
    from: "From",
    signature: "Signature pieces",
    viewAll: "View the full catalogue",
    viewItem: "View",
    prev: "Previous pieces",
    next: "Next pieces",
  },
  studio: {
    eyebrow: "Interactive 3D studio",
    title: "Can't find the one? Build it.",
    body: "Pick brick flowers, wrapper patterns, ribbons and bouquet styles, then turn it 360° before you order. We'll build exactly what you designed.",
    cta: "Open the 3D Studio",
    badge: "Live 360° Preview",
    steps: [
      { no: "01", label: "Pick your blooms", detail: "Roses, orchids, sunflowers & foliage" },
      { no: "02", label: "Style wrap & ribbon", detail: "Embossed paper & satin bows" },
      { no: "03", label: "Spin 360° live", detail: "Inspect every angle before booking" },
    ],
  },
  occasions: {
    eyebrow: "For every occasion",
    hint: "Select an occasion to ask for a tailored bouquet",
    waPrompt: "Hi Ayasha Blooms! I'm looking for a brick bouquet for {occasion}.",
    items: ["Birthdays", "Graduations", "Anniversaries", "Teachers' Day", "Mother's Day", "Get well soon", "Thank you", "Just because"],
  },
  visit: {
    eyebrow: "Order & pickup",
    title: "Good to know before you order",
    facts: [
      { label: "Pre-order", value: "{n} days ahead", body: "Everything is made to order. Popular dates fill up, so earlier is better." },
      { label: "Deposit", value: "{p}% to book", body: "Lock your date via DuitNow QR or bank transfer. Balance on collection." },
      { label: "Self-pickup", value: "Bangi · Putrajaya", body: "We'll confirm the pickup point and time on WhatsApp." },
      { label: "Delivery", value: "By Lalamove", body: "Sent to your door or straight to the person you're surprising." },
    ],
    faqTitle: "Questions",
    faq: [
      { q: "What are flower brick bouquets?", a: "Bouquets made from small interlocking building bricks, shaped into realistic flowers and wrapped like a real bouquet. They never wilt and only need an occasional dusting." },
      { q: "Can I customise colours or add a name?", a: "Yes. Try the 3D Studio, or message us on WhatsApp with your colours, theme or occasion and we'll suggest something." },
      { q: "Can I track my order?", a: "Yes. After ordering in the catalogue you get a link that shows your order status." },
    ],
  },
  contact: {
    eyebrow: "Say hello",
    title: "Let's make something they'll keep.",
    body: "Send us the occasion, a colour palette or a photo for inspiration. We usually reply within the day.",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    location: "Bangi, Selangor",
    waMessage: "Hi Ayasha Blooms! I'd like to ask about a bouquet.",
  },
  footer: {
    tagline: "Flowers in their finest form.",
    staff: "Staff login",
    rights: "All rights reserved.",
  },
};

export type Dict = typeof en;

const ms: Dict = {
  meta: {
    title: "Ayasha Blooms · Bunga dalam bentuk terindah",
    description:
      "Ayasha Blooms membina jambangan dan kotak bunga bata dengan tangan di Bangi, Selangor. Hadiah yang tak layu, untuk hari jadi, konvokesyen, ulang tahun dan setiap hari istimewa.",
  },
  nav: {
    story: "Kisah kami",
    craft: "Cara kami buat",
    collections: "Koleksi",
    studio: "Studio 3D",
    visit: "Tempah & ambil",
    shop: "Beli",
    langLabel: "Bahasa",
    skip: "Langkau ke kandungan",
    menu: "Menu",
    close: "Tutup menu",
  },
  hero: {
    kicker: "Studio bunga bata · Bangi, Selangor",
    line1: "Bunga",
    line2: "yang kekal.",
    lead: "Kami membina jambangan daripada bata kecil, kelopak demi kelopak, supaya bunga yang anda hadiahkan masih tersimpan lama selepas harinya berlalu.",
    primary: "Lihat koleksi",
    secondary: "Reka sendiri dalam 3D",
    tab: "Dari Bangi",
    note: "Disusun dengan tangan",
    metaFrom: "Dari {price}",
    metaLead: "Siap dalam {n} hari",
    metaPickup: "Bangi · Putrajaya",
  },
  marquee: ["Tak layu", "Buatan tangan", "Sedia dihadiahkan", "Tempahan khas", "Bangi · Putrajaya"],
  story: {
    eyebrow: "Kisah kami",
    quote: "Bunga segar layu dalam seminggu. Kami mahu beri sesuatu yang menyimpan saat itu, jadi kami mula membinanya.",
    body: "Ayasha Blooms ialah studio kecil di Bangi. Setiap jambangan dipasang dengan tangan daripada bata yang dicantum, dibentuk menjadi peoni, ros, daisi dan bunga liar, kemudian dibalut kertas dan reben satin seperti kedai bunga. Tak perlu air, tak layu, tiada yang dibuang.",
    sign: "Studio Ayasha Blooms",
  },
  craft: {
    eyebrow: "Cara kami buat",
    title: "Daripada ratusan bata kepada satu jambangan",
    steps: [
      { title: "Reka", body: "Kami pilih bunga dan warna, atau bermula daripada idea anda atau reka bentuk 3D." },
      { title: "Bina", body: "Setiap tangkai dibina dengan tangan, kelopak demi kelopak, kemudian disusun." },
      { title: "Balut", body: "Dibalut kertas bertekstur dengan reben satin atau organza, seperti kedai bunga." },
      { title: "Hadiah", body: "Disertakan kad ucapan bercetak percuma, sedia untuk diambil atau dihantar." },
    ],
  },
  collections: {
    eyebrow: "Koleksi",
    title: "Dua cara untuk menyatakannya",
    items: [
      { no: "Koleksi I", name: "Jambangan", body: "Diikat dan dibalut, sedia untuk diberi." },
      { no: "Koleksi II", name: "Kotak Bunga", body: "Disusun dalam kotak topi kenangan. Tak perlu pasu." },
    ],
    explore: "Teroka",
    from: "Dari",
    signature: "Rekaan istimewa",
    viewAll: "Lihat katalog penuh",
    viewItem: "Lihat",
    prev: "Rekaan sebelumnya",
    next: "Rekaan seterusnya",
  },
  studio: {
    eyebrow: "Studio 3D interaktif",
    title: "Tak jumpa yang sesuai? Bina sendiri.",
    body: "Pilih bunga bata, corak pembalut, reben dan gaya jambangan, kemudian pusing 360° sebelum menempah. Kami akan bina tepat seperti reka bentuk anda.",
    cta: "Buka Studio 3D",
    badge: "Pratonton 360° Langsung",
    steps: [
      { no: "01", label: "Pilih bunga bata", detail: "Ros, orkid, bunga matahari & daun" },
      { no: "02", label: "Pembalut & reben", detail: "Kertas timbul & reben satin" },
      { no: "03", label: "Pusing 360° terus", detail: "Lihat setiap sudut sebelum tempah" },
    ],
  },
  occasions: {
    eyebrow: "Untuk setiap majlis",
    hint: "Pilih majlis untuk cadangan jambangan khas",
    waPrompt: "Hai Ayasha Blooms! Saya sedang cari jambangan bunga bata untuk {occasion}.",
    items: ["Hari jadi", "Konvokesyen", "Ulang tahun", "Hari Guru", "Hari Ibu", "Semoga sembuh", "Terima kasih", "Saja-saja"],
  },
  visit: {
    eyebrow: "Tempah & ambil",
    title: "Perlu tahu sebelum menempah",
    facts: [
      { label: "Pra-tempah", value: "{n} hari awal", body: "Semua dibuat ikut tempahan. Tarikh popular cepat penuh, jadi lebih awal lebih baik." },
      { label: "Deposit", value: "{p}% untuk tempah", body: "Kunci tarikh anda melalui DuitNow QR atau pindahan bank. Baki semasa ambil." },
      { label: "Ambil sendiri", value: "Bangi · Putrajaya", body: "Kami akan sahkan lokasi dan masa ambil melalui WhatsApp." },
      { label: "Penghantaran", value: "Melalui Lalamove", body: "Dihantar ke pintu anda atau terus kepada orang yang ingin anda kejutkan." },
    ],
    faqTitle: "Soalan",
    faq: [
      { q: "Apa itu jambangan bunga bata?", a: "Jambangan yang dibuat daripada bata binaan kecil yang dicantum, dibentuk seperti bunga sebenar dan dibalut seperti jambangan biasa. Ia tak layu dan hanya perlu dilap habuk sesekali." },
      { q: "Boleh ubah warna atau letak nama?", a: "Boleh. Cuba Studio 3D, atau WhatsApp kami warna, tema atau majlis anda dan kami akan cadangkan sesuatu." },
      { q: "Boleh jejak tempahan?", a: "Boleh. Selepas menempah di katalog, anda dapat pautan yang menunjukkan status tempahan." },
    ],
  },
  contact: {
    eyebrow: "Hubungi kami",
    title: "Jom cipta sesuatu yang mereka akan simpan.",
    body: "Beritahu kami majlisnya, palet warna atau gambar sebagai inspirasi. Kami biasanya balas pada hari yang sama.",
    whatsapp: "WhatsApp",
    instagram: "Instagram",
    location: "Bangi, Selangor",
    waMessage: "Hai Ayasha Blooms! Saya nak tanya tentang jambangan.",
  },
  footer: {
    tagline: "Bunga dalam bentuk terindah.",
    staff: "Log masuk staf",
    rights: "Hak cipta terpelihara.",
  },
};

export const dict: Record<Lang, Dict> = { en, ms };
