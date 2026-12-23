/* =========================================================
   PECAHIN — Uji Pemahaman UTBK online
   Data soal: tryout-data.js · Konfigurasi: config.js
   ========================================================= */
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const KEY = "pecahin-to-v2";
  const TARGET = CONFIG.tryoutTarget;
  const SUB = Object.fromEntries(TO_SUBTESTS.map((t) => [t.id, t]));
  const L = "ABCDE";

  /* ---------- State (disimpan di browser + dipulihkan saat halaman dimuat ulang) ---------- */
  const fresh = () => ({ v: "intro", name: "", mode: "full", pick: "pk", list: [], si: 0, qi: 0, ans: {}, flag: {}, ends: 0, result: null });
  let st = fresh();

  function load(data) {
    let d = data && data.v ? data : null;
    if (!d) { try { d = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { d = null; } }
    if (d && d.v) st = Object.assign(fresh(), d);
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* penyimpanan tidak tersedia */ }
  }
  window.claude?.hot?.snapshot?.(() => st);

  /* ---------- Util ---------- */
  const key = (sid, i) => sid + "-" + i;
  const fmt = (ms) => {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  };
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("is-on"), 3200);
  }
  function ask(title, text, yes = "Ya, lanjut") {
    return new Promise((res) => {
      const d = $("#dlg");
      $("#dlgTitle").textContent = title; $("#dlgText").textContent = text; $("#dlgYes").textContent = yes;
      d.hidden = false; $("#dlgYes").focus();
      const done = (v) => { d.hidden = true; $("#dlgYes").onclick = $("#dlgNo").onclick = null; res(v); };
      $("#dlgYes").onclick = () => done(true);
      $("#dlgNo").onclick = () => done(false);
    });
  }
  function show(view) {
    ["Intro", "Exam", "Result"].forEach((n) => ($("#view" + n).hidden = n.toLowerCase() !== view));
    $("#toBar").hidden = view !== "exam";
    $("#navCta").hidden = view === "exam";
    window.scrollTo(0, 0);
  }

  /* ---------- Skor ---------- */
  function scoreOf(sid, ans) {
    const items = SUB[sid].items;
    let got = 0, all = 0, right = 0, empty = 0;
    items.forEach((it, i) => {
      all += it.w;
      const a = ans[key(sid, i)];
      if (a === undefined) empty++;
      else if (a === it.a) { got += it.w; right++; }
    });
    return { score: Math.round(200 + 800 * (got / all)), right, empty, total: items.length };
  }
  function band(s) {
    if (s >= TARGET) return { k: "ok", t: "Sudah di atas target" };
    if (s >= TARGET - 100) return { k: "mid", t: "Perlu dipoles" };
    return { k: "low", t: "Prioritas" };
  }

  /* =========================================================
     INTRO
     ========================================================= */
  function renderIntro() {
    show("intro");
    $("#introList").innerHTML = TO_SUBTESTS.map((t) =>
      `<li><span class="sublist__code${t.math ? " is-math" : ""}">${t.code}</span><span>${t.name}</span><small>${t.items.length} soal · ${t.min} mnt</small></li>`).join("");
    $("#fullMin").textContent = TO_SUBTESTS.reduce((s, t) => s + t.min, 0);
    $("#toPick").innerHTML = TO_SUBTESTS.map((t) => `<option value="${t.id}">${t.code} · ${t.name}</option>`).join("");
    $("#toPick").value = st.pick;
    $("#toName").value = st.name;
    $(st.mode === "one" ? "#modeOne" : "#modeFull").checked = true;
    $("#pickWrap").hidden = st.mode !== "one";
    $("#btnLast").hidden = !st.result;
  }

  function start() {
    st.name = $("#toName").value.trim().slice(0, 40);
    st.mode = $("#modeOne").checked ? "one" : "full";
    st.pick = $("#toPick").value;
    st.list = st.mode === "full" ? TO_SUBTESTS.map((t) => t.id) : [st.pick];
    st.si = 0; st.qi = 0; st.ans = {}; st.flag = {};
    st.ends = Date.now() + SUB[st.list[0]].min * 60000;
    st.v = "exam";
    save();
    renderExam();
  }

  /* =========================================================
     UJIAN
     ========================================================= */
  function renderExam() {
    show("exam");
    drawQuestion();
    tick();
  }

  function drawQuestion() {
    const sid = st.list[st.si], sub = SUB[sid], it = sub.items[st.qi];
    const k = key(sid, st.qi), chosen = st.ans[k];
    $("#barSub").textContent = `${sub.code} · Subtes ${st.si + 1}/${st.list.length}`;
    $("#exGroup").textContent = sub.group;
    $("#exTitle").textContent = sub.name;
    $("#exNum").textContent = `Soal ${st.qi + 1} dari ${sub.items.length}`;

    const pw = $("#exPassageWrap");
    pw.hidden = !it.p;
    if (it.p) $("#exPassage").innerHTML = TO_PASSAGES[it.p];
    $("#exBody").classList.toggle("has-passage", !!it.p);
    $("#exQ").innerHTML = it.q;
    $("#exOpts").innerHTML = it.o.map((o, i) =>
      `<button class="opt${chosen === i ? " is-picked" : ""}" role="radio" aria-checked="${chosen === i}" data-i="${i}"><span>${L[i]}</span><div>${o}</div></button>`).join("");

    $("#exGrid").innerHTML = sub.items.map((_, i) => {
      const kk = key(sid, i);
      const cls = [st.ans[kk] !== undefined ? "done" : "", st.flag[kk] ? "flag" : "", i === st.qi ? "cur" : ""].join(" ");
      return `<button class="${cls}" data-q="${i}" aria-label="Soal ${i + 1}">${i + 1}</button>`;
    }).join("");

    $("#exSteps").innerHTML = `<h3>Urutan subtes</h3><ol>${st.list.map((id, i) =>
      `<li class="${i < st.si ? "past" : i === st.si ? "now" : ""}"><b>${SUB[id].code}</b> ${SUB[id].name}<small>${SUB[id].min} mnt</small></li>`).join("")}</ol>`;

    $("#btnPrev").disabled = st.qi === 0;
    const last = st.qi === sub.items.length - 1;
    $("#btnNext").innerHTML = last ? "Selesai subtes" : `Berikutnya <svg class="i"><use href="#i-right"/></svg>`;
    const fl = $("#btnFlag");
    fl.classList.toggle("is-on", !!st.flag[k]);
    $("span", fl).textContent = st.flag[k] ? "Ditandai ragu" : "Ragu-ragu";
    $("#btnEndSub").textContent = st.si === st.list.length - 1 ? "Selesai & lihat hasil" : "Selesai subtes ini";
  }

  function pick(i) {
    const sid = st.list[st.si];
    const k = key(sid, st.qi);
    st.ans[k] = st.ans[k] === i ? undefined : i;
    if (st.ans[k] === undefined) delete st.ans[k];
    save(); drawQuestion();
  }
  function goQ(i) {
    const n = SUB[st.list[st.si]].items.length;
    if (i < 0 || i >= n) return;
    st.qi = i; save(); drawQuestion();
    $("#exBody").scrollIntoView({ block: "nearest" });
  }

  async function endSub(auto) {
    const sid = st.list[st.si], sub = SUB[sid];
    if (!auto) {
      const empty = sub.items.filter((_, i) => st.ans[key(sid, i)] === undefined).length;
      const lastSub = st.si === st.list.length - 1;
      const ok = await ask(
        lastSub ? "Selesaikan uji pemahaman?" : `Selesaikan subtes ${sub.code}?`,
        (empty ? `Masih ada ${empty} soal kosong. ` : "") + (lastSub ? "Setelah ini kamu akan melihat hasil dan pembahasan." : "Kamu tidak bisa kembali ke subtes ini setelah pindah."),
        lastSub ? "Ya, lihat hasil" : "Ya, pindah subtes");
      if (!ok || st.v !== "exam") return;
    }
    $("#dlg").hidden = true;
    if (st.si < st.list.length - 1) {
      st.si++; st.qi = 0;
      st.ends = Date.now() + SUB[st.list[st.si]].min * 60000;
      save(); drawQuestion(); tick();
      toast(auto ? `Waktu ${sub.code} habis. Lanjut ke ${SUB[st.list[st.si]].name}.` : `Lanjut ke ${SUB[st.list[st.si]].name}.`);
      window.scrollTo(0, 0);
    } else {
      finish();
      if (auto) toast("Waktu habis. Ini hasil uji pemahaman kamu.");
    }
  }

  function tick() {
    if (st.v !== "exam") return;
    const rem = st.ends - Date.now();
    $("#timerText").textContent = fmt(rem);
    $("#barTimer").classList.toggle("is-warn", rem < 60000);
    if (rem <= 0) endSub(true);
  }

  function finish() {
    const scores = {};
    st.list.forEach((id) => (scores[id] = scoreOf(id, st.ans)));
    const avg = Math.round(st.list.reduce((s, id) => s + scores[id].score, 0) / st.list.length);
    st.result = { avg, scores, list: [...st.list], ans: { ...st.ans }, name: st.name, at: Date.now() };
    st.v = "result";
    save();
    renderResult();
  }

  /* =========================================================
     HASIL
     ========================================================= */
  function renderResult(filter = "all") {
    const r = st.result;
    if (!r) { st.v = "intro"; renderIntro(); return; }
    show("result");
    const list = r.list.filter((id) => SUB[id]);
    const right = list.reduce((s, id) => s + r.scores[id].right, 0);
    const total = list.reduce((s, id) => s + r.scores[id].total, 0);
    const gap = TARGET - r.avg;

    $("#resWho").textContent = r.name ? `Hasil uji pemahaman ${r.name}` : "Hasil uji pemahaman";
    $("#resHeadline").textContent = gap <= 0 ? "Skor kamu sudah melewati target Pecahin"
      : gap <= 100 ? "Sedikit lagi menuju target Pecahin" : "Masih ada jarak dari target Pecahin";
    $("#resLead").textContent = `Kamu menjawab benar ${right} dari ${total} soal${list.length === 1 ? ` di subtes ${SUB[list[0]].name}` : " di 7 subtes"}.`;
    $("#resAvg").textContent = r.avg;
    $("#resAvgBar").style.width = ((r.avg - 200) / 8) + "%";
    $("#resTargetMark").style.left = ((TARGET - 200) / 8) + "%";
    $("#resTargetText").textContent = gap <= 0 ? `${-gap} poin di atas target rekomendasi Pecahin (${TARGET}).` : `${gap} poin di bawah target rekomendasi Pecahin (${TARGET}).`;
    $$(".tgt").forEach((el) => (el.textContent = TARGET));

    // Batang per subtes
    $("#resBars").innerHTML = list.map((id) => {
      const s = r.scores[id], b = band(s.score);
      return `<div class="bar">
        <div class="bar__label"><b>${SUB[id].code}</b><span>${SUB[id].name}</span></div>
        <div class="bar__track"><i class="bar__fill bar__fill--${b.k}" style="width:${(s.score - 200) / 8}%"></i><em style="left:${(TARGET - 200) / 8}%"></em></div>
        <div class="bar__val"><b>${s.score}</b><span class="chip chip--${b.k}">${b.t}</span></div>
      </div>`;
    }).join("");

    // Analisa
    const groups = { ok: [], mid: [], low: [] };
    list.forEach((id) => groups[band(r.scores[id].score).k].push(id));
    const line = (id) => {
      const s = r.scores[id];
      return `<li><div class="an__top"><b>${SUB[id].code} · ${SUB[id].name}</b><span>${s.score} · benar ${s.right}/${s.total}${s.empty ? ` · ${s.empty} kosong` : ""}</span></div><p>${SUB[id].tips}</p></li>`;
    };
    const col = (k, title, desc) => groups[k].length
      ? `<div class="an an--${k}"><h3>${title}</h3><p class="an__desc">${desc}</p><ul>${groups[k].map(line).join("")}</ul></div>` : "";
    const emptyAll = list.reduce((s, id) => s + r.scores[id].empty, 0);
    $("#resAnalysis").innerHTML =
      col("low", "Prioritas belajar", `Skor di bawah ${TARGET - 100}. Mulai dari sini supaya kenaikan skormu paling terasa.`) +
      col("mid", "Perlu dipoles", `Skor ${TARGET - 100}–${TARGET - 1}. Sedikit latihan terarah bisa membawamu melewati target.`) +
      col("ok", "Sudah kuat", `Skor ${TARGET} ke atas. Pertahankan dengan latihan rutin.`) +
      (emptyAll ? `<p class="an__note">Ada ${emptyAll} soal yang kamu kosongkan. UTBK tidak memakai pengurangan nilai, jadi biasakan mengisi semua soal dan atur waktu per soal.</p>` : "");

    // CTA bimbel
    const mathIds = list.filter((id) => SUB[id].math);
    const weakMath = mathIds.filter((id) => r.scores[id].score < TARGET);
    const scoreLine = list.map((id) => `${SUB[id].code} ${r.scores[id].score}`).join(", ");
    const msg = `Halo Pecahin! Saya baru selesai uji pemahaman UTBK di website.\nSkor perkiraan: ${scoreLine}. Rata-rata ${r.avg}.\nSaya ingin konsultasi kelas UTBK PK + PM.`;
    let cta;
    if (weakMath.length) {
      cta = `<span class="cta-card__tag">Rekomendasi untukmu</span>
        <h3>Skor ${weakMath.map((id) => `${SUB[id].code} (${r.scores[id].score})`).join(" dan ")} masih di bawah target ${TARGET}</h3>
        <p>PK dan Penalaran Matematika adalah dua subtes matematika di UTBK. Di kelas UTBK Pecahin, kamu membedah konsepnya sampai ke akar masalah bersama tutor, secara privat 1:1 (60 atau 90 menit per sesi), ditambah uji pemahaman bulanan.</p>
        <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="${esc(waLink(msg))}"><svg class="i"><use href="#i-wa"/></svg> Konsultasi via WhatsApp</a>
        <a class="btn btn--outline btn--block" href="index.html#daftar">Daftar kelas percobaan gratis</a>`;
    } else if (mathIds.length) {
      cta = `<span class="cta-card__tag">Mantap</span>
        <h3>Skor matematikamu sudah di atas target</h3>
        <p>Pertahankan dengan uji pemahaman rutin. Kelas UTBK Pecahin juga punya uji pemahaman bulanan dan latihan soal tingkat sulit untuk mengejar skor yang lebih tinggi.</p>
        <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="${esc(waLink(msg))}"><svg class="i"><use href="#i-wa"/></svg> Tanya kelas UTBK</a>`;
    } else {
      cta = `<span class="cta-card__tag">Langkah berikutnya</span>
        <h3>Coba juga subtes matematika</h3>
        <p>Pecahin fokus mengajar Pengetahuan Kuantitatif dan Penalaran Matematika. Kerjakan latihan PK atau PM untuk melihat posisi skor matematikamu.</p>
        <button class="btn btn--primary btn--block" id="btnTryMath">Latihan PK sekarang</button>`;
    }
    $("#resCta").innerHTML = cta;
    const tm = $("#btnTryMath");
    if (tm) tm.addEventListener("click", () => { st.mode = "one"; st.pick = "pk"; st.v = "intro"; save(); renderIntro(); });

    renderReview(filter);
  }

  function renderReview(filter) {
    const r = st.result;
    $$("#resFilters button").forEach((b) => b.classList.toggle("is-active", b.dataset.f === filter));
    let html = "", shown = 0;
    r.list.filter((id) => SUB[id]).forEach((id) => {
      const sub = SUB[id];
      const rows = sub.items.map((it, i) => {
        const a = r.ans[key(id, i)];
        const status = a === undefined ? "empty" : a === it.a ? "right" : "wrong";
        if (filter !== "all" && filter !== status) return "";
        shown++;
        const label = { right: "Benar", wrong: "Salah", empty: "Tidak dijawab" }[status];
        return `<article class="rv rv--${status}">
          <header><span class="rv__no">${sub.code} · Soal ${i + 1}</span><span class="chip chip--${status === "right" ? "ok" : status === "wrong" ? "low" : "mid"}">${label}</span></header>
          ${it.p ? `<details class="passage"><summary>Lihat bacaan / stimulus</summary><div class="passage__text">${TO_PASSAGES[it.p]}</div></details>` : ""}
          <div class="rv__q">${it.q}</div>
          <ol class="rv__opts">${it.o.map((o, j) => `<li class="${j === it.a ? "is-key" : ""} ${j === a && j !== it.a ? "is-miss" : ""}"><span>${L[j]}</span><div>${o}</div>${j === it.a ? "<em>Kunci</em>" : j === a ? "<em>Jawabanmu</em>" : ""}</li>`).join("")}</ol>
          <div class="rv__exp"><b>Pembahasan</b><p>${it.e}</p></div>
        </article>`;
      }).join("");
      if (rows) html += `<h3 class="rv__sub">${sub.code} · ${sub.name}</h3>${rows}`;
    });
    $("#resReview").innerHTML = shown ? html : `<p class="empty-note">Tidak ada soal di kategori ini.</p>`;
  }

  /* =========================================================
     Event
     ========================================================= */
  $$("input[name=mode]").forEach((r) => r.addEventListener("change", () => ($("#pickWrap").hidden = !$("#modeOne").checked)));
  $("#btnStart").addEventListener("click", start);
  $("#btnLast").addEventListener("click", () => { st.v = "result"; save(); renderResult(); });
  $("#exOpts").addEventListener("click", (e) => { const b = e.target.closest(".opt"); if (b) pick(Number(b.dataset.i)); });
  $("#exGrid").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) goQ(Number(b.dataset.q)); });
  $("#btnPrev").addEventListener("click", () => goQ(st.qi - 1));
  $("#btnNext").addEventListener("click", () => {
    if (st.qi === SUB[st.list[st.si]].items.length - 1) endSub(false); else goQ(st.qi + 1);
  });
  $("#btnFlag").addEventListener("click", () => {
    const k = key(st.list[st.si], st.qi);
    if (st.flag[k]) delete st.flag[k]; else st.flag[k] = 1;
    save(); drawQuestion();
  });
  $("#btnEndSub").addEventListener("click", () => endSub(false));
  $("#resFilters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) renderReview(b.dataset.f); });
  $("#btnRetry").addEventListener("click", () => { st.v = "intro"; st.list = []; st.ans = {}; st.flag = {}; save(); renderIntro(); });
  document.addEventListener("keydown", (e) => {
    if (st.v !== "exam" || !$("#dlg").hidden || /input|select|textarea/i.test(e.target.tagName)) return;
    const i = L.toLowerCase().indexOf(e.key.toLowerCase());
    const n = SUB[st.list[st.si]].items[st.qi].o.length;
    if (i >= 0 && i < n && e.key.length === 1) pick(i);
    else if (e.key === "ArrowRight") goQ(st.qi + 1);
    else if (e.key === "ArrowLeft") goQ(st.qi - 1);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Boot ---------- */
  function boot(data) {
    load(data);
    if (location.hash === "#hasil" && st.result && st.v !== "exam") st.v = "result";
    if (st.v === "exam" && st.list.length) renderExam();
    else if (st.v === "result" && st.result) renderResult();
    else { st.v = "intro"; renderIntro(); }
    setInterval(tick, 1000);
  }
  const hot = window.claude?.hot;
  if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
