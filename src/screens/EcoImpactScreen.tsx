import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const EcoImpactScreen: React.FC = () => {
  const { goBack } = useApp();
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const weeklyData = [
    { day: 'Sen', count: 12, heightPct: 40 },
    { day: 'Sel', count: 20, heightPct: 65 },
    { day: 'Rab', count: 26, heightPct: 85 },
    { day: 'Kam', count: 15, heightPct: 50 },
    { day: 'Jum', count: 29, heightPct: 95 },
    { day: 'Sab', count: 9, heightPct: 30 },
    { day: 'Min', count: 4, heightPct: 15 }
  ];

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col pb-24">
      {/* Header */}
      <header className="flex justify-between items-center w-full px-4 h-16 bg-[#F6F8FB] border-b border-[#E4E9F2] sticky top-0 z-40 max-w-lg mx-auto">
        <button
          onClick={goBack}
          aria-label="Kembali"
          className="text-[#131b2e] flex items-center justify-center p-2 rounded-full hover:bg-[#f2f3ff] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-[#131b2e]">Dampak Lingkungan</h1>
        <div className="w-10"></div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-1 px-4 py-4 flex flex-col gap-3.5 max-w-lg mx-auto w-full">
        {/* Hero Card */}
        <section className="bg-gradient-to-br from-[#17A66A] to-[#0E7A4D] rounded-3xl p-6 text-white shadow-[0_8px_24px_rgba(15,23,42,0.04)] relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 -mr-6 -mt-6 opacity-20 pointer-events-none">
            <span className="material-symbols-outlined text-[120px] fill">eco</span>
          </div>

          <div className="relative z-10 flex flex-col gap-1.5">
            <p className="text-xs font-semibold text-white/90">Kamu telah menyelamatkan</p>
            <div className="flex items-baseline gap-2">
              <h2 className="text-4xl font-bold font-mono tabular-nums">42</h2>
              <span className="text-xl font-bold">Pohon</span>
            </div>
            <p className="text-xs mt-1 text-white/90 tabular-nums">
              Setara dengan <strong>2.100 lembar kertas</strong> yang dihemat.
            </p>
          </div>
        </section>

        {/* Information Card */}
        <section className="bg-[#E6F7EF] rounded-2xl p-4 border border-[#E4E9F2] shadow-sm flex items-start gap-3">
          <span className="material-symbols-outlined text-[#0E7A4D] mt-0.5 text-[20px] fill">
            info
          </span>
          <p className="text-xs text-[#131b2e] leading-relaxed">
            Setiap lembar yang kamu setor membantu mengurangi penebangan pohon di hutan industri.
          </p>
        </section>

        {/* Statistik Mingguan */}
        <section className="bg-white rounded-3xl p-4 border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex flex-col gap-3">
          <h3 className="font-bold text-sm text-[#131b2e]">Statistik Mingguan</h3>

          {/* Bar Chart Area */}
          <div className="h-48 w-full relative flex items-end pt-8 pb-2">
            {/* Y-Axis Grid Lines & Labels */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-7 pt-7">
              <div className="flex items-center gap-2 w-full">
                <span className="text-[10px] text-[#64748B] w-4 font-mono">30</span>
                <div className="flex-1 border-t border-[#E4E9F2] border-dashed"></div>
              </div>
              <div className="flex items-center gap-2 w-full">
                <span className="text-[10px] text-[#64748B] w-4 font-mono">20</span>
                <div className="flex-1 border-t border-[#E4E9F2] border-dashed"></div>
              </div>
              <div className="flex items-center gap-2 w-full">
                <span className="text-[10px] text-[#64748B] w-4 font-mono">10</span>
                <div className="flex-1 border-t border-[#E4E9F2] border-dashed"></div>
              </div>
              <div className="flex items-center gap-2 w-full">
                <span className="text-[10px] text-[#64748B] w-4 font-mono">0</span>
                <div className="flex-1 border-t border-[#E4E9F2]"></div>
              </div>
            </div>

            {/* Bars Container */}
            <div className="relative z-10 flex-1 flex items-end justify-between gap-2 ml-6 h-full">
              {weeklyData.map((item, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="flex flex-col items-center gap-1.5 flex-1 group h-full justify-end cursor-pointer"
                >
                  <div
                    className={`w-full rounded-t-md transition-all duration-300 relative ${
                      hoveredBar === idx ? 'bg-[#0E7A4D]' : 'bg-[#17A66A]'
                    }`}
                    style={{ height: `${item.heightPct}%` }}
                  >
                    <span
                      className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#0E7A4D] bg-emerald-50 px-1.5 py-0.5 rounded shadow-sm transition-opacity font-mono ${
                        hoveredBar === idx ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {item.count}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#64748B] font-medium">{item.day}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-[11px] text-[#64748B] italic">
            Sumber data: Sensor baki hasil unit FEB Undip.
          </p>
        </section>

        {/* Hasil Daur Ulang */}
        <section className="bg-white rounded-3xl p-4 border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex flex-col gap-3">
          <h3 className="font-bold text-sm text-[#131b2e]">Hasil Daur Ulang</h3>
          <div className="flex items-center gap-6">
            {/* Donut Chart Area */}
            <div
              className="relative w-28 h-28 rounded-full flex-shrink-0 shadow-sm"
              style={{
                background: 'conic-gradient(#17A66A 0% 70%, #0E7A4D 70% 100%)'
              }}
            >
              {/* Inner hole for donut */}
              <div className="absolute inset-3.5 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                <span className="font-bold text-base text-[#131b2e] font-mono tabular-nums">
                  210
                </span>
                <span className="text-[10px] text-[#64748B]">Total</span>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-[#17A66A] mt-1 flex-shrink-0"></div>
                <div>
                  <p className="font-bold text-xs text-[#131b2e]">Layak Pakai (70%)</p>
                  <p className="text-[11px] text-[#64748B] tabular-nums">147 lembar</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-3 h-3 rounded-full bg-[#0E7A4D] mt-1 flex-shrink-0"></div>
                <div>
                  <p className="font-bold text-xs text-[#131b2e]">Dicacah (30%)</p>
                  <p className="text-[11px] text-[#64748B] tabular-nums">63 lembar</p>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-[#64748B] italic mt-1">
            Sumber data: Sensor pemilah gerbang atas.
          </p>
        </section>
      </main>
    </div>
  );
};
