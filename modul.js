// Inti tiap modul: konsep, kuis, angka acuan, kesalahan umum. o: [pilihan, feedback]; b: indeks jawaban benar.
const FASE = [
  { n: 'Fondasi', w: 'Minggu 1–4', d: 'Antrean, resource, Java, dan statistik. Semua model lanjutan berdiri di atas empat hal ini.' },
  { n: 'Tiga paradigma', w: 'Minggu 5–8', d: 'Agent-based, system dynamics, lalu menggabungkan keduanya dengan proses discrete event.' },
  { n: 'Praktik profesional', w: 'Minggu 9–12', d: 'Ruang, data, eksperimen statistik, dan pembuktian bahwa model layak dipercaya.' }
];

const MODUL = [
{
  id: 'm1', f: 0, j: 'Antrean pertama', jam: '4 jam',
  t: 'Membangun loket satu pelayan, lalu membuktikan bahwa hasilnya cocok dengan teori antrean.',
  k: [
    'Model proses di AnyLogic adalah <b>flowchart</b>. Agen lahir di <code>Source</code>, menunggu di <code>Queue</code>, dilayani di <code>Delay</code>, dan dihapus di <code>Sink</code>. Mesinnya melompat dari satu kejadian ke kejadian berikutnya, bukan berjalan detik demi detik.',
    'Angka terpenting adalah <b>utilization</b> ρ = λ × rata-rata layanan ÷ jumlah pelayan. Antrean tidak tumbuh sebanding dengan ρ. Untuk satu pelayan dengan waktu acak eksponensial, rata-rata panjang antrean adalah ρ² ÷ (1 − ρ), sehingga meledak saat ρ mendekati 1.',
    '<b>Little’s Law</b>: L = λ × W. Jika datang 1 orang per menit dan antrean rata-rata 3,2 orang, waktu tunggu rata-rata pasti 3,2 menit. Pakai ini untuk memeriksa setiap model antrean yang Anda buat.'
  ],
  p: { q: 'Rata-rata layanan naik dari 0,8 ke 0,9 menit (12,5%). Kedatangan tetap 1 per menit. Antrean rata-rata jangka panjang naik berapa?', b: 2, o: [
    ['Sekitar 12,5%, sebanding dengan kenaikan layanan', 'Ini jebakan intuisi linear. Yang menentukan adalah sisa kapasitas 1 − ρ, dan sisa itu turun separuh, dari 0,2 ke 0,1.'],
    ['Sekitar 50%, karena pelayan makin sibuk', 'Arahnya benar, besarnya jauh. Hitung ρ² ÷ (1 − ρ) untuk 0,8 dan untuk 0,9.'],
    ['Sekitar 150%, atau dua setengah kali lipat', 'Benar. 0,8² ÷ 0,2 = 3,2 dan 0,9² ÷ 0,1 = 8,1.'],
    ['Tidak berubah selama ρ masih di bawah 1', 'ρ di bawah 1 hanya menjamin antrean tidak tumbuh tanpa batas. Panjangnya tetap bergantung pada ρ.']] },
  l: [
    'Buat model baru lewat <b>File › New › Model</b>. Isi <b>Model time units: minutes</b>.',
    'Dari palette <b>Process Modeling Library</b>, seret Source, Queue, Delay, Sink dan sambungkan port-nya.',
    'Source: <b>Arrivals defined by: Rate</b>, nilai <code>1</code> per minute.',
    'Queue: centang <b>Maximum capacity</b>. Kapasitas bawaannya hanya 100.',
    'Delay: Delay time <code>exponential(1/0.8)</code> minutes, Capacity <code>1</code>.',
    'Klik experiment <b>Simulation</b> › Model time › Stop at specified time, isi <code>480</code>.',
    'Jalankan sampai selesai. Klik blok queue saat berjalan, atau tulis <code>traceln(queue.statsSize.mean());</code> di On destroy milik Main.',
    'Ulangi 5 kali dengan <b>Random seed</b> di bagian Randomness. Catat kelima angkanya.'
  ],
  c: { l: 'Rata-rata panjang antrean dari satu run', s: 'orang', lo: 1.4, hi: 6, ok: 'Masuk akal. Dari 1.000 run uji sepanjang 480 menit, 90% jatuh di antara 1,5 dan 5,8. Teori jangka panjangnya 3,2.', kecil: 'Terlalu kecil. Periksa Capacity di Delay (harus 1) dan satuan waktunya. Bila Delay masih memakai seconds, pelayan hampir selalu menganggur.', besar: 'Terlalu besar. Kemungkinan Anda menulis exponential(0.8). Parameternya rate, jadi rata-ratanya 1,25 menit dan ρ menjadi 1,25. Yang benar exponential(1/0.8).' },
  r: [
    { a: 'Ubah layanan menjadi <code>exponential(1/1.05)</code>.', g: 'Antrean cenderung terus tumbuh dan rata-ratanya bergantung pada lama run.', s: 'ρ = 1,05. Sistem tidak punya kondisi stabil, jadi "rata-rata antrean" bukan ukuran yang bermakna.', x: 'Laporkan rate pertumbuhan antrean, atau tambah kapasitas. Jangan laporkan rata-ratanya.' },
    { a: 'Matikan Maximum capacity, isi kapasitas Queue <code>5</code>.', g: 'Run berhenti dengan error <i>An agent was not able to leave this port</i>.', s: 'Source memaksa agen keluar, tetapi Queue penuh.', x: 'Perbesar Queue, atau arahkan pelanggan yang ditolak ke Sink lain lewat port keluar preemption/timeout atau SelectOutput dengan syarat <code>queue.canEnter()</code>.' }
  ],
  q: [
    { q: 'Lima run memberi antrean 2,1; 2,6; 3,0; 4,4; 5,2. Apa kesimpulan yang benar?', b: 1, o: [
      ['Modelnya salah karena hasilnya tidak konsisten', 'Variasi seperti ini wajar untuk ρ = 0,8 dan 480 menit. Model stokastik yang selalu memberi angka sama justru mencurigakan.'],
      ['Satu run belum cukup untuk melaporkan hasil', 'Benar. Butuh banyak replication dan confidence interval. Modul 11 membahas caranya.'],
      ['Ambil run terakhir karena mesin sudah lebih stabil', 'Run saling bebas. Run kelima tidak lebih "matang" daripada run pertama.']] },
    { q: 'Little’s Law pada antrean Anda: λ = 1 per menit, antrean 3,2, tetapi waktu tunggu terukur 6,4 menit. Apa artinya?', b: 0, o: [
      ['Ada salah ukur atau salah satuan', 'Benar. L = λW berlaku tanpa peduli distribusinya, jadi ketidakcocokan dua kali lipat menandakan kesalahan pengukuran.'],
      ['Wajar, karena waktu layanan bersifat acak', 'Little’s Law tidak bergantung pada distribusi. Keacakan hanya memberi selisih kecil di tepi run.'],
      ['Pelayan bekerja dua kali lebih lambat', 'Bila pelayan melambat, antrean dan waktu tunggu naik bersama. Rasionya tetap λ.']] },
    { q: 'Layanan diganti menjadi konstan 0,8 menit, tanpa keacakan. Kedatangan tetap acak. Antrean rata-rata menjadi?', b: 2, o: [
      ['Nol, karena 0,8 lebih kecil dari 1', 'Kedatangan masih acak. Dua orang bisa datang dalam 0,3 menit dan salah satunya harus menunggu.'],
      ['Tetap 3,2, karena rata-ratanya sama', 'Rata-rata bukan satu-satunya faktor. Variasi layanan ikut membentuk antrean.'],
      ['Sekitar 1,6, separuh dari sebelumnya', 'Benar. Menghapus variasi layanan memotong antrean separuhnya tanpa mempercepat pelayan.']] }
  ],
  y: { j: 'Loket parkir kampus', b: 'Ukur 30 waktu antar kedatangan dan 30 waktu layanan di satu loket atau kantin. Bangun modelnya dan bandingkan antrean model dengan antrean yang Anda lihat.', c: ['ρ dihitung dari data sendiri', 'Little’s Law terpenuhi dengan selisih di bawah 5%', 'Ada satu kalimat tentang hal yang tidak ditangkap model'] }
},
{
  id: 'm2', f: 0, j: 'Resource dan percabangan', jam: '5 jam',
  t: 'Memodelkan orang dan alat yang terbatas, lalu mengukur untung rugi menggabungkan antrean.',
  k: [
    '<code>Delay</code> dengan kapasitas cocok untuk mesin sederhana. Bila pelayan dipakai di beberapa langkah, punya jadwal, atau berpindah, pakai <code>ResourcePool</code> dengan <code>Seize</code>, <code>Delay</code>, <code>Release</code>.',
    '<code>Service</code> adalah gabungan ketiganya. Pakai Service bila di antara seize dan release hanya ada jeda. Pecah menjadi tiga blok bila dokter memegang pasien sambil melewati beberapa langkah.',
    '<code>SelectOutput</code> membagi arus berdasarkan probabilitas atau syarat. Kondisi memakai variabel lokal <code>agent</code>, misalnya <code>agent.darurat</code>.'
  ],
  p: { q: 'Dua kasir dengan dua antrean terpisah, atau dua kasir dengan satu antrean bersama. Beban per kasir sama, 80%. Berapa beda waktu tunggunya?', b: 1, o: [
    ['Sama saja, karena total kapasitasnya sama', 'Total kapasitas sama, tetapi pada antrean terpisah kasir A bisa menganggur saat antrean B panjang. Kapasitas itu terbuang.'],
    ['Antrean bersama kurang dari separuhnya', 'Benar. Untuk angka di eksperimen ini, 4,0 menit turun menjadi 1,78 menit.'],
    ['Antrean terpisah sedikit lebih cepat', 'Antrean terpisah terlihat pendek, tetapi tidak bisa saling membantu.']] },
  l: [
    'Model A: dua alur terpisah. Tiap Source <code>0.8</code> per minute, tiap Service memakai ResourcePool sendiri berkapasitas 1.',
    'Delay time semua Service: <code>exponential(1)</code> minutes. Centang Maximum queue capacity.',
    'Model B di Main yang sama: satu Source <code>1.6</code> per minute, satu Service, satu ResourcePool berkapasitas 2.',
    'Pasang <code>TimeMeasureStart</code> tepat sebelum setiap Service dan <code>TimeMeasureEnd</code> sesudahnya.',
    'Jalankan 20.000 menit dalam mode <b>virtual time</b> supaya hasil mendekati teori.',
    'Baca <code>tmEnd.distribution.mean()</code>. Kurangi 1 menit waktu layanan untuk mendapat waktu tunggu.',
    'Baca <code>pool.utilization()</code> pada ketiga pool. Ketiganya harus mendekati 0,8.'
  ],
  c: { l: 'Tunggu C, yaitu waktu tunggu rata-rata di antrean bersama', s: 'menit', lo: 1.5, hi: 2.1, ok: 'Cocok. Teori M/M/2 memberi 1,78 menit.', kecil: 'Terlalu kecil. Pastikan Arrival rate dtgC 1,6 per menit, bukan 0,8.', besar: 'Terlalu besar. Bila angkanya sekitar 2,8, Anda belum mengurangi 1 menit waktu layanan. Bila sekitar 4, kapasitas pool masih 1 atau pool yang dipilih di lyC bukan kasirC.' },
  r: [
    { a: 'Ganti Service menjadi Seize lalu Delay, dan "lupa" memasang Release.', g: 'Agen pertama lolos dari Delay, lalu Sink memunculkan error karena agen masih memegang resource.', s: 'Semua resource yang di-seize harus dilepas sebelum agen dihapus.', x: 'Pasang Release di setiap jalur keluar, termasuk jalur batal dan rujukan.' },
    { a: 'Buat dua pool, dokter dan ruang. Alur 1 mengambil dokter lalu ruang. Alur 2 mengambil ruang lalu dokter.', g: 'Setelah beberapa waktu semua berhenti bergerak. Tidak ada pesan error.', s: 'Deadlock. Alur 1 memegang dokter dan menunggu ruang, alur 2 sebaliknya.', x: 'Ambil keduanya sekaligus dalam satu Seize dengan resource sets, atau samakan urutan pengambilan.' }
  ],
  q: [
    { q: 'Perawat menerima pasien, mengantar ke ruang, lalu membantu tindakan. Blok apa yang tepat?', b: 0, o: [
      ['Seize di awal, Release di akhir', 'Benar. Perawat dipegang sepanjang beberapa langkah.'],
      ['Tiga blok Service berurutan', 'Setiap Service melepas perawat di ujungnya. Perawat bisa diambil pasien lain di tengah jalan.'],
      ['Satu Delay berkapasitas jumlah perawat', 'Perawat tidak bisa dipakai di tempat lain dan tidak punya utilization sendiri.']] },
    { q: 'Utilization dokter 0,62 tetapi pasien menunggu 40 menit. Penjelasan mana yang paling mungkin?', b: 2, o: [
      ['Mustahil, pasti ada bug pada statistik', 'Sangat mungkin terjadi. Utilization rata-rata menyembunyikan jam sibuk.'],
      ['Dokter terlalu lambat dan harus dilatih', 'Dokter lambat menaikkan utilization. Angka 0,62 menunjukkan masih ada kapasitas.'],
      ['Ada jam puncak atau kendala lain, misalnya ruang', 'Benar. Periksa antrean per jam dan resource lain yang diambil bersamaan.']] },
    { q: 'SelectOutput diberi probabilitas 0,7. Dari 10 agen, 9 keluar lewat jalur true. Apa yang harus dilakukan?', b: 1, o: [
      ['Perbaiki SelectOutput karena seharusnya 7', 'Probabilitas bukan kuota. Untuk 10 agen, hasil 9 cukup sering terjadi, sekitar 12%.'],
      ['Tidak ada, sampelnya terlalu kecil', 'Benar. Periksa lagi setelah ribuan agen, proporsinya akan mendekati 0,7.'],
      ['Ganti dengan pola tetap 7 lalu 3', 'Itu menghapus keacakan yang ingin Anda modelkan.']] }
  ],
  y: { j: 'Klinik kampus', b: 'Pendaftaran, triase, dokter, lalu apotek. 20% pasien hanya butuh apotek. Cari satu perubahan staf yang paling memotong waktu total pasien.', c: ['Semua jalur melepas resource', 'Bottleneck ditunjukkan dengan antrean dan utilization', 'Usulan dibandingkan dengan kondisi awal memakai seed yang sama'] }
},
{
  id: 'm3', f: 0, j: 'Java secukupnya', jam: '6 jam',
  t: 'Memberi agen data sendiri dan menulis aksi yang benar, tanpa harus menjadi programmer Java.',
  k: [
    'Flowchart membawa <b>agen</b>. Tipe bawaannya <code>Agent</code> tidak punya field Anda. Buat tipe sendiri, misalnya <code>Pasien</code>, lalu pasang di Source pada <b>New agent</b>.',
    '<b>Parameter</b> adalah masukan yang ditetapkan dari luar dan bisa divariasikan experiment. <b>Variable</b> adalah keadaan yang berubah selama run. <b>Function</b> menampung logika yang dipakai lebih dari sekali.',
    'Tiga kebiasaan Java yang wajib: bandingkan teks dengan <code>.equals()</code>, hindari pembagian dua bilangan <code>int</code>, dan ingat urutan <code>normal(sigma, mean)</code>. Yang terakhir terbalik dari kebiasaan banyak library lain.'
  ],
  code: '// Source, On at exit\nagent.darurat = randomTrue(0.2);\nagent.tMasuk = time();\n\n// Queue, Queuing: Priority-based, Agent priority\nagent.darurat ? 1 : 0\n\n// Queue, On exit\nif (agent.darurat) tungguDarurat.add(time() - agent.tMasuk);\nelse tungguBiasa.add(time() - agent.tMasuk);',
  p: { q: '20% pasien didahulukan. Total beban tetap. Apa yang terjadi pada waktu tunggu rata-rata semua pasien?', b: 2, o: [
    ['Turun, karena yang darurat jadi cepat', 'Yang darurat memang cepat, tetapi setiap menit yang mereka hemat dibayar pasien lain.'],
    ['Naik, karena antrean jadi kacau', 'Prioritas mengubah urutan, bukan jumlah pekerjaan.'],
    ['Tetap, hanya pembagiannya yang berubah', 'Benar, selama lama layanan tidak bergantung pada kelas pasien.']] },
  l: [
    'Salin model Modul 1. Klik kanan model › <b>New › Agent Type</b>, beri nama <code>Pasien</code>.',
    'Tambahkan variable <code>darurat</code> (boolean) dan <code>tMasuk</code> (double) di Pasien.',
    'Source: New agent = <code>Pasien</code>. Di bagian Advanced pada Queue dan Delay, set Agent type = <code>Pasien</code>.',
    'Dari palette Analysis, tambahkan dua <b>Statistics</b>: <code>tungguDarurat</code> dan <code>tungguBiasa</code>.',
    'Ketik kode di atas. Pakai Ctrl+Space supaya nama tidak salah ketik.',
    'Set Queue menjadi Priority-based, jalankan 20.000 menit, baca <code>mean()</code> kedua statistik.',
    'Kembalikan ke FIFO, jalankan lagi, bandingkan.'
  ],
  c: { l: 'Tunggu rata-rata pasien darurat dengan prioritas', s: 'menit', lo: 0.6, hi: 0.95, ok: 'Cocok. Teori memberi 0,76 menit untuk darurat dan 3,81 untuk pasien biasa. Rata-rata tertimbangnya tetap 3,2.', kecil: 'Terlalu kecil. Pasien darurat tetap harus menunggu layanan yang sedang berjalan, jadi tidak mungkin nol. Periksa posisi tMasuk.', besar: 'Terlalu besar. Bila sekitar 3,2, prioritas belum aktif. Bila sekitar 3,8, prioritasnya terbalik: angka lebih besar dilayani lebih dulu.' },
  r: [
    { a: 'Kembalikan New agent di Source menjadi <code>Agent</code>.', g: 'Kompilasi gagal: <i>darurat cannot be resolved or is not a field</i>.', s: 'Blok mengira yang lewat adalah Agent biasa, dan Agent tidak punya field darurat.', x: 'Pasang tipe Pasien di blok yang menciptakan agen dan di Advanced pada blok yang membacanya.' },
    { a: 'Tulis <code>double p = nDarurat / nTotal;</code> dengan dua variable int.', g: 'p selalu 0, tanpa error apa pun.', s: 'int dibagi int menghasilkan int, jadi 20 / 100 = 0.', x: 'Tulis <code>(double) nDarurat / nTotal</code>.' }
  ],
  q: [
    { q: 'Anda ingin waktu proses normal dengan rata-rata 10 dan standard deviation 2. Kode mana yang benar?', b: 1, o: [
      ['normal(10, 2)', 'AnyLogic membaca ini sebagai sigma 10, mean 2. Banyak nilainya negatif.'],
      ['normal(2, 10)', 'Benar. Urutannya sigma dulu, baru mean. Untuk waktu, pertimbangkan versi truncated supaya tidak negatif.'],
      ['normal(10 ± 2)', 'Ini bukan sintaks Java.']] },
    { q: 'Jumlah kasir akan diuji dari 1 sampai 6 oleh experiment. Simpan sebagai apa?', b: 0, o: [
      ['Parameter di Main', 'Benar. Experiment hanya bisa memvariasikan parameter milik agen tingkat atas.'],
      ['Variable di Main', 'Variable tidak muncul di daftar parameter experiment.'],
      ['Angka langsung di ResourcePool', 'Angka tertanam memaksa Anda mengubah model setiap kali menguji skenario.']] },
    { q: 'Kode if (agent.kelas == "VIP") kadang gagal walau kelasnya VIP. Kenapa?', b: 2, o: [
      ['Huruf besar membuat Java bingung', 'Java memang peka huruf besar, tetapi di sini tulisannya sama.'],
      ['Agen belum punya kelas saat dicek', 'Itu akan memberi hasil false yang konsisten, bukan kadang-kadang.'],
      ['Tanda == membandingkan objek, bukan isi', 'Benar. Pakai agent.kelas.equals("VIP"), atau lebih baik Option List.']] }
  ],
  y: { j: 'Dapur pesan antar', b: 'Pesanan membawa jumlah item, jenis pelanggan, dan tenggat. Waktu masak bergantung pada jumlah item. Bandingkan tiga aturan antrean: FIFO, tenggat terdekat, dan pesanan terkecil dulu.', c: ['Logika waktu masak ada di satu function', 'Tiga aturan bisa dipilih lewat satu parameter', 'Dilaporkan rata-rata dan persentase terlambat'] }
},
{
  id: 'm4', f: 0, j: 'Statistik dan grafik', jam: '4 jam',
  t: 'Mengumpulkan data yang benar dan memilih ukuran yang menjawab pertanyaan pengambil keputusan.',
  k: [
    'Ada dua jenis statistik. <b>Diskret</b> untuk nilai per agen, misalnya waktu tunggu. <b>Kontinu</b> untuk nilai yang bertahan sepanjang waktu, misalnya panjang antrean, dan harus diberi bobot durasi.',
    'Rata-rata sering menipu. Pada model M/M/1 dengan ρ = 0,8, waktu di sistem rata-rata 4 menit, tetapi 10% pelanggan melewati 9,2 menit. Laporkan <b>percentile</b> bila keputusannya menyangkut layanan.',
    'Sistem yang mulai kosong terlihat lebih baik dari kenyataan. Buang <b>warm-up</b> bila yang Anda pelajari adalah kondisi jangka panjang. Jangan buang bila sistem nyatanya memang buka dari kosong setiap pagi.'
  ],
  code: '// Event "akhirWarmUp", timeout sekali, waktu = lamaWarmUp\nqueue.resetStats();\ntmEnd.resetStats();\npool.resetStats();',
  p: { q: 'Bank buka pukul 8 dan tutup pukul 15 setiap hari. Apakah Anda membuang jam pertama sebagai warm-up?', b: 1, o: [
    ['Ya, warm-up selalu harus dibuang', 'Itu berlaku untuk sistem tanpa akhir seperti pabrik 24 jam. Pagi yang kosong di bank adalah kenyataan.'],
    ['Tidak, karena mulai kosong itu nyata', 'Benar. Ini terminating system. Jalankan 7 jam penuh dan perbanyak replication.'],
    ['Ya, tetapi hanya bila antreannya panjang', 'Keputusan warm-up bergantung pada sifat sistem, bukan panjang antrean.']] },
  l: [
    'Lanjutkan model Modul 1 dengan layanan <code>exponential(1/0.8)</code>.',
    'Pasang TimeMeasureStart sebelum Queue dan TimeMeasureEnd sesudah Delay. Beri nama <code>tmEnd</code>.',
    'Klik kanan tmEnd › <b>Create Chart › distribution</b>.',
    'Tambahkan <b>Time Plot</b> dengan nilai <code>queue.size()</code> dan <code>queue.statsSize.mean()</code>.',
    'Tambahkan variable int <code>lama</code> di Main. Isi <code>agent.tMasuk</code> di Source seperti Modul 3, lalu di On enter Sink tulis <code>if (time() - agent.tMasuk > 10) lama++;</code>',
    'Jalankan 20.000 menit. Bagi <code>(double) lama / sink.count()</code>.',
    'Tambahkan Event warm-up dari kode di atas dengan waktu 1.000 menit, bandingkan hasilnya.'
  ],
  c: { l: 'Persentase pelanggan yang lebih dari 10 menit di sistem', s: '%', lo: 6, hi: 11, ok: 'Cocok. Teorinya e^(−10/4) = 8,2%.', kecil: 'Terlalu kecil. Bila angkanya sekitar 0,08, kalikan 100. Bila 0, periksa pembagian int.', besar: 'Terlalu besar. Pastikan run cukup panjang dan tMasuk diisi saat agen keluar dari Source.' },
  r: [
    { a: 'Set dataset dan chart sama-sama <b>Update automatically</b>.', g: 'Setiap sampel tercatat dua kali.', s: 'Keduanya memicu pembaruan dataset.', x: 'Pilih Do not update automatically pada chart, biarkan dataset yang memperbarui.' },
    { a: 'Hitung rata-rata panjang antrean dengan mencatat queue.size() hanya saat agen datang, untuk kedatangan terjadwal tiap 1 menit.', g: 'Hasilnya berbeda dari <code>queue.statsSize.mean()</code>.', s: 'Anda merata-ratakan per kedatangan, bukan per satuan waktu. Keduanya hanya sama bila kedatangan benar-benar acak (Poisson).', x: 'Pakai statistik kontinu untuk besaran yang bertahan sepanjang waktu.' }
  ],
  q: [
    { q: 'Manajer berjanji "90% pelanggan selesai dalam 10 menit". Ukuran apa yang Anda laporkan?', b: 2, o: [
      ['Rata-rata waktu di sistem', 'Rata-rata 4 menit tidak menjawab apakah 90% pelanggan memenuhi batas.'],
      ['Waktu maksimum dalam satu run', 'Maksimum ditentukan satu pelanggan paling sial dan naik terus saat run diperpanjang.'],
      ['Persentase yang selesai dalam 10 menit', 'Benar. Ukuran harus langsung menguji janji tersebut.']] },
    { q: 'Grafik Anda kosong walau modelnya berjalan. Apa yang diperiksa lebih dulu?', b: 0, o: [
      ['Pengaturan pembaruan pada chart dan dataset', 'Benar. Do not update automatically membuat grafik diam.'],
      ['Ukuran memori maksimum experiment', 'Kekurangan memori memunculkan error Out of memory, bukan grafik kosong.'],
      ['Jumlah agen maksimum di edisi PLE', 'Batas itu menghentikan pembuatan agen, tidak mengosongkan grafik.']] },
    { q: 'Mana yang memakai statistik kontinu?', b: 1, o: [
      ['Waktu tunggu tiap pasien', 'Ini satu nilai per pasien, jadi discrete event.'],
      ['Jumlah truk yang parkir', 'Benar. Nilainya bertahan sampai ada truk datang atau pergi.'],
      ['Berat setiap paket masuk', 'Ini satu nilai per paket, jadi discrete event.']] }
  ],
  y: { j: 'Dashboard layanan', b: 'Buat satu layar untuk klinik Modul 2: antrean sekarang, percentile ke-90, utilization, dan slider jumlah dokter yang bekerja saat run berjalan.', c: ['Slider memanggil set_capacity()', 'Percentile dilaporkan, bukan hanya rata-rata', 'Ada alasan tertulis untuk memakai atau tidak memakai warm-up'] }
},
{
  id: 'm5', f: 1, j: 'Agent-based dan statechart', jam: '6 jam',
  t: 'Membangun pasar yang tumbuh dari keputusan 1.000 orang, bukan dari satu rumus.',
  k: [
    'Pada agent-based modeling Anda menulis perilaku individu, lalu mengamati pola yang muncul. Anda tidak pernah menulis "S-curve". Kurva itu hasil interaksi.',
    'Perilaku ditulis sebagai <b>statechart</b>. Trigger transitionnya: <b>Timeout</b>, <b>Rate</b>, <b>Condition</b>, <b>Message</b>, dan <b>Agent arrival</b>. Rate 0,01 per hari berarti waktu tunggunya eksponensial dengan rata-rata 100 hari.',
    'Transition <b>Condition</b> dalam model discrete event hanya diperiksa ketika ada perubahan yang diberitahukan. Bila Anda mengubah variable lewat kode, panggil <code>onChange()</code>.'
  ],
  code: '// Statechart Konsumen: Calon --> Pengguna\n// Transition iklan      : Rate 0.01 per day\n// Transition omongan    : Message, "Beli"\n//                       Guard: randomTrue(0.1)\n// Internal di Pengguna: Rate 2 per day\n//   Action: sendToRandom("Beli");',
  p: { q: 'Iklan membujuk 1% calon per hari. Tiap pengguna bicara ke 2 orang per hari, 10% berhasil. Kapan separuh dari 1.000 orang membeli?', b: 0, o: [
    ['Sekitar hari ke-15', 'Benar, rata-ratanya hari ke-14,7. Omongan mulut ke mulut mendominasi setelah pengguna cukup banyak.'],
    ['Sekitar hari ke-50', 'Anda mungkin menghitung 1% per hari secara linear. Tanpa omongan pun jawabannya hari ke-69.'],
    ['Sekitar hari ke-69', 'Ini jawaban bila hanya ada iklan. Pengaruh antar pengguna belum dihitung.']] },
  l: [
    'Model baru, time units: <b>days</b>. Seret <b>Agent</b> ke Main › Population of agents, tipe <code>Konsumen</code>, nama populasi <code>konsumen</code>, ukuran 1000.',
    'Buka Konsumen. Gambar <b>Statechart entry point</b>, state <code>Calon</code> dan <code>Pengguna</code>.',
    'Tambahkan dua transition dari Calon ke Pengguna dan satu transition internal di Pengguna sesuai kode di atas.',
    'Transition pesan: Triggered by <b>Message</b>, tipe String, Fire transition <b>if message equals</b> <code>"Beli"</code>.',
    'Di populasi konsumen, tambahkan Statistics bertipe Count: nama <code>jumlahPengguna</code>, kondisi <code>item.inState(Konsumen.Pengguna)</code>.',
    'Tampilkan <code>konsumen.jumlahPengguna()</code> di Time Plot dengan window 60 hari.',
    'Jalankan dua kali: dengan omongan, lalu dengan rate kontak 0.'
  ],
  c: { l: 'Hari ketika 500 orang sudah membeli', s: 'hari', lo: 12, hi: 18, ok: 'Cocok dengan acuan persamaan Bass, hari ke-14,7. Selisih beberapa hari antar run itu wajar.', kecil: 'Terlalu cepat. Cek guard randomTrue(0.1). Tanpa guard, setiap pesan pasti berhasil.', besar: 'Terlalu lambat. Bila mendekati 69, pesan tidak pernah memicu transition. Periksa ejaan "Beli" dan letak transition internal.' },
  r: [
    { a: 'Ganti transition iklan menjadi Condition <code>uang > 100</code> dan naikkan <code>uang</code> dari Event di Main.', g: 'Tidak ada yang pindah state walau uangnya sudah lebih dari 100.', s: 'Statechart tidak tahu uang berubah.', x: 'Panggil <code>k.onChange()</code> untuk tiap agen yang diubah, atau kirim pesan.' },
    { a: 'Letakkan action pengiriman pesan sebagai transition luar dari Pengguna ke Pengguna, lalu tambahkan Timeout keluar 30 hari.', g: 'Timeout tidak pernah terjadi.', s: 'Transition luar keluar lalu masuk lagi, sehingga jam timeout mulai dari nol setiap kali.', x: 'Pakai transition internal, yaitu yang digambar di dalam state.' }
  ],
  q: [
    { q: 'Masa berlaku garansi tepat 365 hari. Trigger transition mana yang benar?', b: 1, o: [
      ['Rate 1/365 per hari', 'Rate memberi durasi acak dengan rata-rata 365. Sebagian garansi habis di minggu pertama.'],
      ['Timeout 365 hari', 'Benar. Durasi pasti memakai Timeout.'],
      ['Condition time() == 365', 'Kesamaan bilangan pecahan rapuh, dan garansi dihitung sejak beli, bukan sejak awal run.']] },
    { q: 'Kapan agent-based lebih tepat daripada system dynamics?', b: 0, o: [
      ['Saat perbedaan antar individu memengaruhi hasil', 'Benar. Jaringan, lokasi, atau riwayat pribadi sulit diwakili oleh satu stok.'],
      ['Saat jumlah penduduknya sangat besar', 'Populasi besar dan seragam justru cocok untuk system dynamics yang jauh lebih ringan.'],
      ['Saat Anda ingin animasi yang menarik', 'Animasi bukan alasan memilih metode.']] },
    { q: 'Kode populasi.get(0) memunculkan IndexOutOfBoundsException. Artinya?', b: 2, o: [
      ['Indeks AnyLogic mulai dari 1', 'Indeksnya mulai dari 0 seperti Java.'],
      ['Memori experiment habis', 'Kehabisan memori memberi pesan Java heap space.'],
      ['Populasinya sedang kosong', 'Benar. Periksa size() sebelum mengambil elemen.']] }
  ],
  y: { j: 'Aplikasi baru di kampus', b: 'Tambahkan pengguna yang berhenti memakai aplikasi dan jaringan teman lewat Connections. Cari apakah lebih baik memberi promo ke orang acak atau ke orang dengan teman terbanyak.', c: ['Jaringan bisa diganti dari Random ke Scale-free', 'Perbandingan memakai minimal 20 replication', 'Ada penjelasan kenapa hasilnya berbeda'] }
},
{
  id: 'm6', f: 1, j: 'System dynamics', jam: '5 jam',
  t: 'Memodelkan sistem lewat Stock, Flow, dan feedback, lalu mencari titik ungkitnya.',
  k: [
    '<b>Stock</b> menumpuk, <b>Flow</b> mengubahnya, <b>Dynamic Variable</b> menghitung penghubungnya. Mesinnya menyelesaikan persamaan diferensial, jadi tidak ada individu dan tidak ada keacakan bawaan.',
    'Perilaku datang dari <b>loop feedback</b>. Reinforcing loop (R) membuat pertumbuhan, balancing loop (B) menahannya. Pada wabah, penularan adalah R dan habisnya orang rentan adalah B.',
    'Periksa satuan setiap persamaan. Flow harus selalu bersatuan stok per waktu. Satuan yang tidak cocok hampir selalu menandakan rumus yang salah.'
  ],
  code: 'Penularan = Terinfeksi * lajuKontak * peluangTular\n            * Rentan / totalPopulasi\nKesembuhan = Terinfeksi / lamaSakit\n\nd(Rentan)/dt     = -Penularan\nd(Terinfeksi)/dt = Penularan - Kesembuhan\nd(Sembuh)/dt     = Kesembuhan',
  p: { q: 'Kontak dipotong separuh. Puncak wabah turun dari 381 orang menjadi?', b: 2, o: [
    ['Sekitar 190, ikut separuh', 'Sistem ini tidak linear. Penularan bergantung pada hasil kali dua stok.'],
    ['Sekitar 300, turun sedikit', 'Efeknya jauh lebih kuat, karena pengurangan itu berlaku di setiap generasi penularan.'],
    ['Sekitar 130, turun dua pertiga', 'Benar, menjadi 132. Puncaknya juga mundur dari hari ke-44 ke hari ke-113.']] },
  l: [
    'Model baru, time units: days. Buka palette <b>System Dynamics</b>.',
    'Buat stock <code>Rentan</code> (999), <code>Terinfeksi</code> (1), <code>Sembuh</code> (0), lalu flow <code>Penularan</code> dan <code>Kesembuhan</code>.',
    'Buat parameter <code>lajuKontak = 5</code>, <code>peluangTular = 0.05</code>, <code>lamaSakit = 15</code>, <code>totalPopulasi = 1000</code>.',
    'Hubungkan dengan <b>Link</b>, lalu isi rumus flow sesuai kode di atas.',
    'Tampilkan ketiga stok di Time Plot dengan window 300 hari, stop time 300.',
    'Tambahkan slider untuk lajuKontak dan amati saat run berjalan.',
    'Cari lajuKontak yang membuat wabah tidak pernah tumbuh. Petunjuk: lajuKontak × peluangTular × lamaSakit.'
  ],
  c: { l: 'Puncak jumlah terinfeksi dengan lajuKontak 5', s: 'orang', lo: 370, hi: 392, ok: 'Cocok. Acuannya 381 orang di hari ke-44. Total yang pernah sakit 974.', kecil: 'Terlalu kecil. Periksa apakah lajuKontak masih 5 dan stop time cukup panjang.', besar: 'Terlalu besar. Kemungkinan pembagian dengan totalPopulasi terlewat, atau Kesembuhan belum terhubung ke stok Terinfeksi.' },
  r: [
    { a: 'Hapus <code>/ totalPopulasi</code> dari rumus Penularan.', g: 'Semua orang tertular hampir seketika. Rentan bisa turun di bawah nol.', s: 'Satuan flow menjadi orang² per hari, bukan orang per hari.', x: 'Rentan / totalPopulasi adalah peluang bertemu orang rentan. Kembalikan pembaginya.' },
    { a: 'Set fixed time step menjadi 5 hari dengan metode Euler.', g: 'Kurva patah-patah dan puncaknya bergeser.', s: 'Langkah integrasi terlalu kasar terhadap rate perubahan.', x: 'Kecilkan langkah sampai hasil tidak berubah lagi. Uji dengan membagi dua langkahnya.' }
  ],
  q: [
    { q: 'Wabah berhenti tumbuh saat lajuKontak di bawah berapa?', b: 1, o: [
      ['0, tidak boleh ada kontak', 'Tidak perlu nol. Cukup setiap orang sakit menulari kurang dari satu orang.'],
      ['Sekitar 1,33 per hari', 'Benar. 1,33 × 0,05 × 15 = 1.'],
      ['2,5, separuh dari awal', 'R0 = 2,5 × 0,05 × 15 = 1,9. Wabah tetap tumbuh, hanya lebih lambat.']] },
    { q: 'Mana yang merupakan stock?', b: 0, o: [
      ['Jumlah barang di gudang', 'Benar. Bila waktu dibekukan, barangnya masih bisa dihitung.'],
      ['Penjualan per hari', 'Ada "per hari", jadi ini flow.'],
      ['Rasio stok terhadap permintaan', 'Ini hasil hitungan, jadi dynamic variable.']] },
    { q: 'Harga naik, produksi naik, pasokan naik, harga turun. Loop ini jenis apa?', b: 1, o: [
      ['Penguat, karena banyak yang naik', 'Yang menentukan adalah akhir satu putaran. Harga awalnya naik, akhirnya ditekan turun.'],
      ['Penyeimbang, karena membalik awalnya', 'Benar. Bila ada jeda produksi, loop ini bisa berosilasi.'],
      ['Bukan loop, karena ada penurunan', 'Loop boleh berisi hubungan negatif.']] }
  ],
  y: { j: 'Stok gudang yang berayun', b: 'Modelkan gudang yang memesan berdasarkan selisih stok target, dengan pengiriman tertunda 10 hari. Naikkan permintaan 20% mendadak dan redam ayunannya.', c: ['Semua flow bersatuan barang per hari', 'Ayunan dijelaskan lewat loop dan delay', 'Satu perubahan aturan pesan terbukti meredam ayunan'] }
},
{
  id: 'm7', f: 1, j: 'Satu wabah, dua metode', jam: '6 jam',
  t: 'Membangun ulang wabah Modul 6 dengan agen, lalu memahami kapan kedua jawaban berbeda.',
  k: [
    'Persamaan SIR adalah rata-rata dari populasi besar yang tercampur sempurna. Model agen dengan asumsi yang sama akan mendekatinya, <b>kecuali</b> ketika jumlah yang sakit sedikit.',
    'Dengan satu orang sakit di awal, ada peluang ia sembuh sebelum menulari siapa pun. System dynamics tidak bisa menunjukkan itu, karena menghitung 0,3 orang sakit sebagai hal yang sah.',
    'Agen bisa diberi ruang dan jaringan: <code>sendToRandom()</code> untuk campuran sempurna, <code>sendToRandomConnected()</code> untuk tetangga jaringan. Struktur kontak sering lebih menentukan daripada angka parameternya.'
  ],
  code: '// Orang: Rentan --> Terinfeksi --> Sembuh\n// Rentan->Terinfeksi : Message "Tular"\n// Internal Terinfeksi: Rate lajuKontak\n//   if (randomTrue(peluangTular)) sendToRandom("Tular");\n// Terinfeksi->Sembuh : Rate 1/lamaSakit\n\n// Main, On startup\norang.random().receive("Tular");',
  p: { q: 'Model agen dimulai dengan 1 orang sakit, R0 = 3,75. Dari 100 run, berapa yang wabahnya padam sendiri di awal?', b: 1, o: [
    ['0, karena R0 jauh di atas 1', 'R0 hanya rata-rata. Orang pertama bisa sembuh cepat tanpa menulari siapa pun.'],
    ['Sekitar 27', 'Benar. Dengan masa sakit eksponensial, peluang padam adalah 1 ÷ 3,75.'],
    ['Sekitar 75', 'Terbalik. Sekitar 73 run justru menjadi wabah besar.']] },
  l: [
    'Salin parameter Modul 6. Buat populasi <code>orang</code> berisi 1000 dan statechart sesuai kode di atas.',
    'Tambahkan tiga statistik Count pada populasi untuk setiap state.',
    'Jalankan 20 run dengan Random seed. Catat berapa yang padam dan puncak masing-masing.',
    'Gambar kurva Modul 6 di grafik yang sama dengan menaruh stok dan flow di Main ini.',
    'Ganti transition Sembuh menjadi <b>Timeout</b> <code>lamaSakit</code>. Ulangi 20 run.',
    'Ganti ke <code>sendToRandomConnected</code> dengan jaringan <b>Distance-based</b>. Bandingkan kecepatan wabahnya.'
  ],
  c: { l: 'Rata-rata puncak dari run yang tidak padam', s: 'orang', lo: 365, hi: 420, ok: 'Cocok. Dari 1.000 run uji, rata-ratanya 392 dengan standard deviation 22.', kecil: 'Terlalu kecil. Mungkin run yang padam ikut dirata-ratakan. Pisahkan dua kelompok itu.', besar: 'Terlalu besar. Bila Anda sudah mengganti ke Timeout, ini wajar. Pada langkah Rate, cek rate sembuhnya.' },
  r: [
    { a: 'Rata-ratakan semua run, termasuk yang padam.', g: 'Kurva rata-rata terlihat rendah dan tidak mirip run mana pun.', s: 'Distribusinya punya dua puncak: padam atau meledak. Rata-rata jatuh di tengah, di tempat yang tidak pernah terjadi.', x: 'Laporkan peluang padam dan ukuran wabah bila terjadi secara terpisah.' },
    { a: 'Pakai <code>sendToRandomNeighbor()</code> di Continuous space.', g: 'Run berhenti dengan exception yang menyebut <i>MessageDeliveryType</i>.', s: 'Fungsi itu hanya berlaku di Discrete space.', x: 'Pakai fungsi yang didukung jenis space model Anda.' }
  ],
  q: [
    { q: 'Masa sakit diubah dari acak (Rate) ke tepat 15 hari (Timeout). Peluang padam di awal menjadi?', b: 0, o: [
      ['Turun, menjadi sekitar 3%', 'Benar. Tidak ada lagi orang yang sembuh di hari pertama.'],
      ['Sama, karena rata-ratanya tetap 15', 'Rata-rata sama, tetapi variasinya hilang. Padam awal terutama datang dari masa sakit yang sangat pendek.'],
      ['Naik, karena semua sembuh serentak', 'Yang penting adalah peluang menulari nol orang, dan peluang itu mengecil.']] },
    { q: 'Hasil ABM dan SD berbeda 3% saat 1.000 agen, dan makin dekat saat 100.000 agen. Kesimpulannya?', b: 2, o: [
      ['ABM-nya punya bug kecil', 'Bug tidak mengecil saat populasi membesar.'],
      ['SD salah untuk semua ukuran', 'SD adalah limit populasi besar, jadi makin tepat saat populasi naik.'],
      ['Keduanya konsisten, selisihnya efek jumlah', 'Benar. Pola mendekat ini adalah bukti verifikasi yang baik.']] },
    { q: 'Kontak dibatasi ke tetangga terdekat. Apa yang biasanya terjadi?', b: 1, o: [
      ['Wabah lebih cepat karena jaraknya dekat', 'Orang sakit cepat dikelilingi orang yang sudah tertular, jadi banyak kontak terbuang.'],
      ['Wabah lebih lambat dengan puncak lebih rendah', 'Benar. Penularan merambat sebagai gelombang, bukan serentak.'],
      ['Tidak berubah selama jumlah kontak sama', 'Jumlah kontak sama, tetapi siapa yang dikontak menentukan hasil.']] }
  ],
  y: { j: 'Strategi vaksin', b: 'Dengan 200 dosis, bandingkan vaksinasi acak dan vaksinasi orang dengan koneksi terbanyak pada jaringan Scale-free.', c: ['Peluang padam dan ukuran wabah dilaporkan terpisah', 'Minimal 50 replication per strategi', 'Kondisi campuran sempurna diverifikasi terhadap Modul 6'] }
},
{
  id: 'm8', f: 1, j: 'Model multi-metode', jam: '7 jam',
  t: 'Menghubungkan pasar agent-based dengan pabrik berbasis proses dalam satu model.',
  k: [
    'Kekuatan khas AnyLogic adalah menggabungkan metode. Pilih metode per bagian: perilaku orang dengan agen, aliran barang dengan proses, tren agregat dengan stok.',
    'Titik sambungnya ada empat: agen memanggil <code>source.inject(n)</code>, agen masuk ke alur lewat <code>Enter</code> dengan <code>enter.take(agent)</code>, blok proses mengirim pesan ke agen, atau stok dibaca sebagai parameter rate.',
    'Jaga arah informasi tetap jelas. Agen di populasi memakai <code>main.</code> untuk menjangkau Main. Bila dua bagian saling memengaruhi, tuliskan loop feedbacknya sebelum menulis kode.'
  ],
  code: '// Konsumen, Entry action state Pengguna\nPesanan p = new Pesanan();\np.pemesan = this;\nmain.enterPesanan.take(p);\n\n// Pabrik, On enter Sink\nagent.pemesan.receive("Terkirim");',
  p: { q: 'Pasar Modul 5 dijual lewat pabrik. Penjualan total 1.000 unit, kira-kira selesai dalam 30 hari. Kapasitas 35 unit per hari cukup?', b: 2, o: [
    ['Cukup, karena 1.000 ÷ 30 hanya 33', 'Rata-rata menyembunyikan puncak. Permintaan memuncak di sekitar 55 unit per hari.'],
    ['Tidak cukup, dan backlog tumbuh terus', 'Backlog memang muncul, tetapi habis setelah permintaan turun.'],
    ['Tidak cukup di puncak, lalu backlog terkejar', 'Benar. Pertanyaannya menjadi berapa lama pelanggan rela menunggu.']] },
  l: [
    'Mulai dari model Modul 5. Buat agent type <code>Pesanan</code> dengan parameter <code>pemesan</code> bertipe Konsumen.',
    'Di Main, bangun <code>Enter</code> (nama enterPesanan) → Queue → Delay → Sink. Set Agent type ke Pesanan dan centang Maximum capacity pada Queue, karena backlog bisa melewati 100.',
    'Delay: Capacity 1, Delay time <code>1.0/kapasitasHarian</code> days. Buat parameter <code>kapasitasHarian = 40</code>.',
    'Tambahkan state <code>Menunggu</code> di antara Calon dan Pengguna. Pindahkan kode pemesanan ke Menunggu.',
    'Transition Menunggu → Pengguna: Message "Terkirim". Hanya Pengguna yang menyebarkan omongan.',
    'Tampilkan backlog <code>queue.size()</code> dan kurva pengguna.',
    'Uji kapasitas 20, 40, 60, 80. Catat kapan separuh pasar terlayani.'
  ],
  c: { l: 'Backlog tertinggi pada kapasitas 40 bila semua pembeli langsung menyebarkan omongan', s: 'unit', lo: 75, hi: 170, ok: 'Masuk rentang wajar. Persamaan Bass memberi sekitar 107 unit. Dari 400 run uji dengan agen, 90% jatuh di antara 91 dan 151.', kecil: 'Terlalu kecil. Periksa apakah kode pemesanan ada di Entry action Pengguna, dan apakah transition bicara masih aktif. Permintaan harus sempat melewati 40 per hari.', besar: 'Terlalu besar. Cek kapasitas dan pembagian 1.0/kapasitasHarian. Menulis 1/40 dengan int menghasilkan 0.' },
  r: [
    { a: 'Tulis Delay time <code>1/kapasitasHarian</code> dengan kapasitasHarian bertipe int.', g: 'Backlog selalu nol. Pabrik tampak tak terbatas.', s: 'Pembagian int menghasilkan 0 hari.', x: 'Tulis <code>1.0/kapasitasHarian</code>.' },
    { a: 'Hapus baris <code>p.pemesan = this</code>.', g: '<i>NullPointerException</i> di Sink.', s: 'agent.pemesan masih null saat .receive() dipanggil.', x: 'Isi referensi saat pesanan dibuat. Pesan error menyebut blok yang pertama membacanya, bukan yang lupa mengisinya.' }
  ],
  q: [
    { q: 'Pelanggan menunggu lama sehingga tidak merekomendasikan produk. Loop apa yang muncul?', b: 0, o: [
      ['Penyeimbang: backlog menekan permintaan', 'Benar. Karena itu menguji kapasitas dengan permintaan tetap akan salah.'],
      ['Penguat: backlog menambah permintaan', 'Arahnya terbalik. Penundaan mengurangi rekomendasi.'],
      ['Tidak ada, pabrik dan pasar terpisah', 'Keduanya terhubung lewat pesan "Terkirim".']] },
    { q: 'Rantai pasok nasional: 5 pabrik, 200 truk, permintaan jutaan rumah tangga. Pembagian metode yang masuk akal?', b: 1, o: [
      ['Semua sebagai agen supaya rinci', 'Jutaan agen menghabiskan memori tanpa menambah jawaban, dan PLE membatasi agen dinamis 50.000.'],
      ['Permintaan SD, truk agen, pabrik proses', 'Benar. Setiap bagian memakai tingkat rincian yang diperlukan.'],
      ['Semua SD supaya cepat', 'Rute dan antrean 200 truk hilang dalam stok agregat.']] },
    { q: 'Agen di populasi Konsumen memanggil enterPesanan.take(p) dan gagal kompilasi. Kenapa?', b: 2, o: [
      ['Enter hanya menerima agen dari Source', 'Justru Enter dibuat untuk menerima agen yang dibuat di tempat lain.'],
      ['Nama blok harus huruf besar', 'Konvensinya huruf kecil, dan itu bukan penyebab gagal kompilasi.'],
      ['Blok itu milik Main, perlu main.', 'Benar. Tulis main.enterPesanan.take(p).']] }
  ],
  y: { j: 'Peluncuran produk', b: 'Pilih kapasitas pabrik dan anggaran iklan bersama-sama. Iklan mempercepat permintaan, backlog membuat orang batal setelah 7 hari.', c: ['Loop feedback digambar sebelum kode', 'Laba dihitung, bukan hanya penjualan', 'Ada titik di mana menambah iklan justru merugikan'] }
},
{
  id: 'm9', f: 2, j: 'Ruang, gerak, dan 3D', jam: '6 jam',
  t: 'Memindahkan barang di denah berskala dan menghitung jumlah alat angkut yang tepat.',
  k: [
    '<b>Space Markup</b> memberi arti pada gambar: Rectangular Node untuk area, Path untuk jalur, Attractor untuk posisi berdiri. Tanpa skala yang benar, semua waktu tempuh salah walau animasinya tampak bagus.',
    'Resource bertipe <b>Moving</b> punya lokasi rumah dan kecepatan. Untuk mengangkut: Seize dengan pengiriman resource ke agen dan <b>Attach seized resources</b>, lalu MoveTo, lalu Release.',
    'Material Handling Library menyediakan conveyor, transporter, dan crane. Di edisi PLE, library selain Process Modeling dibatasi 5 jam waktu model.'
  ],
  p: { q: 'Jarak 60 m, kecepatan 2 m/detik, muat 20 detik, bongkar 20 detik, forklift kembali kosong. Permintaan 90 palet per jam. Butuh berapa forklift?', b: 1, o: [
    ['2, karena sekali jalan hanya 50 detik', 'Perjalanan pulang kosong belum dihitung. Satu siklus penuh 100 detik.'],
    ['3, dengan utilization sekitar 83%', 'Benar. Satu forklift 36 palet per jam, dan 90 ÷ 36 = 2,5.'],
    ['5, supaya pasti aman', 'Utilizationnya hanya 50%. Uji dulu apakah antrean 3 forklift memang masalah.']] },
  l: [
    'Model baru, time units: seconds. Atur <b>Scale</b> di Main menjadi 10 pixel = 1 meter.',
    'Gambar dua Rectangular Node, <code>dermaga</code> dan <code>rak</code>, dihubungkan Path sepanjang 60 m.',
    'ResourcePool <code>forklift</code>: tipe Moving, speed 2 meters per second, home location dermaga, kapasitas 3.',
    'Alur: Source (90 per hour, lokasi dermaga) → Seize → Delay muat 20 → MoveTo rak → Delay bongkar 20 → Release → Sink.',
    'Seize: aktifkan Send seized resources ke agen dan Attach seized resources.',
    'Release: set Moving resources <b>Return to home location</b>.',
    'Beri bentuk 3D palet dan forklift, tambahkan <b>3D Window</b> dan Camera.',
    'Jalankan 5 jam model. Bandingkan 2, 3, dan 4 forklift.'
  ],
  c: { l: 'Utilization 3 forklift', s: '%', lo: 74, hi: 92, ok: 'Cocok dengan hitungan 83%.', kecil: 'Terlalu kecil. Mungkin forklift tidak kembali ke dermaga, atau jaraknya kurang dari 60 m. Klik path untuk melihat panjangnya.', besar: 'Terlalu besar. Periksa skala. Bila 1 meter digambar lebih panjang dari pengaturannya, jarak tempuh membengkak.' },
  r: [
    { a: 'Ubah Scale setelah denah selesai digambar.', g: 'Waktu tempuh berubah, tata letaknya tampak sama.', s: 'Jarak nyata dihitung dari pixel dibagi skala.', x: 'Tetapkan skala lebih dulu. Verifikasi satu perjalanan dengan stopwatch model.' },
    { a: 'Pindahkan node rak sehingga tidak lagi menyentuh path.', g: 'Agen bergerak lurus menembus dinding, atau muncul error bahwa rute tidak ditemukan.', s: 'Node dan path tidak lagi berada dalam satu network.', x: 'Seret ujung path ke tepi node sampai titiknya menandakan tersambung.' }
  ],
  q: [
    { q: 'Utilization 3 forklift 83%, tetapi palet kadang menunggu 6 menit. Langkah pertama?', b: 0, o: [
      ['Cek pola kedatangan truk', 'Benar. Truk membawa banyak palet sekaligus. Kedatangan bergerombol membuat antrean walau rata-ratanya cukup.'],
      ['Langsung beli forklift keempat', 'Mungkin jawabannya, tetapi menjadwalkan truk bisa jauh lebih murah.'],
      ['Naikkan kecepatan forklift di model', 'Mengubah parameter tanpa dasar fisik membuat model tidak lagi mewakili gudang.']] },
    { q: 'Error "Agent does not possess the resource it wants to attach or they are at different location". Penyebabnya?', b: 2, o: [
      ['Kapasitas pool terlalu kecil', 'Kapasitas kecil hanya membuat antrean.'],
      ['Path-nya satu arah', 'Itu memengaruhi rute, bukan pelekatan resource.'],
      ['Forklift belum sampai di posisi palet', 'Benar. Kirim resource ke agen dulu, baru attach.']] },
    { q: 'Kapan Anda memakai Material Handling Library, bukan ResourcePool Moving?', b: 1, o: [
      ['Setiap kali ada animasi 3D', '3D tersedia untuk kedua cara.'],
      ['Saat tabrakan dan kepadatan jalur penting', 'Benar. Transporter bisa mengelola jarak aman, prioritas jalur, dan zona.'],
      ['Saat alatnya lebih dari dua unit', 'Jumlah alat bukan pembeda. Interaksi antar alat yang menentukan.']] }
  ],
  y: { j: 'Gudang cross-dock', b: '4 pintu masuk, 6 pintu keluar, truk datang bergerombol. Tentukan jumlah forklift dan penempatan pintu.', c: ['Skala diverifikasi dengan satu perjalanan manual', 'Kedatangan truk bergerombol, bukan palet satuan', 'Animasi menunjukkan bottleneck tanpa penjelasan lisan'] }
},
{
  id: 'm10', f: 2, j: 'Data masuk, data keluar', jam: '5 jam',
  t: 'Menghidupkan model dari data nyata dan menghindari rata-rata yang menyesatkan.',
  k: [
    'AnyLogic punya <b>database bawaan</b>. Impor Excel lewat Database › Import database tables. Source bisa membaca kedatangan langsung dari tabel, dan parameter bisa diisi dari kolom.',
    'Untuk data mentah, ada tiga pilihan: pakai langsung (trace), pakai <b>Custom Distribution</b> dari sampel, atau cocokkan distribusi teoretis. Trace hanya mengulang masa lalu. Distribusi bisa menghasilkan hal yang belum pernah terjadi.',
    'Arrival rate jarang konstan. Pakai <b>Schedule</b> bertipe Rate. Meratakan jam sibuk adalah kesalahan pemodelan yang paling sering membuat antrean terlihat kecil.'
  ],
  code: '// Query bertipe, dicek saat kompilasi\ndouble lama = selectFrom(layanan)\n  .where(layanan.jenis.eq("Gigi"))\n  .firstResult(layanan.menit);\n\n// Simpan hasil run\nexecuteStatement(\n  "INSERT INTO hasil (skenario, tunggu) VALUES (?, ?)",\n  skenario, tmEnd.distribution.mean());',
  p: { q: 'Kedatangan 0,5 per menit di 4 jam pertama dan 1,5 di 4 jam berikutnya. Rata-ratanya 1, sama seperti Modul 1. Antreannya?', b: 2, o: [
    ['Sama, sekitar 3 menit tunggu', 'Rata-rata kedatangan sama, tetapi separuh hari sistem kelebihan beban dengan ρ = 1,2.'],
    ['Lebih kecil, karena pagi sepi', 'Kapasitas menganggur di pagi hari tidak bisa disimpan untuk siang.'],
    ['Jauh lebih besar, belasan menit atau lebih', 'Benar. Rata-ratanya sekitar 21 menit pada 1.000 run uji.']] },
  l: [
    'Buat Excel berisi kolom <code>jam_mulai</code>, <code>jam_selesai</code>, <code>rate</code> dan 100 contoh waktu layanan.',
    'Klik <b>Database</b> di Projects › Import database tables, pilih kedua sheet.',
    'Buat <b>Schedule</b> <code>jadwalDatang</code>, Type: Rate, satuan per minute, loaded from database.',
    'Source: Arrivals defined by <b>Rate schedule</b> = jadwalDatang.',
    'Buat <b>Custom Distribution</b> <code>distLayanan</code> dari kolom sampel. Delay time <code>distLayanan()</code>.',
    'Jalankan 480 menit, lalu simpan hasil ke tabel <code>hasil</code>.',
    'Ganti jadwal dengan rate konstan 1 dan bandingkan.'
  ],
  c: { l: 'Tunggu rata-rata dengan jadwal 0,5 lalu 1,5 (layanan rata-rata 0,8 eksponensial)', s: 'menit', lo: 5, hi: 40, ok: 'Masuk rentang wajar. Rata-rata dari 1.000 run uji sekitar 21 menit, kira-kira tujuh kali model berlaju konstan.', kecil: 'Terlalu kecil. Bila sekitar 3, Source masih memakai rate konstan. Periksa pula satuan di Schedule.', besar: 'Terlalu besar. Periksa apakah nilai jadwal terbaca per jam atau per menit.' },
  r: [
    { a: 'Isi jadwal dengan satuan per hour, padahal datanya per minute.', g: 'Hampir tidak ada yang datang. Tidak ada error.', s: 'Rate 1,5 per jam sah menurut AnyLogic.', x: 'Selalu bandingkan <code>sink.count()</code> dengan jumlah kedatangan yang diharapkan, di sini sekitar 480.' },
    { a: 'Pakai normal(2, 3) untuk waktu layanan karena "datanya kira-kira normal".', g: 'Muncul error waktu tunda negatif pada sebagian run.', s: 'Mean 3 dengan sigma 2 memberi sekitar 7% nilai negatif.', x: 'Pakai distribusi positif seperti lognormal, gamma, atau triangular, atau versi truncated.' }
  ],
  q: [
    { q: 'Anda punya 12 data waktu perbaikan mesin. Pilihan terbaik?', b: 1, o: [
      ['Custom Distribution dari 12 data', 'Model tidak akan pernah menghasilkan perbaikan lebih lama dari data terlama Anda.'],
      ['Triangular dari data dan wawancara teknisi', 'Benar. Data sedikit perlu ditambah pengetahuan ahli, lalu diuji sensitivitasnya.'],
      ['Konstan memakai rata-rata', 'Variasi perbaikan sering menjadi sumber utama antrean.']] },
    { q: 'Data waktu tunggu dari sistem lama ingin Anda jadikan masukan model. Masalahnya?', b: 0, o: [
      ['Waktu tunggu itu keluaran, bukan masukan', 'Benar. Pakai kedatangan dan waktu layanan sebagai masukan, simpan waktu tunggu untuk validasi.'],
      ['Datanya harus diubah ke Excel dulu', 'Format bukan masalah utamanya.'],
      ['Tidak ada masalah, justru lebih akurat', 'Model Anda hanya akan mengulang angka itu, apa pun skenarionya.']] },
    { q: 'Kedatangan pelanggan tidak acak di waktu tertentu karena ada kereta. Modelnya?', b: 2, o: [
      ['Rate konstan dengan nilai lebih tinggi', 'Rate menyebar kedatangan merata, gerombolannya hilang.'],
      ['Schedule Rate per jam', 'Lebih baik, tetapi gerombolan dalam hitungan menit masih hilang.'],
      ['Kedatangan kereta yang membawa banyak orang', 'Benar. Buat jadwal kereta, lalu inject sejumlah penumpang tiap kereta tiba.']] }
  ],
  y: { j: 'IGD dari data', b: 'Pakai set data publik kunjungan rumah sakit atau catatan sendiri. Bangun jadwal kedatangan per jam, distribusi layanan, dan tabel hasil otomatis.', c: ['Kesesuaian distribusi ditunjukkan dengan histogram bertumpuk', 'Jumlah agen selesai cocok dengan data', 'Hasil setiap skenario tersimpan di database'] }
},
{
  id: 'm11', f: 2, j: 'Eksperimen dan optimasi', jam: '7 jam',
  t: 'Membuat kesimpulan yang tahan terhadap keacakan, lalu mencari keputusan terbaik.',
  k: [
    'Satu run adalah satu sampel. Jalankan banyak <b>replication</b> dan laporkan confidence interval. Lebarnya mengecil sebanding 1 ÷ √n, jadi presisi dua kali lipat butuh empat kali run.',
    'Saat membandingkan dua skenario, pakai <b>seed yang sama</b> per replication lalu hitung selisih berpasangan. Keacakan yang sama saling menghapus, sehingga perbedaan kecil lebih mudah terlihat.',
    'Pilih experiment sesuai pertanyaan. <b>Parameter Variation</b> untuk memetakan, <b>Monte Carlo</b> untuk distribusi, <b>Sensitivity</b> untuk mencari parameter penting, <b>Calibration</b> untuk mencocokkan data, <b>Optimization</b> untuk mencari keputusan. PLE membatasi OptQuest di 500 iterasi dan 7 parameter.'
  ],
  code: '// Parameter Variation, After simulation run\nhasil.add(root.tmEnd.distribution.mean());\n\n// After iteration: setengah lebar interval 95%\ntraceln(getCurrentIteration() + "  " + hasil.mean()\n  + " +/- " + hasil.meanConfidence());\nhasil.reset();',
  p: { q: 'Interval 95% Anda 3,0 ± 0,9 dari 10 replication. Anda butuh ± 0,45. Berapa replication?', b: 2, o: [
    ['20, dua kali lipat', 'Dua kali run hanya mempersempit interval sekitar 30%.'],
    ['30, angka yang umum dipakai', 'Tidak ada angka ajaib. Jumlahnya bergantung pada variasi dan presisi yang Anda butuhkan.'],
    ['40, empat kali lipat', 'Benar. Uji kami memberi ± 0,92 untuk 10 dan ± 0,45 untuk 40 replication.']] },
  l: [
    'Bangun loket: 20 pelanggan per jam, layanan <code>exponential(6)</code> hours, parameter <code>nKasir</code>. Time units: hours.',
    'Tambahkan function <code>biaya()</code> di Main: <code>50*nKasir + 40*queue.statsSize.mean()</code> dalam ribu rupiah per jam.',
    'Buat experiment <b>Parameter Variation</b>. nKasir dari 4 sampai 8, step 1.',
    'Aktifkan <b>Use replications</b>, tetap 40. Stop time 1.000 jam.',
    'Kumpulkan biaya di objek statistik milik experiment, tampilkan rata-rata dan intervalnya.',
    'Buat experiment <b>Optimization</b>: minimize <code>root.biaya()</code>, nKasir discrete 4–8, dengan replication.',
    'Bandingkan jawaban keduanya, lalu naikkan ongkos tunggu dan lihat kapan jawabannya berpindah.'
  ],
  c: { l: 'Jumlah kasir termurah', s: 'kasir', lo: 5, hi: 5, ok: 'Benar. Biayanya sekitar 276 ribu per jam, dibanding 332 untuk 4 kasir dan 307 untuk 6.', kecil: 'Dengan 4 kasir, utilization 83% dan antrean rata-rata 3,3 orang. Ongkos tunggunya melebihi gaji kasir kelima.', besar: 'Kasir tambahan menghemat ongkos tunggu lebih kecil dari gajinya. Periksa satuan biaya dan statsSize.' },
  r: [
    { a: 'Jalankan Optimization dengan 1 replication dan stop time 8 jam.', g: 'Jawaban optimal berubah setiap kali dijalankan.', s: 'Optimizer memilih skenario yang paling beruntung, bukan yang terbaik.', x: 'Pakai replication, lalu uji ulang 3 kandidat teratas dengan run baru.' },
    { a: 'Bandingkan 4 dan 5 kasir memakai Fixed seed yang sama untuk semua 40 replication.', g: 'Semua replication identik dan intervalnya nol.', s: 'Seed tetap mengulang run yang sama 40 kali.', x: 'Beri tiap replication seed berbeda, tetapi sama antar skenario, misalnya dari nomor replication.' }
  ],
  q: [
    { q: 'Skenario A 12,1 ± 1,5 dan B 11,0 ± 1,4, run terpisah. Kesimpulannya?', b: 1, o: [
      ['B lebih baik karena rata-ratanya lebih rendah', 'Intervalnya banyak tumpang tindih. Selisih 1,1 bisa jadi kebetulan.'],
      ['Belum terbukti, uji selisih berpasangan', 'Benar. Pakai seed yang sama atau tambah replication.'],
      ['Keduanya terbukti sama', 'Tidak menemukan beda bukan bukti bahwa keduanya sama.']] },
    { q: 'Hasil optimasi jatuh tepat di batas atas rentang parameter. Apa langkahnya?', b: 0, o: [
      ['Lebarkan rentangnya dan ulangi', 'Benar. Optimum yang menempel di batas sering berarti jawaban sebenarnya di luar rentang.'],
      ['Terima, itu jawaban terbaik', 'Itu hanya terbaik di dalam rentang yang Anda pilih sendiri.'],
      ['Kurangi jumlah replication', 'Itu menambah derau tanpa mengubah batas.']] },
    { q: 'Anda mengalibrasi 6 parameter ke 5 titik data dan cocok sempurna. Artinya?', b: 2, o: [
      ['Model sudah tervalidasi', 'Kecocokan sempurna dengan parameter lebih banyak dari data tidak membuktikan apa pun.'],
      ['Data Anda berkualitas tinggi', 'Kecocokan tidak menilai mutu data.'],
      ['Modelnya overfit, uji di data lain', 'Benar. Sisihkan sebagian data untuk validasi, seperti di machine learning.']] }
  ],
  y: { j: 'Rekomendasi staf', b: 'Untuk klinik Modul 10, temukan jadwal staf per shift dengan biaya terendah, dengan syarat 90% pasien selesai dalam 60 menit.', c: ['Syarat layanan dipasang sebagai requirement', 'Tiga kandidat teratas diuji ulang dengan run baru', 'Laporan memuat interval, bukan hanya rata-rata'] }
},
{
  id: 'm12', f: 2, j: 'Bukti, kecepatan, dan integrasi', jam: '7 jam',
  t: 'Membuktikan model benar, membuatnya cepat, dan menyambungkannya ke Python dan machine learning.',
  k: [
    '<b>Verifikasi</b> bertanya apakah model dibangun sesuai rancangan. <b>Validasi</b> bertanya apakah rancangannya mewakili dunia nyata. Model bisa lolos yang pertama dan gagal di yang kedua.',
    'Urutan verifikasi: uji satu agen dengan waktu konstan, uji nilai ekstrem, cocokkan dengan teori pada versi sederhana, lalu jejaki lewat <code>traceln()</code>. Debugger dengan breakpoint tidak ada di PLE, jadi jejak log adalah alat utama Anda.',
    'Integrasi: <b>Pypeline</b> memanggil Python dari model, <b>ONNX Helper</b> menjalankan model machine learning terlatih, dan <b>Reinforcement Learning experiment</b> melatih kebijakan. Snapshot dan ekspor aplikasi mandiri tidak tersedia di PLE.'
  ],
  code: '// Pemeriksaan yang dijalankan setiap akhir run\nint masuk = source.count();\nint keluar = sink.count();\nint diDalam = queue.size() + delay.size();\nif (masuk != keluar + diDalam)\n  error("Agen hilang: " + (masuk - keluar - diDalam));',
  p: { q: 'Rata-rata model cocok dengan data historis, selisih 1%. Boleh langsung dipakai untuk menguji tata letak baru?', b: 1, o: [
    ['Boleh, 1% itu sangat akurat', 'Cocok di satu kondisi tidak menjamin benar di kondisi lain. Dua kesalahan bisa saling menutupi.'],
    ['Belum, uji juga perilaku saat kondisinya berubah', 'Benar. Validasi di beberapa kondisi, dan cek apakah arah perubahannya masuk akal.'],
    ['Tidak boleh, selisihnya harus nol', 'Data nyata sendiri acak. Selisih nol justru menandakan overfit.']] },
  l: [
    'Ambil model klinik Modul 10. Tempel pemeriksaan jumlah agen di On destroy milik Main.',
    'Uji konstan: satu pasien, semua waktu tetap. Hitung dengan tangan, hasil harus sama persis.',
    'Uji ekstrem: nol dokter, seratus dokter, kedatangan nol. Tulis dugaan sebelum menjalankan.',
    'Sembunyikan satu bug: minta teman, atau tutor AI, mengubah satu pengaturan. Temukan dalam 20 menit.',
    'Ukur kecepatan: catat durasi run, matikan grafik dan dataset yang tidak dipakai, ukur lagi.',
    'Unggah ke <b>AnyLogic Cloud</b> dan jalankan variasi parameter dari sana.',
    'Pilih satu integrasi: kirim keadaan antrean ke Python lewat Pypeline, atau latih kebijakan dengan experiment RL.'
  ],
  c: { l: 'Selisih agen masuk dan (keluar + di dalam)', s: 'agen', lo: 0, hi: 0, ok: 'Benar. Tidak ada agen yang hilang.', kecil: 'Agen keluar lebih banyak dari yang masuk. Ada blok lain yang menciptakan agen, misalnya Split, Unbatch, atau Enter.', besar: 'Ada agen di blok yang belum dihitung. Tambahkan setiap Service, MoveTo, Wait, dan Batch ke jumlah di dalam.' },
  r: [
    { a: 'Simpan setiap agen yang selesai ke sebuah ArrayList di Main dan jalankan satu tahun.', g: 'Model makin lambat, lalu <i>Out of memory: Java heap space</i>.', s: 'Agen yang masih direferensikan tidak bisa dibersihkan dari memori.', x: 'Simpan angka yang diperlukan saja, lalu lepaskan agennya. Menaikkan Maximum available memory hanya menunda masalah.' },
    { a: 'Panggil Python lewat Pypeline untuk setiap agen.', g: 'Run yang tadinya 5 detik menjadi beberapa menit.', s: 'Tiap panggilan punya ongkos komunikasi antar proses.', x: 'Gabungkan banyak agen dalam satu panggilan, atau ekspor modelnya ke ONNX.' }
  ],
  q: [
    { q: 'Model berjalan tanpa error dan animasinya meyakinkan. Apa yang sudah terbukti?', b: 2, o: [
      ['Modelnya terverifikasi', 'Kesalahan logika dan satuan tidak memunculkan error.'],
      ['Modelnya tervalidasi', 'Validasi butuh pembandingan dengan data nyata.'],
      ['Hanya bahwa kodenya bisa dijalankan', 'Benar. Ini syarat paling awal.']] },
    { q: 'Pakar lapangan berkata hasil model Anda aneh. Sikap terbaik?', b: 0, o: [
      ['Telusuri bersama sampai penyebabnya ditemukan', 'Benar. Bisa model yang salah, bisa juga intuisinya. Keduanya berharga.'],
      ['Percaya model karena berbasis data', 'Pakar sering tahu aturan yang tidak pernah tercatat di data.'],
      ['Ubah parameter sampai pakar setuju', 'Itu membuat model menggemakan pendapat, bukan menguji.']] },
    { q: 'Anda melatih agen RL untuk mengatur kasir. Pembanding yang paling jujur?', b: 1, o: [
      ['Kebijakan acak', 'Mengalahkan pilihan acak terlalu mudah dan tidak berarti apa-apa bagi manajer.'],
      ['Aturan sederhana yang sudah disetel baik', 'Benar. Misalnya "buka kasir bila antrean lebih dari 5". RL sering kalah dari aturan seperti ini.'],
      ['Versi RL sebelumnya', 'Itu hanya menunjukkan kemajuan pelatihan, bukan nilai praktisnya.']] }
  ],
  y: { j: 'Audit model sendiri', b: 'Ambil proyek terlama Anda dari kursus ini. Tulis laporan verifikasi dan validasi, lalu perbaiki minimal tiga masalah yang ditemukan.', c: ['Setiap uji punya dugaan sebelum dijalankan', 'Asumsi ditulis berurutan dari yang paling berisiko', 'Run setidaknya dua kali lebih cepat dari versi awal'] }
}];

const PLE = ['10 agent type per model', '5 jam waktu model, kecuali untuk Process Modeling Library', '50.000 agen yang dibuat dinamis', '200 populasi dan blok per agent type', '200 variabel system dynamics per agent type', 'OptQuest: 500 iterasi, 7 parameter', 'Tanpa debugger, snapshot, custom experiment, dan ekspor aplikasi mandiri', 'Lisensi hanya untuk belajar pribadi dan kelas'];
