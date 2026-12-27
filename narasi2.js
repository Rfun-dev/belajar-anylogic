Object.assign(NAR, {
m7: {
  lat: {
    tuj: ['Model system dynamics memberi satu jawaban pasti: wabah selalu terjadi dan selalu memuncak pada hari yang sama. Kenyataannya tidak selalu begitu. Kadang satu orang sakit pulang, beristirahat, dan tidak terjadi apa-apa.', 'Latihan ini membangun wabah yang sama dengan agen untuk melihat apa yang disembunyikan oleh rata-rata.'],
    ukur: [['Berapa run yang padam', 'Peluang selamat tanpa berbuat apa-apa. System dynamics tidak bisa menghitungnya.'], ['Puncak pada run yang mewabah', 'Untuk dibandingkan dengan 381 orang, yaitu hasil system dynamics untuk kasus yang sama.']],
    k: ['Jumlahnya disamakan dengan Modul 6 supaya perbedaan hasil berasal dari metodenya, bukan dari ukuran populasinya.',
      'Penularan dipicu pesan karena butuh orang lain. Kesembuhan dipicu Rate karena terjadi pada diri sendiri. Angka <code>1.0/15</code> berarti rata-rata sakit 15 hari.',
      'Orang sakit bertemu 5 orang per hari dan tiap pertemuan berpeluang 5% menular. Kalau yang ditemui sudah sembuh atau sudah sakit, pesannya tidak berpengaruh. Itulah pengganti Rentan ÷ totalPopulasi di Modul 6.',
      'On startup berjalan sekali setelah semua orang dibuat. Kalau dilakukan lebih awal, populasinya belum ada dan tidak ada yang bisa ditulari.',
      'Satu run di sini nyaris tidak berarti. Anda sedang mengukur peluang, dan peluang hanya terlihat dari pengulangan.'],
    al: ['Semua bergantung pada orang pertama. Ia bisa sembuh di hari kedua sebelum menulari siapa pun, dan ceritanya selesai. Untuk angka-angka ini peluangnya 1 ÷ 3,75, sekitar 27%.', 'Kalau wabah berhasil lolos dari hari-hari awal, jumlah orang sakit sudah cukup banyak sehingga keberuntungan satu orang tidak lagi menentukan. Karena itu puncaknya mirip dengan hasil system dynamics untuk kasus yang sama, yaitu 381 orang. Rata-ratanya sedikit lebih tinggi, 392, karena puncak setiap run mengambil hari terburuknya sendiri.']
  },
  pr: {
    tuj: ['Vaksin hanya cukup untuk seperlima warga. Membaginya secara acak terasa adil. Tetapi tujuan vaksinasi adalah menghentikan penularan, dan setiap orang tidak berperan sama dalam menyebarkannya.', 'Proyek ini menguji apakah <b>siapa</b> yang divaksin lebih penting daripada <b>berapa</b>.'],
    ukur: [['Persentase run yang padam', 'Peluang wabah tidak pernah terjadi. Ini tujuan utama program vaksin.'], ['Korban bila tetap mewabah', 'Seberapa buruk keadaannya jika pencegahan gagal. Dicatat terpisah karena mencampurnya menghasilkan angka yang tidak pernah terjadi.']],
    k: ['Pada jaringan scale-free, kebanyakan orang punya sedikit kenalan dan segelintir punya sangat banyak, mirip pedagang pasar atau guru. Tanpa perbedaan ini, pertanyaannya tidak menarik karena semua orang sama.',
      'Satu kata berubah, tetapi artinya besar. Dulu siapa saja bisa bertemu siapa saja. Sekarang penyakit hanya berjalan lewat perkenalan.',
      'Kebal dipisahkan dari Sembuh supaya penerima vaksin tidak ikut terhitung sebagai korban.',
      'Baca kodenya sebagai antrean pembagian vaksin. Kumpulkan semua orang, acak urutannya, dan bila strateginya 2 urutkan dari yang kenalannya terbanyak. Dua ratus orang terdepan mendapat vaksin. Orang sakit pertama selalu dipilih dari luar 200 itu supaya ketiga strategi mulai dari keadaan yang setara.',
      'Orang yang sudah sembuh pasti pernah sakit. Saat wabah selesai tidak ada lagi yang sedang sakit, jadi jumlah yang sembuh sama dengan jumlah korban.',
      'Lima puluh run diperlukan karena yang diukur adalah peluang. Dengan 5 run, satu kebetulan saja menggeser hasil 20%.'],
    al: ['Tanpa vaksin pun 48% wabah padam, lebih banyak daripada 27% di latihan. Kebanyakan orang hanya punya dua atau tiga kenalan, jadi orang sakit cepat bertemu orang yang sama berulang kali dan penularannya terbuang.', 'Vaksin acak sebagian besar jatuh ke orang yang kenalannya sedikit. Mereka memang terlindungi, tetapi jalur utama penyebaran tetap terbuka.', 'Mengutamakan orang berkenalan terbanyak seperti menutup jembatan di sebuah kota sungai. Begitu 200 simpul terbesar kebal, jaringannya pecah menjadi kelompok-kelompok kecil yang tidak saling terhubung. Penyakit masih bisa muncul, tetapi tidak punya jalan keluar.']
  }
},
m8: {
  lat: {
    tuj: ['Pada banyak model pasar, pembeli dianggap langsung mendapat barangnya. Kenyataannya, barang harus dibuat, dan pabrik punya batas.', 'Latihan ini menyambungkan dua dunia dalam satu model: orang yang mengambil keputusan, dan pabrik yang mengerjakan pesanan satu per satu.'],
    ukur: [['Backlog', 'Jumlah pesanan yang belum dibuat. Ini jarak antara keinginan pasar dan kemampuan pabrik.']],
    k: ['Pesanan perlu mengingat siapa pemesannya supaya pabrik bisa mengabari orang yang tepat. Variable <code>pemesan</code> menyimpan rujukan ke orang itu, seperti nama di label paket.',
      'Enter dipakai, bukan Source, karena pesanan lahir dari keputusan konsumen. Source akan membuatnya sendiri tanpa ada yang memesan.',
      'Kapasitas 40 per hari berarti satu unit selesai tiap 1/40 hari. Dengan 1.0, Java menghitung 0,025. Dengan 1, hasilnya 0 dan pabrik Anda menjadi secepat kilat.',
      'Entry action berjalan sekali, tepat saat orang itu menjadi pengguna. Kata <code>this</code> berarti "orang ini", dan <code>main.</code> diperlukan karena pabrik berada di Main, bukan di dalam diri konsumen.',
      'Backlog digambar terhadap waktu karena yang menarik adalah kapan ia muncul dan kapan ia habis.'],
    al: ['Total 1.000 unit dalam sekitar 30 hari berarti rata-rata 33 per hari, di bawah kapasitas 40. Tetapi pembelian tidak datang merata. Di tengah masa peluncuran, permintaan mencapai sekitar 55 per hari.', 'Selama permintaan di atas 40, selisihnya menumpuk sampai sekitar 107 pesanan. Setelah pasar mulai jenuh, pabrik yang tetap bekerja 40 per hari pelan-pelan mengejar sampai habis.']
  },
  pr: {
    tuj: ['Tim pemasaran dan tim produksi sama-sama pintar, tetapi masing-masing hanya melihat separuh sistem. Pemasaran melihat iklan menghasilkan pembeli. Produksi melihat pembeli yang menunggu akan pergi.', 'Proyek ini menaruh keduanya di satu model untuk mencari jawaban yang tidak bisa ditemukan salah satu tim sendirian: berapa iklan yang <b>terlalu banyak</b>?'],
    ukur: [['Unit terjual', 'Pembeli yang benar-benar menerima barang.'], ['Pembeli batal', 'Permintaan yang sudah dibayar lewat iklan, lalu hilang.']],
    k: ['Menggambar loop lebih dulu memaksa Anda menebak arah hasilnya. Kalau modelnya nanti berlawanan dengan gambar, salah satunya keliru, dan mencari tahu yang mana adalah pelajaran terbaiknya.',
      'Menunggu punya dua pintu keluar yang berlomba. Mana yang lebih dulu terjadi, itulah nasib pembelinya. Timeout dipilih karena batas sabarnya pasti 7 hari.',
      'Pesanannya disimpan di variable <code>pesananku</code> supaya orang ini masih bisa menunjuk pesanannya kalau nanti ingin membatalkan.',
      'Tanpa langkah ini pabrik akan tetap membuat barang untuk orang yang sudah pergi. Kapasitas yang langka terbuang, dan hasilnya terlihat lebih buruk dari seharusnya.',
      'Pembeli yang sudah batal tidak lagi berada di state Menunggu, jadi pesan ini diabaikan. Statechart melindungi Anda dari keadaan yang mustahil.',
      'Hanya rate iklan yang diubah. Kapasitas, kesabaran, dan kebiasaan orang dibiarkan sama, sehingga penurunan penjualan bisa ditimpakan ke iklannya.'],
    al: ['Dengan iklan 8%, sekitar 80 orang memesan pada hari pertama, padahal pabrik hanya membuat 20. Dalam 7 hari pabrik paling banyak menyelesaikan 140 pesanan, jadi siapa pun yang mengantre lebih jauh dari itu pasti menyerah.', 'Iklan 0,5% mendatangkan orang lebih pelan. Sebagian besar terlayani sebelum habis kesabarannya, lalu ikut bercerita dan membawa pembeli berikutnya. Hasil akhirnya 749 unit, dibanding 416 dengan iklan enam belas kali lebih besar. Pabrik sebenarnya membuat lebih banyak, sekitar 880 unit. Selisihnya adalah barang yang sedang dibuat ketika pembelinya membatalkan pesanan.', 'Orang yang batal rugi dua kali: penjualannya hilang, dan ceritanya tidak pernah tersebar. Inilah balancing loop yang Anda gambar di langkah pertama.']
  }
},
m9: {
  lat: {
    tuj: ['Selama ini perpindahan dianggap terjadi seketika. Di gudang, justru berpindah itulah pekerjaannya.', 'Latihan ini memberi jarak, kecepatan, dan alat angkut kepada model Anda, lalu memeriksa apakah tiga forklift cukup.'],
    ukur: [['Utilization forklift', 'Berapa bagian waktu armada benar-benar bekerja, termasuk perjalanan pulang tanpa muatan.']],
    k: ['Komputer hanya mengenal pixel. Skala adalah kamus yang menerjemahkannya menjadi meter. Kalau kamus ini salah, animasinya tetap indah dan semua angkanya tetap salah.',
      'Node memberi tahu di mana sesuatu bisa berada, path memberi tahu lewat mana ia bergerak. Keduanya harus bersentuhan supaya dianggap satu jaringan jalan.',
      'Tipe Moving dipilih karena forklift harus berjalan sendiri ke palet, berbeda dari kasir yang diam di tempat. Home location menentukan ke mana ia pulang.',
      'Dua centang di Seize meniru kejadian nyata: forklift dipanggil ke palet, lalu palet ditempelkan padanya. Tanpa Attach, palet akan berjalan sendiri dan forklift tertinggal.',
      'Return to home location membuat perjalanan pulang ikut terhitung. Kalau dihapus, forklift seakan-akan muncul kembali di dermaga dan armada Anda tampak lebih kuat dari kenyataan.',
      'Lima jam adalah batas waktu model PLE untuk library selain Process Modeling, dan sudah memuat sekitar 450 palet.'],
    al: ['Satu siklus terdiri dari muat 20 detik, jalan 30 detik, bongkar 20 detik, dan pulang 30 detik. Totalnya 100 detik, jadi satu forklift sanggup 36 palet per jam. Untuk 90 palet diperlukan 2,5 forklift. Tiga unit bekerja 2,5 ÷ 3 = 83% dari waktunya.', 'Perhatikan bahwa 30 dari 100 detik itu dipakai pulang dengan garpu kosong. Kalau dalam perjalanan pulang forklift bisa membawa sesuatu, kapasitas gudang bertambah tanpa membeli apa pun.']
  },
  pr: {
    tuj: ['Hitungan kepala gudang benar, dan keluhan sopir truk juga benar. Bagaimana keduanya bisa benar sekaligus?', 'Proyek ini mencari bagian yang hilang dari hitungan itu, yaitu <b>cara</b> barang datang. Tujuannya menunjukkan bahwa kapasitas yang cukup menurut rata-rata bisa tetap terasa kurang.'],
    ukur: [['Rata-rata palet menunggu', 'Lama palet diam di dermaga. Ini mewakili waktu truk tertahan.'], ['Selisih kedatangan satuan dan truk', 'Bagian tunggu yang murni disebabkan oleh kedatangan bergerombol.']],
    k: ['Mulailah dengan menghormati hitungan orang lain. Kalau Anda bisa mengulang angkanya, perbedaan yang muncul nanti pasti berasal dari hal yang tidak ia hitung.',
      'Denahnya sederhana karena pertanyaannya bukan soal rute. Menambah lorong dan tikungan hanya memperbanyak tempat untuk salah.',
      'Alur yang sudah terbukti di latihan dipakai ulang. Yang berubah hanya lokasi dan jaraknya.',
      'Ini percobaan kontrol. Jumlah paletnya sama dengan truk, tetapi datang satu per satu, persis seperti yang dibayangkan saat orang membagi rata-rata.',
      'Rate 4 truk × 20 palet tetap 80 palet per jam. Satu-satunya yang berubah adalah gerombolannya. Inilah inti percobaannya.',
      'Dalam 5 jam hanya datang sekitar 20 truk. Satu truk yang kebetulan berdekatan dengan truk lain bisa mengubah rata-rata, jadi ulangi beberapa kali.'],
    al: ['Saat truk tiba, 20 palet muncul sekaligus dan hanya ada 3 forklift. Tiga palet langsung diangkut, tiga berikutnya menunggu 1,5 menit, dan seterusnya sampai yang terakhir menunggu 9 menit. Truk yang datang sendirian pun sudah memberi tunggu rata-rata 4,3 menit.', 'Sisanya datang dari truk yang bertumpuk. Kedatangannya acak, rata-rata tiap 15 menit, sedangkan membongkar satu truk butuh sekitar 10 menit. Kalau dua truk tiba berdekatan, muatan truk kedua harus menunggu yang pertama habis. Digabung, rata-ratanya menjadi sekitar 12 menit.', 'Lima forklift masih menyisakan 4 menit karena membeli alat tidak menghapus gerombolan. Dua puluh palet dibagi lima forklift tetap butuh empat putaran.']
  }
},
m10: {
  lat: {
    tuj: ['Loket ini menerima rata-rata satu orang per menit. Tetapi paginya sepi dan siangnya ramai.', 'Latihan ini menguji kebiasaan yang sangat umum: merata-ratakan data satu hari lalu memasukkannya ke model. Sekaligus Anda belajar memindahkan data dari Excel ke AnyLogic.'],
    ukur: [['Tunggu rata-rata sehari', 'Dibandingkan dengan sekitar 3 menit pada rate konstan. Selisihnya adalah besar kesalahan akibat meratakan data.']],
    k: ['Data dipisah dari model supaya orang lain bisa memperbaruinya tanpa membuka AnyLogic.',
      'Centang Update data membuat model membaca ulang Excel sebelum setiap run. Tanpa itu, Anda bisa mengubah file dan heran kenapa hasilnya tetap sama.',
      'Schedule adalah kalender: pada jam sekian, nilainya sekian. Tipe Rate berarti nilainya dibaca sebagai arrival rate, bukan jumlah orang yang pasti datang.',
      'Kedatangannya tetap acak di dalam setiap interval. Yang diatur jadwal hanya seberapa rapat.',
      'Perhatikan kapan antreannya mulai tumbuh. Tidak ada yang salah dengan pelayannya pada jam itu; yang berubah hanya arus orangnya.'],
    al: ['Pelayan sanggup 1,25 orang per menit. Di paruh kedua datang 1,5, jadi setiap menit tersisa 0,25 orang. Setelah 240 menit, sekitar 60 orang menumpuk.', 'Tiga perempat pelanggan justru datang di paruh yang sibuk itu, sehingga merekalah yang mendominasi rata-rata. Waktu luang di pagi hari tidak menolong siapa pun, karena layanan tidak bisa dibuat lebih dulu lalu disimpan.']
  },
  pr: {
    tuj: ['IGD ini tidak kekurangan dokter. Sebanyak 72 jam dokter per hari cukup untuk 120 pasien. Tetapi setiap sore ruang tunggunya penuh, sementara pukul tiga pagi dokternya menganggur.', 'Tujuan proyek ini adalah menguji perbaikan yang tidak membutuhkan biaya: jumlah jam yang sama, ditaruh di waktu yang berbeda.'],
    ukur: [['Rata-rata waktu di IGD', 'Gambaran umum untuk seluruh pasien.'], ['Persentase di bawah 60 menit', 'Target layanan. Ukuran ini peka terhadap sore yang buruk, sedangkan rata-rata sering menutupinya.']],
    k: ['Hitung beban per shift, bukan per hari. Begitu satu shift membutuhkan lebih banyak dokter daripada yang ada, antreannya akan tumbuh selama shift itu berlangsung.',
      'Tabel kecil ini adalah inti kasusnya: 120 pasien tidak dibagi rata ke 24 jam.',
      'Dua jadwal dibuat terpisah karena mewakili dua hal berbeda. Kedatangan ditentukan oleh pasien, sedangkan jumlah dokter ditentukan oleh Anda. Pengulangan 1 hari membuat pola yang sama berlaku selama sebulan.',
      'By schedule membuat kapasitas berubah sendiri sesuai jam. Saat jumlah dokter turun, dokter yang sedang memeriksa menyelesaikan pasiennya dulu, bergantung pada pengaturan di pool itu.',
      'Untuk waktu periksa, 10 menit tercepat, 40 terlama, dan 20 tersering. Rata-ratanya 23,3, bukan 20, karena nilai-nilai besarnya lebih panjang.',
      'Tiga puluh hari dijalankan karena satu hari bisa kebetulan sepi. Jumlah jam dokter kedua jadwal dibuat sama persis supaya perbandingannya adil.'],
    al: ['Dengan 3 dokter sepanjang hari, shift pukul 12–18 membutuhkan 3,1 dokter. Kurangnya hanya sedikit, tetapi berlangsung enam jam. Antrean tumbuh terus dan baru habis setelah malam tiba, sehingga pasien pukul lima sore menanggung keterlambatan sejak siang.', 'Pada pukul 0–6 bebannya hanya 0,8 dokter. Dokter ketiga di jam itu nyaris tidak bekerja. Memindahkannya ke siang menambah kapasitas tepat ketika kekurangan, dan hampir tidak terasa di malam hari.', 'Itulah kenapa rata-rata turun dari 43 ke 30 menit tanpa tambahan biaya. Kapasitas hanya berguna jika ada pada saat dibutuhkan.']
  }
},
m11: {
  lat: {
    tuj: ['Menambah kasir selalu mengurangi antrean, jadi "berapa kasir terbaik?" tidak punya jawaban kalau yang dilihat hanya antrean. Harus ada yang ditimbang.', 'Latihan ini memberi harga pada waktu menunggu, menjumlahkannya dengan gaji, lalu membiarkan experiment mencoba semua pilihan berulang kali.'],
    ukur: [['Biaya per jam', 'Gaji ditambah kerugian akibat pelanggan menunggu. Satu angka yang menyatukan dua kepentingan.'], ['Setengah lebar interval', 'Seberapa besar keraguan pada setiap angka. Dua pilihan hanya boleh disebut berbeda bila selisihnya jelas melebihi keraguan itu.']],
    k: ['Satuan jam dipilih karena gaji dan kerugian dihitung per jam. <code>exponential(6)</code> berarti satu kasir melayani rata-rata 6 orang per jam, atau 10 menit per orang.',
      'Rumus biaya ditulis di model, bukan dihitung belakangan di Excel, supaya experiment bisa membacanya sendiri di akhir setiap run.',
      'Experiment Simulation menjalankan satu skenario. Parameter Variation menjalankan semuanya berurutan tanpa Anda tunggui.',
      'Empat menjadi batas bawah karena 20 pelanggan per jam butuh lebih dari 3,3 kasir. Dengan 3 kasir antrean tumbuh tanpa akhir dan biayanya tidak bermakna. Setiap pilihan diulang 40 kali supaya bukan keberuntungan yang menang.',
      'After simulation run berjalan setiap satu run selesai dan menitipkan satu angka. After iteration berjalan setelah 40 angka terkumpul, melaporkannya, lalu mengosongkan wadah. Kalau lupa reset, hasil 4 kasir akan bercampur dengan hasil 5 kasir.',
      'Console menampilkan nomor iterasi, bukan jumlah kasir, jadi cocokkan urutannya. Lihat pula angka setelah +/-.'],
    al: ['Dengan 4 kasir, gajinya 200 ribu tetapi rata-rata 3,3 orang menunggu, yang merugikan 131 ribu. Kasir kelima berharga 50 ribu dan memangkas kerugian itu menjadi 26 ribu. Jelas untung.', 'Kasir keenam juga berharga 50 ribu, tetapi yang tersisa untuk dihemat hanya 26 ribu. Mustahil balik modal. Titik terbaik selalu berada di tempat tambahan manfaat mulai lebih kecil dari tambahan biaya.']
  },
  pr: {
    tuj: ['Jadwal 2-3-4-3 yang memakai 72 jam dokter sudah cukup bagus. Tetapi ada 6 × 6 × 6 × 6 = 1.296 kemungkinan jadwal. Mungkin ada yang lebih hemat dan tetap memenuhi target.', 'Proyek ini menyerahkan pencarian ke optimizer, lalu mengajarkan bagian yang sering dilewatkan orang: tidak langsung percaya pada jawabannya.'],
    ukur: [['Jam dokter per hari', 'Yang ingin dibuat sekecil mungkin, karena itulah biayanya.'], ['Persentase di bawah 60 menit', 'Bukan yang dikejar, melainkan syarat yang tidak boleh dilanggar.']],
    k: ['Optimizer hanya bisa memutar kenop yang berbentuk parameter. Empat shift berarti empat kenop.',
      'Event ini adalah jam dinding klinik. Setiap 360 menit ia menghitung shift keberapa sekarang, lalu mengambil jumlah dokter dari daftar. Tanda % 4 membuat hitungannya kembali ke 0 setiap ganti hari. Tambahan 1 menit mencegah pembulatan yang jatuh tepat di batas shift.',
      'Tujuan dan syarat dipisah menjadi dua function supaya optimizer tahu mana yang harus dikecilkan dan mana yang harus dijaga.',
      'Tipe discrete dipakai karena tidak ada 2,7 dokter. Optimizer tidak mencoba semua 1.296 jadwal; ia belajar dari hasil sebelumnya untuk memilih percobaan berikutnya.',
      'Tanpa syarat ini, jawabannya sudah pasti: satu dokter di setiap shift. Lima replication menjadi kompromi antara ketelitian dan waktu tunggu Anda.',
      'Bayangkan 1.296 orang melempar koin. Yang mendapat angka terbanyak belum tentu ahli melempar. Dari begitu banyak jadwal, selalu ada yang lolos karena beruntung. Run baru yang belum pernah dilihat optimizer akan membongkarnya.'],
    al: ['Jadwal 1-3-4-2 menghemat paling banyak, tetapi gagal di shift terakhir. Setelah siang yang padat, masih ada pasien yang tersisa, dan dua dokter harus menghabiskan sisa itu sambil melayani 4 pasien baru per jam. Dalam uji pendek ia mencapai sekitar 89%, begitu dekat dengan target sehingga mudah lolos karena kebetulan. Dengan 30 run baru, angkanya 87,3%.', 'Jadwal 1-3-4-3 menaruh dokter tambahan tepat di shift setelah puncak, sehingga sisa antrean cepat habis. Tiga jadwal lain dengan jumlah jam yang sama juga lolos, tetapi jaraknya ke batas 90% lebih tipis.', 'Dibanding jadwal awal 2-3-4-3, yang dihemat adalah satu dokter malam. Bebannya memang hanya 0,8 dokter pada jam itu, jadi satu orang masih sanggup, dengan sedikit sekali cadangan.']
  }
},
m12: {
  lat: {
    tuj: ['Model klinik Anda berjalan mulus dan animasinya bagus. Sayangnya, model yang salah juga bisa begitu.', 'Latihan ini mengajak Anda berganti peran, dari pembuat menjadi pemeriksa. Anda akan sengaja mencari cara untuk membuktikan bahwa model itu keliru. Kalau gagal menemukannya, barulah kepercayaan Anda beralasan.'],
    ukur: [['Selisih agen', 'Yang masuk dikurangi yang keluar dan yang masih di dalam. Harus nol. Pasien tidak boleh menguap.'], ['Selisih dari dugaan', 'Jarak antara hasil dan angka yang Anda tulis sebelum menjalankan.']],
    k: ['Satu pasien tanpa keacakan adalah satu-satunya keadaan yang bisa Anda hitung tepat dengan tangan. Kalau hasilnya 18,5 dan bukan 18, ada setengah menit yang bersembunyi di suatu blok.',
      'Di titik ekstrem, jawabannya jelas tanpa simulasi. Kesalahan logika yang samar di keadaan normal biasanya berteriak di sini.',
      'Ini hukum kekekalan untuk pasien. Pemeriksaannya dipasang permanen, sehingga setiap perubahan model di kemudian hari ikut diuji tanpa Anda ingat-ingat.',
      'Angka ringkasan memberi tahu bahwa ada yang salah, jejak memberi tahu di mana. Ikuti satu pasien dan tanyakan di setiap baris: masuk akalkah waktunya?'],
    al: ['Total 18 menit berasal dari 3 + 12 + 3, tanpa tunggu sama sekali karena tidak ada orang lain. Setiap selisih pasti berasal dari model, bukan dari kebetulan.', 'Selisih agen harus tepat nol, bukan mendekati nol. Ini hitungan orang, bukan pengukuran. Kalau hasilnya 1, ada satu blok yang belum Anda masukkan ke jumlah, atau ada jalur yang membuang pasien.']
  },
  pr: {
    tuj: ['Direktur akan mengubah jadwal kerja orang sungguhan berdasarkan model Anda. Kalau modelnya keliru, yang menanggung adalah pasien di ruang tunggu.', 'Proyek penutup ini tidak menambah fitur apa pun. Tujuannya mengumpulkan alasan kenapa model layak dipercaya, dan mengatakan dengan jujur di mana ia tidak boleh dipakai.'],
    ukur: [['Hasil empat uji terhadap dugaan', 'Bukti bahwa model dibangun dengan benar.'], ['Jarak dari teori', 'Bukti dari sumber di luar model itu sendiri.'], ['Lama satu run', 'Model yang cepat bisa diuji lebih banyak, sehingga kesimpulannya lebih kuat.']],
    k: ['Asumsi yang ditulis bisa dibantah, asumsi yang disimpan tidak. Urutan risiko membantu pembaca yang hanya sempat membaca tiga baris pertama.',
      'Dugaan yang ditulis setelah melihat hasil selalu terasa benar. Menuliskannya lebih dulu adalah cara melindungi diri dari pikiran sendiri. Untuk pasien tunggal, isi waktu periksa konstan 20 menit.',
      'Kita menurunkan model rumit ke bentuk sederhana yang rumusnya sudah dikenal. Kalau di bentuk ini saja meleset, versi lengkapnya tidak punya harapan.',
      'Menggambar grafik sering lebih lambat daripada simulasinya sendiri. Saat menjalankan ratusan replication tidak ada yang menonton, jadi grafiknya hanya beban.',
      'Orang lebih percaya pada sesuatu yang bisa mereka coba sendiri. Output menentukan angka mana yang mereka lihat, jadi pilih yang menjawab pertanyaan direktur.',
      'Kondisi yang membatalkan rekomendasi adalah bagian terpenting. Kalimat seperti "berlaku selama pasien di bawah 140 per hari" memberi tahu direktur kapan harus memanggil Anda lagi.'],
    al: ['Angka 48 menit berasal dari rumus antrean satu pelayan: ρ ÷ (1 − ρ) × lama layanan, yaitu 0,8 ÷ 0,2 × 12. Model Anda tidak akan tepat 48. Pada ρ setinggi ini antrean berayun lebar, sehingga run sangat panjang pun masih bisa bergeser beberapa menit.', 'Yang dicari adalah kedekatan yang wajar. Jika hasilnya 24 atau 96, bukan kebetulan penyebabnya. Periksa satuan waktu, jumlah dokter, dan letak pengukurnya.', 'Lolos semua uji tidak berarti model Anda benar. Artinya Anda sudah berusaha keras membuktikan kesalahannya dan belum berhasil. Itulah bentuk kepercayaan terbaik yang bisa diberikan pada sebuah model.']
  }
}
});

// Kamus: [pola, nama, untuk apa, kenapa]. Muncul di langkah pertama tempat fungsi itu dipakai.
const KAMUS = [
  [/exponential\(/, 'exponential(rate)', 'Menghasilkan lama waktu acak: sering pendek, sesekali panjang.', 'Dipakai untuk kejadian yang tidak saling menunggu, seperti kedatangan orang. Isinya rate, jadi rata-ratanya 1 dibagi angka itu.'],
  [/triangular\(/, 'triangular(min, max, mode)', 'Mengambil angka acak antara nilai terkecil dan terbesar, paling sering di sekitar mode.', 'Cocok saat Anda hanya tahu tercepat, terlama, dan tersering, belum punya ratusan data.'],
  [/uniform_discr\(/, 'uniform_discr(a, b)', 'Mengambil bilangan bulat acak dari a sampai b, semuanya sama mungkin.', 'Dipakai untuk hal yang dihitung utuh, seperti jumlah item. Tidak ada pesanan berisi 2,4 item.'],
  [/uniform\(/, 'uniform(a, b)', 'Mengambil bilangan pecahan acak dari a sampai b.', 'Dipakai bila tidak ada alasan menganggap satu nilai lebih sering daripada yang lain.'],
  [/randomTrue\(/, 'randomTrue(p)', 'Melempar koin berat sebelah: true dengan peluang p.', 'Cara tersingkat menulis "sekian persen kemungkinan" untuk satu orang.'],
  [/time\(\)/, 'time()', 'Memberi tahu jam berapa sekarang di dalam model.', 'Selisih dua kali membaca jam adalah lama sesuatu berlangsung.'],
  [/\.count\(\)/, 'blok.count()', 'Jumlah agen yang sudah melewati blok itu sejak awal run.', 'Blok menghitungnya sendiri, jadi Anda tidak perlu membuat penghitung.'],
  [/distribution\s*\.mean\(\)/, 'pengukur.distribution.mean()', 'Rata-rata dari semua waktu yang dicatat TimeMeasureEnd.', 'TimeMeasureEnd menyimpan setiap catatan di distribution, lalu mean() merangkumnya.'],
  [/statsSize/, 'queue.statsSize.mean()', 'Rata-rata panjang antrean, dengan bobot lama waktunya.', 'Antrean 10 orang selama satu jam harus lebih berpengaruh daripada antrean 10 orang selama satu detik.'],
  [/tunggu\w*\.add\(|hasil\.add\(/, 'statistik.add(nilai)', 'Memasukkan satu angka ke wadah statistik.', 'Wadah itu mengingat jumlah, rata-rata, dan sebarannya tanpa Anda menyimpan daftar panjang.'],
  [/set_capacity\(/, 'pool.set_capacity(n)', 'Mengubah jumlah resource saat model berjalan.', 'Tanda sama dengan biasa tidak cukup, karena pool harus diberi tahu supaya langsung memanggil agen yang menunggu.'],
  [/\(int\) (value|\()/, '(int)', 'Mengubah bilangan pecahan menjadi bulat dengan membuang komanya.', 'Diperlukan ketika Java meminta jumlah utuh, misalnya jumlah dokter atau nomor shift.'],
  [/utilization\(\)/, 'pool.utilization()', 'Bagian waktu resource itu sibuk, dari 0 sampai 1.', 'Angka mendekati 1 berarti hampir tanpa cadangan, dan di situlah antrean biasanya muncul.'],
  [/queueSize\(\)/, 'service.queueSize()', 'Jumlah agen yang sedang menunggu di dalam blok Service.', 'Dipakai karena antrean Service tersembunyi di dalam bloknya, tidak berupa Queue terpisah.'],
  [/100\.0|1\.0\//, '100.0 dan 1.0', 'Memaksa Java menghitung dengan bilangan pecahan.', 'Dua bilangan bulat yang dibagi akan dipotong: 45 / 60 menjadi 0. Satu titik desimal mencegahnya.'],
  [/agent\./, 'agent', 'Agen yang sedang melewati blok ini pada saat ini.', 'Satu baris kode berlaku untuk semua agen, dan kata ini menunjuk giliran siapa sekarang.'],
  [/ \? .* : |\? 100 : 120/, 'syarat ? a : b', 'Bila syarat benar hasilnya a, bila salah hasilnya b.', 'Bentuk singkat dari if-else untuk kolom yang hanya menerima satu nilai.'],
  [/sendToRandomConnected\(/, 'sendToRandomConnected(pesan)', 'Mengirim pesan ke satu kenalan yang dipilih acak.', 'Membatasi pengaruh pada jaringan, seperti penularan antar orang yang saling kenal.'],
  [/sendToRandom\(/, 'sendToRandom(pesan)', 'Mengirim pesan ke satu orang acak di populasi.', 'Meniru pertemuan kebetulan ketika semua orang bisa bertemu semua orang.'],
  [/\.receive\(/, 'agen.receive(pesan)', 'Menyerahkan pesan langsung ke agen tertentu.', 'Dipakai saat penerimanya sudah pasti. Statechart penerima yang memutuskan apakah ia bereaksi.'],
  [/inState\(/, 'agen.inState(Tipe.State)', 'Bertanya apakah agen sedang berada di state itu.', 'Dipakai untuk menghitung orang per keadaan tanpa membuat variable tambahan.'],
  [/\.random\(\)/, 'populasi.random()', 'Memilih satu agen acak dari populasi.', 'Orang sakit pertama tidak boleh selalu orang yang sama.'],
  [/max\(0/, 'max(0, nilai)', 'Mengambil yang terbesar, sehingga hasilnya tidak pernah di bawah nol.', 'Tidak ada pesanan minus 30 barang. Tanpa pagar ini, rumus bisa mengirim barang kembali ke pemasok.'],
  [/\.take\(/, 'enter.take(agen)', 'Memasukkan agen yang sudah ada ke dalam flowchart.', 'Ini jembatan dari dunia agen ke dunia proses.'],
  [/new Pesanan\(\)/, 'new Pesanan()', 'Membuat satu pesanan baru yang masih kosong.', 'Setiap pembelian perlu pesanannya sendiri, supaya bisa diisi, dilacak, dan dibatalkan.'],
  [/\.remove\(/, 'queue.remove(agen)', 'Mengeluarkan agen tertentu dari antrean, di urutan mana pun.', 'Orang yang batal bisa berada di tengah antrean, bukan hanya di depan.'],
  [/Collections\.shuffle/, 'Collections.shuffle(daftar, …)', 'Mengacak urutan daftar.', 'Generator acak milik model ikut diberikan supaya hasilnya bisa diulang dengan seed yang sama.'],
  [/getConnectionsNumber/, 'agen.getConnectionsNumber()', 'Jumlah kenalan yang dimiliki agen.', 'Dipakai sebagai kunci pengurutan untuk menemukan orang yang paling terhubung.'],
  [/traceln\(/, 'traceln(teks)', 'Menulis satu baris ke Console.', 'Cara termurah mengintip isi model saat debugger tidak tersedia.'],
  [/error\("/, 'error(pesan)', 'Menghentikan run dan menampilkan pesan Anda.', 'Lebih baik model berhenti sambil berteriak daripada terus berjalan dengan angka salah.'],
  [/resetStats\(\)|hasil\.reset\(\)/, 'reset()', 'Mengosongkan catatan statistik.', 'Dipakai saat catatan lama tidak boleh bercampur dengan yang baru.'],
  [/meanConfidence\(\)/, 'hasil.meanConfidence()', 'Setengah lebar confidence interval untuk rata-rata.', 'Menunjukkan seberapa jauh rata-rata itu masih mungkin meleset.'],
  [/getCurrentIteration\(\)/, 'getCurrentIteration()', 'Nomor kombinasi parameter yang sedang diuji.', 'Memberi label pada setiap baris hasil di Console.'],
  [/root\./, 'root', 'Main dari run yang baru saja selesai.', 'Experiment berada di luar model, jadi ia perlu pintu untuk membaca isinya.'],
  [/main\./, 'main', 'Jalan dari seorang agen ke isi Main.', 'Agen tidak otomatis tahu apa yang ada di luar dirinya.'],
  [/hi:TimeMeasure|TimeMeasureStart/, 'TimeMeasureStart dan TimeMeasureEnd', 'Sepasang stopwatch: satu menekan mulai, satu menekan berhenti untuk setiap agen.', 'Letaknya menentukan apa yang diukur, jadi taruh tepat mengapit bagian yang Anda tanyakan.'],
  [/hi:ResourcePool/, 'ResourcePool', 'Kumpulan orang atau alat yang jumlahnya terbatas.', 'Dibuat terpisah dari alur supaya bisa dipakai beberapa blok dan punya utilization sendiri.'],
  [/hi:SelectOutput/, 'SelectOutput', 'Persimpangan yang mengirim agen ke salah satu dari dua jalur.', 'Dipakai ketika tidak semua agen menempuh perjalanan yang sama.'],
  [/hi:Service/, 'Service', 'Mengambil resource, menahan agen selama layanan, lalu melepas resource.', 'Menggantikan Seize, Delay, dan Release bila tidak ada langkah lain di antaranya.'],
  [/hi:Seize/, 'Seize', 'Membuat agen menunggu sampai mendapat resource, lalu memegangnya.', 'Dipakai terpisah karena forklift tetap dipegang selama beberapa langkah.'],
  [/hi:Enter/, 'Enter', 'Pintu masuk flowchart untuk agen yang dibuat di tempat lain.', 'Berbeda dari Source, yang menciptakan agennya sendiri.'],
  [/hi:Event/, 'Event', 'Menjalankan kode pada waktu yang Anda tentukan, sekali atau berulang.', 'Dipakai untuk hal yang terjadi karena jam, bukan karena ada agen yang lewat.'],
  [/hi:Schedule/, 'Schedule', 'Daftar nilai yang berlaku pada rentang waktu tertentu.', 'Membuat jam sibuk dan jam sepi terlihat jelas dan mudah diubah.'],
  [/hi:Link/, 'Link', 'Panah yang menyatakan satu elemen memengaruhi elemen lain.', 'Menjaga diagram selalu jujur terhadap rumusnya.'],
  [/hi:Dynamic Variable/, 'Dynamic Variable', 'Nilai yang selalu dihitung ulang dari rumusnya.', 'Berbeda dari stok, ia tidak punya ingatan. Dipakai untuk permintaan yang bergantung pada waktu.'],
  [/Queue, Delay, lalu Sink|Queue <code>|Queue daftarTunggu/, 'Source', 'Menciptakan agen, di sini pelanggan, sesuai rate yang Anda tentukan.', 'Setiap cerita butuh awal. Tanpa Source tidak ada yang masuk ke alur.'],
  [/Queue, Delay, lalu Sink/, 'Queue', 'Ruang tunggu. Agen diam di sini sampai blok berikutnya kosong.', 'Dipisah dari layanan supaya lamanya menunggu bisa diukur sendiri.'],
  [/Queue, Delay, lalu Sink/, 'Delay', 'Menahan agen selama waktu tertentu, yaitu waktu dilayani.', 'Capacity menentukan berapa agen yang boleh ditahan sekaligus, sama dengan jumlah pelayan.'],
  [/Queue, Delay, lalu Sink/, 'Sink', 'Menghapus agen yang sudah selesai dan menghitungnya.', 'Tanpa Sink, agen menumpuk di memori dan model makin lambat.'],
  [/moveTo menuju/, 'MoveTo', 'Menggerakkan agen ke tujuan melewati path.', 'Lamanya dihitung dari jarak dan kecepatan, jadi Anda tidak perlu menebaknya.'],
  [/Return to home/, 'Release', 'Melepas resource yang dipegang agen.', 'Forklift yang tidak dilepas akan dianggap sibuk selamanya.'],
  [/hi:Parameter/, 'Parameter', 'Angka masukan yang ditetapkan sebelum run dimulai.', 'Hanya parameter yang bisa diubah-ubah oleh experiment, jadi setiap hal yang ingin diuji sebaiknya berbentuk ini.'],
  [/hi:Variable/, 'Variable', 'Tempat menyimpan nilai yang berubah selama run.', 'Berbeda dari parameter, isinya adalah keadaan saat ini, bukan pilihan Anda.'],
  [/hi:Function/, 'Function', 'Potongan kode bernama yang bisa dipanggil dari mana saja.', 'Aturan cukup ditulis sekali. Kalau berubah, Anda memperbaikinya di satu tempat.'],
  [/return /, 'return nilai', 'Menyerahkan jawaban function lalu keluar darinya.', 'Baris di bawahnya tidak dijalankan lagi, jadi beberapa if berurutan cukup tanpa else.'],
  [/Priority-based/, 'Priority-based', 'Mengurutkan antrean menurut angka prioritas, terbesar di depan.', 'FIFO hanya melihat siapa yang datang lebih dulu, tidak melihat siapa yang lebih membutuhkan.'],
  [/hi:Statistics/, 'Statistics', 'Wadah yang merangkum banyak angka menjadi jumlah, rata-rata, dan distribusi.', 'Dibuat satu untuk setiap kelompok yang ingin dibandingkan.'],
  [/hi:Slider/, 'Slider', 'Tuas yang bisa digeser saat model berjalan.', 'Pengguna bisa mencoba tanpa menyentuh isi model.'],
  [/hi:Time Plot/, 'Time Plot', 'Grafik nilai terhadap waktu.', 'Memperlihatkan kapan masalah muncul, bukan hanya seberapa besar.'],
  [/hi:Bar Chart/, 'Bar Chart', 'Membandingkan beberapa nilai pada saat ini.', 'Cocok untuk mencari siapa yang paling sibuk.'],
  [/hi:State$|hi:State /, 'State', 'Satu keadaan yang sedang dialami agen.', 'Agen hanya bisa berada di satu state pada satu waktu, sehingga keadaan yang bertentangan mustahil terjadi.'],
  [/hi:Transition/, 'Transition', 'Panah perpindahan dari satu state ke state lain.', 'Pemicunya menentukan sebab perpindahan: waktu, rate, pesan, syarat, atau kedatangan.'],
  [/hi:Stock/, 'Stock', 'Ember yang menyimpan jumlah.', 'Isinya hanya berubah lewat Flow, sehingga tidak ada yang muncul atau hilang tiba-tiba.'],
  [/hi:Flow/, 'Flow', 'Keran yang mengisi atau menguras stok, dengan satuan per waktu.', 'Di sinilah rumus perilaku sistem ditulis.'],
  [/hi:Rectangular Node/, 'Rectangular Node', 'Area di denah tempat agen bisa berada.', 'Blok seperti MoveTo memakai namanya sebagai tujuan.'],
  [/hi:Path/, 'Path', 'Jalur yang dilewati agen antar node.', 'Panjangnya, setelah dikalikan skala, menentukan waktu tempuh.'],
  [/hi:Output/, 'Output', 'Satu angka ringkasan yang ditampilkan di akhir run.', 'Menjadi angka yang dilihat orang lain saat model dibuka di Cloud.']
];
