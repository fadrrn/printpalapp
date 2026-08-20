import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const OnboardingScreen: React.FC = () => {
  const { setCurrentScreen, navigateTo } = useApp();
  const [activeStep, setActiveStep] = useState(1);

  const slides = [
    {
      title: 'Cetak Mandiri & Cepat di Kampus',
      desc: 'Unggah tugas dan skripsi dari ponsel, bayar dengan QRIS, ambil langsung di Kiosk terdekat.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCISvrHQE9cz5v8Zr2SDGeqe_WU2fVovNYfSYq7nKissfelK6nWDGImI_ClYv78K2vcLadGdex0bNu29rgEE5RmeZTvKvHDLYsyoENaDPrhGeEaCzeM5gu3jCv-_HV3r5dPbYAcU1zM4zgSZMcI6StxprB7Aqe6UwlESDHuSe1_3L7EQ_N_0vjYkEEF1yVhbE2H0MLy4B0Mj7i8TEmAKWolWZXPvdYFgvrKTZHDPZcEx7kVs55mQamJ_PT0KOzedY_dKw'
    },
    {
      title: 'Dokumen kamu, urusan kamu sendiri',
      desc: 'Berkas terenkripsi saat dikirim dan disimpan, lalu terhapus otomatis setelah tercetak.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCISvrHQE9cz5v8Zr2SDGeqe_WU2fVovNYfSYq7nKissfelK6nWDGImI_ClYv78K2vcLadGdex0bNu29rgEE5RmeZTvKvHDLYsyoENaDPrhGeEaCzeM5gu3jCv-_HV3r5dPbYAcU1zM4zgSZMcI6StxprB7Aqe6UwlESDHuSe1_3L7EQ_N_0vjYkEEF1yVhbE2H0MLy4B0Mj7i8TEmAKWolWZXPvdYFgvrKTZHDPZcEx7kVs55mQamJ_PT0KOzedY_dKw'
    },
    {
      title: 'Daur Ulang Kertas, Kumpulkan Poin',
      desc: 'Setor kertas bekas di Kiosk untuk mendapatkan poin potongan biaya cetak selanjutnya.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyF5Woobt8nvn3uB17Xbm_P94SmNSnAj2JKoC2xMqE0OjCh6nkIJRw_QMwy11ccNGdJXGdKlXPrC0Ds_bnXdia8WPoxSQQGcFEpQN41vND5kT0B_IWEzjbKLIk8JqvN4xsbGGTLfeu3s8Nt6BfKCr2YfKUoYbHRCuqjBCFdcrBHFC3RgplEM4zlXcPGG7zspjun3BrghxqKXHbEcK8igTJWfIdRC-e1w9QTKCbQBov_lED3EYd-Gbn'
    }
  ];

  const currentSlide = slides[activeStep];

  const handleNext = () => {
    if (activeStep < slides.length - 1) {
      setActiveStep((prev) => prev + 1);
    } else {
      navigateTo('login');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#faf8ff] text-[#131b2e] px-4 py-4 relative justify-between">
      {/* Header Actions */}
      <header className="flex justify-end items-center h-12 w-full shrink-0">
        <button
          onClick={() => setCurrentScreen('home')}
          className="text-sm font-semibold text-[#64748B] hover:text-[#424654] transition-colors p-2 rounded-lg cursor-pointer"
        >
          Lewati
        </button>
      </header>

      {/* Illustration Area */}
      <div className="flex-1 flex flex-col items-center justify-center py-6 min-h-[40vh]">
        <img
          alt="PrintPal illustration"
          className="w-full max-w-[280px] h-auto object-contain drop-shadow-sm transition-all duration-300"
          src={currentSlide.img}
        />
      </div>

      {/* Content Area */}
      <div className="w-full max-w-md mx-auto shrink-0 pb-6">
        {/* Page Indicator */}
        <div className="flex justify-start items-center gap-2 mb-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeStep === idx ? 'w-6 bg-[#0047b1]' : 'w-2 bg-[#E4E9F2]'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Typography */}
        <h1 className="text-xl font-bold text-[#131b2e] mb-3 tracking-tight leading-snug">
          {currentSlide.title}
        </h1>
        <p className="text-sm text-[#64748B] mb-8 leading-relaxed pr-2">
          {currentSlide.desc}
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <button
            onClick={handleNext}
            className="w-full h-12 bg-[#0047b1] text-white text-sm font-semibold rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(0,71,177,0.2)] hover:bg-[#17408F] active:scale-[0.98] transition-all cursor-pointer"
          >
            Lanjut
          </button>
          <button
            onClick={() => navigateTo('login')}
            className="w-full h-12 bg-transparent text-[#0047b1] text-sm font-semibold rounded-xl flex items-center justify-center hover:bg-[#eaedff] transition-all cursor-pointer"
          >
            Sudah punya akun? Masuk
          </button>
        </div>
      </div>
    </div>
  );
};
