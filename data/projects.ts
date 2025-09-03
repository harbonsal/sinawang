// File: data/projects.ts

export const projectData = [
  {
    slug: 'kasir-pesantren',
    title: 'aplikasi kasir custom pesantren',
    description: 'Sistem POS yang terintegrassi dengan tabungan santri dan pengendalian dari bagian pengasuhan',
    imageUrl: '/images/kasir.jpg',
    features: [
      {
        title: 'Santri kekinian dengan ATM RFID',
        description: 'keuangan lebih simple, lebih aman, jajan lebih cepat, laporan lebih cermat',
        // Contoh menggunakan path video LOKAL
        visual: '/videos/toko.mp4'
      },
      {
        title: 'Pengelolaan Uang saku lebih simple',
        description: 'Bagian keuangan tidak sibuk membagikan uang cash, hanya perlu memantau transaksi',
        // Contoh menggunakan URL YouTube BIASA
        visual: 'https://www.youtube.com/shorts/vy7YgyBoOUk?feature=share'
      },
    ]
  },
  {
    slug: 'pendaftaran-santri',
    title: 'Aplikasi Pendaftaran Santri Baru',
    description: 'Custom aplikasi pendaftaran pesantren, formulir, pengiriman berkas, penjadwalan tes',
    imageUrl: '/images/pendaftaran.jpg',
    features: [
      {
        title: 'Tampilan Bagus',
        description: 'tampilan standar UI, bisa dibuka melalui HP',
        // Contoh lain menggunakan URL YouTube BIASA
        visual: 'https://www.youtube.com/shorts/oYbUr70d6I0?feature=share'
      },
    ]
  },
];