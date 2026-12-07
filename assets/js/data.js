window.PORTFOLIO_DATA = {
  profile: {
    name: "Fauzi Salimuddin",
    initials: "FS",
    roleEyebrow: "Mahasiswa Sistem Informasi - Semester 5",
    university: "Universitas Dirgantara Marsekal Suryadarma",
    city: "Jakarta, Indonesia",
    email: "fauzi040424@gmail.com",
    phone: "+62 895-0974-7358",
    whatsapp: "6289509747358",
    gpa: "3.59",
    projectCount: "8+",
    heroHeadline:
      'Menghubungkan <span class="italic font-bold text-blue-600 dark:text-blue-400 pb-1 inline-block">proses bisnis</span> dengan sistem web yang terstruktur.',
    heroSubtext:
      "Fokus pada analisis sistem, perancangan database relasional, dan pengembangan aplikasi web yang siap dipakai tim bisnis.",
    heroImage: "assets/images/fauzi.jpg",
    aboutSummary: "",
    aboutNarrative:
      "Saya merupakan mahasiswa Program Studi Sistem Informasi yang memiliki ketertarikan pada pengembangan teknologi, analisis sistem, pengelolaan database, serta pengembangan aplikasi berbasis web. Saya memiliki kemampuan dalam memahami proses bisnis, merancang solusi sistem informasi, dan mengimplementasikan teknologi untuk meningkatkan efektivitas serta efisiensi kerja. Saya senang mempelajari hal-hal baru, mengembangkan keterampilan di bidang teknologi informasi, serta bekerja secara kolaboratif dalam menyelesaikan permasalahan. Saya berkomitmen untuk terus meningkatkan kemampuan di bidang Sistem Informasi dan menciptakan solusi digital yang inovatif, fungsional, dan bermanfaat.",
  },

  socials: [
    {
      label: "Instagram",
      url: "https://instagram.com/pojayyyy",
      icon: "ph-instagram-logo",
    },
  ],

  techLogos: [
    { name: "PHP", slug: "php" },
    { name: "Tailwind CSS", slug: "tailwindcss" },
    { name: "MySQL", slug: "mysql" },
    { name: "Figma", slug: "figma" },
    { name: "Python", slug: "python" },
  ],

  competencies: [
    {
      icon: "ph-flow-arrow",
      title: "Analisis Sistem",
      desc: "Pemetaan alur bisnis, use case, dan spesifikasi kebutuhan sistem (SRS).",
    },
    {
      icon: "ph-database",
      title: "Desain Database SQL",
      desc: "Normalisasi skema ERD, optimasi kueri MySQL.",
    },
    {
      icon: "ph-code",
      title: "Pengembangan Web",
      desc: "Membangun aplikasi responsif dengan PHP, JavaScript, dan Tailwind CSS.",
    },
    {
      icon: "ph-layout",
      title: "Prototyping UI/UX",
      desc: "Wireframing dan desain sistem antarmuka di Figma sebelum implementasi.",
    },
  ],

  projects: [
    {
      id: "erp-gudang",
      title: "Sistem Inventaris & Pengadaan Gudang UMKM",
      category: "Web & ERP",
      period: "2026",
      role: "System Analyst & Full-Stack Dev",
      summary:
        "Digitalisasi pencatatan stok masuk, purchase order, dan peringatan batas aman persediaan untuk distribusi barang.",
      image: "https://picsum.photos/seed/warehouse-erp-dashboard-ui/1200/760",
      problem:
        "Pencatatan stok sebelumnya mengandalkan spreadsheet terpisah antar gudang sehingga sering terjadi selisih stok dan keterlambatan restock.",
      highlights: [
        "Merancang skema database 14 tabel relasional lengkap dengan audit log mutasi stok.",
        "Mengimplementasikan approval purchase order bertingkat berdasarkan peran pengguna.",
        "Mempercepat rekap laporan stok bulanan dari 3 jam menjadi otomatis dalam hitungan detik.",
      ],
      stack: ["Laravel 11", "Tailwind CSS", "MySQL", "JavaScript"],
      demoUrl: "#",
      repoUrl: "https://github.com/username-anda/inventory-system",
    },
    {
      id: "presensi-kampus",
      title: "Portal Akademik & Presensi QR Dinamis",
      category: "System Analysis",
      period: "2025",
      role: "Lead UI/UX & Front-End",
      summary:
        "Aplikasi presensi kelas berbasis QR token berkala untuk mencegah kecurangan absensi dan memantau rekap kehadiran.",
      image: "https://picsum.photos/seed/campus-attendance-portal-app/1200/760",
      problem:
        "Daftar hadir manual memakan waktu 10 menit setiap awal kuliah dan rentan kesalahan input rekap akhir semester.",
      highlights: [
        "Menyusun dokumen SRS, diagram aktivitas, dan prototipe interaktif di Figma.",
        "Menghasilkan antarmuka mobile-first yang cepat diakses mahasiswa dari browser ponsel.",
        "Integrasi ekspor rekap kehadiran ke format CSV siap olah bagian akademik.",
      ],
      stack: ["JavaScript", "Tailwind CSS", "REST API", "Figma"],
      demoUrl: "#",
      repoUrl: "https://github.com/username-anda/campus-qr-attendance",
    },
    {
      id: "bi-penjualan",
      title: "Dasbor Analitik Penjualan & Segmentasi Pelanggan",
      category: "Data & BI",
      period: "2025",
      role: "Data & BI Developer",
      summary:
        "Visualisasi tren transaksi ritel dan pengelompokan pelanggan metode RFM untuk membantu strategi promo mingguan.",
      image: "https://picsum.photos/seed/retail-analytics-bi-monitor/1200/760",
      problem:
        "Pemilik usaha kesulitan membaca data transaksi mentah ribuan baris untuk menentukan produk prioritas dan retensi pelanggan.",
      highlights: [
        "Pembersihan data transaksi menggunakan Python Pandas sebelum dimuat ke dasbor.",
        "Segmentasi pelanggan berbasis Recency, Frequency, dan Monetary (RFM).",
        "Tampilan filter interaktif per kategori produk dan rentang tanggal.",
      ],
      stack: ["Python", "PostgreSQL", "Chart.js", "Tailwind CSS"],
      demoUrl: "#",
      repoUrl: "https://github.com/username-anda/retail-rfm-dashboard",
    },
    {
      id: "layanan-tiket-it",
      title: "Sistem Helpdesk & Pelacakan Tiket Layanan IT",
      category: "Web & ERP",
      period: "2024",
      role: "Back-End & Database Designer",
      summary:
        "Platform pelaporan kendala perangkat dan pelacakan SLA teknisi dengan prioritas tiket otomatis.",
      image: "https://picsum.photos/seed/it-helpdesk-ticketing-desk/1200/760",
      problem:
        "Permintaan perbaikan melalui pesan singkat sering tertumpuk tanpa kejelasan status pengerjaan atau penanggung jawab.",
      highlights: [
        "Alur status tiket terstruktur: Terbuka, Ditugaskan, Dalam Proses, dan Selesai.",
        "Notifikasi perubahan status berbasis email dan ringkasan SLA harian.",
        "Pengujian black-box testing untuk seluruh modul hak akses pengguna.",
      ],
      stack: ["PHP", "Laravel", "MySQL", "Bootstrap / Tailwind"],
      demoUrl: "#",
      repoUrl: "https://github.com/username-anda/it-helpdesk-tracker",
    },
  ],

  collegeJourney: [
    {
      semester: "Semester 1",
      period: "2024 - Awal Perkuliahan",
      title: "Fondasi Logika & Konsep Sistem Informasi",
      summary:
        "Memulai perjalanan di Program Studi Sistem Informasi dengan mempelajari algoritma, logika pemrograman dasar, dan cara kerja organisasi bisnis.",
      highlights: [
        "Algoritma & Pemrograman",
        "Pengantar Sistem Informasi",
        "Matematika Diskrit",
      ],
    },
    {
      semester: "Semester 2",
      period: "2024 - 2025",
      title: "Pemrograman Web Dasar & Desain Antarmuka",
      summary:
        "Membangun halaman web statis yang responsif menggunakan HTML, CSS, dan JavaScript dasar serta merancang wireframe antarmuka di Figma.",
      highlights: ["HTML & CSS", "JavaScript Dasar", "Wireframing Figma"],
    },
    {
      semester: "Semester 3",
      period: "2025",
      title: "Basis Data Relasional & Pemodelan Bisnis",
      summary:
        "Mendalami perancangan Entity Relationship Diagram (ERD), normalisasi tabel MySQL, pemrograman PHP, serta pemetaan alur proses bisnis.",
      highlights: ["MySQL & Normalisasi", "PHP", "Pemodelan Proses Bisnis"],
    },
    {
      semester: "Semester 4",
      period: "2025 - 2026",
      title: "Rekayasa Web Dinamis & Kolaborasi Tim",
      summary:
        "Mengembangkan aplikasi sistem informasi berbasis web dinamis dengan Tailwind CSS dan PHP dan pengujian sistem.",
      highlights: ["Aplikasi Web CRUD", "Tailwind CSS"],
    },
    {
      semester: "Semester 5",
      period: "2026 - Saat Ini",
      title: "Analisis Sistem, Data & Kesiapan Karier",
      summary:
        "Mengintegrasikan analisis kebutuhan bisnis, manajemen proyek, dan eksplorasi data Python sambil menyusun portofolio untuk peluang magang dan posisi junior.",
      highlights: [
        "Analisis & Perancangan Sistem",
        "Python Data",
        "Siap Magang / Junior",
      ],
      current: true,
    },
  ],

  experience: [
    {
      title: "Asisten Praktikum Basis Data & Pemrograman Web",
      org: "Laboratorium Sistem Informasi",
      period: "2025 - Sekarang",
      points: [
        "Membimbing 45+ mahasiswa semester awal dalam perancangan ERD, normalisasi, dan kueri SQL.",
        "Membantu dosen mengevaluasi proyek akhir aplikasi web berbasis CRUD dan autentikasi.",
      ],
    },
    {
      title: "Divisi Riset & Teknologi Informasi",
      org: "Himpunan Mahasiswa Informatika",
      period: "2024 - 2025",
      points: [
        "Mengelola situs informasi kegiatan himpunan serta formulir pendaftaran acara kampus.",
        "Menjadi panitia teknis pengenalan UI/UX untuk mahasiswa baru.",
      ],
    },
    {
      title: "Freelance Front-End & Landing Page",
      org: "Klien UMKM Lokal",
      period: "2024 - 2025",
      points: [
        "Membangun halaman profil usaha yang responsif di ponsel dengan integrasi pemesanan WhatsApp.",
        "Mengoptimalkan ukuran gambar dan struktur semantik agar halaman dimuat cepat.",
      ],
    },
  ],

  education: [
    {
      title: "S1 Sistem Informasi (Semester 5)",
      org: "Universitas Dirgantara Marsekal Suryadarma",
      period: "2024 - Sekarang",
      points: [
        "IPK Sementara: 3.59 / 4.00.",
        "Mata kuliah relevan: Analisis & Perancangan Sistem Informasi, Basis Data Lanjut, Rekayasa Web, Manajemen Proyek",
      ],
    },
    {
      title: "Pelatihan Full-Stack Web & UI/UX Design",
      org: "Program Studi Independen / Bootcamp",
      period: "2025",
      points: [
        "Membangun proyek tim lintas peran dari tahap riset pengguna hingga deployment.",
        "Menerapkan kontrol versi Git dengan alur pull request dan code review.",
      ],
    },
  ],
};
