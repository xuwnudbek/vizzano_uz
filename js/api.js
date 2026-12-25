const API_BASE = "https://vizzano-apparel.uz/api";

// Product photography is served statically from /assets/img, not from the API.
// Ayol va erkak modellari navbatma-navbat keladi, shuningdek rang va fason
// ham almashib boradi — shunda yonma-yon turgan kartalar bir-biriga o'xshamaydi.
// Fayl nomlaridagi rang/model rasmga mos kelmasligi mumkin: sarlavha va alt uchun `key` ishlatiladi.
const PRODUCTS = [
  { image: "assets/img/parka-front.webp", key: "p.girls-parka", line: "line.kids" },
  { image: "assets/img/mens-parka-cheget-olive.webp", key: "p.men-parka-olive", line: "line.men" },
  { image: "assets/img/coat-ottaa-navy.webp", key: "p.women-long-navy", line: "line.women" },
  { image: "assets/img/mens-jacket-tommot-light.webp", key: "p.men-jacket-light", line: "line.men" },
  { image: "assets/img/parka-sahayana-green.webp", key: "p.women-parka-graphite", line: "line.women" },
  { image: "assets/img/mens-parka-tuygun-sand.webp", key: "p.men-parka-sand", line: "line.men" },
  { image: "assets/img/coat-jatta-white.webp", key: "p.women-coat-white", line: "line.women" },
  { image: "assets/img/mens-jacket-tommot-black.webp", key: "p.men-jacket-black", line: "line.men" },
  { image: "assets/img/jacket-powder.webp", key: "p.girls-jacket", line: "line.kids" },
  { image: "assets/img/mens-parka-cheget-olive-side.webp", key: "p.men-parka-olive", line: "line.men", view: "view.side" },
  { image: "assets/img/coat-irana-navy.webp", key: "p.women-jacket-navy", line: "line.women" },
  { image: "assets/img/mens-parka-tuygun-sand-side.webp", key: "p.men-parka-sand", line: "line.men" },
  { image: "assets/img/coat-tuluna-pinkbej.webp", key: "p.women-parka-pink", line: "line.women" },
  { image: "assets/img/mens-jacket-tommot-light-back.webp", key: "p.men-jacket-light", line: "line.men", view: "view.back" },
  { image: "assets/img/coat-arktika-black.webp", key: "p.women-jacket-pink", line: "line.women" },
  { image: "assets/img/mens-parka-tuygun-sand-model.webp", key: "p.men-parka-sand", line: "line.men" },
  { image: "assets/img/parka-lena-lightblue.webp", key: "p.women-parka-sand", line: "line.women" },
  { image: "assets/img/mens-jacket-tommot-black-open.webp", key: "p.men-jacket-black", line: "line.men" },
  { image: "assets/img/jacket-graphite.webp", key: "p.boys-jacket", line: "line.kids" },
  { image: "assets/img/mens-parka-cheget-olive-back.webp", key: "p.men-parka-olive", line: "line.men", view: "view.back" },
  { image: "assets/img/coat-gracia-navy.webp", key: "p.women-quilted-navy", line: "line.women", view: "view.back" },
  { image: "assets/img/jacket-honey-white.webp", key: "p.women-jacket-white", line: "line.women" },
  { image: "assets/img/coat-lena-grey.webp", key: "p.women-parka-blue", line: "line.women" },
  { image: "assets/img/overall-sand.webp", key: "p.kids-overall", line: "line.kids" },
  { image: "assets/img/coat-nadina-navy.webp", key: "p.women-coat-navy", line: "line.women" },
  { image: "assets/img/coat-tuluna-powder.webp", key: "p.women-parka-green", line: "line.women", view: "view.back" },
  { image: "assets/img/coat-cola-graphite.webp", key: "p.women-coat-graphite", line: "line.women" },
  { image: "assets/img/parka-side.webp", key: "p.girls-parka", line: "line.kids", view: "view.side" },
  { image: "assets/img/parka-back.webp", key: "p.girls-parka", line: "line.kids", view: "view.back" },
  { image: "assets/img/coat-nadina-navy-back.webp", key: "p.women-coat-navy", line: "line.women" },
  { image: "assets/img/coat-tuluna-powder-model.webp", key: "p.women-parka-green", line: "line.women" },
  { image: "assets/img/coat-cola-graphite-back.webp", key: "p.women-coat-graphite", line: "line.women" },
];

const API = {
  async get(path) {
    const res = await fetch(`${API_BASE}/${path}`, {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
    return res.json();
  },

  background() {
    return this.get("backgrounds");
  },

  categories() {
    return this.get("categories");
  },

  collections() {
    return this.get("collections");
  },

  // Asosiy yo'l: o'z serverimizdagi /api/contact -> official@vizzano.uz ga email.
  // Backendga (contact-us) ham avvalgidek yuboriladi, lekin uning xatosi formani buzmaydi.
  async sendContact({ name, company, email, message, website, lang }) {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, company, email, message, website, lang }),
    });
    if (!res.ok) throw new Error(`POST /api/contact → ${res.status}`);
    if (!website) this.sendContactBackend({ name, company, email, message }).catch(() => {});
    return res.json().catch(() => ({}));
  },

  async sendContactBackend({ name, company, email, message }) {
    const res = await fetch(`${API_BASE}/contact-us`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        full_name: name,
        company_name: company,
        email,
        message,
      }),
    });
    if (!res.ok) throw new Error(`POST contact-us → ${res.status}`);
    return res.json().catch(() => ({}));
  },
};
