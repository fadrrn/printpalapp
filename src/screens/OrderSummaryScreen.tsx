import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const OrderSummaryScreen: React.FC = () => {
  const {
    selectedDoc,
    printSettings,
    updatePrintSettings,
    effectivePages,
    effectiveSheets,
    points,
    pointToUse,
    setPointToUse,
    usePointsDiscount,
    setUsePointsDiscount,
    calculateCost,
    navigateTo,
    goBack,
    setIsPrimeModalOpen,
    user
  } = useApp();

  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const { printCost, priorityFee, baseCost, discount, totalCost, pointsUsed } = calculateCost();
  const maxPointsAllowed = Math.min(points, Math.floor((baseCost * 0.5) / 5));

  return (
    <div className="bg-[#FAF8FF] text-[#131b2e] min-h-screen flex flex-col pb-36">
      {/* Top App Bar */}
      <header className="flex justify-between items-center w-full px-4 h-16 bg-[#F6F8FB] border-b border-[#c3c6d6] sticky top-0 z-40 max-w-xl mx-auto">
        <button
          onClick={goBack}
          className="text-[#424654] hover:bg-[#f2f3ff] transition-colors rounded-full p-2 flex items-center justify-center cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-[#0047b1] flex-1 text-center">
          Ringkasan pesanan
        </h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-3 max-w-xl mx-auto w-full">
        {/* Card 1: Dokumen */}
        <section className="bg-white border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] rounded-2xl p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0047b1]">description</span>
              <h2 className="font-semibold text-base text-[#131b2e]">Dokumen</h2>
            </div>
            <button
              onClick={() => navigateTo('settings')}
              className="text-sm font-semibold text-[#0047b1] hover:text-[#17408F] transition-colors cursor-pointer"
            >
              Ubah
            </button>
          </div>

          <div className="space-y-1.5 ml-7">
            <p className="font-bold text-sm text-[#131b2e]">{selectedDoc.name}</p>
            <div className="flex items-center gap-1.5 text-xs text-[#424654]">
              <span className="material-symbols-outlined text-[16px]">info</span>
              <span>{effectivePages} lembar setelah perbaikan</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#424654]">
              <span className="material-symbols-outlined text-[16px]">settings</span>
              <span>
                {printSettings.colorMode === 'bw' ? 'Hitam putih' : 'Warna'} -{' '}
                {printSettings.printSides === 'double' ? 'dua sisi' : 'satu sisi'} -{' '}
                {printSettings.copies} kopi
              </span>
            </div>
          </div>
        </section>

        {/* Card 2: Lokasi & mode */}
        <section className="bg-white border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] rounded-2xl p-4">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0047b1]">location_on</span>
              <h2 className="font-semibold text-base text-[#131b2e]">Lokasi & mode</h2>
            </div>
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="text-sm font-semibold text-[#0047b1] hover:text-[#17408F] transition-colors cursor-pointer"
            >
              Ubah
            </button>
          </div>

          <div className="space-y-2 ml-7">
            <p className="font-bold text-sm text-[#131b2e]">
              {printSettings.locationName} – {printSettings.locationSubtext}
            </p>
            <div className="flex items-center justify-between text-xs text-[#424654] bg-[#f8fafd] p-2 rounded-xl border border-[#E4E9F2]">
              <div className="flex items-center gap-1.5">
                <span className={`material-symbols-outlined text-[16px] ${printSettings.priorityPrint ? 'text-[#F5A623] fill' : 'text-[#0047b1]'}`}>
                  {printSettings.priorityPrint ? 'bolt' : 'print'}
                </span>
                <span className="font-medium">
                  {printSettings.priorityPrint ? 'Priority Printlane ⚡' : 'Jalur Reguler (Standar)'}
                </span>
                {printSettings.priorityPrint && (
                  <span className="text-[10px] font-bold bg-[#FFF6E5] text-[#C4530A] px-1.5 py-0.5 rounded">
                    {user.isPrime ? 'Prime Free' : '+Rp2.000'}
                  </span>
                )}
              </div>
              <button
                onClick={() => updatePrintSettings({ priorityPrint: !printSettings.priorityPrint })}
                className="text-[11px] font-bold text-[#0047b1] hover:underline cursor-pointer"
              >
                {printSettings.priorityPrint ? 'Ganti Reguler' : '+ Pakai Priority'}
              </button>
            </div>
          </div>
        </section>

        {/* Card 3: Pakai Poin */}
        <section className="bg-white border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] rounded-2xl p-4 overflow-hidden relative">
          {/* Green accent line */}
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#006d43]"></div>

          <div className="flex justify-between items-center mb-3 pl-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#006d43] fill">stars</span>
              <h2 className="font-semibold text-base text-[#131b2e]">Pakai poin</h2>
            </div>
            <span className="bg-[#E6F7EF] text-[#0E7A4D] text-xs font-semibold px-2.5 py-1 rounded-full">
              Tersedia {points.toLocaleString('id-ID')} poin (Rp{(points * 5).toLocaleString('id-ID')})
            </span>
          </div>

          <div className="pl-2 mt-3">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <span className="font-semibold text-sm text-[#131b2e] block">
                  Pakai poin sebagai potongan
                </span>
                <span className="text-[11px] text-[#64748B]">
                  1 poin bernilai <strong>Rp5</strong>
                </span>
              </div>
              <div className="relative">
                <input
                  type="checkbox"
                  checked={usePointsDiscount}
                  onChange={(e) => setUsePointsDiscount(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-[#c3c6d6] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#006d43]"></div>
              </div>
            </label>

            {usePointsDiscount && (
              <div className="mt-4 space-y-2.5">
                <div className="flex justify-between items-center text-sm text-[#131b2e] bg-[#f2fdf7] p-2.5 rounded-xl border border-[#d1fae5]">
                  <div>
                    <span className="font-bold text-[#131b2e]">
                      {Math.min(pointToUse, maxPointsAllowed).toLocaleString('id-ID')} poin
                    </span>
                    <span className="text-xs text-[#64748B] ml-1.5">
                      (× Rp5)
                    </span>
                  </div>
                  <span className="font-bold text-[#006d43] text-base">
                    -Rp{(Math.min(pointToUse, maxPointsAllowed) * 5).toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="space-y-1">
                  <input
                    type="range"
                    min="0"
                    max={maxPointsAllowed}
                    step={maxPointsAllowed > 100 ? 10 : 1}
                    value={Math.min(pointToUse, maxPointsAllowed)}
                    onChange={(e) => setPointToUse(Number(e.target.value))}
                    className="w-full h-2 bg-[#eaedff] rounded-lg appearance-none cursor-pointer accent-[#006d43]"
                  />
                  <div className="flex justify-between items-center text-[11px] text-[#64748B]">
                    <span>0 poin</span>
                    <button
                      type="button"
                      onClick={() => setPointToUse(maxPointsAllowed)}
                      className="text-[#006d43] font-bold hover:underline cursor-pointer"
                    >
                      Pakai Maksimal ({maxPointsAllowed} poin)
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-[#737785] mt-1">
                  1 poin bernilai <strong>Rp5</strong>. Poin hanya bisa dipakai untuk potongan cetak dan tidak bisa dicairkan.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Card 4: Rincian biaya */}
        <section className="bg-white border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-[#0047b1]">receipt_long</span>
            <h2 className="font-semibold text-base text-[#131b2e]">Rincian biaya</h2>
          </div>

          <div className="space-y-2.5 ml-7">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#424654]">
                Cetak {printSettings.colorMode === 'bw' ? 'hitam putih' : 'warna'}{' '}
                {effectivePages} lembar {printSettings.copies > 1 ? `× ${printSettings.copies} kopi` : ''}
              </span>
              <span className="font-medium text-[#131b2e] tabular-nums">
                Rp{printCost.toLocaleString('id-ID')}
              </span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-[#424654] flex items-center gap-1">
                <span>Priority Printlane</span>
                {printSettings.priorityPrint && (
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-1.5 py-0.2 rounded">
                    ⚡ Prioritas
                  </span>
                )}
              </span>
              <span className="font-medium text-[#131b2e] tabular-nums">
                {printSettings.priorityPrint
                  ? user.isPrime
                    ? 'Gratis (Prime)'
                    : `+Rp${priorityFee.toLocaleString('id-ID')}`
                  : 'Rp0'}
              </span>
            </div>

            {usePointsDiscount && discount > 0 && (
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#424654] flex items-center gap-1">
                  <span>Potongan poin</span>
                  <span className="text-[10px] bg-[#E6F7EF] text-[#0E7A4D] font-bold px-1.5 py-0.5 rounded border border-[#BDEACF]">
                    {pointsUsed} poin × Rp5
                  </span>
                </span>
                <span className="font-semibold text-[#006d43] tabular-nums">
                  -Rp{discount.toLocaleString('id-ID')}
                </span>
              </div>
            )}

            <hr className="border-t border-[#E4E9F2] my-2" />

            <div className="flex justify-between items-center pt-1">
              <span className="font-bold text-sm text-[#131b2e]">Total bayar</span>
              <span className="text-xl font-bold text-[#0047b1] tabular-nums">
                Rp{totalCost.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </section>

        {/* Upsell Strip */}
        <section className="bg-[#FFF6E5] rounded-2xl p-3.5 flex items-center justify-between border border-[#fde68a]">
          <div className="flex items-start gap-2.5 flex-1">
            <span className="material-symbols-outlined text-[#F5A623] mt-0.5 fill">
              workspace_premium
            </span>
            <p className="text-xs text-[#131b2e] pr-2 leading-relaxed">
              <strong className="text-[#C4530A]">Anggota Prime Rp25.000/bulan</strong> hemat lebih
              banyak per lembar dan Priority gratis.
            </p>
          </div>
          <button
            onClick={() => setIsPrimeModalOpen(true)}
            className="text-xs font-bold text-[#C4530A] whitespace-nowrap px-3 py-2 rounded-xl hover:bg-amber-100/60 transition-colors cursor-pointer"
          >
            Lihat Prime
          </button>
        </section>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white border-t border-[#c3c6d6] shadow-[0_-8px_24px_rgba(15,23,42,0.06)] p-4 max-w-xl mx-auto right-0">
        <button
          onClick={() => navigateTo('payment')}
          className="w-full bg-[#0047b1] text-white text-sm font-bold py-3.5 px-6 rounded-xl min-h-[48px] hover:bg-[#17408F] active:scale-[0.98] transition-all flex justify-center items-center gap-2 shadow-[0_4px_12px_rgba(0,71,177,0.2)] cursor-pointer"
        >
          Bayar Rp{totalCost.toLocaleString('id-ID')}
        </button>
      </div>

      {/* Location Picker Sheet */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 animate-in slide-in-from-bottom-6 duration-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-base text-slate-900">Pilih Lokasi Kiosk</h3>
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="space-y-2.5 mb-6">
              {[
                { name: 'PrintPal FEB Undip', sub: 'Lobi Gedung C' },
                { name: 'PrintPal FIB Undip', sub: 'Perpustakaan Lt. 1' },
                { name: 'PrintPal Perpus Pusat', sub: 'Gedung Widya Puraya' },
                { name: 'PrintPal FSM Undip', sub: 'Gedung Acintya Prasada' }
              ].map((loc, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    updatePrintSettings({
                      locationName: loc.name,
                      locationSubtext: loc.sub
                    });
                    setIsLocationModalOpen(false);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer flex justify-between items-center hover:bg-blue-50/50 transition-colors ${
                    printSettings.locationName === loc.name
                      ? 'border-[#0047b1] bg-[#E8F0FE]'
                      : 'border-[#E4E9F2]'
                  }`}
                >
                  <div>
                    <h4 className="font-semibold text-sm text-slate-900">{loc.name}</h4>
                    <p className="text-xs text-slate-500">{loc.sub}</p>
                  </div>
                  {printSettings.locationName === loc.name && (
                    <span className="material-symbols-outlined text-[#0047b1] font-bold">check</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
