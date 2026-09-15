import React from 'react';
import { useApp } from '../context/AppContext';

export const RecycleSuccessScreen: React.FC = () => {
  const { points, totalSessionPoints, recycledSheets, setCurrentScreen, navigateTo } = useApp();

  const sessionPts = totalSessionPoints > 0 ? totalSessionPoints : 14;
  const countSheets = recycledSheets.length > 0 ? recycledSheets.length : 3;

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen pb-24 pt-16 flex flex-col">
      {/* TopAppBar */}
      <header className="bg-[#F6F8FB] border-b border-[#E4E9F2] fixed top-0 left-0 w-full z-40 flex items-center px-4 h-16 max-w-md mx-auto right-0">
        <button
          onClick={() => setCurrentScreen('home')}
          className="text-[#424654] hover:opacity-80 p-2 rounded-full cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-[#0047b1] text-center flex-1 pr-8">Setor Berhasil</h1>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 flex flex-col gap-4 w-full mt-2">
        {/* Success Hero Card */}
        <section className="bg-gradient-to-br from-[#006d43] to-[#005231] rounded-3xl p-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.06)] border border-[#E4E9F2] relative overflow-hidden text-white mt-2">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="relative z-10 flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl mb-1 text-[#7bf7b3] fill">
              check_circle
            </span>
            <p className="text-xs font-semibold text-[#7bf7b3]">Total Poin Baru</p>
            <h2 className="text-4xl font-bold font-mono tracking-tight">
              {points.toLocaleString('id-ID')} poin
            </h2>
            <p className="text-xs text-white/90">
              Setara potongan <strong>Rp{(points * 5).toLocaleString('id-ID')}</strong> (1 poin = Rp5)
            </p>
            <div className="bg-black/20 rounded-full px-4 py-1.5 mt-2 border border-white/10">
              <p className="text-xs text-white/95">
                Kamu baru saja menyelamatkan <strong>{countSheets} lembar kertas</strong> dari TPA.
              </p>
            </div>
          </div>
        </section>

        {/* Riwayat Terbaru */}
        <section className="bg-white rounded-3xl shadow-[0_8px_24px_rgba(15,23,42,0.04)] border border-[#E4E9F2] p-4 flex flex-col gap-3">
          <div className="flex justify-between items-center border-b border-[#E4E9F2] pb-2">
            <h3 className="text-sm font-bold text-[#131b2e]">Riwayat Terbaru</h3>
            <span className="material-symbols-outlined text-[#737785] text-[20px]">history</span>
          </div>

          <div className="flex items-center justify-between py-2 pl-4 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#006d43]"></div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm text-[#131b2e]">Setor kertas bekas</span>
              <span className="text-xs text-[#64748B]">FEB Undip · {countSheets} lembar</span>
            </div>
            <span className="text-xs font-bold text-[#0E7A4D] bg-[#E6F7EF] px-2.5 py-1 rounded-full">
              +{sessionPts} poin
            </span>
          </div>
        </section>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 mt-4">
          <button
            onClick={() => setCurrentScreen('home')}
            className="w-full h-12 bg-[#0047b1] hover:bg-[#17408F] text-white rounded-xl font-bold text-sm shadow-md transition-all active:scale-[0.98] cursor-pointer"
          >
            Ke Beranda
          </button>
          <button
            onClick={() => navigateTo('impact')}
            className="w-full h-12 bg-white border border-[#E4E9F2] text-[#0047b1] rounded-xl font-bold text-sm hover:bg-[#f2f3ff] transition-all cursor-pointer"
          >
            Lihat Dampakmu
          </button>
        </div>
      </main>
    </div>
  );
};
