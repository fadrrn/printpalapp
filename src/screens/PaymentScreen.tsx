import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const PaymentScreen: React.FC = () => {
  const { calculateCost, createOrder, navigateTo, goBack, showToast } = useApp();
  const { totalCost } = calculateCost();

  const [secondsLeft, setSecondsLeft] = useState(298); // 04:58
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'qris' | 'nfc' | 'debit' | 'va'>('qris');

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSimulatePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      createOrder();
      showToast('Pembayaran berhasil diverifikasi! Kode cetak telah terbit.');
      navigateTo('success');
    }, 1200);
  };

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col relative pb-28 max-w-xl mx-auto w-full shadow-[0_0_40px_rgba(15,23,42,0.04)]">
      {/* Top App Bar */}
      <header className="flex justify-between items-center w-full px-4 h-16 border-b border-[#E4E9F2] bg-[#F6F8FB] sticky top-0 z-40">
        <button
          onClick={goBack}
          aria-label="Close"
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-[#f2f3ff] transition-colors text-[#131b2e] cursor-pointer"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="text-lg font-bold text-[#131b2e]">Pembayaran</h1>
        <div className="w-10 h-10"></div>
      </header>

      <main className="flex-1 px-4 py-6 flex flex-col items-center">
        {/* Countdown Chip */}
        <div className="inline-flex items-center justify-center gap-2 bg-[#FFF6E5] text-[#C4530A] px-4 py-2 rounded-full border border-[#fde68a] mb-6 shadow-sm">
          <span className="material-symbols-outlined text-[18px] fill">schedule</span>
          <span className="text-sm font-bold font-mono">
            Selesaikan dalam {formatTimer(secondsLeft)}
          </span>
        </div>

        {/* QRIS Card */}
        <div
          onClick={handleSimulatePayment}
          className="bg-white w-full rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-6 flex flex-col items-center text-center mb-6 cursor-pointer hover:border-[#0047b1] transition-all relative group"
        >
          <div className="absolute top-3 right-3 bg-blue-50 text-[#0047b1] text-[11px] font-bold px-2 py-0.5 rounded-full border border-blue-100 opacity-90 group-hover:opacity-100">
            ⚡ Klik untuk Simulasi Bayar
          </div>

          <img
            alt="QRIS Logo"
            className="h-8 mb-5 object-contain"
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_QRIS.svg/3840px-Logo_QRIS.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail"
          />

          <div className="bg-white p-3 rounded-xl border border-[#E4E9F2] shadow-sm mb-4">
            <img
              alt="QR Code"
              className="w-44 h-44 object-contain"
              src="https://rustic.universa.vip/images/qris.jpg"
            />
          </div>

          <h2 className="text-2xl font-bold text-[#131b2e] mb-1 tabular-nums">
            Rp{totalCost.toLocaleString('id-ID')}
          </h2>
          <p className="text-xs text-[#64748B]">Scan dengan aplikasi bank atau e-wallet apa pun</p>

          {/* Payment Methods Logos */}
          <div className="flex items-center justify-center gap-3 mt-5">
            {[
              {
                name: 'GoPay',
                src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC3Lt6TKx6mWXY5PbilUGuouq4AL6Vl1VCDGjtFRGClDtkFlcxXZAwvtpbRdpK6nKXP5byKrgg-E5kpc-OQtsG8ENW4S7tQqwlioeuAx8mXDNEtZom7LHjvG2cLmAokK80iLYwV8EGVeSenaAUG8GC1zh8B53zpmweKdII6vz2y1HAhKkdwTTb9fZ77G-4Wj1GoJNdPHjuNk8FNYTT-YweA_7Cv5z6L1XGg7FrHjLocS0_ivFrTrk7WTI_2jV7fnDOA7fnGpew_IwHlg'
              },
              {
                name: 'OVO',
                src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkMsO_AxmWzhVUKOz4TyBm9SbVqB04IHxOewfurQ2cJZ0_HrYdT464aADIcux-GQsTIbjfrECCaqgnOCQU3WKOeNpr1_SMNH9kdTTLoG5-sR5_j_akzx0-CrZ8eyPR8rFQz_TdbRjh0O-MorxwrthTz3u8iyMJnFeXowMMUs7e1jLljaIRWa3bk-4T8m_oI8udnRyCeYKbLlbRtekqMtmUlCsdJusqTy0SN8BGTD4zLyL8eIvsrdPBVIrAQ1ewBvx1CmgBno4x0U3sEw'
              },
              {
                name: 'DANA',
                src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1byEqPQr5HwwMGKcbWX3oka4hOFkrp5sJMwPjdI5vVcr94rJfDCJ__Bj4Yur5mcZD-2W4Udy_mdV84SXoP7PcAAJS-UfLojV-TSurDz3G36t87taMTF36dyjRzzHMYH32M2hpXX1G8XSBi5FRm-tMZUWO6sdd8Puyizinih1NrinjE4UM9ormokKADzHBcQ7Tmf4MSwsaJkLqpJrkIzm9stS7Mt29hmluEWJjtaLBuXT8c_vPQRxb-TXIoBmnCODaOavJ8OTL_GlXGw'
              },
              {
                name: 'BCA',
                src: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_0hnzRR4R0JSC7_7ZVM_hX866oHcU4cHCNV3eFE4kGarwxIIMwzhAGEsPLnJhqf7h_qWEj5X7ktQi6xABI6IJwqQBK00jX6HsFrMWaT0HNd9Cf8M4PRHATH0ibMApDtXt7gIMxisRK3qORojC-sjpObw8HPs3scFj-uVVFRMn173MbunCxG4ejGJscvOO3tA_Rfn4LqOavHk0nW6glp2dR7LjUFaSZO_IfRnwqMmILMGLXn0tXA2k75CR5avO8eZ1BgY3PRhvMgEd2Q'
              }
            ].map((wallet, idx) => (
              <div
                key={idx}
                className="w-10 h-10 bg-[#f2f3ff] rounded-full flex items-center justify-center p-1.5 border border-[#E4E9F2] overflow-hidden"
              >
                <img src={wallet.src} alt={wallet.name} className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
        </div>

        {/* Status Indicator */}
        <div
          onClick={handleSimulatePayment}
          className="flex items-center justify-center gap-2.5 mb-6 w-full text-center cursor-pointer p-2 rounded-xl hover:bg-blue-50/50"
        >
          {isProcessing ? (
            <svg
              className="animate-spin h-5 w-5 text-[#0047b1]"
              fill="none"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                fill="currentColor"
              ></path>
            </svg>
          ) : (
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></span>
          )}
          <span className="text-sm font-semibold text-[#64748B]">
            {isProcessing ? 'Memverifikasi pembayaran...' : 'Menunggu pembayaran...'}
          </span>
        </div>

        {/* Secondary Options List */}
        <div className="w-full flex flex-col gap-2.5 mb-4">
          <button
            onClick={handleSimulatePayment}
            className="w-full flex items-center justify-between p-3.5 bg-white rounded-2xl border border-[#E4E9F2] shadow-sm hover:bg-[#f2f3ff] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8F0FE] rounded-full flex items-center justify-center text-[#0047b1]">
                <span className="material-symbols-outlined text-[20px]">contactless</span>
              </div>
              <span className="text-sm font-semibold text-[#131b2e]">Bayar dengan NFC di unit</span>
            </div>
            <span className="material-symbols-outlined text-[#64748B]">chevron_right</span>
          </button>

          <button
            onClick={handleSimulatePayment}
            className="w-full flex items-center justify-between p-3.5 bg-white rounded-2xl border border-[#E4E9F2] shadow-sm hover:bg-[#f2f3ff] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8F0FE] rounded-full flex items-center justify-center text-[#0047b1]">
                <span className="material-symbols-outlined text-[20px]">credit_card</span>
              </div>
              <span className="text-sm font-semibold text-[#131b2e]">Kartu debit</span>
            </div>
            <span className="material-symbols-outlined text-[#64748B]">chevron_right</span>
          </button>

          <button
            onClick={() => {
              navigator.clipboard.writeText('88019283749102');
              showToast('Nomor Virtual Account disalin ke clipboard!');
            }}
            className="w-full flex items-center justify-between p-3.5 bg-white rounded-2xl border border-[#E4E9F2] shadow-sm hover:bg-[#f2f3ff] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8F0FE] rounded-full flex items-center justify-center text-[#0047b1]">
                <span className="material-symbols-outlined text-[20px]">numbers</span>
              </div>
              <span className="text-sm font-semibold text-[#131b2e]">Salin nomor virtual account</span>
            </div>
            <span className="material-symbols-outlined text-[#64748B]">content_copy</span>
          </button>
        </div>

        <p className="text-xs text-[#64748B] text-center max-w-[280px]">
          Setelah pembayaran diterima, printcode langsung terbit.
        </p>
      </main>

      {/* Sticky Bottom Action */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-[#E4E9F2] p-4 max-w-xl mx-auto right-0 z-40">
        <button
          onClick={handleSimulatePayment}
          className="w-full h-12 bg-[#0047b1] hover:bg-[#17408F] text-white font-bold text-sm rounded-xl flex items-center justify-center transition-colors shadow-md active:scale-98 cursor-pointer"
        >
          Konfirmasi & Terbitkan Printcode
        </button>
      </div>
    </div>
  );
};
