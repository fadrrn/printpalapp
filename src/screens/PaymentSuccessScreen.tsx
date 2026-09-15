import React from 'react';
import { useApp } from '../context/AppContext';

export const PaymentSuccessScreen: React.FC = () => {
  const { activeOrder, navigateTo, setCurrentScreen, showToast } = useApp();

  const printCode = activeOrder?.printCode || '7F2K91';
  const locationName = activeOrder?.locationName || 'PrintPal FEB Undip';
  const locationSub = activeOrder?.locationSubtext || 'Lobi Gedung C';

  const handleCopyCode = () => {
    navigator.clipboard.writeText(printCode);
    showToast(`Kode ${printCode} disalin ke clipboard!`);
  };

  const handleSaveWallet = () => {
    showToast('Tiket Printcode berhasil disimpan!');
  };

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col pt-4 pb-36 max-w-xl mx-auto w-full px-4">
      {/* Header Section */}
      <header className="flex flex-col items-center text-center mt-4 space-y-2 w-full">
        <div className="w-16 h-16 rounded-full bg-[#E6F7EF] flex items-center justify-center mb-1">
          <span className="material-symbols-outlined text-4xl text-[#17A66A] fill">
            check_circle
          </span>
        </div>
        <h1 className="text-xl font-bold text-[#131b2e]">Pembayaran berhasil</h1>
        <p className="text-xs text-[#424654] max-w-[260px]">
          Tunjukkan kode ini di unit PrintPal.
        </p>
      </header>

      <main className="flex-1 flex flex-col items-center space-y-4 mt-5">
        {/* Printcode Ticket Card */}
        <div className="w-full bg-white rounded-3xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] relative overflow-hidden flex flex-col items-center pt-6 pb-4 px-4">
          {/* Ticket decorative notch cuts */}
          <div className="absolute left-[-12px] top-[140px] w-6 h-6 rounded-full bg-[#F6F8FB] z-10 border-r border-[#E4E9F2] border-t border-b"></div>
          <div className="absolute right-[-12px] top-[140px] w-6 h-6 rounded-full bg-[#F6F8FB] z-10 border-l border-[#E4E9F2] border-t border-b"></div>

          <div className="w-full flex flex-col items-center pb-5 border-b-2 border-dashed border-[#E4E9F2] relative z-0">
            {activeOrder?.priorityPrint && (
              <div className="mb-3 inline-flex items-center gap-1.5 bg-[#FFF6E5] text-[#C4530A] border border-[#fde68a] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                <span className="material-symbols-outlined text-[14px] fill">bolt</span>
                Priority Printlane ⚡ Langsung Cetak
              </div>
            )}
            <span className="text-xs text-[#64748B] uppercase tracking-widest font-semibold mb-1">
              PRINTCODE
            </span>
            <span className="text-3xl font-bold font-mono tracking-widest text-[#131b2e] mb-3">
              {printCode}
            </span>

            <div className="w-36 h-36 bg-[#dae2fd] rounded-2xl border border-[#E4E9F2] p-2 flex items-center justify-center mb-2 shadow-inner">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
                alt="QR Code"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </div>

            <p className="text-xs text-[#F5A623] font-semibold flex items-center mt-1">
              <span className="material-symbols-outlined text-[16px] mr-1">schedule</span>
              Berlaku sampai besok 14:20
            </p>
          </div>

          {/* Action Row */}
          <div className="w-full flex gap-2.5 pt-4">
            <button
              onClick={handleCopyCode}
              className="flex-1 flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#E4E9F2] text-[#424654] bg-white hover:bg-[#f2f3ff] transition-colors cursor-pointer text-xs font-bold"
            >
              <span className="material-symbols-outlined mr-1.5 text-[18px]">content_copy</span>
              Salin kode
            </button>
            <button
              onClick={handleSaveWallet}
              className="flex-1 flex items-center justify-center py-2.5 px-3 rounded-xl border border-[#E4E9F2] text-[#424654] bg-white hover:bg-[#f2f3ff] transition-colors cursor-pointer text-xs font-bold"
            >
              <span className="material-symbols-outlined mr-1.5 text-[18px]">account_balance_wallet</span>
              Simpan Tiket
            </button>
          </div>
        </div>

        {/* Next Steps Card */}
        <section className="w-full bg-white rounded-3xl border border-[#E4E9F2] shadow-[0_4px_12px_rgba(15,23,42,0.02)] p-5">
          <h2 className="text-sm font-bold text-[#131b2e] mb-4">Langkah selanjutnya</h2>
          <div className="relative flex flex-col space-y-5 pl-1">
            {/* Vertical Line */}
            <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-[#E4E9F2] z-0"></div>

            {/* Step 1 */}
            <div className="flex items-start relative z-10">
              <div className="w-7 h-7 rounded-full bg-[#1b5fd9] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border-2 border-white shadow-sm">
                1
              </div>
              <div className="ml-3">
                <p className="text-sm font-bold text-[#131b2e]">Datang ke {locationName}</p>
                <p className="text-xs text-[#64748B] mt-0.5">{locationSub}</p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start relative z-10">
              <div className="w-7 h-7 rounded-full bg-[#dae2fd] text-[#131b2e] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border-2 border-white shadow-sm">
                2
              </div>
              <div className="ml-3">
                <p className="text-sm font-bold text-[#131b2e]">
                  {activeOrder?.priorityPrint ? 'Scan QR / ketik printcode (Jalur Prioritas)' : 'Scan QR atau ketik printcode'}
                </p>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {activeOrder?.priorityPrint
                    ? 'Mesin akan memprioritaskan dokumen kamu untuk langsung dicetak'
                    : 'di layar unit mesin PrintPal'}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start relative z-10">
              <div className="w-7 h-7 rounded-full bg-[#dae2fd] text-[#131b2e] flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 border-2 border-white shadow-sm">
                3
              </div>
              <div className="ml-3">
                <p className="text-sm font-bold text-[#131b2e]">Ambil dokumen</p>
                <p className="text-xs text-[#64748B] mt-0.5">di baki pengeluaran</p>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy Info Row */}
        <div className="w-full bg-[#E6F7EF] rounded-2xl p-3 flex items-start border border-[#7bf7b3]">
          <span className="material-symbols-outlined text-[#0E7A4D] mr-2 shrink-0 text-[20px] fill">
            lock
          </span>
          <p className="text-xs text-[#0E7A4D] font-medium leading-relaxed">
            Berkas dokumen otomatis terhapus dari server segera setelah dicetak demi privasi Anda.
          </p>
        </div>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white border-t border-[#E4E9F2] p-4 shadow-[0_-8px_24px_rgba(15,23,42,0.04)] max-w-xl mx-auto right-0">
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => navigateTo('history')}
            className="w-full bg-[#0047b1] hover:bg-[#17408F] text-white text-sm font-bold h-12 rounded-xl transition-all shadow-md flex items-center justify-center cursor-pointer"
          >
            Buka status pekerjaan
          </button>
          <button
            onClick={() => setCurrentScreen('home')}
            className="w-full bg-transparent text-[#0047b1] hover:bg-[#E8F0FE] text-sm font-bold h-12 rounded-xl transition-colors flex items-center justify-center cursor-pointer"
          >
            Kembali ke beranda
          </button>
        </div>
      </div>
    </div>
  );
};
