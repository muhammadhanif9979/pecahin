/* =========================================================
   PECAHIN — Halaman utama
   Konfigurasi (WhatsApp, tanggal buka program) ada di config.js
   ========================================================= */

/* ---------- Data program (gambar opsional: assets/img/<img>.png) ---------- */
const PROGRAMS = [
  // SD
  { cat: "sd", title: "Pondasi Berhitung", level: "SD Kelas 1–3", glyph: "123", img: "sd-1",
    topics: ["Bilangan & nilai tempat", "Penjumlahan & pengurangan", "Perkalian & pembagian dasar", "Mengenal bangun datar"] },
  { cat: "sd", title: "Jago Pecahan & Desimal", level: "SD Kelas 4–6", glyph: "½", img: "sd-2",
    topics: ["Pecahan, desimal, persen", "KPK & FPB", "Perbandingan & skala", "Soal cerita"] },
  { cat: "sd", title: "Geometri & Pengukuran", level: "SD Kelas 4–6", glyph: "cm²", img: "sd-3",
    topics: ["Keliling & luas", "Volume kubus & balok", "Satuan ukur & waktu", "Membaca diagram"] },
  // SMP
  { cat: "smp", title: "Aljabar Tanpa Takut", level: "SMP Kelas 7–8", glyph: "2x", img: "smp-1",
    topics: ["Bentuk aljabar", "Persamaan & pertidaksamaan linear", "Relasi & fungsi", "SPLDV"] },
  { cat: "smp", title: "Geometri Seru", level: "SMP Kelas 8–9", glyph: "a²+b²", img: "smp-2",
    topics: ["Teorema Pythagoras", "Lingkaran", "Bangun ruang sisi datar & lengkung", "Transformasi"] },
  { cat: "smp", title: "Data & Peluang", level: "SMP Kelas 7–9", glyph: "P(A)", img: "smp-3",
    topics: ["Penyajian data", "Mean, median, modus", "Peluang empirik & teoretik", "Literasi numerasi"] },
  // SMA
  { cat: "sma", title: "Fungsi & Aljabar Lanjut", level: "SMA Kelas 10", glyph: "f(x)", img: "sma-1",
    topics: ["Eksponen & logaritma", "Fungsi kuadrat", "Barisan & deret", "SPLTV"] },
  { cat: "sma", title: "Trigonometri & Vektor", level: "SMA Kelas 10–11", glyph: "sin θ", img: "sma-2",
    topics: ["Perbandingan trigonometri", "Identitas & grafik", "Matriks", "Vektor"] },
  { cat: "sma", title: "Kalkulus Dasar", level: "SMA Kelas 11–12", glyph: "∫dx", img: "sma-3",
    topics: ["Limit fungsi", "Turunan & aplikasinya", "Integral", "Statistika & peluang"] },
  // TKA
  { cat: "tka", title: "TKA Matematika SD", level: "Kelas 6", glyph: "TKA", img: "tka-sd",
    topics: ["Bilangan & operasi", "Geometri & pengukuran", "Data", "Simulasi CBT"] },
  { cat: "tka", title: "TKA Matematika SMP", level: "Kelas 9", glyph: "TKA", img: "tka-smp",
    topics: ["Bilangan & aljabar", "Geometri & pengukuran", "Data & peluang", "Simulasi CBT"] },
  { cat: "tka", title: "TKA Matematika SMA", level: "Kelas 12", glyph: "TKA", img: "tka-sma",
    topics: ["Aljabar & fungsi", "Geometri & trigonometri", "Kalkulus", "Statistika & peluang"] },
  // UTBK
  { cat: "utbk", title: "Pengetahuan Kuantitatif", level: "UTBK SNBT", glyph: "PK", img: "utbk-pk",
    topics: ["Bilangan & aljabar", "Geometri", "Statistika dasar", "Kecukupan data"] },
  { cat: "utbk", title: "Penalaran Matematika", level: "UTBK SNBT", glyph: "PM", img: "utbk-pm",
    topics: ["Soal cerita kontekstual", "Tabel & grafik", "Pemodelan matematika", "Penarikan kesimpulan"] },
  { cat: "utbk", title: "Uji Pemahaman PK + PM", level: "UTBK SNBT", glyph: "UP", img: "utbk-to",
    topics: ["Simulasi CBT berwaktu", "Skor perkiraan per subtes", "Pembahasan teks tiap soal", "Analisis kelemahan"] },
];

const CATS = {
  sd:   { name: "SD · Sekolah Dasar", tone: "purple" },
  smp:  { name: "SMP · Sekolah Menengah Pertama", tone: "orange" },
  sma:  { name: "SMA · Sekolah Menengah Atas", tone: "purple" },
  tka:  { name: "Persiapan TKA Matematika", tone: "orange" },
  utbk: { name: "UTBK SNBT · PK & Penalaran Matematika", tone: "purple" },
};

/* ---------- Harga contoh (ganti sesuai harga asli) ---------- */
const PRICES = [
  { name: "SD",   desc: "Kelas 1–6",  group: 299000, p60: 459000, p90: 649000, feats: ["8 sesi / bulan", "Lembar latihan mingguan", "Rapor progres bulanan"] },
  { name: "SMP",  desc: "Kelas 7–9",  group: 349000, p60: 529000, p90: 749000, feats: ["8 sesi / bulan", "Bank soal & pembahasan", "Rapor progres bulanan"] },
  { name: "SMA",  desc: "Kelas 10–12", group: 399000, p60: 599000, p90: 849000, feats: ["8 sesi / bulan", "Bank soal & pembahasan", "Konsultasi PR"], hot: true },
  { name: "TKA Matematika", desc: "Kelas 6, 9, 12", group: 449000, p60: 629000, p90: 899000, feats: ["8 sesi + 2 simulasi CBT", "Bedah kisi-kisi resmi", "Analisis hasil simulasi"] },
  { name: "UTBK PK + PM", desc: "Kelas 12 & alumni", group: 499000, p60: 699000, p90: 999000, feats: ["8 sesi privat 1:1 / bulan", "Bedah konsep dari akar masalah", "Uji pemahaman + pembahasan teks"] },
];


/* Program yang dibuka saat fase fokus UTBK */
const isOpenCat = (cat) => !PROGRAMS_LOCKED || cat === "utbk";
const isOpenPrice = (p) => !PROGRAMS_LOCKED || p.name.startsWith("UTBK");
const CAT_ORDER = ["utbk", "sd", "smp", "sma", "tka"];

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");
/* Harga per sesi: harga bulanan / jumlah sesi, dibulatkan KE ATAS ke ribuan
   supaya angka "mulai dari" tidak pernah lebih murah dari harga asli. */
const SESI_PER_BULAN = 8;
const perSesi = (bulanan) => Math.ceil(bulanan / SESI_PER_BULAN / 1000) * 1000;
const ribu = (n) => "Rp" + Math.round(n / 1000) + "rb";

/* =========================================================
   Kontak
   ========================================================= */
function initContacts() {
  const hello = "Halo Pecahin! Saya ingin tanya tentang kelas UTBK.";
  ["waDirect", "footWa", "fab"].forEach((id) => ($("#" + id).href = waLink(hello)));
  ["igDirect", "footIg"].forEach((id) => ($("#" + id).href = igLink()));
  $("#waText").textContent = CONFIG.whatsappDisplay;
  $("#igText").textContent = "@" + CONFIG.instagram;
  $("#year").textContent = new Date().getFullYear();
  $$(".reopen").forEach((el) => (el.textContent = CONFIG.reopenLabel));
  $$(".only-locked").forEach((el) => (el.hidden = !PROGRAMS_LOCKED));
  $$(".only-open").forEach((el) => (el.hidden = PROGRAMS_LOCKED));
  $$(".only-group").forEach((el) => (el.hidden = !CONFIG.kelasKecilBuka));
  $$(".exam--tka").forEach((el) => el.classList.toggle("is-locked", PROGRAMS_LOCKED));
}

/* =========================================================
   Navbar
   ========================================================= */
function initNav() {
  const nav = $("#nav"), burger = $("#burger"), links = $("#navLinks");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("is-open"); burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", false);
  }));
}

/* =========================================================
   Program cards + carousel
   ========================================================= */
function cardHTML(p, idx) {
  const tone = CATS[p.cat].tone;
  const open = isOpenCat(p.cat);
  const action = open
    ? `<a href="#daftar" class="card__btn" data-program="${p.title}">Ikut kelas ini <svg aria-hidden="true"><use href="#i-right"/></svg></a>`
    : `<span class="card__soon"><svg aria-hidden="true"><use href="#i-lock"/></svg> Pendaftaran dibuka ${CONFIG.reopenLabel}</span>`;
  return `
    <article class="card card--${tone}${open ? "" : " is-locked"}" style="--i:${idx}">
      <div class="card__top">
        <span class="card__glyph" aria-hidden="true">${p.glyph}</span>
        <span class="card__level">${p.level}</span>
      </div>
      <div class="card__body">
        <h4>${p.title}</h4>
        <ul>${p.topics.map((t) => `<li>${t}</li>`).join("")}</ul>
        ${action}
      </div>
    </article>`;
}

function renderPrograms(filter = "utbk") {
  const wrap = $("#programRows");
  const cats = filter === "all" ? CAT_ORDER : [filter];
  wrap.innerHTML = cats.map((c) => {
    const items = PROGRAMS.filter((p) => p.cat === c);
    const open = isOpenCat(c);
    return `
      <div class="row row--${CATS[c].tone}" id="row-${c}">
        <div class="row__head">
          <h3>${CATS[c].name}${open ? "" : ` <span class="soon-badge">Dibuka ${CONFIG.reopenLabel}</span>`}</h3>
          <div class="row__nav">
            <button class="arrow" data-dir="-1" aria-label="Sebelumnya"><svg><use href="#i-left"/></svg></button>
            <button class="arrow" data-dir="1" aria-label="Berikutnya"><svg><use href="#i-right"/></svg></button>
          </div>
        </div>
        <div class="track">${items.map(cardHTML).join("")}</div>
      </div>`;
  }).join("");

  $$(".row", wrap).forEach((row) => {
    const track = $(".track", row);
    $$(".arrow", row).forEach((b) => b.addEventListener("click", () => {
      track.scrollBy({ left: Number(b.dataset.dir) * (track.clientWidth * 0.8), behavior: "smooth" });
    }));
  });
  requestAnimationFrame(() => $$(".card", wrap).forEach((c) => c.classList.add("is-in")));
  bindProgramLinks(wrap);
}

function initTabs() {
  const tabs = $$("#programTabs .tab");
  tabs.forEach((t) => {
    if (!isOpenCat(t.dataset.filter) && t.dataset.filter !== "all") {
      t.insertAdjacentHTML("beforeend", ` <svg class="tab__lock" aria-label="ditutup"><use href="#i-lock"/></svg>`);
    }
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.toggle("is-active", x === t));
      renderPrograms(t.dataset.filter);
    });
  });
}

/* Klik "Ikut kelas ini" → isi otomatis form */
function bindProgramLinks(root = document) {
  $$("[data-program]", root).forEach((a) => a.addEventListener("click", () => {
    const sel = $("#fProgram");
    if (![...sel.options].some((o) => o.value === a.dataset.program || o.text === a.dataset.program)) return;
    sel.value = a.dataset.program;
    const box = sel.parentElement;
    box.classList.remove("flash"); void box.offsetWidth; box.classList.add("flash");
    setTimeout(() => box.classList.remove("flash"), 1200);
  }));
}

/* =========================================================
   Harga
   ========================================================= */
const priceList = () => [...PRICES].sort((a, b) => isOpenPrice(b) - isOpenPrice(a));

function renderPrices(mode = "p60") {
  $("#prices").innerHTML = priceList().map((p) => {
    const open = isOpenPrice(p);
    const hot = PROGRAMS_LOCKED ? open : p.hot;
    return `
    <article class="price ${hot ? "price--hot" : ""} ${open ? "" : "is-locked"}">
      ${hot ? '<span class="price__tag">Dibuka sekarang</span>' : ""}
      ${open ? "" : `<span class="price__tag price__tag--soon">Dibuka ${CONFIG.reopenLabel}</span>`}
      <h3>${p.name}</h3>
      <p class="price__desc">${p.desc}</p>
      <p class="price__num"><span class="price__from">Mulai dari</span><b data-num="${perSesi(p[mode])}">${ribu(perSesi(p[mode]))}<small>/sesi</small></b>
        <span class="price__month">Paket <span class="price__total">${rupiah(p[mode])}</span>/bulan · ${SESI_PER_BULAN} sesi × <span class="price__dur">${mode === "p90" ? 90 : 60}</span> menit</span></p>
      <p class="price__desc">Privat 1:1${CONFIG.kelasKecilBuka ? ` · Kelas kecil ${ribu(perSesi(p.group))}/sesi` : ""}</p>
      <ul>${p.feats.map((f) => `<li>${f}</li>`).join("")}</ul>
      ${open
        ? `<a href="#daftar" class="btn ${hot ? "btn--orange" : "btn--outline"} btn--block" data-program="${p.name}">Pilih paket</a>`
        : `<span class="btn btn--block btn--disabled" aria-disabled="true">Belum dibuka</span>`}
    </article>`;
  }).join("");
  bindProgramLinks($("#prices"));
}

function initPriceToggle() {
  const t = $("#priceToggle");
  $$("button", t).forEach((b) => b.addEventListener("click", () => {
    $$("button", t).forEach((x) => x.classList.toggle("is-active", x === b));
    t.classList.toggle("is-right", b.dataset.mode === "p90");
    const list = priceList();
    $$(".price__num b").forEach((el, i) => {
      const to = perSesi(list[i][b.dataset.mode]);
      animateNumber(el, Number(el.dataset.num), to);
      el.dataset.num = to;
    });
    $$(".price__total").forEach((el, i) => (el.textContent = rupiah(list[i][b.dataset.mode])));
    const dur = b.dataset.mode === "p90" ? 90 : 60;
    $$(".price__dur").forEach((el) => (el.textContent = dur));
    const radio = $(`input[name="durasi"][value="${dur} menit"]`);
    if (radio) radio.checked = true;
  }));
}

function animateNumber(el, from, to, dur = 600) {
  if (reduceMotion) { el.innerHTML = ribu(to) + "<small>/sesi</small>"; return; }
  const start = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - start) / dur);
    const ease = 1 - Math.pow(1 - k, 3);
    el.innerHTML = ribu(from + (to - from) * ease) + "<small>/sesi</small>";
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* =========================================================
   Scroll reveal + counters
   ========================================================= */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      setTimeout(() => el.classList.add("is-visible"), Number(el.dataset.d || 0));
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".aos").forEach((el) => io.observe(el));

  const co = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, to = Number(el.dataset.to);
      co.unobserve(el);
      if (reduceMotion) { el.textContent = to; return; }
      const start = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - start) / 1200);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach((el) => co.observe(el));
}

/* =========================================================
   Banner slider hero (scroll-snap + geser otomatis)
   ========================================================= */
function initBanner() {
  const banner = $("#banner"), track = $("#bannerTrack"), slides = $$(".slide", track), dots = $("#bannerDots");
  let cur = 0, timer = null, raf = 0;
  dots.innerHTML = slides.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("");
  const dotBtns = $$("button", dots);
  const mark = (i) => {
    cur = i;
    slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
    dotBtns.forEach((d, k) => d.classList.toggle("is-active", k === i));
    banner.classList.toggle("on-dark", slides[i].classList.contains("slide--ink"));
  };
  const go = (i) => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: n * track.clientWidth, behavior: reduceMotion ? "auto" : "smooth" });
    mark(n);
  };
  const play = () => { if (!reduceMotion) { clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000); } };
  const stop = () => clearInterval(timer);
  $("#bannerPrev").addEventListener("click", () => { go(cur - 1); play(); });
  $("#bannerNext").addEventListener("click", () => { go(cur + 1); play(); });
  dotBtns.forEach((d, i) => d.addEventListener("click", () => { go(i); play(); }));
  banner.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { go(cur - 1); play(); }
    if (e.key === "ArrowRight") { go(cur + 1); play(); }
  });
  track.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== cur && slides[i]) mark(i);
    });
  }, { passive: true });
  banner.addEventListener("pointerenter", stop);
  banner.addEventListener("pointerleave", play);
  mark(0);
  play();
}

function initMinPrice() {
  const open = PRICES.filter(isOpenPrice);
  const min = Math.min(...open.map((p) => perSesi(p.p60)));
  $$("[data-min-price]").forEach((el) => (el.textContent = ribu(min)));
}

/* Daftar subtes uji pemahaman di halaman utama */
function initTryoutPreview() {
  const list = $("#subList");
  if (!list || typeof TO_SUBTESTS === "undefined") return;
  list.innerHTML = TO_SUBTESTS.map((t) => `<li><span class="sublist__code${t.math ? " is-math" : ""}">${t.code}</span><span>${t.name}</span><small>${t.items.length} soal · ${t.min} mnt</small></li>`).join("");
}

/* Ringkasan hasil uji pemahaman terakhir (jika ada di browser ini) */
function initLastTryout() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem("pecahin-to-v2") || "null"); } catch (e) { saved = null; }
  const box = $("#lastTryout");
  if (!box || !saved || !saved.result) return;
  box.hidden = false;
  $("#lastScore").textContent = saved.result.avg;
}

/* =========================================================
   Form pendaftaran → WhatsApp
   ========================================================= */
function initForm() {
  const sel = $("#fProgram");
  const cats = CAT_ORDER.filter(isOpenCat);
  const groups = cats.map((c) =>
    `<optgroup label="${CATS[c].name}">${PROGRAMS.filter((p) => p.cat === c).map((p) => `<option>${p.title}</option>`).join("")}</optgroup>`).join("");
  const packages = `<optgroup label="Paket">${PRICES.filter(isOpenPrice).map((p) => `<option>${p.name}</option>`).join("")}</optgroup>`;
  sel.insertAdjacentHTML("beforeend", groups + packages + `<optgroup label="Lainnya"><option>Belum tahu, minta saran</option></optgroup>`);

  if (PROGRAMS_LOCKED) {
    const jen = $("#fJenjang");
    [...jen.options].forEach((o) => { if (o.value === "SD" || o.value === "SMP") o.remove(); });
  }

  $("#regForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const err = $("#formErr");
    const missing = [];
    if (!f.get("nama").trim()) missing.push("nama");
    if (!f.get("jenjang")) missing.push("jenjang");
    if (!f.get("program")) missing.push("program");
    if (missing.length) {
      err.textContent = "Lengkapi dulu: " + missing.join(", ") + ".";
      e.target.classList.remove("shake"); void e.target.offsetWidth; e.target.classList.add("shake");
      return;
    }
    err.textContent = "";
    const msg =
`Halo Pecahin! Saya ingin daftar kelas percobaan gratis.

Nama: ${f.get("nama").trim()}
Jenjang: ${f.get("jenjang")}${f.get("kelas") ? " (kelas " + f.get("kelas").trim() + ")" : ""}
Program: ${f.get("program")}
Tipe kelas: ${f.get("tipe")}\nDurasi per sesi: ${f.get("durasi")}${f.get("catatan").trim() ? "\nCatatan: " + f.get("catatan").trim() : ""}`;
    const link = $("#waResult");
    link.href = waLink(msg);
    link.hidden = false;
    const win = window.open(link.href, "_blank", "noopener");
    if (win) link.hidden = true;
  });
}

/* =========================================================
   Init
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initContacts();
  initNav();
  initBanner();
  initMinPrice();
  initForm();
  renderPrograms(PROGRAMS_LOCKED ? "utbk" : "all");
  initTabs();
  initTryoutPreview();
  renderPrices();
  initPriceToggle();
  initLastTryout();
  initReveal();
  bindProgramLinks($("#ujian"));
});
