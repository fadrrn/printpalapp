import React from 'react';
import { useApp } from '../context/AppContext';

export const PrimeModal: React.FC = () => {
  const { isPrimeModalOpen, setIsPrimeModalOpen, user, setUser, showToast } = useApp();

  if (!isPrimeModalOpen) return null;

  const handleSubscribe = () => {
    setUser((prev) => ({ ...prev, isPrime: true }));
    setIsPrimeModalOpen(false);
    showToast('Selamat! Anda telah bergabung sebagai Anggota PrintPal Prime ⭐');
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 border border-[#E4E9F2] shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={() => setIsPrimeModalOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1"
        >
          <span className="material-symbols-outlined text-[22px]">close</span>
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-[#F5A623]">
            <span className="material-symbols-outlined text-3xl fill">workspace_premium</span>
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900">PrintPal Prime</h3>
            <p className="text-xs text-slate-500">Hemat lebih banyak untuk mahasiswa aktif</p>
          </div>
        </div>

        <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-4 mb-5">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-2xl font-bold text-slate-900">Rp25.000</span>
            <span className="text-xs text-slate-600">/ bulan</span>
          </div>
          <p className="text-xs text-amber-900 font-medium">Bisa dibatalkan kapan saja, tanpa komitmen.</p>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-emerald-600 text-[20px] shrink-0 mt-0.5">check_circle</span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Diskon Cetak Rp100/lembar</p>
              <p className="text-xs text-slate-500">Cetak hitam putih hanya Rp400, warna Rp900.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-emerald-600 text-[20px] shrink-0 mt-0.5">check_circle</span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Priority Printline Gratis (Rp0)</p>
              <p className="text-xs text-slate-500">Lewati antrean tugas akhir tanpa biaya tambahan.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-emerald-600 text-[20px] shrink-0 mt-0.5">check_circle</span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Double Poin Daur Ulang (2x)</p>
              <p className="text-xs text-slate-500">Dapatkan hingga +12 poin per lembar kertas yang disetor.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={handleSubscribe}
            className="w-full h-12 bg-[#0047b1] hover:bg-[#17408F] text-white font-semibold text-sm rounded-xl transition-all shadow-md active:scale-98"
          >
            {user.isPrime ? 'Perpanjang Langganan' : 'Aktifkan Prime Rp25.000/bln'}
          </button>
          <button
            onClick={() => setIsPrimeModalOpen(false)}
            className="w-full py-2.5 text-slate-500 text-xs font-semibold hover:text-slate-800"
          >
            Nanti Saja
          </button>
        </div>
      </div>
    </div>
  );
};
