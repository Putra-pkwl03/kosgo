import { ScrollText, Wallet, CheckCircle2, AlertCircle } from 'lucide-react';

const BASIC_RULES = [
  'Jam bertamu maksimal pukul 22.00 WIB; tamu wajib melapor dan tidak diperkenankan menginap tanpa izin pengelola.',
  'Dilarang keras merokok di dalam kamar (tersedia area terbuka khusus merokok).',
  'Menjaga ketenangan lingkungan terutama pada jam istirahat malam (mulai pukul 22.00 WIB).',
  'Menjaga kebersihan kamar, dapur bersama, dan membuang sampah pada tempatnya.',
  'Dilarang membawa barang terlarang atau hewan peliharaan di area bangunan kos.',
];

const PAYMENT_TERMS = [
  {
    title: 'Minimal Masa Sewa',
    detail: 'Fleksibel mulai dari sewa bulanan (1 bulan), per 3 bulan, per 6 bulan, hingga tahunan (12 bulan).',
  },
  {
    title: 'Ketentuan Deposit',
    detail: 'Tidak ada biaya tersembunyi; apabila unit menerapkan uang jaminan kunci/kebersihan, dana dikembalikan 100% saat masa sewa berakhir tanpa kerusakan.',
  },
  {
    title: 'Metode Pembayaran',
    detail: 'Menerima transfer bank (BRI, BCA, Mandiri, BNI), QRIS, maupun pembayaran terkonfirmasi langsung ke pengelola kos.',
  },
  {
    title: 'Status Persetujuan Booking',
    detail: 'Pengajuan sewa diverifikasi langsung oleh Admin Kos dan statusnya dapat dipantau real-time pada menu Pesanan Saya.',
  },
];

export default function RulesSystemSection() {
  return (
    <section id="peraturan" className="py-14 sm:py-16 bg-white border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#00a79d]">
            Transparansi di Awal
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Peraturan Kos &amp; Sistem Sewa
          </h2>
          <p className="text-sm text-slate-600">
            Ketentuan yang jelas demi kenyamanan bersama seluruh penghuni dan kelancaran proses sewa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Aturan Dasar */}
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center shrink-0">
                <ScrollText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Aturan Dasar Penghuni</h3>
                <p className="text-xs text-slate-500">Berlaku untuk seluruh unit Putra, Putri, dan Campur</p>
              </div>
            </div>

            <ul className="space-y-3">
              {BASIC_RULES.map((rule) => (
                <li
                  key={rule}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Ketentuan Pembayaran */}
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                <Wallet className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">Ketentuan Pembayaran &amp; Sewa</h3>
                <p className="text-xs text-slate-500">Skema fleksibel dan transparan</p>
              </div>
            </div>

            <div className="space-y-3.5">
              {PAYMENT_TERMS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-1"
                >
                  <p className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#00a79d] shrink-0" />
                    <span>{item.title}</span>
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed pl-5.5">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}