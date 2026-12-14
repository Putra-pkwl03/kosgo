const FACILITY_GROUPS = [
  {
    key: 'kamar',
    title: 'Fasilitas Kamar',
    description: 'Perlengkapan pribadi di dalam setiap unit kamar siap pakai.',
    cardClass:
      'from-teal-50/90 via-white to-emerald-50/50 border-teal-200/80 hover:border-[#00a79d]/60',
    badgeClass: 'text-[#006963] bg-teal-100/90 border-teal-300/80',
    iconBoxClass: 'bg-teal-600 text-white shadow-xs',
    checkColor: 'text-[#007a72]',
    items: [
      { id: 'bed', label: 'Kasur, lemari pakaian & meja belajar' },
      { id: 'ac', label: 'Pilihan kamar Kipas Angin atau AC' },
      { id: 'bath', label: 'Kamar mandi dalam / luar bersih terawat' },
      { id: 'electric', label: 'Token listrik masing-masing / paket termasuk listrik' },
    ],
  },
  {
    key: 'bersama',
    title: 'Fasilitas Bersama',
    description: 'Area komunal yang mendukung aktivitas belajar, bekerja, dan istirahat.',
    cardClass:
      'from-emerald-50/90 via-white to-teal-50/60 border-emerald-200/80 hover:border-emerald-500/60',
    badgeClass: 'text-emerald-800 bg-emerald-100/90 border-emerald-300/80',
    iconBoxClass: 'bg-[#007a72] text-white shadow-xs',
    checkColor: 'text-emerald-700',
    items: [
      { id: 'wifi', label: 'WiFi fiber optic kencang hingga 100 Mbps' },
      { id: 'kitchen', label: 'Dapur bersama lengkap, kompor & kulkas' },
      { id: 'laundry', label: 'Area jemur pakaian luas & sirkulasi udara baik' },
      { id: 'lounge', label: 'Ruang tamu & area santai bersama' },
    ],
  },
  {
    key: 'keamanan',
    title: 'Keamanan & Parkir',
    description: 'Perlindungan penghuni dan kendaraan selama 24 jam penuh.',
    cardClass:
      'from-[#e6f7f5]/90 via-white to-emerald-50/50 border-[#00a79d]/30 hover:border-[#007a72]/70',
    badgeClass: 'text-[#005f59] bg-[#cceee9] border-[#00a79d]/40',
    iconBoxClass: 'bg-[#005f59] text-white shadow-xs',
    checkColor: 'text-[#005f59]',
    items: [
      { id: 'gate', label: 'Akses gerbang 24 jam dengan kunci mandiri' },
      { id: 'cctv', label: 'CCTV aktif memantau area parkir & koridor' },
      { id: 'parking', label: 'Parkiran motor & mobil luas, teduh, dan aman' },
      { id: 'admin', label: 'Pengelola responsif di lokasi / via WhatsApp' },
    ],
  },
];

function FacilityIcon({ id, className = 'w-4 h-4' }) {
  switch (id) {
    case 'bed':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M2 9V4a1 1 0 0 1 1-1h6a2 2 0 0 1 2 2v4" />
          <path d="M2 14h20" />
          <path d="M2 20v-6" />
          <path d="M22 20v-9a2 2 0 0 0-2-2h-9v5" />
          <path d="M6 14v6" />
        </svg>
      );
    case 'ac':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
          <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
          <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
        </svg>
      );
    case 'bath':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z" />
          <path d="M6 12V5a2 2 0 0 1 2-2h3v2.25" />
          <path d="M4 20v2" />
          <path d="M20 20v2" />
        </svg>
      );
    case 'electric':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case 'wifi':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" />
          <path d="M1.42 9a16 16 0 0 1 21.16 0" />
          <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
          <circle cx="12" cy="20" r="1" />
        </svg>
      );
    case 'kitchen':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
          <path d="M7 2v20" />
          <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
        </svg>
      );
    case 'laundry':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 2v20" />
          <path d="M2 5h20" />
          <path d="m7 5-3 7h6L7 5Z" />
          <path d="m17 5-3 7h6l-3-7Z" />
        </svg>
      );
    case 'lounge':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" />
          <path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0v5Z" />
          <path d="M5 18v2" />
          <path d="M19 18v2" />
        </svg>
      );
    case 'gate':
    case 'admin':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'cctv':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      );
    case 'parking':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
          <circle cx="7" cy="17" r="2" />
          <circle cx="17" cy="17" r="2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      );
  }
}

export default function FacilitiesSection() {
  return (
    <section
      id="fasilitas"
      className="py-14 sm:py-16 bg-gradient-to-b from-teal-50/40 via-white to-emerald-50/30 border-y border-teal-100/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#007a72]">
            Fasilitas Lengkap
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Fasilitas Utama Kamar &amp; Area Bersama
          </h2>
          <p className="text-sm text-slate-600">
            Dirancang agar penghuni bisa langsung fokus kuliah atau bekerja tanpa perlu repot membeli perabot dasar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FACILITY_GROUPS.map((group) => (
            <div
              key={group.key}
              className={`rounded-3xl border bg-gradient-to-br p-6 space-y-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 ${group.cardClass}`}
            >
              <div className="space-y-1.5 border-b border-teal-900/10 pb-4">
                <span
                  className={`inline-block text-xs font-extrabold px-3 py-1 rounded-full border ${group.badgeClass}`}
                >
                  {group.title}
                </span>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {group.description}
                </p>
              </div>

              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 font-medium"
                  >
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${group.iconBoxClass}`}
                    >
                      <FacilityIcon id={item.id} className="w-4 h-4" />
                    </span>
                    <span className="pt-1 leading-snug">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}