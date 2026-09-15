import React from 'react';
import { useApp } from '../context/AppContext';

export const HomeScreen: React.FC = () => {
  const {
    user,
    points,
    activeOrder,
    kiosks,
    navigateTo,
    setSelectedKiosk,
    setIsNotificationOpen,
    setIsPrimeModalOpen,
    notifications
  } = useApp();

  const hasUnread = notifications.some((n) => !n.read);

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen pb-24">
      {/* Header */}
      <header className="flex justify-between items-center px-4 py-4 sticky top-0 bg-[#F6F8FB] z-40 border-b border-transparent">
        <h2 className="text-lg font-semibold text-[#131b2e]">Halo, {user.name}</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsNotificationOpen(true)}
            className="relative p-1.5 hover:bg-slate-200/60 rounded-full transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <span className="material-symbols-outlined text-[#737785] text-[24px]">notifications</span>
            {hasUnread && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#D92D20] rounded-full border-2 border-white"></span>
            )}
          </button>
          
          <button
            onClick={() => setIsPrimeModalOpen(true)}
            className="w-9 h-9 rounded-full bg-[#c3c6d6] flex items-center justify-center border border-[#E4E9F2] shrink-0 text-white cursor-pointer overflow-hidden"
          >
            {user.avatarUrl ? (
              <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="material-symbols-outlined text-[#ffffff] text-[22px] fill">account_circle</span>
            )}
          </button>
        </div>
      </header>

      <main className="px-4 space-y-5 flex flex-col pt-1">
        {/* Hero Card (Points) */}
        <section
          onClick={() => navigateTo('points')}
          className="rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(15,23,42,0.06)] bg-gradient-to-br from-[#1b5fd9] to-[#17408F] text-white p-4 relative cursor-pointer group active:scale-[0.99] transition-transform"
        >
          {/* Subtle eco leaf watermark */}
          <div className="absolute top-0 right-0 -mr-4 -mt-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[120px] fill">eco</span>
          </div>

          <div className="flex justify-between items-start relative z-10">
            <div>
              <p className="text-xs font-medium opacity-80">Poin kamu</p>
              <p className="text-3xl font-bold tabular-nums mt-1 tracking-tight">
                {points.toLocaleString('id-ID')} <span className="text-lg font-semibold">poin</span>
              </p>
              <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                <span className="text-xs font-semibold bg-white/20 text-white px-2 py-0.5 rounded-md backdrop-blur-sm">
                  Setara potongan Rp{(points * 5).toLocaleString('id-ID')}
                </span>
                <span className="text-[10px] text-white/80 font-medium">
                  (1 poin = Rp5)
                </span>
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-2 relative z-10">
            <span className="text-xs font-semibold flex items-center gap-1 hover:underline text-white/90">
              Riwayat poin
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </span>
          </div>
        </section>

        {/* Main Actions */}
        <section className="grid grid-cols-1 gap-3">
          {/* Cetak Dokumen */}
          <button
            onClick={() => navigateTo('upload')}
            className="w-full text-left bg-white border border-[#E4E9F2] rounded-2xl p-4 flex items-center gap-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-[#0047b1] transition-all focus:outline-none focus:ring-2 focus:ring-[#0047b1] cursor-pointer group active:scale-[0.99]"
          >
            <div className="w-12 h-12 rounded-xl bg-[#E8F0FE] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[#0047b1] text-[26px] fill">print</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm text-[#131b2e]">Cetak dokumen</h3>
              <p className="text-xs text-[#64748B] mt-0.5">Unggah, atur, bayar, ambil di unit</p>
            </div>
            <span className="material-symbols-outlined text-[#737785] group-hover:text-[#0047b1] transition-colors">
              chevron_right
            </span>
          </button>

          {/* Setor Kertas */}
          <button
            onClick={() => navigateTo('recycle-intro')}
            className="w-full text-left bg-white border border-[#E4E9F2] rounded-2xl p-4 flex items-center gap-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] hover:border-[#006d43] transition-all focus:outline-none focus:ring-2 focus:ring-[#006d43] cursor-pointer group active:scale-[0.99]"
          >
            <div className="w-12 h-12 rounded-xl bg-[#E6F7EF] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-[#006d43] text-[26px] fill">recycling</span>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-sm text-[#006d43]">Setor kertas bekas</h3>
              <p className="text-xs text-[#64748B] mt-0.5">Dapat poin per lembar</p>
            </div>
            <span className="material-symbols-outlined text-[#737785] group-hover:text-[#006d43] transition-colors">
              chevron_right
            </span>
          </button>
        </section>

        {/* Active Orders */}
        {activeOrder && (
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-[#131b2e]">Pesanan berjalan</h2>
            <div
              onClick={() => navigateTo('success')}
              className="bg-white border border-[#E4E9F2] rounded-2xl p-4 flex flex-col gap-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)] cursor-pointer hover:border-blue-300 transition-all"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#737785] text-[20px]">description</span>
                  <span className="font-semibold text-sm text-[#131b2e] truncate max-w-[190px]">
                    {activeOrder.fileName}
                  </span>
                </div>
                <span className="text-xs bg-[#FFF6E5] text-[#C4530A] px-2.5 py-0.5 rounded-full font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse"></span>
                  Menunggu dicetak
                </span>
              </div>

              <div className="flex justify-between items-end border-t border-[#E4E9F2] pt-3 mt-1">
                <div>
                  <p className="text-xs text-[#64748B]">Kode Cetak</p>
                  <p className="text-2xl font-bold font-mono text-[#131b2e] tracking-wider">
                    {activeOrder.printCode}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateTo('success');
                  }}
                  className="text-sm font-semibold text-[#0047b1] hover:underline flex items-center gap-1 bg-[#E8F0FE] px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">qr_code_2</span>
                  Lihat Tiket
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Nearby Units */}
        <section className="space-y-2">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-[#131b2e]">Unit terdekat</h2>
            <span className="text-xs font-semibold text-[#0047b1]">{kiosks.length} unit aktif</span>
          </div>

          <div className="flex overflow-x-auto gap-3 pb-2 -mx-4 px-4 snap-x snap-mandatory hide-scrollbar">
            {kiosks.map((kiosk) => (
              <div
                key={kiosk.id}
                className="min-w-[280px] w-[85%] bg-white border border-[#E4E9F2] rounded-2xl p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex flex-col gap-2 snap-center"
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-sm text-[#131b2e] leading-tight">
                    {kiosk.name}
                    <br />
                    <span className="font-normal text-xs text-[#64748B]">{kiosk.location}</span>
                  </h3>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full shrink-0 font-medium ${
                      kiosk.status === 'Online'
                        ? 'bg-[#E6F7EF] text-[#0E7A4D]'
                        : 'bg-[#FFF6E5] text-[#C4530A]'
                    }`}
                  >
                    {kiosk.status === 'Online' ? 'Online' : `Antre ${kiosk.queueCount} pekerjaan`}
                  </span>
                </div>

                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-[#64748B] text-xs">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">inventory_2</span>
                    <span>Kertas {kiosk.paperLevel}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">water_drop</span>
                    <span>Tinta {kiosk.inkLevel}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    <span>{kiosk.operatingHours}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedKiosk(kiosk);
                    navigateTo('upload');
                  }}
                  className="text-xs font-bold text-[#0047b1] text-left hover:underline mt-2 pt-2 border-t border-slate-100 flex items-center justify-between cursor-pointer"
                >
                  <span>Cetak di Unit Ini</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Eco CTA Banner */}
        <section
          onClick={() => navigateTo('impact')}
          className="bg-[#E6F7EF] rounded-2xl border border-[#BDEACF] p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex items-center gap-3 cursor-pointer hover:border-emerald-400 transition-all"
        >
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 text-[#0E7A4D] shadow-sm border border-[#BDEACF]">
            <span className="material-symbols-outlined text-2xl fill">eco</span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-xs text-[#131b2e] leading-snug">
              Kamu telah selamatkan 42 pohon!
            </h4>
            <p className="text-[11px] text-[#424654] mt-0.5">
              Lihat grafik daur ulang kertas dan dampak lingkunganmu.
            </p>
          </div>
          <span className="material-symbols-outlined text-[#0E7A4D] text-[18px]">chevron_right</span>
        </section>
      </main>
    </div>
  );
};
