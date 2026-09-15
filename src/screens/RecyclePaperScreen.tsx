import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const RecyclePaperScreen: React.FC = () => {
  const {
    recycledSheets,
    addRecycledSheet,
    resetRecyclingSession,
    totalSessionPoints,
    navigateTo,
    goBack,
    showToast
  } = useApp();

  const [isScanning, setIsScanning] = useState(false);
  const [activeStep, setActiveStep] = useState<'intro' | 'scanning'>('intro');

  const handleStartDeposit = () => {
    setActiveStep('scanning');
    if (recycledSheets.length === 0) {
      // populate sample detected items
      addRecycledSheet('Layak Pakai', 'Tinta tipis, satu sisi', 6);
      setTimeout(() => {
        addRecycledSheet('Dicacah', 'Kertas kusut/berwarna', 2);
      }, 500);
      setTimeout(() => {
        addRecycledSheet('Layak Pakai', 'Sisi belakang kosong', 6);
      }, 1000);
    }
  };

  const handleFeedOneMore = () => {
    setIsScanning(true);
    setTimeout(() => {
      const isReusable = Math.random() > 0.35;
      if (isReusable) {
        addRecycledSheet('Layak Pakai', 'Tinta tipis satu sisi, siap didaur ulang', 6);
        showToast('Kertas Layak Pakai terdeteksi! +6 poin');
      } else {
        addRecycledSheet('Dicacah', 'Kertas kusut / tinta tebal, diarahkan ke pencacah', 2);
        showToast('Kertas Dicacah terdeteksi! +2 poin');
      }
      setIsScanning(false);
    }, 600);
  };

  const handleFinish = () => {
    navigateTo('recycle-success');
  };

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col pt-16 pb-24">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-40 flex items-center px-4 h-16 bg-[#F6F8FB] border-b border-[#E4E9F2] max-w-md mx-auto right-0">
        <button
          onClick={goBack}
          className="text-[#0047b1] hover:opacity-80 p-2 rounded-full cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex-1 text-center pr-8">
          <h1 className="text-lg font-bold text-[#0047b1]">Setor Kertas Bekas</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-md mx-auto px-4 py-4 flex flex-col gap-4">
        {activeStep === 'intro' ? (
          <>
            {/* Hero Instruction Card */}
            <section className="bg-[#E6F7EF] rounded-3xl border border-[#E4E9F2] shadow-sm p-6 flex flex-col items-center text-center overflow-hidden relative">
              <div className="w-full h-48 mb-4 rounded-2xl overflow-hidden relative bg-white border border-[#E4E9F2] flex items-center justify-center p-2">
                <img
                  alt="Kiosk Slot Illustration"
                  className="object-contain w-full h-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyF5Woobt8nvn3uB17Xbm_P94SmNSnAj2JKoC2xMqE0OjCh6nkIJRw_QMwy11ccNGdJXGdKlXPrC0Ds_bnXdia8WPoxSQQGcFEpQN41vND5kT0B_IWEzjbKLIk8JqvN4xsbGGTLfeu3s8Nt6BfKCr2YfKUoYbHRCuqjBCFdcrBHFC3RgplEM4zlXcPGG7zspjun3BrghxqKXHbEcK8igTJWfIdRC-e1w9QTKCbQBov_lED3EYd-Gbn"
                />
              </div>

              <h2 className="text-lg font-bold text-[#006d43] mb-1">Masukkan Kertas ke Slot</h2>
              <p className="text-xs text-[#424654] max-w-[280px] leading-relaxed">
                Masukkan satu per satu lembar kertas bekas kamu ke slot mesin di bawah layar.
              </p>
            </section>

            {/* Privacy Proof Card */}
            <section className="bg-[#E6F7EF] rounded-2xl border border-[#E4E9F2] p-4 flex items-start gap-3 shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-full bg-[#7bf7b3] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[#007146] text-[20px] fill">lock</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xs text-[#006d43] font-bold uppercase tracking-wider mb-0.5">
                  Jaminan Privasi
                </span>
                <p className="text-xs font-semibold text-[#424654] leading-relaxed">
                  Sisi yang kosong akan digunakan untuk internal, sisi yang berisi akan dicacah.
                </p>
              </div>
            </section>

            {/* Start Button */}
            <div className="mt-auto pt-6">
              <button
                onClick={handleStartDeposit}
                className="w-full h-12 bg-[#006d43] hover:bg-[#005231] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                Mulai Masukkan Kertas
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Live Sensor Active Banner */}
            <div className="bg-[#FFF6E5] border border-[#FDE6C8] rounded-2xl p-3.5 flex items-center gap-3">
              <span className="material-symbols-outlined text-[#F5A623] text-[22px] animate-spin">
                memory
              </span>
              <p className="text-xs text-[#C4530A] font-semibold leading-tight">
                Proses Identifikasi Aktif. Sensor sedang mendeteksi kualitas kertas...
              </p>
            </div>

            {/* Points Counter Box */}
            <div className="bg-white rounded-3xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-5 text-center flex flex-col items-center">
              <span className="text-xs text-[#64748B] font-medium">Total Estimasi Poin</span>
              <h2 className="text-4xl font-bold text-[#0047b1] font-mono mt-1">
                {totalSessionPoints > 0 ? totalSessionPoints : 14} pts
              </h2>
              <p className="text-xs text-[#006d43] font-semibold mt-1">
                Setara potongan Rp{((totalSessionPoints > 0 ? totalSessionPoints : 14) * 5).toLocaleString('id-ID')} · 1 pt = Rp5
              </p>
            </div>

            {/* Detected Sheets List */}
            <div className="space-y-2.5">
              {(recycledSheets.length > 0
                ? recycledSheets
                : [
                    {
                      id: '1',
                      classification: 'Layak Pakai',
                      detail: 'Tinta tipis, satu sisi',
                      pointsEarned: 6
                    },
                    {
                      id: '2',
                      classification: 'Dicacah',
                      detail: 'Kertas kusut/berwarna',
                      pointsEarned: 2
                    },
                    {
                      id: '3',
                      classification: 'Layak Pakai',
                      detail: 'Sisi belakang kosong',
                      pointsEarned: 6
                    }
                  ]
              ).map((sheet, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#E4E9F2] p-3.5 flex items-center justify-between shadow-[0_4px_12px_rgba(15,23,42,0.02)] animate-in fade-in slide-in-from-bottom-2 duration-150"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#E8F0FE] rounded-xl flex items-center justify-center text-[#0047b1]">
                      <span className="material-symbols-outlined text-[20px]">description</span>
                    </div>
                    <div>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full inline-block mb-0.5 ${
                          sheet.classification === 'Layak Pakai'
                            ? 'bg-[#E6F7EF] text-[#0E7A4D]'
                            : 'bg-[#FFF6E5] text-[#C4530A]'
                        }`}
                      >
                        {sheet.classification}
                      </span>
                      <p className="text-xs text-[#131b2e] font-semibold">{sheet.detail}</p>
                    </div>
                  </div>

                  <span className="text-sm font-bold text-[#0E7A4D] font-mono">
                    +{sheet.pointsEarned} poin
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="space-y-2.5 mt-auto pt-4">
              <button
                onClick={handleFeedOneMore}
                disabled={isScanning}
                className="w-full h-11 bg-white hover:bg-slate-50 border border-[#006d43] text-[#006d43] font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                {isScanning ? 'Memindai Kertas...' : '+ Masukkan 1 Lembar Lagi'}
              </button>

              <button
                onClick={handleFinish}
                className="w-full h-12 bg-[#006d43] hover:bg-[#005231] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">check_circle</span>
                Selesai & Cek Poin
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};
