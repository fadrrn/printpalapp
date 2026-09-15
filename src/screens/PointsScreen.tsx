import React from 'react';
import { useApp } from '../context/AppContext';

export const PointsScreen: React.FC = () => {
  const { points, transactions, navigateTo, goBack } = useApp();

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen pb-24 flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-40 bg-[#F6F8FB] border-b border-[#E4E9F2]">
        <div className="flex items-center justify-between px-4 h-16 w-full max-w-md mx-auto">
          <button
            onClick={goBack}
            className="text-[#0047b1] hover:bg-[#f2f3ff] transition-colors p-2 rounded-full flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold text-[#131b2e] flex-1 text-center">Riwayat Poin</h1>
          <div className="w-10"></div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 w-full max-w-md mx-auto mt-16 px-4 pt-4 space-y-5">
        {/* Merged Summary Section */}
        <section className="bg-white rounded-3xl p-5 shadow-[0_8px_24px_rgba(15,23,42,0.04)] border border-[#E4E9F2] relative overflow-hidden flex flex-col">
          {/* Decorative blue water splash */}
          <div className="absolute top-0 right-0 w-36 h-36 bg-[#E8F0FE] rounded-bl-full opacity-60 pointer-events-none"></div>

          <div className="flex justify-between items-start relative z-10 mb-4">
            <div className="space-y-1">
              <p className="text-xs text-[#424654] font-medium">Total Poin Kamu</p>
              <div className="flex items-baseline space-x-2">
                <h2 className="text-4xl font-bold text-[#0047b1] tabular-nums tracking-tight">
                  {points.toLocaleString('id-ID')}
                </h2>
                <span className="text-lg font-semibold text-[#0047b1]">poin</span>
              </div>
              <div className="flex items-center gap-2 flex-wrap mt-1">
                <p className="text-xs text-[#0047b1] bg-[#E8F0FE] px-2.5 py-1 rounded-md font-semibold">
                  Setara potongan Rp{(points * 5).toLocaleString('id-ID')}
                </p>
                <span className="text-[11px] text-[#0E7A4D] font-bold bg-[#E6F7EF] px-2 py-0.5 rounded border border-[#BDEACF]">
                  1 poin = Rp5
                </span>
              </div>
            </div>
          </div>

          <div className="bg-[#E6F7EF] rounded-2xl p-3 flex items-center space-x-3 border border-[#0E7A4D]/20 mb-4">
            <div className="bg-white p-2 rounded-xl text-[#0E7A4D] shadow-sm flex-shrink-0">
              <span className="material-symbols-outlined text-[20px] fill">eco</span>
            </div>
            <p className="text-xs text-[#131b2e] leading-snug">
              Kamu telah menghemat <strong className="text-[#0E7A4D]">12 lembar kertas</strong> bulan ini.
            </p>
          </div>

          <button
            onClick={() => navigateTo('impact')}
            className="w-full bg-[#f2f3ff] hover:bg-[#eaedff] transition-colors border border-[#E4E9F2] rounded-xl py-2.5 flex items-center justify-center space-x-2 text-[#0047b1] active:scale-[0.98] cursor-pointer"
          >
            <span className="text-xs font-bold">Lihat Selengkapnya</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </section>

        {/* Transaction List */}
        <section className="space-y-2.5">
          <h3 className="text-base font-bold text-[#131b2e]">Transaksi Terakhir</h3>
          <div className="bg-white rounded-3xl shadow-[0_8px_24px_rgba(15,23,42,0.04)] border border-[#E4E9F2] overflow-hidden divide-y divide-[#E4E9F2]/60">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 hover:bg-[#f2f3ff] transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`p-2 rounded-xl flex items-center justify-center ${
                      tx.points > 0
                        ? 'bg-[#E6F7EF] text-[#0E7A4D]'
                        : 'bg-[#eaedff] text-[#424654]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {tx.points > 0 ? 'recycling' : 'print'}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-[#131b2e]">{tx.title}</p>
                    <p className="text-xs text-[#424654]">{tx.subtitle}</p>
                  </div>
                </div>

                <span
                  className={`text-sm font-bold tabular-nums ${
                    tx.points > 0 ? 'text-[#0E7A4D]' : 'text-[#131b2e]'
                  }`}
                >
                  {tx.points > 0 ? `+${tx.points} poin` : `${tx.points} poin`}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
