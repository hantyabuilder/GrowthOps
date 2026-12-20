import type { BriefInput } from "../types/marketing";

export const SAMPLE_BRIEFS: { label: string; data: BriefInput }[] = [
  {
    label: "SaaS HR & Payroll UMKM",
    data: {
      productName: "KaryaSync — Software HRIS & Payroll Otomatis",
      description:
        "Platform HR berbasis cloud khusus bisnis berkembang (15–200 karyawan) di Indonesia. Fitur unggulan: absensi GPS & selfie anti-titip, hitung gaji + lembur + PPh 21 & BPJS otomatis dalam 10 menit, slip gaji langsung terkirim via WhatsApp, serta migrasi data gratis 2 hari kerja dengan pendampingan CS lokal.",
      targetAudience:
        "Pemilik bisnis, Direktur Operasional, dan Manajer HR di perusahaan ritel, F&B multi-cabang, klinik, dan manufaktur skala menengah di Jabodetabek, Bandung, dan Surabaya.",
      monthlyBudget: 35000000,
      primaryGoal: "Akuisisi Klien B2B",
      competitorsOrNotes:
        "Kompetitor utama memiliki biaya implementasi awal mahal dan antarmuka rumit. Keunggulan KaryaSync adalah harga transparan per karyawan aktif, tanpa biaya setup, dan uji coba gratis 14 hari.",
    },
  },
  {
    label: "Klinik Gigi Estetika",
    data: {
      productName: "Sena Dental Studio — Perawatan Veneer & Behel Transparan",
      description:
        "Klinik gigi modern berstandar estetika di Jakarta Selatan & Tangerang Selatan. Menawarkan konsultasi & pemindaian 3D digital gratis, veneer porselen ultra-tipis minim asah, aligner transparan cicilan 0% 12 bulan, serta dokter gigi spesialis berpengalaman dengan ruang perawatan privat bebas cemas.",
      targetAudience:
        "Profesional muda usia 24–42 tahun, pekerja korporat, eksekutif, dan calon pengantin di Jakarta Selatan, Bintaro, dan BSD dengan daya beli menengah-atas.",
      monthlyBudget: 25000000,
      primaryGoal: "Lead Generation",
      competitorsOrNotes:
        "Fokus utama mengurangi ketakutan pasien terhadap rasa sakit dan biaya tersembunyi. Promo masuk: Gratis 3D Smile Simulation untuk 50 pendaftar pertama bulan ini via WhatsApp.",
    },
  },
  {
    label: "Brand Kopi Specialty D2C",
    data: {
      productName: "Rimbun Roastery — Paket Langganan Biji Kopi Nusantara",
      description:
        "Sangrai kopi specialty single-origin (Gayo, Toraja, Flores, Kintamani) yang dipanggang fresh setiap Senin-Kamis dan dikirim dalam 48 jam. Tersedia pilihan giling sesuai alat seduh (V60, Espresso, French Press, Tubruk), kemasan valve anti-oksidasi, serta panduan resep seduh di tiap kotak.",
      targetAudience:
        "Pecinta kopi rumahan (home brewers) dan pekerja remote/kreatif usia 22–40 tahun di kota besar Indonesia yang rutin membeli kopi kekinian Rp 25–40 ribu per hari.",
      monthlyBudget: 20000000,
      primaryGoal: "Penjualan Langsung (E-Commerce)",
      competitorsOrNotes:
        "Penawaran utama: Bundle Starter 3x200g dengan hemat 20% dan gratis ongkir Pulau Jawa, untuk mendorong pembelian ulang langganan bulanan.",
    },
  },
];

export const PRIMARY_GOAL_OPTIONS = [
  "Lead Generation",
  "Penjualan Langsung (E-Commerce)",
  "Brand Awareness",
  "Akuisisi Klien B2B",
] as const;

export const BUDGET_PRESETS = [
  { label: "Rp 10jt", value: 10000000 },
  { label: "Rp 25jt", value: 25000000 },
  { label: "Rp 50jt", value: 50000000 },
  { label: "Rp 100jt", value: 100000000 },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}
