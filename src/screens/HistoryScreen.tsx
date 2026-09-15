import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const HistoryScreen: React.FC = () => {
  const { orders, navigateTo } = useApp();
  const [tab, setTab] = useState<'running' | 'completed'>('running');

  const runningOrders = orders.filter((o) => o.status === 'waiting' || o.status === 'printing');
  const completedOrders = orders.filter((o) => o.status === 'completed');

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen pb-24 flex flex-col">
      {/* TopAppBar */}
      <header className="sticky top-0 left-0 w-full z-40 bg-[#F6F8FB] flex items-center justify-between px-4 h-16 border-b border-[#E4E9F2] shadow-sm max-w-xl mx-auto right-0">
        <div className="w-8"></div>
        <h1 className="text-xl font-bold text-[#0047b1] flex-1 text-center">Riwayat Cetak</h1>
        <div className="w-8"></div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-4 max-w-xl mx-auto w-full space-y-4">
        {/* Segmented Control */}
        <div className="flex p-1 bg-white border border-[#E4E9F2] rounded-xl shadow-sm">
          <button
            onClick={() => setTab('running')}
            className={`flex-1 py-2 text-center rounded-lg text-xs font-bold transition-all cursor-pointer ${
              tab === 'running'
                ? 'bg-[#1b5fd9] text-white shadow-sm'
                : 'text-[#424654] hover:bg-[#f2f3ff]'
            }`}
          >
            Berjalan ({runningOrders.length})
          </button>
          <button
            onClick={() => setTab('completed')}
            className={`flex-1 py-2 text-center rounded-lg text-xs font-bold transition-all cursor-pointer ${
              tab === 'completed'
                ? 'bg-[#1b5fd9] text-white shadow-sm'
                : 'text-[#424654] hover:bg-[#f2f3ff]'
            }`}
          >
            Selesai ({completedOrders.length})
          </button>
        </div>

        {/* Tab: Running */}
        {tab === 'running' && (
          <div className="space-y-4">
            {runningOrders.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E4E9F2] p-8 text-center shadow-sm">
                <div className="w-16 h-16 bg-[#f2f3ff] rounded-full flex items-center justify-center mx-auto mb-3 text-[#737785]">
                  <span className="material-symbols-outlined text-3xl">print_disabled</span>
                </div>
                <h4 className="font-bold text-sm text-[#131b2e] mb-1">Tidak ada pesanan berjalan</h4>
                <p className="text-xs text-[#64748B] max-w-[240px] mx-auto mb-4">
                  Dokumen yang kamu bayar akan muncul di sini bersama kode cetaknya.
                </p>
                <button
                  onClick={() => navigateTo('upload')}
                  className="bg-[#0047b1] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm cursor-pointer hover:bg-[#17408F] transition-colors"
                >
                  Cetak Dokumen Sekarang
                </button>
              </div>
            ) : (
              runningOrders.map((order) => (
                <div
                  key={order.id}
                  onClick={() => navigateTo('success')}
                  className="bg-white rounded-2xl border border-[#E4E9F2] shadow-[0_8px_24px_rgba(15,23,42,0.04)] p-4 relative overflow-hidden group hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  {/* Status Pill */}
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF6E5] border border-[#FDE6C8]">
                        <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse"></span>
                        <span className="text-xs font-semibold text-[#B87C17]">Menunggu dicetak</span>
                      </div>
                      {order.priorityPrint && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-bold bg-[#FFF6E5] text-[#C4530A] px-2 py-0.5 rounded-full border border-[#fde68a]">
                          <span className="material-symbols-outlined text-[12px] fill">bolt</span>
                          Priority
                        </span>
                      )}
                    </div>
                    <span className="material-symbols-outlined text-[#737785] group-hover:text-[#0047b1] transition-colors">
                      chevron_right
                    </span>
                  </div>

                  {/* Document Info */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#E8F0FE] rounded-xl flex items-center justify-center border border-[#b2c5ff] text-[#0047b1] shrink-0">
                      <span className="material-symbols-outlined fill text-[24px]">description</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#131b2e] line-clamp-1">{order.fileName}</h3>
                      <p className="text-xs text-[#64748B] mt-0.5">
                        {order.pages} Halaman · {order.colorMode === 'bw' ? 'Hitam Putih' : 'Warna'} · {order.locationName}
                      </p>
                    </div>
                  </div>

                  {/* PrintCode Section */}
                  <div className="bg-[#F6F8FB] p-3 rounded-xl border border-[#E4E9F2] flex flex-col items-center justify-center">
                    <p className="text-[11px] text-[#64748B] mb-1">Gunakan kode ini di unit PrintPal</p>
                    <div className="text-2xl font-bold font-mono tracking-widest text-[#131b2e] text-center">
                      {order.printCode}
                    </div>
                  </div>

                  <div className="mt-3 flex justify-end">
                    <span className="text-xs font-bold text-[#0047b1] flex items-center gap-1 group-hover:underline">
                      <span className="material-symbols-outlined text-[14px]">qr_code_2</span>
                      Buka Tiket & QR Code
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab: Completed */}
        {tab === 'completed' && (
          <div className="space-y-3">
            {completedOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl border border-[#E4E9F2] p-4 shadow-[0_4px_12px_rgba(15,23,42,0.02)] space-y-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-sm text-[#131b2e]">{order.fileName}</h4>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      {order.createdAt} · {order.locationName}
                    </p>
                  </div>
                  <span className="text-xs font-semibold bg-[#E6F7EF] text-[#0E7A4D] px-2.5 py-0.5 rounded-full">
                    Selesai
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs pt-2 border-t border-slate-100">
                  <span className="text-[#424654]">
                    {order.pages} Hal ({order.colorMode === 'bw' ? 'BW' : 'Warna'}) · Rp{order.finalPaid.toLocaleString('id-ID')}
                  </span>
                  <button
                    onClick={() => {
                      navigateTo('upload');
                    }}
                    className="text-[#0047b1] font-bold hover:underline"
                  >
                    Cetak Lagi
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Recycle CTA Card */}
        <div
          onClick={() => navigateTo('recycle-intro')}
          className="mt-6 bg-[#E6F7EF] rounded-2xl border border-[#BDEACF] p-4 shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex items-center gap-3.5 cursor-pointer hover:border-emerald-400 transition-all"
        >
          <div className="w-13 h-13 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 text-[#0E7A4D] shadow-sm border border-[#BDEACF]">
            <span className="material-symbols-outlined text-3xl fill">storefront</span>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-[#131b2e] mb-0.5 leading-snug">
              Punya Kertas Nganggur?
            </h4>
            <p className="text-xs text-[#424654] mb-1.5">
              Tukar dengan poin PrintPal di unit terdekat.
            </p>
            <span className="text-xs font-bold text-[#0E7A4D] hover:underline flex items-center gap-1">
              Pelajari Lebih Lanjut
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};
