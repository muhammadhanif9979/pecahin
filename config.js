/* =========================================================
   PECAHIN — Konfigurasi bersama (dipakai index.html & tryout.html)
   Ganti nilai di bawah ini dengan data asli bimbelmu.
   ========================================================= */
const CONFIG = {
  whatsapp: "6281383624700",      // format internasional tanpa + / spasi (nomor sementara)
  whatsappDisplay: "0813-8362-4700",
  instagram: "pecahin.math",      // username tanpa @ (contoh)

  // Fokus UTBK: program selain UTBK ditutup sampai tanggal ini.
  // Setelah tanggal ini lewat, semua program otomatis terbuka lagi.
  reopenDate: new Date(2027, 3, 1),   // 1 April 2027 (bulan dihitung dari 0)
  reopenLabel: "April 2027",

  // Tipe kelas yang dibuka. Saat ini hanya Privat 1:1 untuk UTBK.
  // Ubah ke true jika kelas kecil (maks. 6 siswa) sudah dibuka lagi.
  kelasKecilBuka: false,

  // Target skor try out. Ditampilkan apa adanya ke siswa sebagai
  // "Target rekomendasi Pecahin" (bukan nilai ambang resmi PTN).
  tryoutTarget: 650,
};

const PROGRAMS_LOCKED = new Date() < CONFIG.reopenDate;
const waLink = (text = "") => `https://wa.me/${CONFIG.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const igLink = () => `https://instagram.com/${CONFIG.instagram}`;
