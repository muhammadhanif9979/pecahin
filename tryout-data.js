/* =========================================================
   PECAHIN — Bank soal Uji Pemahaman UTBK SNBT (soal latihan)
   ---------------------------------------------------------
   Soal UTBK asli tidak dipublikasikan resmi. Semua soal di
   bawah ini ditulis tim Pecahin dengan meniru format dan
   tipe soal UTBK SNBT 2023–2026. Ini soal LATIHAN, bukan
   soal ujian asli.

   Format soal:
     q : teks soal (boleh berisi HTML sederhana)
     o : pilihan jawaban
     a : indeks jawaban benar (0 = A)
     w : bobot kesulitan 1–3 (dipakai untuk skor perkiraan)
     e : pembahasan
     p : (opsional) id bacaan/stimulus di TO_PASSAGES
   ========================================================= */

const TO_PASSAGES = {
  pbm1: `<p>(1) Literasi numerasi merupakan kemampuan menggunakan konsep matematika untuk memecahkan masalah sehari-hari. (2) Sayangnya, banyak siswa yang masih menganggap matematika hanya sekedar hafalan rumus. (3) Akibatnya, mereka kesulitan saat menghadapi soal cerita yang membutuhkan penalaran. (4) Guru dapat membantu dengan memberikan soal yang dekat dengan kehidupan siswa, misalnya menghitung diskon belanja. (5) Dengan begitu siswa dapat melihat manfaat matematika secara langsung. (6) Oleh karena itu, pembelajaran matematika sebaiknya tidak berhenti pada latihan prosedur.</p>`,

  lip1: `<h4>Pulau Panas di Tengah Kota</h4>
<p>(1) Pada siang hari, udara di pusat kota sering terasa lebih panas daripada di pinggiran yang masih banyak pepohonan. Gejala ini disebut <i>pulau panas perkotaan</i>. Aspal, beton, dan atap seng menyerap banyak energi matahari, lalu melepaskannya kembali sebagai panas, bahkan setelah matahari terbenam. Sebaliknya, pohon menaungi permukaan tanah dan melepaskan uap air dari daunnya. Penguapan ini menyerap panas dari udara sekitar sehingga udara menjadi lebih sejuk.</p>
<p>(2) Sekelompok siswa mengukur suhu udara pukul 13.00 di empat lokasi pada hari cerah yang sama. Hasilnya tampak pada tabel berikut.</p>
<table class="mini"><thead><tr><th>Lokasi</th><th>Tutupan pohon</th><th>Suhu udara</th></tr></thead>
<tbody><tr><td>P · lapangan parkir beraspal</td><td>5%</td><td>36,1 °C</td></tr>
<tr><td>Q · permukiman padat</td><td>15%</td><td>34,4 °C</td></tr>
<tr><td>R · permukiman dengan taman</td><td>40%</td><td>32,0 °C</td></tr>
<tr><td>S · hutan kota</td><td>80%</td><td>29,7 °C</td></tr></tbody></table>
<p>(3) Para siswa menyimpulkan bahwa menambah pohon dapat menurunkan suhu kota. Namun, guru mereka mengingatkan bahwa pengukuran satu hari di empat lokasi belum cukup untuk memastikan hubungan sebab-akibat, karena faktor lain seperti kepadatan bangunan dan arus kendaraan juga berbeda di setiap lokasi.</p>
<p class="src">Teks latihan, ditulis untuk uji pemahaman Pecahin. Data bersifat ilustrasi.</p>`,

  lbe1: `<h4>Sleep and Learning</h4>
<p>(1) Many students believe that staying up late is the best way to prepare for an exam. However, research on memory suggests the opposite. During deep sleep, the brain replays information learned during the day and strengthens the connections between nerve cells. This process, called memory consolidation, helps new knowledge move into long-term memory.</p>
<p>(2) Imagine two groups of students who learn the same list of word pairs in the evening. One group sleeps for eight hours, while the other stays awake all night. Experiments of this kind usually find that, the next morning, the students who slept remember noticeably more word pairs than those who did not.</p>
<p>(3) This does not mean that students should study less. Instead, it shows that sleep is part of studying. A regular schedule that combines daily review with enough rest is likely to produce better results than a single night of cramming.</p>
<p class="src">Practice text written for Pecahin practice tests.</p>`,

  pm1: `<p>Sebuah operator menawarkan paket internet berikut.</p>
<table class="mini"><thead><tr><th>Paket</th><th>Kuota</th><th>Masa aktif</th><th>Harga</th></tr></thead>
<tbody><tr><td>A</td><td>15 GB</td><td>30 hari</td><td>Rp50.000</td></tr>
<tr><td>B</td><td>30 GB</td><td>30 hari</td><td>Rp80.000</td></tr>
<tr><td>Harian</td><td>1 GB</td><td>1 hari</td><td>Rp5.000</td></tr></tbody></table>`,

  pm2: `<p>Raka menabung setiap minggu. Pada minggu pertama ia menabung Rp20.000. Setiap minggu berikutnya, jumlah yang ia tabung Rp5.000 lebih banyak daripada minggu sebelumnya.</p>`,
};

const KD_OPTS = [
  "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup.",
  "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup.",
  "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup.",
  "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup.",
  "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan.",
];

/* Waktu tiap subtes diperkecil sebanding jumlah soal (format resmi lebih panjang). */
const TO_SUBTESTS = [
  {
    id: "pu", code: "PU", name: "Penalaran Umum", group: "Tes Potensi Skolastik", min: 5, math: false,
    tips: "Latih silogisme, implikasi (modus ponens/tollens), dan pola bilangan. Tulis premis dalam bentuk singkat sebelum memilih simpulan.",
    items: [
      { q: "Semua siswa kelas XII mengikuti uji pemahaman. Sebagian siswa yang mengikuti uji pemahaman mendapat skor di atas 700. Rani adalah siswa kelas XII.<br><br>Simpulan yang PASTI benar adalah…",
        o: ["Rani mendapat skor di atas 700.", "Rani mengikuti uji pemahaman.", "Rani tidak mendapat skor di atas 700.", "Semua peserta uji pemahaman adalah siswa kelas XII.", "Sebagian siswa kelas XII tidak mengikuti uji pemahaman."],
        a: 1, w: 1,
        e: "Dari premis 1 dan 3: semua siswa kelas XII ikut uji pemahaman dan Rani siswa kelas XII, jadi Rani pasti ikut uji pemahaman. Premis 2 hanya menyebut <i>sebagian</i> peserta yang skornya di atas 700, sehingga kita tidak bisa memastikan skor Rani (pilihan A dan C belum tentu). Pilihan D dan E tidak didukung premis." },
      { q: "Jika hujan turun deras, jalan di depan sekolah tergenang. Hari ini jalan di depan sekolah tidak tergenang.<br><br>Simpulan yang tepat adalah…",
        o: ["Hari ini tidak hujan.", "Hari ini hujan turun deras.", "Hari ini hujan tidak turun deras.", "Jalan di depan sekolah selalu kering.", "Tidak dapat disimpulkan apa pun."],
        a: 2, w: 2,
        e: "Bentuknya p → q dan ¬q, sehingga berlaku modus tollens: ¬p. Negasi dari \"hujan turun deras\" adalah \"hujan tidak turun deras\". Pilihan A (\"tidak hujan\") terlalu kuat, karena bisa saja hari ini gerimis tetapi tidak deras." },
      { q: "Perhatikan barisan berikut.<br><b>3, 4, 8, 17, 33, …</b><br><br>Bilangan selanjutnya adalah…",
        o: ["49", "54", "58", "62", "66"],
        a: 2, w: 2,
        e: "Selisih antarsuku: 1, 4, 9, 16, yaitu bilangan kuadrat 1², 2², 3², 4². Selisih berikutnya 5² = 25, jadi suku berikutnya 33 + 25 = 58." },
      { q: "Perhatikan barisan berikut.<br><b>2, 6, 3, 9, 6, 18, 15, …</b><br><br>Bilangan selanjutnya adalah…",
        o: ["30", "36", "42", "45", "48"],
        a: 3, w: 2,
        e: "Polanya bergantian ×3 lalu −3: 2×3 = 6, 6−3 = 3, 3×3 = 9, 9−3 = 6, 6×3 = 18, 18−3 = 15. Langkah berikutnya ×3, jadi 15 × 3 = 45." },
      { q: "Jumlah buku yang terjual di sebuah toko dalam lima hari: Senin 40, Selasa 50, Rabu 45, Kamis 60, dan Jumat 55.<br><br>Pernyataan yang BENAR adalah…",
        o: ["Kenaikan penjualan terbesar dari hari sebelumnya terjadi pada hari Selasa.", "Penjualan hari Rabu lebih tinggi daripada hari Selasa.", "Kenaikan penjualan terbesar dari hari sebelumnya terjadi pada hari Kamis.", "Penjualan selalu naik setiap hari.", "Rata-rata penjualan per hari adalah 52 buku."],
        a: 2, w: 1,
        e: "Perubahan harian: Selasa +10, Rabu −5, Kamis +15, Jumat −5. Kenaikan terbesar +15 terjadi pada Kamis. Rata-ratanya (40+50+45+60+55) ÷ 5 = 250 ÷ 5 = 50, bukan 52. Penjualan juga sempat turun pada Rabu dan Jumat." },
    ],
  },
  {
    id: "ppu", code: "PPU", name: "Pengetahuan dan Pemahaman Umum", group: "Tes Potensi Skolastik", min: 4, math: false,
    tips: "Perbanyak membaca teks formal dan biasakan mengecek KBBI untuk kata baku, sinonim, dan makna imbuhan.",
    items: [
      { q: "Nilai uji pemahaman Rina naik secara <b>signifikan</b> setelah ia rutin berlatih.<br><br>Kata bercetak tebal paling dekat maknanya dengan…",
        o: ["sedikit", "berarti", "perlahan", "bertahap", "kebetulan"],
        a: 1, w: 1,
        e: "Menurut KBBI, <i>signifikan</i> berarti penting atau berarti. Dalam kalimat ini maksudnya kenaikan nilainya cukup besar dan bermakna. \"Sedikit\" justru berlawanan, sedangkan \"perlahan\" dan \"bertahap\" menggambarkan cara naik, bukan besarnya." },
      { q: "Lawan kata <b>efisien</b> adalah…",
        o: ["boros", "hemat", "cepat", "tepat", "cermat"],
        a: 0, w: 1,
        e: "<i>Efisien</i> berarti tepat atau sesuai untuk menghasilkan sesuatu tanpa membuang waktu, tenaga, atau biaya. Lawannya adalah <i>boros</i>. \"Hemat\" justru bermakna dekat dengan efisien." },
      { q: "Kata berikut yang penulisannya BAKU adalah…",
        o: ["analisa", "praktek", "kualitas", "resiko", "jadual"],
        a: 2, w: 2,
        e: "Bentuk baku menurut KBBI: <i>analisis</i>, <i>praktik</i>, <i>kualitas</i>, <i>risiko</i>, dan <i>jadwal</i>. Dari pilihan yang ada, hanya \"kualitas\" yang sudah baku." },
      { q: "Imbuhan <b>ke-an</b> pada kata <i>kedinginan</i> dalam kalimat \"Adik kedinginan setelah kehujanan\" bermakna…",
        o: ["menyatakan tempat", "mengalami atau menderita suatu keadaan", "menyatakan kumpulan", "hal yang berkaitan dengan", "menyatakan paling"],
        a: 1, w: 2,
        e: "Pada <i>kedinginan</i> dan <i>kehujanan</i>, imbuhan ke-an bermakna mengalami atau terkena sesuatu. Makna \"tempat\" muncul pada kata seperti <i>kelurahan</i>, sedangkan makna \"hal\" muncul pada kata seperti <i>keadilan</i>." },
      { q: "Di ruang kelas itu sedang diadakan simulasi ujian berbasis komputer.<br><br>Subjek kalimat tersebut adalah…",
        o: ["di ruang kelas itu", "sedang diadakan", "simulasi ujian berbasis komputer", "ruang kelas", "berbasis komputer"],
        a: 2, w: 3,
        e: "Ini kalimat pasif. Predikatnya \"sedang diadakan\", dan yang diadakan (subjek) adalah \"simulasi ujian berbasis komputer\". Frasa \"di ruang kelas itu\" diawali kata depan <i>di</i>, jadi berfungsi sebagai keterangan tempat, bukan subjek." },
    ],
  },
  {
    id: "pbm", code: "PBM", name: "Pemahaman Bacaan dan Menulis", group: "Tes Potensi Skolastik", min: 6, math: false,
    tips: "Fokus pada ejaan (PUEBI/EYD), tanda baca, kata baku, dan kepaduan paragraf. Baca ulang kalimat seolah-olah kamu editornya.",
    items: [
      { p: "pbm1", q: "Kata yang tidak baku pada kalimat (2) sebaiknya diperbaiki menjadi…",
        o: ["sekadar", "sekedarnya", "sekadarnya", "semata-mata", "hanya-hanya"],
        a: 0, w: 1,
        e: "Kalimat (2) memuat kata <i>sekedar</i>, sedangkan bentuk bakunya menurut KBBI adalah <i>sekadar</i>. Penggantian ini tidak mengubah makna kalimat." },
      { p: "pbm1", q: "Kalimat (5) akan menjadi lebih tepat jika…",
        o: ["ditambahkan tanda koma setelah kata <i>begitu</i>", "kata <i>dapat</i> dihapus", "frasa <i>secara langsung</i> diganti <i>langsung secara</i>", "tanda titik diganti tanda seru", "kata <i>siswa</i> diganti <i>para siswa-siswa</i>"],
        a: 0, w: 2,
        e: "\"Dengan begitu\" adalah ungkapan penghubung antarkalimat di awal kalimat, sehingga harus diikuti tanda koma: \"Dengan begitu, siswa dapat…\". Pilihan E salah karena <i>para</i> tidak boleh diikuti kata ulang." },
      { p: "pbm1", q: "Gagasan utama paragraf tersebut adalah…",
        o: ["pengertian literasi numerasi", "pentingnya pembelajaran matematika yang dekat dengan kehidupan nyata agar siswa mampu bernalar", "cara menghitung diskon belanja", "guru kurang kreatif dalam mengajar", "siswa wajib menghafal rumus matematika"],
        a: 1, w: 2,
        e: "Paragraf menjelaskan masalah (siswa menganggap matematika hafalan), akibatnya (sulit bernalar), solusinya (soal kontekstual), lalu simpulan di kalimat (6). Semua bagian mendukung gagasan B. Pilihan A dan C hanya detail kecil." },
      { p: "pbm1", q: "Kata <i>membutuhkan</i> pada kalimat (3) dapat diganti tanpa mengubah makna dengan kata…",
        o: ["memerlukan", "menghasilkan", "menolak", "mengabaikan", "membuktikan"],
        a: 0, w: 1,
        e: "<i>Membutuhkan</i> dan <i>memerlukan</i> bersinonim: soal cerita perlu penalaran untuk diselesaikan. Pilihan lain mengubah makna kalimat." },
      { q: "Kalimat yang ejaannya TEPAT adalah…",
        o: ["Rapat dimulai pukul 08.00 WIB.", "Ia membeli buku, pensil, dan lain lain.", "Pak Ahmad pergi ke Jakarta Selatan pada hari senin.", "Mereka di undang ke acara wisuda.", "Adik membaca Majalah di teras."],
        a: 0, w: 2,
        e: "Kesalahan pada pilihan lain: B seharusnya <i>lain-lain</i>; C nama hari ditulis kapital (<i>Senin</i>); D <i>di-</i> sebagai awalan ditulis serangkai (<i>diundang</i>); E <i>majalah</i> bukan nama diri sehingga tidak diawali huruf kapital." },
    ],
  },
  {
    id: "pk", code: "PK", name: "Pengetahuan Kuantitatif", group: "Tes Potensi Skolastik", min: 5, math: true,
    tips: "Kuasai aljabar dasar, statistika, peluang, dan tipe soal kecukupan data serta perbandingan kuantitas.",
    items: [
      { q: "Jika 3x − 7 = 2x + 5, maka nilai 2x − 4 adalah…",
        o: ["16", "18", "20", "22", "24"],
        a: 2, w: 1,
        e: "Pindahkan suku: 3x − 2x = 5 + 7, jadi x = 12. Maka 2x − 4 = 24 − 4 = 20." },
      { q: "Rata-rata empat bilangan adalah 15. Setelah ditambah satu bilangan lagi, rata-ratanya menjadi 17. Bilangan yang ditambahkan adalah…",
        o: ["17", "20", "23", "25", "27"],
        a: 3, w: 2,
        e: "Jumlah 4 bilangan = 4 × 15 = 60. Jumlah 5 bilangan = 5 × 17 = 85. Bilangan yang ditambahkan = 85 − 60 = 25." },
      { q: "Berapakah nilai x?<br><br>(1) x² = 16<br>(2) x > 0",
        o: KD_OPTS,
        a: 2, w: 2,
        e: "Pernyataan (1) saja memberi x = 4 atau x = −4, jadi belum cukup. Pernyataan (2) saja hanya memberi tahu x positif. Jika keduanya digabung, x = 4. Jawabannya: kedua pernyataan bersama cukup, tetapi masing-masing tidak cukup." },
      { q: "Perhatikan dua kuantitas berikut.<br><br><b>P</b> = 2<sup>10</sup><br><b>Q</b> = 10<sup>3</sup><br><br>Hubungan yang benar antara P dan Q adalah…",
        o: ["P > Q", "Q > P", "P = Q", "Informasi yang diberikan tidak cukup untuk memutuskan salah satu dari tiga pilihan di atas"],
        a: 0, w: 2,
        e: "2<sup>10</sup> = 1.024 dan 10<sup>3</sup> = 1.000. Karena 1.024 > 1.000, maka P > Q." },
      { q: "Dalam sebuah kotak terdapat 4 bola merah dan 6 bola biru. Diambil 2 bola sekaligus secara acak. Peluang terambil keduanya bola merah adalah…",
        o: ["2/15", "4/25", "1/5", "2/5", "6/25"],
        a: 0, w: 3,
        e: "Banyak cara mengambil 2 bola merah = C(4,2) = 6. Banyak cara mengambil 2 bola dari 10 = C(10,2) = 45. Peluangnya 6/45 = 2/15. Pilihan 4/25 adalah jebakan untuk pengambilan <i>dengan pengembalian</i>." },
    ],
  },
  {
    id: "lip", code: "LIP", name: "Literasi Ilmu Pengetahuan", group: "Tes Literasi", min: 7, math: false,
    tips: "Biasakan membaca teks sains populer: pahami istilah dari konteks, baca tabel dan grafik dengan teliti, dan bedakan data, kesimpulan, serta dugaan yang belum terbukti.",
    items: [
      { p: "lip1", q: "Menurut paragraf (1), udara di sekitar pepohonan lebih sejuk karena…",
        o: ["pohon menyerap seluruh energi matahari", "pohon menaungi tanah dan penguapan dari daun menyerap panas dari udara", "pohon menghasilkan angin yang kencang", "tanah di bawah pohon selalu basah karena hujan", "pohon memantulkan panas kembali ke atmosfer pada malam hari"],
        a: 1, w: 1,
        e: "Paragraf (1) menyebut dua mekanisme: pohon <i>menaungi</i> permukaan tanah dan <i>melepaskan uap air</i>, dan penguapan itu menyerap panas dari udara. Pilihan B merangkum keduanya. Pilihan lain tidak disebutkan di teks." },
      { p: "lip1", q: "Berdasarkan tabel, selisih suhu antara lokasi dengan tutupan pohon terendah dan tertinggi adalah…",
        o: ["2,4 °C", "4,1 °C", "5,4 °C", "6,4 °C", "6,8 °C"],
        a: 3, w: 1,
        e: "Tutupan terendah adalah P (36,1 °C) dan tertinggi S (29,7 °C). Selisihnya 36,1 − 29,7 = 6,4 °C." },
      { p: "lip1", q: "Pola yang PALING tepat menggambarkan data pada tabel adalah…",
        o: ["Makin besar tutupan pohon, makin tinggi suhu udara.", "Suhu udara tidak berkaitan dengan tutupan pohon.", "Makin besar tutupan pohon, makin rendah suhu udara yang terukur.", "Setiap kenaikan tutupan pohon 10% selalu menurunkan suhu tepat 1 °C.", "Suhu di permukiman selalu lebih tinggi daripada di lapangan parkir."],
        a: 2, w: 2,
        e: "Urutan P → Q → R → S menunjukkan tutupan pohon naik (5% → 80%) dan suhu turun (36,1 → 29,7 °C). Pilihan D terlalu pasti: dari Q ke R tutupan naik 25% dan suhu turun 2,4 °C, tidak sesuai pola \"tepat 1 °C per 10%\". Pilihan E bertentangan dengan data." },
      { p: "lip1", q: "Guru meragukan bahwa data tersebut sudah membuktikan sebab-akibat. Rancangan pengamatan lanjutan yang PALING tepat untuk menguji pengaruh pohon adalah…",
        o: ["Mengukur suhu di lokasi S saja selama satu bulan.", "Mengukur suhu di dua lokasi yang kepadatan bangunan dan arus kendaraannya mirip, tetapi tutupan pohonnya berbeda, selama beberapa hari.", "Menambah lokasi pengukuran di kota lain pada hari yang berbeda-beda.", "Mengukur suhu pada malam hari saja.", "Menanyakan pendapat warga tentang lokasi yang terasa paling panas."],
        a: 1, w: 3,
        e: "Untuk menguji satu faktor (pohon), faktor lain yang disebut guru, yaitu kepadatan bangunan dan arus kendaraan, harus dibuat sama (dikontrol). Pengulangan beberapa hari juga mengurangi pengaruh cuaca harian. Pilihan B memenuhi kedua syarat itu. Pilihan C justru menambah faktor pengganggu baru." },
      { p: "lip1", q: "Pernyataan yang merupakan DUGAAN (belum dibuktikan oleh data di teks) adalah…",
        o: ["Suhu di lapangan parkir beraspal tercatat 36,1 °C.", "Hutan kota memiliki tutupan pohon 80%.", "Menambah pohon di seluruh kota akan menurunkan suhu kota.", "Pengukuran dilakukan pukul 13.00 pada hari cerah.", "Lokasi R memiliki suhu lebih rendah daripada lokasi Q."],
        a: 2, w: 2,
        e: "Pilihan A, B, D, dan E adalah data yang tercatat langsung di teks. Pilihan C adalah kesimpulan siswa yang, menurut paragraf (3), belum bisa dipastikan dari pengukuran satu hari di empat lokasi. Jadi C masih berupa dugaan." },
    ],
  },
  {
    id: "lbe", code: "LBE", name: "Literasi dalam Bahasa Inggris", group: "Tes Literasi", min: 5, math: false,
    tips: "Read English articles regularly. Latih skimming untuk main idea dan scanning untuk detail, serta tebak arti kata dari konteks.",
    items: [
      { p: "lbe1", q: "What is the main idea of the passage?",
        o: ["Students should study less before exams.", "Sleep plays an important role in learning and remembering.", "Word pairs are the best way to learn vocabulary.", "Deep sleep only happens after eight hours.", "Cramming is the most effective study method."],
        a: 1, w: 1,
        e: "Semua paragraf membahas hubungan tidur dengan belajar: tidur memperkuat memori (paragraf 1), contoh eksperimen (paragraf 2), dan tidur sebagai bagian dari belajar (paragraf 3). Pilihan A disangkal langsung di paragraf 3." },
      { p: "lbe1", q: "The word <i>consolidation</i> in paragraph 1 is closest in meaning to…",
        o: ["removal", "strengthening", "confusion", "division", "delay"],
        a: 1, w: 2,
        e: "Kalimat sebelumnya menyebut otak \"strengthens the connections between nerve cells\", dan proses itu disebut <i>memory consolidation</i>. Jadi maknanya penguatan (<i>strengthening</i>)." },
      { p: "lbe1", q: "According to paragraph 2, which statement is TRUE?",
        o: ["Both groups slept for eight hours.", "The students learned the word pairs in the morning.", "Students who slept usually remembered more word pairs than students who stayed awake.", "Students who stayed awake remembered more word pairs.", "Neither group remembered any word pairs."],
        a: 2, w: 1,
        e: "Paragraf 2: \"the students who slept remember noticeably more word pairs than those who did not.\" Materinya dipelajari di malam hari (evening), dan hanya satu kelompok yang tidur." },
      { p: "lbe1", q: "What is the purpose of paragraph 3?",
        o: ["To describe how the experiment was carried out", "To clarify that sleep should be combined with regular study, not replace it", "To argue that exams should be held in the evening", "To explain how nerve cells are formed", "To list the disadvantages of daily review"],
        a: 1, w: 2,
        e: "Paragraf 3 dibuka dengan \"This does not mean that students should study less\". Penulis meluruskan kemungkinan salah paham: tidur bukan pengganti belajar, melainkan bagian dari jadwal belajar yang teratur." },
      { p: "lbe1", q: "Which statement would the author most likely agree with?",
        o: ["Reviewing material a little every day and sleeping well is more effective than studying all night before a test.", "Sleep has no effect on long-term memory.", "Students who sleep more do not need to review.", "Staying awake all night improves concentration.", "Memory consolidation only happens while we are awake."],
        a: 0, w: 3,
        e: "Kalimat terakhir menyatakan bahwa jadwal teratur yang menggabungkan review harian dan istirahat cukup \"is likely to produce better results than a single night of cramming\". Itu sama dengan pilihan A. Pilihan C berlebihan, karena penulis menekankan review tetap perlu." },
    ],
  },
  {
    id: "pm", code: "PM", name: "Penalaran Matematika", group: "Tes Literasi", min: 10, math: true,
    tips: "Biasakan menerjemahkan soal cerita ke model matematika: tabel harga, barisan dan deret, perbandingan, serta luas dan volume.",
    items: [
      { p: "pm1", q: "Paket yang memberikan harga per GB paling murah adalah…",
        o: ["Paket A", "Paket B", "Paket Harian", "Paket A dan B sama murahnya", "Paket A dan Harian sama murahnya"],
        a: 1, w: 1,
        e: "Harga per GB: A = 50.000 ÷ 15 ≈ Rp3.333; B = 80.000 ÷ 30 ≈ Rp2.667; Harian = Rp5.000. Yang termurah per GB adalah Paket B." },
      { p: "pm1", q: "Dina membutuhkan tepat 40 GB selama 30 hari. Biaya paling hemat yang dapat ia keluarkan adalah…",
        o: ["Rp120.000", "Rp130.000", "Rp140.000", "Rp150.000", "Rp160.000"],
        a: 1, w: 3,
        e: "Ambil paket B (30 GB, Rp80.000). Sisa kebutuhan 10 GB bisa dipenuhi Paket A (15 GB, Rp50.000) atau 10 paket harian (10 × Rp5.000 = Rp50.000). Totalnya Rp130.000. Alternatif lain lebih mahal: 3 × A = Rp150.000, 2 × B = Rp160.000. Tidak ada kombinasi Rp120.000 yang mencapai 40 GB." },
      { p: "pm2", q: "Total tabungan Raka setelah 10 minggu adalah…",
        o: ["Rp400.000", "Rp425.000", "Rp450.000", "Rp475.000", "Rp245.000"],
        a: 1, w: 2,
        e: "Ini deret aritmetika dengan a = 20.000, b = 5.000, n = 10. S<sub>10</sub> = n/2 × (2a + (n−1)b) = 5 × (40.000 + 45.000) = 5 × 85.000 = Rp425.000." },
      { p: "pm2", q: "Pada minggu ke berapa jumlah yang ditabung Raka dalam seminggu pertama kali mencapai Rp70.000?",
        o: ["10", "11", "12", "13", "14"],
        a: 1, w: 2,
        e: "Suku ke-n: U<sub>n</sub> = 20.000 + (n − 1) × 5.000. Agar U<sub>n</sub> = 70.000: (n − 1) × 5.000 = 50.000, jadi n − 1 = 10 dan n = 11." },
      { q: "Sebuah taman berbentuk persegi panjang berukuran 20 m × 12 m. Di sepanjang tepi bagian dalam taman dibuat jalan setapak selebar 1 m. Luas taman yang tidak tertutup jalan setapak adalah…",
        o: ["160 m²", "180 m²", "200 m²", "216 m²", "240 m²"],
        a: 1, w: 2,
        e: "Jalan 1 m ada di kedua sisi, sehingga panjang dan lebar bagian dalam masing-masing berkurang 2 m: (20 − 2) × (12 − 2) = 18 × 10 = 180 m². Jebakan umum adalah hanya mengurangi 1 m (19 × 11 = 209, tidak ada di pilihan) atau menghitung luas jalan saja (240 − 180 = 60)." },
    ],
  },
];
