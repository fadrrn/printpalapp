import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

export const AiCheckerScreen: React.FC = () => {
  const {
    aiIssues,
    fixAiIssue,
    fixAllAiIssues,
    navigateTo,
    goBack,
    selectedDoc,
    effectivePages
  } = useApp();

  const [activePreviewPage, setActivePreviewPage] = useState(2);
  const [zoomModalImage, setZoomModalImage] = useState<string | null>(null);

  const previewPages = [
    {
      page: 1,
      name: 'Hal 1',
      hasIssue: false,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJkJmYLzR_Acp5dWpMtRPkAQ0e4emHAyrSQ_bxrcybPl1pV7pLG1BrSaLa5nVzD7vhG5R0MistMmbt6XBM1TysR3KR2D4StsygtNEy777Z-HDaIBMZWdKik2elowraNSjk_cTRszwXHT4Tlo83ffX6cMOHFN4XLe3wVCXX3SlHT484YJkXUl42IQFBYlsZCq6VYqYpiVdNp2964HIwuDYPKizJHXg0KF_61-9LqjzExQVISU_Kgcwa'
    },
    {
      page: 2,
      name: 'Hal 2',
      hasIssue: true,
      issueLabel: 'Margin Terpotong',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfel1oXa34UknA8fChCsrQnohs0SeaOrym9uOZ_Ldh_bQ7hJ3yVd66fNTMaRPrzaUSpKMFbC_ZHXNDPARjYkYW5BwZzNcSsLGK54heCyzCc2NTSTImPzWrLa2v8Js1iRTlK0egTau6py122vXMzYwQ-PRexcMD_gP5OLjphzRTBTMqiEVSkiVfK7v041Xbws9h60SbeUmpb-O1JWf-PGp6-YrLEH5LEHWwEJEh21mEmdgdr5WBIFRq'
    },
    {
      page: 3,
      name: 'Hal 3',
      hasIssue: false,
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDznukWdbZKnNWaD20_U9Ai3Ma-9pn-Il1BoqfE4zVedF1ZA4fYnrVBcxKviKVqHbDvvH1agxwqQtFva4zqkGqfFc730fYt0ISS_KMhL_bg1a12jxTipvqgM4nDz4up4FrjbKDDZhgPaSD3LF1urDvqsLmYRcmrJiGG9jEwamyGBeDSoKb-l_dcidlUDHBI8LeUrn5e41bjMOB3qn272a8JX8QQvOVfbS0D9O25QwS1lglEupwVSJq9'
    }
  ];

  const pendingIssuesCount = aiIssues.filter((i) => !i.fixed).length;
  const isMarginFixed = aiIssues.find((i) => i.id === 'issue-margin')?.fixed;

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col pb-36">
      {/* Top App Bar */}
      <header className="bg-[#F6F8FB] sticky top-0 z-40 border-b border-[#E4E9F2] px-4 h-16 flex justify-between items-center max-w-3xl mx-auto w-full">
        <button
          onClick={goBack}
          className="text-[#0047b1] hover:bg-[#f2f3ff] transition-colors rounded-full p-2 cursor-pointer"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold text-[#131b2e] text-center flex-1">
          Pratinjau & AI Checker
        </h1>
        <div className="w-10"></div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 py-2 max-w-3xl mx-auto w-full">
        <div className="flex gap-1.5">
          <div className="h-1.5 flex-1 bg-[#0047b1] rounded-full"></div>
          <div className="h-1.5 flex-1 bg-[#0047b1] rounded-full"></div>
          <div className="h-1.5 flex-1 bg-[#0047b1] rounded-full"></div>
          <div className="h-1.5 flex-1 bg-[#c3c6d6] rounded-full"></div>
        </div>
      </div>

      <main className="flex-1 flex flex-col gap-5 mt-2 px-4 max-w-3xl mx-auto w-full">
        {/* Document Preview Carousel */}
        <section className="flex flex-col items-center">
          <div className="w-full overflow-x-auto hide-scrollbar flex gap-3 pb-2 px-2 snap-x snap-mandatory justify-center">
            {previewPages.map((item) => {
              const isWarning = item.hasIssue && !isMarginFixed;
              return (
                <div
                  key={item.page}
                  onClick={() => setZoomModalImage(item.img)}
                  className={`snap-center shrink-0 w-36 sm:w-44 aspect-[1/1.414] bg-white rounded-xl shadow-[0_8px_24px_rgba(15,23,42,0.04)] relative overflow-hidden flex flex-col cursor-pointer transition-all hover:scale-105 ${
                    isWarning
                      ? 'border-2 border-[#F5A623] ring-4 ring-[#F5A623]/20'
                      : 'border border-[#E4E9F2]'
                  }`}
                >
                  <img
                    className="w-full h-full object-cover"
                    src={item.img}
                    alt={`Preview ${item.name}`}
                  />

                  {/* Warning indicator */}
                  {isWarning && (
                    <>
                      <div className="absolute top-2 right-2 bg-[#F5A623] text-white rounded-full w-6 h-6 flex items-center justify-center shadow-md animate-pulse">
                        <span className="material-symbols-outlined text-[16px] font-bold">
                          warning
                        </span>
                      </div>
                      <div className="scanner-line"></div>
                    </>
                  )}

                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <span className="bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-[#131b2e] shadow-sm">
                      {item.name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-xs text-[#64748B] mt-2">
            Geser untuk melihat halaman · ketuk untuk memperbesar
          </p>
        </section>

        {/* AI Checker Banner */}
        <section
          className={`border-l-4 rounded-r-2xl p-4 shadow-sm relative overflow-hidden transition-all ${
            pendingIssuesCount > 0
              ? 'bg-[#FFF6E5] border-[#F5A623]'
              : 'bg-[#E6F7EF] border-[#006d43]'
          }`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`material-symbols-outlined mt-0.5 ${
                pendingIssuesCount > 0 ? 'text-[#F5A623] fill' : 'text-[#006d43] fill'
              }`}
            >
              {pendingIssuesCount > 0 ? 'error' : 'check_circle'}
            </span>
            <div>
              <h2
                className={`font-bold text-base ${
                  pendingIssuesCount > 0 ? 'text-[#C4530A]' : 'text-[#0E7A4D]'
                }`}
              >
                {pendingIssuesCount > 0
                  ? `${pendingIssuesCount} hal perlu dicek`
                  : 'Dokumen Sempurna & Siap Cetak!'}
              </h2>
              <p className="text-xs text-[#131b2e] mt-0.5">
                {pendingIssuesCount > 0
                  ? 'Perbaiki sekarang supaya tidak buang kertas dan biaya.'
                  : 'Semua optimasi AI telah diterapkan dengan sukses.'}
              </p>
            </div>
          </div>
        </section>

        {/* Findings List */}
        <section className="flex flex-col gap-3">
          {aiIssues.map((issue) => (
            <div
              key={issue.id}
              className={`bg-white rounded-2xl border p-4 flex flex-col gap-2 shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all ${
                issue.fixed ? 'border-emerald-200 bg-emerald-50/30 opacity-80' : 'border-[#E4E9F2]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      issue.fixed
                        ? 'text-emerald-600'
                        : issue.type === 'risk'
                        ? 'text-[#F5A623]'
                        : 'text-[#64748B]'
                    }`}
                  >
                    {issue.fixed ? 'check_circle' : issue.type === 'risk' ? 'crop' : 'horizontal_rule'}
                  </span>
                  <h3 className="font-semibold text-sm text-[#131b2e]">{issue.title}</h3>
                </div>

                <span
                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                    issue.fixed ? 'bg-emerald-100 text-emerald-800' : issue.tagColor
                  }`}
                >
                  {issue.fixed ? 'Telah Diperbaiki' : issue.tag}
                </span>
              </div>

              <p className="text-xs text-[#424654] pl-7">{issue.description}</p>

              <div className="flex justify-end mt-1">
                {issue.fixed ? (
                  <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">done</span>
                    Selesai
                  </span>
                ) : (
                  <button
                    onClick={() => fixAiIssue(issue.id)}
                    className="text-xs font-bold text-[#0047b1] hover:text-[#17408F] transition-colors bg-[#E8F0FE] hover:bg-blue-100 px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    {issue.actionText}
                  </button>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Savings Summary */}
        <section className="bg-[#E6F7EF] border border-[#7bf7b3] rounded-2xl p-4 flex items-start gap-3 shadow-[0_8px_24px_rgba(15,23,42,0.04)] mb-4">
          <span className="material-symbols-outlined text-[#0E7A4D] mt-0.5 fill">eco</span>
          <p className="text-xs text-[#005231] leading-relaxed">
            Kalau ketiganya diperbaiki, kamu menghemat <strong>4 lembar kertas</strong> dan{' '}
            <strong>Rp2.000</strong>.
          </p>
        </section>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-white border-t border-[#c3c6d6] shadow-[0_-8px_24px_rgba(15,23,42,0.06)] p-4 flex flex-col gap-2.5 max-w-3xl mx-auto right-0">
        <button
          onClick={() => {
            fixAllAiIssues();
            navigateTo('summary');
          }}
          className="w-full bg-[#0047b1] text-white text-sm font-bold rounded-xl h-12 flex items-center justify-center hover:bg-[#17408F] transition-all shadow-[0_4px_12px_rgba(0,71,177,0.2)] active:scale-[0.98] cursor-pointer"
        >
          Perbaiki semua & lanjut
        </button>
        <button
          onClick={() => navigateTo('summary')}
          className="w-full border border-[#0047b1] text-[#0047b1] text-sm font-bold rounded-xl h-12 flex items-center justify-center hover:bg-[#E8F0FE] transition-colors cursor-pointer"
        >
          Cetak apa adanya
        </button>
      </div>

      {/* Fullscreen Page Zoom Inspector */}
      {zoomModalImage && (
        <div
          onClick={() => setZoomModalImage(null)}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-4 max-w-lg w-full max-h-[85vh] flex flex-col items-center relative animate-in fade-in zoom-in-95"
          >
            <button
              onClick={() => setZoomModalImage(null)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
            <h3 className="font-bold text-sm text-slate-800 mb-3">Pratinjau Halaman Dokumen</h3>
            <img
              src={zoomModalImage}
              alt="Zoom preview"
              className="w-full h-auto max-h-[65vh] object-contain rounded-lg border"
            />
          </div>
        </div>
      )}
    </div>
  );
};
