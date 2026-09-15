import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const PrintSettingsScreen: React.FC = () => {
  const {
    selectedDoc,
    printSettings,
    updatePrintSettings,
    navigateTo,
    goBack,
    effectivePages,
    calculateCost,
    user
  } = useApp();

  const [pageRangeMode, setPageRangeMode] = useState<'all' | 'custom'>(printSettings.pageSelection);
  const [customRange, setCustomRange] = useState(printSettings.customPages || '');

  const pricePerPage = printSettings.colorMode === 'bw' ? 500 : 1000;
  const printCost = effectivePages * pricePerPage * printSettings.copies;
  const priorityFee = printSettings.priorityPrint ? (user.isPrime ? 0 : 2000) : 0;
  const estimatedCost = printCost + priorityFee;

  const handleCopiesChange = (delta: number) => {
    const newCopies = Math.max(1, Math.min(20, printSettings.copies + delta));
    updatePrintSettings({ copies: newCopies });
  };

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col pt-16 pb-48">
      {/* Top App Bar */}
      <header className="bg-[#F6F8FB] fixed top-0 left-0 w-full z-40 border-b border-[#E4E9F2] flex justify-between items-center px-4 h-16 max-w-2xl mx-auto right-0">
        <div className="flex items-center gap-3">
          <button
            onClick={goBack}
            className="text-[#0047b1] hover:bg-[#f2f3ff] transition-colors p-2 rounded-full cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold text-[#0047b1]">Atur cetakan</h1>
        </div>
        <button className="text-[#0047b1] hover:bg-[#f2f3ff] transition-colors p-2 rounded-full cursor-pointer">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-4 flex flex-col gap-4 max-w-2xl mx-auto w-full">
        {/* Progress Bar */}
        <div className="w-full flex gap-1.5 px-1 pt-1">
          <div className="h-1.5 flex-1 bg-[#0047b1] rounded-full"></div>
          <div className="h-1.5 flex-1 bg-[#0047b1] rounded-full"></div>
          <div className="h-1.5 flex-1 bg-[#c3c6d6] rounded-full"></div>
          <div className="h-1.5 flex-1 bg-[#c3c6d6] rounded-full"></div>
        </div>

        {/* Document Thumbnail Card */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-3.5 flex items-center justify-between mt-1">
          <div className="flex items-center gap-3">
            <div className="w-12 h-14 bg-[#e2e7ff] rounded-xl flex items-center justify-center text-[#1b5fd9]">
              <span className="material-symbols-outlined text-[30px] fill">description</span>
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm text-[#131b2e] truncate max-w-[180px]">
                {selectedDoc.name}
              </span>
              <span className="text-xs text-[#64748B]">{selectedDoc.pages} halaman</span>
            </div>
          </div>
          <button
            onClick={() => navigateTo('upload')}
            className="text-[#0047b1] text-xs font-bold px-3 py-1.5 hover:bg-[#E8F0FE] rounded-lg transition-colors cursor-pointer"
          >
            Ganti berkas
          </button>
        </div>

        {/* Setting: Warna cetak */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 flex flex-col gap-2">
          <h2 className="font-semibold text-sm text-[#131b2e] mb-1">Warna cetak</h2>
          <div className="flex flex-col gap-2.5">
            {/* Hitam Putih */}
            <label
              onClick={() => updatePrintSettings({ colorMode: 'bw' })}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                printSettings.colorMode === 'bw'
                  ? 'border-[#0047b1] bg-[#E8F0FE]'
                  : 'border-[#E4E9F2] bg-white hover:bg-[#f2f3ff]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    printSettings.colorMode === 'bw' ? 'text-[#0047b1] fill' : 'text-[#737785]'
                  }`}
                >
                  {printSettings.colorMode === 'bw' ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-[#131b2e]">Hitam putih</span>
                  <span className="text-xs text-[#64748B]">Rp500/lembar</span>
                </div>
              </div>
            </label>

            {/* Warna */}
            <label
              onClick={() => updatePrintSettings({ colorMode: 'color' })}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                printSettings.colorMode === 'color'
                  ? 'border-[#0047b1] bg-[#E8F0FE]'
                  : 'border-[#E4E9F2] bg-white hover:bg-[#f2f3ff]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    printSettings.colorMode === 'color' ? 'text-[#0047b1] fill' : 'text-[#737785]'
                  }`}
                >
                  {printSettings.colorMode === 'color' ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-[#131b2e]">Warna</span>
                  <span className="text-xs text-[#64748B]">Rp1.000/lembar</span>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Setting: Sisi cetak */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 flex flex-col gap-2">
          <h2 className="font-semibold text-sm text-[#131b2e] mb-1">Sisi cetak</h2>
          <div className="flex flex-col gap-2.5">
            {/* Satu Sisi */}
            <label
              onClick={() => updatePrintSettings({ printSides: 'single' })}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                printSettings.printSides === 'single'
                  ? 'border-[#0047b1] bg-[#E8F0FE]'
                  : 'border-[#E4E9F2] bg-white hover:bg-[#f2f3ff]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    printSettings.printSides === 'single' ? 'text-[#0047b1] fill' : 'text-[#737785]'
                  }`}
                >
                  {printSettings.printSides === 'single' ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
                <span className="font-semibold text-sm text-[#131b2e]">Satu sisi</span>
              </div>
            </label>

            {/* Dua Sisi (Hemat Kertas) */}
            <label
              onClick={() => updatePrintSettings({ printSides: 'double' })}
              className={`flex items-center justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                printSettings.printSides === 'double'
                  ? 'border-[#0047b1] bg-[#E8F0FE]'
                  : 'border-[#E4E9F2] bg-white hover:bg-[#f2f3ff]'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    printSettings.printSides === 'double' ? 'text-[#0047b1] fill' : 'text-[#737785]'
                  }`}
                >
                  {printSettings.printSides === 'double' ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-sm text-[#131b2e]">Dua sisi</span>
                    <span className="material-symbols-outlined text-[#0E7A4D] text-[16px] fill">eco</span>
                  </div>
                  <span className="text-xs text-[#0E7A4D] font-medium">(hemat kertas)</span>
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Setting: Ukuran kertas */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 flex flex-col gap-2">
          <h2 className="font-semibold text-sm text-[#131b2e] mb-1">Ukuran kertas</h2>
          <div className="relative w-full">
            <select
              className="w-full appearance-none bg-[#f2f3ff] border border-[#E4E9F2] text-[#131b2e] font-semibold text-sm rounded-xl px-4 py-3 cursor-not-allowed"
              disabled
              value="A4"
            >
              <option value="A4">A4 (210 x 297 mm)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#737785]">
              <span className="material-symbols-outlined text-[20px]">expand_more</span>
            </div>
          </div>
          <span className="text-xs text-[#64748B] mt-1 flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">info</span> Unit hanya melayani A4
          </span>
        </div>

        {/* Setting: Halaman yang dicetak */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 flex flex-col gap-2">
          <h2 className="font-semibold text-sm text-[#131b2e] mb-1">Halaman yang dicetak</h2>
          <div className="flex flex-col gap-2">
            <label
              onClick={() => {
                setPageRangeMode('all');
                updatePrintSettings({ pageSelection: 'all' });
              }}
              className="flex items-center gap-3 cursor-pointer p-2.5 rounded-xl hover:bg-[#f2f3ff] transition-colors"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  pageRangeMode === 'all' ? 'text-[#0047b1] fill' : 'text-[#737785]'
                }`}
              >
                {pageRangeMode === 'all' ? 'radio_button_checked' : 'radio_button_unchecked'}
              </span>
              <span className="font-semibold text-sm text-[#131b2e]">Semua halaman</span>
            </label>

            <label
              onClick={() => {
                setPageRangeMode('custom');
                updatePrintSettings({ pageSelection: 'custom' });
              }}
              className="flex items-center gap-3 cursor-pointer p-2.5 rounded-xl hover:bg-[#f2f3ff] transition-colors"
            >
              <span
                className={`material-symbols-outlined text-[20px] ${
                  pageRangeMode === 'custom' ? 'text-[#0047b1] fill' : 'text-[#737785]'
                }`}
              >
                {pageRangeMode === 'custom' ? 'radio_button_checked' : 'radio_button_unchecked'}
              </span>
              <span className="font-semibold text-sm text-[#131b2e] whitespace-nowrap">Rentang halaman</span>
              <input
                className="ml-auto w-full max-w-[130px] bg-white border border-[#E4E9F2] rounded-xl px-3 py-1.5 text-xs text-right placeholder-[#64748B] focus:border-[#0047b1] focus:outline-none"
                disabled={pageRangeMode !== 'custom'}
                placeholder="1-12, 15"
                type="text"
                value={customRange}
                onChange={(e) => {
                  setCustomRange(e.target.value);
                  updatePrintSettings({ customPages: e.target.value });
                }}
              />
            </label>
          </div>
        </div>

        {/* Setting: Jumlah kopi */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 flex items-center justify-between">
          <h2 className="font-semibold text-sm text-[#131b2e]">Jumlah kopi</h2>
          <div className="flex items-center gap-3 bg-[#f2f3ff] rounded-xl p-1 border border-[#E4E9F2]">
            <button
              onClick={() => handleCopiesChange(-1)}
              disabled={printSettings.copies <= 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-[#737785] hover:bg-white transition-colors disabled:opacity-40 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">remove</span>
            </button>
            <span className="font-bold text-sm text-[#131b2e] w-6 text-center tabular-nums">
              {printSettings.copies}
            </span>
            <button
              onClick={() => handleCopiesChange(1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-[#0047b1] bg-white shadow-sm border border-[#E4E9F2] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
            </button>
          </div>
        </div>

        {/* Setting: Jalur antrean cetak (Priority Printlane) */}
        <div className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#0047b1]">bolt</span>
              <h2 className="font-semibold text-sm text-[#131b2e]">Jalur antrean cetak</h2>
            </div>
            {printSettings.priorityPrint && (
              <span className="text-[11px] font-bold bg-[#FFF6E5] text-[#C4530A] px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-[#FDE6C8]">
                <span className="material-symbols-outlined text-[13px] fill">bolt</span>
                Prioritas Aktif
              </span>
            )}
          </div>

          <p className="text-xs text-[#64748B]">
            Pilih jalur antrean pencetakan dokumen di unit Kiosk PrintPal.
          </p>

          <div className="flex flex-col gap-2.5">
            {/* Jalur Reguler */}
            <label
              onClick={() => updatePrintSettings({ priorityPrint: false })}
              className={`flex items-start justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                !printSettings.priorityPrint
                  ? 'border-[#0047b1] bg-[#E8F0FE]'
                  : 'border-[#E4E9F2] bg-white hover:bg-[#f2f3ff]'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] mt-0.5 ${
                    !printSettings.priorityPrint ? 'text-[#0047b1] fill' : 'text-[#737785]'
                  }`}
                >
                  {!printSettings.priorityPrint ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-sm text-[#131b2e]">Jalur Reguler</span>
                  <span className="text-xs text-[#64748B] mt-0.5">
                    Antrean standar sesuai urutan kedatangan di unit kiosk
                  </span>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#424654] px-2.5 py-1 bg-slate-100 rounded-lg shrink-0 ml-2">
                Standar (Rp0)
              </span>
            </label>

            {/* Priority Printlane */}
            <label
              onClick={() => updatePrintSettings({ priorityPrint: true })}
              className={`flex items-start justify-between p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                printSettings.priorityPrint
                  ? 'border-[#0047b1] bg-gradient-to-r from-[#E8F0FE] to-[#eff4ff]'
                  : 'border-[#E4E9F2] bg-white hover:bg-[#f2f3ff]'
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] mt-0.5 ${
                    printSettings.priorityPrint ? 'text-[#0047b1] fill' : 'text-[#737785]'
                  }`}
                >
                  {printSettings.priorityPrint ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-bold text-sm text-[#131b2e]">Priority Printlane</span>
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#F5A623] text-white shadow-xs">
                      <span className="material-symbols-outlined text-[12px] fill">bolt</span>
                      Bebas Antre
                    </span>
                  </div>
                  <span className="text-xs text-[#424654] mt-1">
                    Cetak langsung diprioritaskan di unit tanpa menunggu giliran antrean reguler
                  </span>
                  {user.isPrime && (
                    <span className="text-[11px] font-semibold text-[#0E7A4D] mt-1 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                      Gratis dengan langganan Prime kamu!
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0 ml-2">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg inline-block ${
                    user.isPrime
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-blue-100 text-[#0047b1]'
                  }`}
                >
                  {user.isPrime ? 'Gratis (Prime)' : '+Rp2.000'}
                </span>
              </div>
            </label>
          </div>
        </div>
      </main>

      {/* Bottom Action Area with Live Price Card */}
      <div className="fixed bottom-0 left-0 w-full z-40 flex flex-col max-w-2xl mx-auto right-0">
        {/* Live Price Card */}
        <div className="bg-[#E8F0FE] border-t border-x border-[#E4E9F2] rounded-t-2xl p-4 shadow-[0_-4px_16px_rgba(15,23,42,0.05)] mx-4 mb-[-8px] pb-4 z-10 relative">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-[#424654]">
              {effectivePages} lembar {printSettings.colorMode === 'bw' ? 'hitam putih' : 'warna'}{' '}
              {printSettings.copies > 1 ? `× ${printSettings.copies} kopi` : ''}
            </span>
            <span className="text-xs text-[#424654] tabular-nums">
              Rp{printCost.toLocaleString('id-ID')}
            </span>
          </div>

          {printSettings.priorityPrint && (
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-[#424654] flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-[#F5A623] fill">bolt</span>
                Priority Printlane (Bebas Antre)
              </span>
              <span className="text-xs font-bold text-[#0047b1] tabular-nums">
                {user.isPrime ? 'Gratis (Prime)' : `+Rp${priorityFee.toLocaleString('id-ID')}`}
              </span>
            </div>
          )}

          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-bold text-[#131b2e]">Estimasi total</span>
            <span className="text-xl font-bold text-[#0047b1] tabular-nums">
              Rp{estimatedCost.toLocaleString('id-ID')}
            </span>
          </div>
          <div className="border-t border-[#c3c6d6]/40 mt-2 pt-2 flex items-center gap-1 text-[11px] text-[#64748B]">
            <span className="material-symbols-outlined text-[14px]">info</span>
            <span>Harga final dihitung setelah pratinjau & diskon poin.</span>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="bg-white border-t border-[#c3c6d6] shadow-[0_-8px_24px_rgba(15,23,42,0.04)] px-4 py-3 flex gap-3 items-center relative z-20 h-20">
          <button
            onClick={goBack}
            className="flex-1 border border-[#737785] text-[#131b2e] font-semibold text-sm py-3 rounded-xl hover:bg-slate-50 transition-colors h-12 flex items-center justify-center cursor-pointer"
          >
            Kembali
          </button>
          <button
            onClick={() => navigateTo('ai-checker')}
            className="flex-[2] bg-[#0047b1] text-white font-semibold text-sm py-3 rounded-xl hover:bg-[#1b5fd9] transition-colors h-12 flex items-center justify-center shadow-sm cursor-pointer active:scale-[0.98]"
          >
            Pratinjau & periksa
          </button>
        </div>
      </div>
    </div>
  );
};
