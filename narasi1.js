// Penjelasan "untuk apa" dan "kenapa". tuj: tujuan; ukur: [apa, artinya]; k: alasan tiap langkah (urut); al: sebab hasilnya begitu.
const NAR = {
m1: {
  lat: {
    tuj: ['Bayangkan Anda memegang satu loket. Orang datang sesuka hati, sebagian urusannya cepat, sebagian lama. Pertanyaannya sederhana: berapa orang yang biasanya mengantre?', 'Kita sengaja mulai dari kasus sekecil ini karena jawabannya sudah diketahui secara matematis. Kalau model Anda cocok dengan teori di sini, Anda punya alasan untuk mempercayai cara Anda membangun model ketika kasusnya sudah terlalu rumit untuk dihitung.'],
    ukur: [['Rata-rata panjang antrean', 'Berapa orang yang menunggu pada saat sembarang. Ini mewakili kepadatan yang dirasakan pelanggan.'], ['Perbedaan antar run', 'Seberapa jauh hasil bergeser padahal pengaturannya sama. Ini mengajarkan kenapa satu run belum cukup.']],
    k: ['Satuan waktu dipilih menit karena kejadian di loket berlangsung dalam hitungan menit. Kalau Anda memilih jam, 0,8 menit harus ditulis 0,0133 dan salah ketik jadi sulit terlihat.',
      'Urutannya meniru perjalanan pelanggan: datang, menunggu, dilayani, pergi. Queue dipisahkan dari Delay karena menunggu dan dilayani adalah dua hal berbeda. Yang satu pemborosan, yang satu pekerjaan, dan kita hanya ingin mengukur yang pertama.',
      'Kita memberi rate, bukan jadwal, karena pelanggan tidak janjian satu sama lain. Dengan rate 1 per menit, kadang dua orang datang dalam 10 detik dan kadang tidak ada siapa pun selama 3 menit. Ketidakteraturan inilah yang nanti melahirkan antrean.',
      'Batas 100 adalah nilai bawaan, bukan sifat loket Anda. Kalau dibiarkan, model bisa berhenti karena aturan yang tidak pernah Anda maksudkan.',
      'Di sinilah lama layanan ditentukan. Capacity 1 berarti hanya satu orang dilayani pada satu waktu, jadi ada satu pelayan.',
      '480 menit adalah satu hari kerja 8 jam. Random seed membuat setiap run menjadi hari yang berbeda. Dengan seed tetap, Anda akan mengulang hari yang sama persis berkali-kali.',
      'Lima run memberi lima hari yang berbeda. Perhatikan sebarannya, bukan hanya rata-ratanya. Hari yang ramai dan hari yang lengang berasal dari loket yang sama.'],
    al: ['Pelayan sanggup melayani 1,25 orang per menit dan yang datang hanya 1. Lalu kenapa tetap ada antrean? Karena kapasitas yang menganggur tidak bisa ditabung. Saat sepi, pelayan diam. Saat tiga orang datang bersamaan, waktu diam tadi tidak bisa dipakai untuk membantu mereka.', 'Teorinya memberi 0,8² ÷ (1 − 0,8) = 3,2 orang. Hasil satu hari Anda bisa jauh dari angka itu, karena satu rombongan yang kebetulan datang pagi-pagi dapat meninggalkan antrean sampai siang.']
  },
  pr: {
    tuj: ['Setiap sore, gerbang parkir kampus menjadi sumber keluhan. Usulan yang paling mudah diucapkan adalah "tambah saja satu gerbang". Tetapi gerbang butuh palang, mesin, dan petugas. Sebelum uang keluar, pengelola perlu tahu berapa menit yang benar-benar dihemat.', 'Itulah tujuan proyek ini: mengubah keluhan menjadi angka, lalu membandingkan dua pilihan di dunia tiruan sebelum memilih di dunia nyata.'],
    ukur: [['Waktu tunggu rata-rata', 'Lama kendaraan berhenti sebelum diproses. Kita memilih ini, bukan panjang antrean, karena pengemudi merasakan menit, bukan jumlah mobil di depannya.'], ['Selisih 1 dan 2 gerbang', 'Manfaat dari investasi. Angka inilah yang dibandingkan dengan biaya gerbang kedua.']],
    k: ['Hitungan tangan memberi Anda patokan. Kalau nanti model menunjukkan utilization 0,3 atau antrean yang tidak pernah habis, Anda langsung tahu ada yang salah pasang. Tanpa patokan, angka apa pun akan terlihat masuk akal.',
      'Jumlah gerbang adalah hal yang ingin kita ubah-ubah, jadi ia dijadikan parameter. Mengganti skenario cukup mengubah satu angka di satu tempat.',
      'Pengukur diletakkan tepat sebelum dan sesudah antre. Kalau TimeMeasureEnd ditaruh setelah gerbang, waktu proses 1,1 menit ikut terhitung dan Anda melaporkan hal yang berbeda dari yang ditanyakan.',
      'Data lapangan Anda berupa jarak antar kendaraan, bukan jumlah kendaraan per menit. Karena itu dipilih Interarrival time, supaya angkanya bisa disalin apa adanya dari catatan.',
      'Anda hanya tahu tiga hal tentang proses di gerbang: paling cepat, paling lama, dan paling sering. Distribusi triangular memang dibuat untuk keadaan seperti itu. Menghubungkan Capacity ke parameter membuat gerbang bertambah tanpa mengubah alur.',
      'Satu pengukur mencatat waktu mulai, satu lagi mencatat waktu selesai. Keduanya perlu dipasangkan supaya AnyLogic tahu catatan mana yang harus dikurangkan. Histogramnya memperlihatkan distribusi, jadi kendaraan yang sial tidak tersembunyi di balik rata-rata.',
      'Semua hal lain dibuat sama dan hanya jumlah gerbang yang berubah. Dengan begitu, perbedaan hasil bisa dikaitkan ke gerbang, bukan ke hal lain.'],
    al: ['Satu gerbang bekerja 73% dari waktunya. Kedengarannya longgar, tetapi kendaraan datang acak dan lama prosesnya bervariasi, sehingga gerombolan kecil terus terbentuk. Rumus antrean memberi 1,6 menit untuk jangka panjang. Hasil Anda sedikit lebih kecil, sekitar 1,5, karena setiap run dimulai dari jalur kosong.', 'Dengan dua gerbang, utilization turun menjadi 37%. Kendaraan baru harus menunggu hanya bila kedua gerbang kebetulan sibuk bersamaan, dan itu jarang. Karena itu tunggunya tidak turun separuh, melainkan hampir habis.', 'Kesimpulannya bukan "dua gerbang lebih baik", karena itu sudah pasti. Kesimpulannya: gerbang kedua membeli sekitar 1,4 menit per kendaraan. Layak atau tidak bergantung pada harga gerbang itu.']
  }
},
m2: {
  lat: {
    tuj: ['Di bank biasanya ada satu antrean untuk semua teller. Di supermarket, setiap kasir punya antrean sendiri. Jumlah pekerjanya bisa sama, tetapi pengalaman menunggunya berbeda. Latihan ini mencari tahu seberapa berbeda.', 'Di sepanjang jalan, Anda berkenalan dengan ResourcePool, yaitu cara AnyLogic mewakili orang atau alat yang jumlahnya terbatas.'],
    ukur: [['Waktu tunggu rata-rata tiap model', 'Pembanding utama antara antrean terpisah dan antrean bersama.'], ['Utilization tiap kasir', 'Bukti bahwa perbandingannya adil. Kalau semuanya sekitar 0,8, tidak ada kasir yang diberi beban lebih ringan.']],
    k: ['Pool A dan B masing-masing berisi satu kasir yang tidak bisa saling membantu. Pool C berisi dua kasir yang bisa mengambil siapa saja. Perbedaan inilah satu-satunya hal yang kita uji.',
      'Ketiga alur ditaruh dalam satu model supaya berjalan di waktu yang sama dan bisa dibandingkan langsung di satu layar.',
      'Dua alur berlaju 0,8 sama ramainya dengan satu alur berlaju 1,6. Kalau alur C dibiarkan 0,8, ia akan menang hanya karena pelanggannya lebih sedikit.',
      'Service sudah mencakup mengambil kasir, melayani, lalu melepasnya. Di sini tidak ada langkah lain di antaranya, jadi memakai tiga blok terpisah hanya menambah kerumitan.',
      'Run dibuat sangat panjang supaya kebetulan saling meniadakan. Tujuan kita membandingkan dengan teori, dan teori berbicara tentang jangka panjang.'],
    al: ['Pada antrean terpisah, sering terjadi pemandangan yang menjengkelkan: kasir A menganggur sementara tiga orang menunggu di kasir B. Kapasitasnya ada, tetapi di tempat yang salah.', 'Antrean bersama menghapus kemungkinan itu. Selama masih ada yang menunggu, tidak ada kasir yang diam. Karena itu tunggunya turun dari 4,0 menjadi 1,8 menit, tanpa menambah orang dan tanpa ada yang bekerja lebih cepat.']
  },
  pr: {
    tuj: ['Direktur klinik punya uang untuk satu pegawai baru. Bagian pendaftaran merasa paling kewalahan karena antreannya terlihat semua orang. Apoteker juga mengeluh. Siapa yang harus didengar?', 'Tujuan proyek ini adalah menemukan <b>bottleneck</b>, yaitu bagian yang menentukan kecepatan seluruh klinik. Menambah orang di tempat lain mungkin menyenangkan bagian itu, tetapi pasien tidak pulang lebih cepat.'],
    ukur: [['Waktu total di klinik', 'Dari datang sampai pulang. Ini yang dirasakan pasien, dan menilai semua bagian dengan satu ukuran yang sama.'], ['Utilization tiap petugas', 'Petunjuk tempat bottleneck. Yang paling mendekati 1 adalah tersangka utama.']],
    k: ['Perhatikan bahwa beban dokter dihitung dari 8 pasien, bukan 10, karena 20% tidak ke dokter. Dugaan ini akan diuji oleh model. Kalau keduanya sepakat, keyakinan Anda bertambah.',
      'Setiap jenis pekerja dibuat sebagai pool sendiri karena mereka tidak bisa saling menggantikan. Apoteker yang menganggur tidak bisa memeriksa pasien.',
      'Alurnya mengikuti jejak kaki pasien. TimeMeasureStart ditaruh paling depan dan TimeMeasureEnd paling belakang supaya seluruh kunjungan tercakup.',
      'Kita tahu persentasenya tetapi tidak tahu siapa orangnya. SelectOutput dengan probabilitas cocok untuk itu. Jalur false tetap melewati apotek karena semua pasien pulang membawa obat.',
      'Waktu layanan berasal dari pengamatan: tercepat, terlama, tersering. Maximum queue capacity dicentang karena klinik tidak mengusir pasien yang ke-101.',
      'Grafik ini menjawab "siapa yang paling sibuk" sekali lihat. Bandingkan dengan hitungan tangan Anda di langkah pertama.',
      'Seed yang sama berarti pasien yang sama datang di waktu yang sama pada setiap percobaan. Kalau tidak, Anda bisa mengira tambahan apoteker membantu, padahal hari itu hanya kebetulan sepi.'],
    al: ['Dokter bekerja 89% dari waktunya, jadi hampir tidak punya cadangan saat pasien datang bersamaan. Rata-rata pasien menunggu dokter 14 menit. Dengan dokter ketiga, tunggu itu tinggal sekitar 1 menit, dan waktu total turun dari 32 menjadi 22,5 menit.', 'Yang menarik adalah tambahan petugas pendaftaran. Pendaftarannya memang lebih cepat, tetapi pasien hanya tiba lebih awal di antrean dokter. Tunggu di depan dokter malah naik dari 14 menjadi 15 menit. Antreannya tidak hilang, hanya pindah.', 'Hal serupa terjadi setelah dokter ditambah: pasien mengalir lebih deras ke apotek, sehingga antrean apotek naik sedikit. Setiap kali satu bottleneck dibuka, yang berikutnya mulai terlihat.']
  }
},
m3: {
  lat: {
    tuj: ['Sampai sekarang semua pelanggan Anda kembar identik. Di dunia nyata tidak begitu. Ada pasien yang harus segera ditolong dan ada yang bisa menunggu.', 'Latihan ini memberi setiap pasien identitas, lalu memakai identitas itu untuk mengubah urutan layanan. Di sinilah Java mulai diperlukan, dalam takaran kecil.'],
    ukur: [['Tunggu pasien darurat', 'Apakah prioritas benar-benar melindungi mereka?'], ['Tunggu pasien biasa', 'Harga yang dibayar orang lain. Tanpa angka ini, kebijakan prioritas selalu tampak gratis.']],
    k: ['Tipe Agent bawaan tidak punya tempat untuk menyimpan "darurat atau tidak". Tipe Pasien adalah formulir kosong yang nanti diisi untuk setiap orang.',
      'darurat bertipe boolean karena jawabannya hanya ya atau tidak. tMasuk bertipe double karena waktu model berupa bilangan pecahan. Menyimpannya sebagai int akan membuang detiknya.',
      'On at exit berjalan tepat saat pasien lahir dan melangkah keluar dari Source. Itu saat paling awal untuk mengisi formulirnya, sebelum blok lain sempat membacanya.',
      'Baris <code>agent.darurat ? 1 : 0</code> menerjemahkan ya/tidak menjadi angka, sebab antrean mengurutkan berdasarkan angka. Agent type harus diganti ke Pasien supaya Queue tahu bahwa field darurat memang ada.',
      'Waktu tunggu dihitung dengan mengurangkan jam sekarang dengan jam masuk. Dua kelompok dicatat di dua wadah berbeda. Kalau dicampur, rata-ratanya menyembunyikan siapa yang diuntungkan.',
      'FIFO menjadi pembanding. Tanpa menjalankannya, Anda tidak tahu apakah 0,76 menit itu perbaikan atau memang sudah begitu sejak awal.'],
    al: ['Pasien darurat turun dari 3,2 ke 0,76 menit. Tidak sampai nol, karena dokter tetap menyelesaikan pasien yang sedang diperiksa.', 'Pasien biasa naik ke 3,8 menit. Sekarang hitung rata-rata semuanya: 20% × 0,76 + 80% × 3,81 = 3,2. Persis sama dengan FIFO. Prioritas tidak menambah kecepatan dokter, jadi total waktu menunggu tidak berkurang. Ia hanya memindahkan beban dari satu kelompok ke kelompok lain.']
  },
  pr: {
    tuj: ['Dapur ini punya satu koki, dan pada jam ramai pesanan terus menumpuk. Menambah koki mahal. Pemiliknya bertanya: kalau kokinya tetap satu, apakah mengubah <b>urutan</b> memasak bisa mengurangi pesanan yang terlambat?', 'Proyek ini menguji tiga aturan yang semuanya terdengar masuk akal, lalu membiarkan data yang memutuskan.'],
    ukur: [['Persentase terlambat', 'Yang membuat pelanggan kecewa dan meminta uang kembali. Ini ukuran utama.'], ['Tunggu rata-rata sebelum dimasak', 'Menunjukkan apakah dapur secara keseluruhan lebih lancar.']],
    k: ['Setiap pesanan perlu membawa ceritanya sendiri: seberapa besar, kapan masuk, kapan ditunggu. Aturan apa pun hanya bisa sepintar data yang dibawa pesanan.',
      'Queue dan Delay dipisah supaya kita bisa mengatur urutan di antrean tanpa menyentuh cara memasak.',
      'Waktu masak dihitung sekali di sini dan disimpan, bukan diacak lagi saat memasak. Aturan "tercepat dulu" harus tahu lama masaknya sebelum pesanan dipilih.',
      'Satu function menampung ketiga aturan, dan parameter aturan memilih salah satunya. Tanda minus diperlukan karena Queue mendahulukan angka terbesar, sedangkan kita ingin tenggat terdekat dan masakan tersingkat, yaitu angka terkecil.',
      'Queue memanggil <code>prioritas(agent)</code> untuk setiap pesanan yang masuk. Delay memakai waktu yang sudah tersimpan, jadi pesanan 5 item memang dimasak lebih lama.',
      'Terlambat dinilai saat pesanan selesai, bukan saat mulai dimasak, karena pelanggan menunggu makanannya jadi. Tunggu dihitung dengan membuang waktu masak supaya yang tersisa murni waktu diam.',
      'Angka 100.0 ditulis dengan koma desimal supaya pembagiannya tidak dipotong menjadi nol. Run panjang diperlukan karena perbedaan FIFO dan tenggat terdekat sangat tipis.'],
    al: ['Bayangkan satu pesanan 5 item berada di depan lima pesanan kecil. Dengan FIFO, lima orang menunggu satu orang. Dengan "tercepat dulu", satu orang menunggu lima orang yang urusannya singkat. Jumlah pekerjaan koki sama, tetapi lebih banyak orang yang selesai lebih awal. Itulah sebabnya tunggu rata-rata turun dari 22 ke 17 menit.', 'Lalu kenapa tenggat terdekat tidak menolong? Karena dapur ini sibuk 87% dari waktunya. Saat antrean panjang, pesanan yang tenggatnya paling dekat sering sudah hampir pasti terlambat. Koki menghabiskan waktu menyelamatkan yang tidak terselamatkan, dan pesanan berikutnya ikut terlambat.', 'Tunggu rata-rata FIFO dan tenggat juga sama, sekitar 22 menit. Kedua aturan itu tidak melihat lama masak, jadi dapurnya tidak menjadi lebih lancar. Yang berubah hanya siapa yang menunggu.']
  }
},
m4: {
  lat: {
    tuj: ['Manajer berkata, "Rata-rata pelanggan kita hanya 4 menit di sini." Kalimat itu benar, tetapi tidak menjawab keluhan orang yang menunggu 15 menit.', 'Latihan ini mengajarkan cara mengukur janji layanan: bukan berapa rata-ratanya, melainkan berapa persen orang yang melewati batas.'],
    ukur: [['Persentase di atas 10 menit', 'Seberapa sering janji dilanggar.'], ['Distribusi waktu di sistem', 'Bentuk histogram memperlihatkan beberapa nilai sangat besar yang tidak tampak di rata-rata.']],
    k: ['Pengukur kali ini mengapit antrean dan layanan sekaligus, karena pelanggan menghitung waktunya sejak datang sampai pergi.',
      'Histogram dipakai karena satu angka tidak bisa menggambarkan distribusi. Lihat ekornya di sebelah kanan: di sanalah keluhan berasal.',
      'Kita memeriksa di Sink karena baru di sana kunjungannya selesai. Setiap yang lewat 10 menit menambah satu ke penghitung.',
      'Dua garis di grafik menceritakan hal berbeda. queue.size() bergejolak dari menit ke menit, sedangkan rata-ratanya perlahan mendatar. Saat garis rata-rata mulai datar, Anda tahu run-nya sudah cukup panjang.',
      'Jumlah yang terlambat dibagi semua yang selesai. Run dibuat 20.000 menit karena kejadian yang jarang butuh banyak pengamatan agar persentasenya stabil.'],
    al: ['Waktu di sistem untuk loket seperti ini mengikuti distribusi eksponensial dengan rata-rata 4 menit. Peluang melewati 10 menit adalah e^(−10/4), yaitu 8,2%.', 'Artinya satu dari dua belas pelanggan mengalami hari yang buruk, walaupun rata-ratanya tampak bagus. Mereka biasanya datang berdekatan, saat antrean sedang panjang, sehingga keluhannya pun datang bergerombol.']
  },
  pr: {
    tuj: ['Model yang benar tetapi hanya bisa dibaca pembuatnya jarang mengubah keputusan. Direktur klinik tidak akan membuka Console. Ia ingin melihat satu layar, menggeser satu tuas, dan memahami akibatnya.', 'Proyek ini mengubah model klinik Anda menjadi alat bicara.'],
    ukur: [['Persentase selesai di bawah 60 menit', 'Janji klinik kepada pasien, ditaruh paling besar di layar.'], ['Pasien menunggu per bagian', 'Menunjukkan di mana kepadatan terjadi saat ini.'], ['Utilization tiap petugas', 'Menjelaskan kenapa kepadatan itu terjadi.']],
    k: ['Untuk tahu apakah seorang pasien selesai dalam 60 menit, kita perlu tahu kapan ia datang. Karena itu jam masuk dititipkan pada pasiennya sendiri.',
      'Penghitung ini hanya bertambah untuk pasien yang tepat waktu. Total pasien sudah dihitung sendiri oleh blok pulang, jadi tidak perlu dibuat lagi.',
      'Slider mengubah kapasitas saat model berjalan. Penulisan <code>(int)</code> diperlukan karena slider memberi bilangan pecahan, sedangkan jumlah dokter harus bulat.',
      'Tiga garis dalam satu grafik membuat perbandingan langsung terlihat. Garis yang terus naik adalah bagian yang kalah cepat.',
      'Pemeriksaan <code>count() == 0</code> ada karena di awal run belum ada pasien yang pulang, dan membagi dengan nol akan menghentikan model.',
      'Urutannya mengikuti cara orang membaca: hasil dulu, penyebab kemudian, tuas terakhir.'],
    al: ['Saat dokter ketiga masuk, klinik sanggup memeriksa 13,5 pasien per jam, sedangkan yang datang ke dokter hanya 8. Kelebihannya 5,5 pasien per jam. Kalau saat itu ada 5 orang menunggu, butuh hampir satu jam sampai antrean habis. Itu sebabnya garisnya turun landai, bukan jatuh.', 'Persentase di bawah 60 menit bergerak lebih lambat lagi, karena ia menghitung semua pasien sejak pagi. Pasien yang sudah terlanjur terlambat tidak bisa dihapus dari catatan.', 'Kita tidak membuang warm-up. Klinik sungguhan memang buka dalam keadaan kosong, jadi pagi yang lengang adalah bagian dari kenyataan yang ingin diukur.']
  }
},
m5: {
  lat: {
    tuj: ['Kenapa sebuah produk bisa sepi berminggu-minggu lalu tiba-tiba dipakai semua orang? Tidak ada yang memerintahkannya. Setiap orang hanya melihat iklan atau mendengar cerita temannya.', 'Latihan ini membangun pasar dari bawah. Anda hanya menulis kebiasaan satu orang, menyalinnya seribu kali, lalu melihat pola apa yang muncul.'],
    ukur: [['Jumlah pengguna dari hari ke hari', 'Bentuk kurvanya menceritakan fase sepi, meledak, lalu jenuh.'], ['Hari ketika separuh orang sudah membeli', 'Satu angka untuk membandingkan kecepatan dengan dan tanpa omongan.']],
    k: ['Population berarti banyak agen dengan perilaku yang sama tetapi nasib berbeda. Seribu cukup besar untuk memperlihatkan pola dan cukup kecil untuk berjalan cepat.',
      'Seseorang hanya bisa belum membeli atau sudah membeli, tidak keduanya. State menjamin hal itu, sedangkan dua variable boolean bisa saling bertentangan.',
      'Rate dipakai karena kita tidak tahu kapan iklan akan mengena pada seseorang, hanya tahu peluangnya sekitar 1% per hari.',
      'Pesan "Beli" datang dari orang lain. Guard menyaringnya: dari sepuluh ajakan, rata-rata hanya satu yang berhasil. Tanpa guard, setiap obrolan pasti berakhir dengan pembelian.',
      'Transition ini berada di dalam state supaya orangnya tetap menjadi Pengguna sambil terus bercerita. Kalau digambar keluar lalu masuk lagi, ia akan memulai state dari awal setiap kali bicara.',
      'AnyLogic menghitung untuk Anda setiap kali angkanya diminta. Kata <code>item</code> mewakili tiap orang yang sedang diperiksa.',
      'Run kedua mematikan omongan. Selisih kedua kurva adalah sumbangan dari cerita mulut ke mulut.'],
    al: ['Di awal hampir tidak ada yang bisa bercerita, jadi pertumbuhan mengandalkan iklan dan terasa lambat. Setiap pembeli baru menambah satu pencerita, sehingga pertumbuhannya mempercepat dirinya sendiri. Sekitar hari ke-15 separuh orang sudah membeli.', 'Setelah itu kurvanya melandai, padahal penceritanya makin banyak. Sebabnya, mereka makin sering bercerita kepada orang yang sudah punya. Tanpa omongan, titik separuh itu baru tercapai sekitar hari ke-69.']
  },
  pr: {
    tuj: ['Pengelola aplikasi kampus bingung. Bulan pertama luar biasa, bulan ketiga sepi. Mereka menduga ada pesaing atau fitur yang rusak.', 'Proyek ini memeriksa penjelasan yang lebih sederhana: mungkin penurunan itu sudah tertanam sejak awal, karena orang yang bisa diajak terbatas dan setiap hari selalu ada yang berhenti.'],
    ukur: [['Puncak pengguna dan harinya', 'Kapan masa keemasan berakhir, supaya tidak dikira pertumbuhan akan terus berlanjut.'], ['Pengguna di hari ke-100', 'Apa yang tersisa setelah keramaian lewat.']],
    k: ['Asumsi dijadikan parameter supaya mudah diperdebatkan. Orang bisa berkata "menurut saya yang berhenti 3%", lalu Anda ganti satu angka dan melihat akibatnya.',
      'Berhenti dibuat sebagai state sendiri, bukan kembali ke Calon, karena orang yang bosan berbeda dari orang yang belum pernah mencoba.',
      'Mengetik 0.01 langsung di transition memang jalan, tetapi enam bulan lagi tidak ada yang ingat artinya. Nama <code>lajuIklan</code> menjelaskan dirinya sendiri.',
      'Dengan menghitung yang berhenti, Anda bisa memeriksa bahwa Calon + Pengguna + Berhenti selalu 1.000. Kalau tidak, ada orang yang hilang.',
      'Seratus hari cukup untuk melihat naik dan turunnya. Kalau berhenti di hari ke-30, Anda akan melaporkan kesuksesan.',
      'Timeout dipakai karena kita mengandaikan jeda yang pasti: setelah 30 hari, orang itu bisa diajak lagi.'],
    al: ['Puncak terjadi ketika yang masuk sama banyak dengan yang keluar. Di hari ke-28 ada sekitar 700 pengguna, dan 2% dari mereka, yaitu 14 orang, berhenti setiap hari. Pada saat yang sama calon yang tersisa tinggal sekitar 90 orang, dan mereka hanya menghasilkan 14 pengguna baru per hari.', 'Setelah hari itu, sumber orang baru mengering sementara yang berhenti jalan terus. Pengguna menyusut 2% per hari, atau berkurang separuh kira-kira tiap 35 hari, sampai tersisa sekitar 190 di hari ke-100. Tidak perlu pesaing untuk menjelaskannya.', 'Saat orang yang berhenti bisa kembali, sumbernya terisi lagi. Jumlah yang masuk dan keluar akhirnya seimbang, sehingga kurvanya mendatar dan tidak terus turun.']
  }
},
m6: {
  lat: {
    tuj: ['Kali ini Anda tidak mengikuti orang satu per satu. Yang dihitung hanya tiga jumlah: orang yang rentan, yang sakit, dan yang sembuh.', 'Latihan ini menunjukkan bahwa pertanyaan besar seperti "kapan wabah memuncak?" sering bisa dijawab tanpa tahu siapa sakit di mana.'],
    ukur: [['Puncak yang terinfeksi', 'Menentukan berapa ranjang rumah sakit yang dibutuhkan pada hari terburuk.'], ['Hari puncak', 'Berapa lama waktu untuk bersiap.']],
    k: ['Stok menyimpan keadaan. Rentan dimulai dari 999 dan Terinfeksi dari 1, karena tanpa satu orang sakit pun tidak akan ada penularan sama sekali.',
      'Aliran memindahkan orang antar ember. Karena menempel di kedua stok, setiap orang yang keluar dari Rentan otomatis masuk ke Terinfeksi, sehingga jumlahnya selalu 1.000.',
      'Setiap angka diberi nama dan tempat sendiri supaya bisa digeser saat model berjalan.',
      'Link adalah pernyataan sebab-akibat. AnyLogic mewajibkannya agar diagram Anda tidak pernah berbeda dari rumusnya.',
      'Baca rumusnya seperti kalimat: orang sakit, dikali jumlah orang yang mereka temui, dikali peluang menular, dikali peluang bahwa yang ditemui itu masih rentan. Bagian terakhir itulah Rentan ÷ totalPopulasi.',
      '200 hari cukup untuk melihat wabah datang dan pergi.'],
    al: ['Setiap orang sakit mula-mula menulari 5 × 0,05 × 15 = 3,75 orang, jadi jumlahnya naik cepat. Tetapi setiap penularan juga mengurangi orang yang bisa ditulari berikutnya.', 'Puncak tercapai saat orang rentan tinggal sekitar 267, yaitu 1.000 ÷ 3,75. Di titik itu, satu orang sakit rata-rata hanya menulari satu orang lagi sebelum sembuh. Setelahnya wabah menyusut, walaupun masih ada ratusan orang yang belum pernah sakit.']
  },
  pr: {
    tuj: ['Permintaan hanya naik sekali, 20%, lalu tenang. Tetapi stok gudang naik turun selama berminggu-minggu. Manajer menyalahkan pasar, pemasok menyalahkan manajer.', 'Proyek ini membuktikan bahwa ayunan itu dibuat oleh aturan pemesanan sendiri. Tujuannya menemukan perubahan aturan yang meredamnya tanpa menambah gudang atau truk.'],
    ukur: [['Titik terendah stok', 'Risiko kehabisan barang.'], ['Lonjakan di atas target', 'Uang yang mengendap dalam barang berlebih.'], ['Hari saat stok kembali tenang', 'Berapa lama gangguan kecil terus terasa.']],
    k: ['DiJalan dibuat sebagai stok tersendiri karena barang yang sudah dipesan tetapi belum tiba memang ada di suatu tempat. Melupakan stok ini adalah inti masalahnya. Awan di kedua ujung menandakan batas model: kita tidak membahas dari mana pemasok mendapat barang.',
      'Tiga angka ini adalah kebijakan dan keadaan yang bisa diubah: seberapa banyak yang diinginkan, seberapa lama kiriman, dan seberapa agresif kekurangan ditutup.',
      'Kita memberi satu kejutan sederhana lalu membiarkan sistem bereaksi. Kalau permintaannya ikut naik turun, Anda tidak tahu ayunan itu berasal dari pasar atau dari gudang.',
      'Aturan manajer berbunyi: pesan sebanyak yang terjual, ditambah kekurangan yang ingin ditutup dalam 5 hari. Terdengar masuk akal, dan justru itu yang membuatnya berbahaya.',
      'Amati jaraknya: pesanan bereaksi seketika, tetapi barang baru tiba rata-rata 10 hari kemudian.',
      'Rumus baru menambahkan satu pertanyaan: berapa barang yang seharusnya ada di jalan, dan berapa yang benar-benar ada? Selisihnya ikut dipertimbangkan.'],
    al: ['Bayangkan mandi dengan keran yang airnya terlambat panas. Anda memutar terus karena belum terasa, lalu tiba-tiba kepanasan. Manajer melakukan hal yang sama. Stok masih kurang, jadi ia memesan lagi, padahal pesanan sebelumnya sudah di jalan. Ketika semuanya tiba, gudang melewati target dan ia mengerem terlalu keras.', 'Setelah barang di jalan dihitung, ia berhenti memesan dua kali untuk kekurangan yang sama. Stok turun hanya sampai 950, tidak pernah melewati target, dan tenang lebih cepat.', 'Harganya ada di awal. Dengan permintaan 120 per hari dan kiriman 10 hari, seharusnya ada 1.200 barang di jalan, padahal baru 1.000. Aturan baru segera menutup selisih itu, sehingga pesanan hari pertama melonjak ke 160.']
  }
}
};
