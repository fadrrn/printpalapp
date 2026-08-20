import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { DocumentItem } from '../types';

export const UploadScreen: React.FC = () => {
  const {
    documents,
    addDocument,
    removeDocument,
    selectedDoc,
    setSelectedDoc,
    navigateTo,
    goBack,
    showToast
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const extension = file.name.split('.').pop()?.toLowerCase() || 'pdf';
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
      const randomPages = Math.floor(Math.random() * 20) + 8;

      const newDoc: DocumentItem = {
        id: `doc-${Date.now()}`,
        name: file.name,
        size: sizeMb,
        pages: randomPages,
        type: (extension as any) || 'pdf',
        uploadDate: 'Baru saja'
      };

      addDocument(newDoc);
      showToast(`Berkas "${file.name}" berhasil diunggah!`);
    }
  };

  const totalPages = documents.reduce((acc, curr) => acc + curr.pages, 0);

  return (
    <div className="bg-[#F6F8FB] text-[#131b2e] min-h-screen flex flex-col justify-between pb-32">
      {/* Top App Bar */}
      <header className="bg-[#F6F8FB] sticky top-0 z-40 border-b border-[#E4E9F2] px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={goBack}
            className="w-10 h-10 flex items-center justify-center text-[#0047b1] hover:bg-slate-200/60 rounded-full transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="text-xl font-bold text-[#131b2e]">Unggah dokumen</h1>
        </div>

        {/* Progress Step */}
        <div className="mt-3">
          <div className="flex justify-between items-center text-xs text-[#64748B] mb-1.5 font-medium">
            <span>Langkah 1 dari 4</span>
            <span className="text-[#0047b1] font-semibold">Pilih Berkas</span>
          </div>
          <div className="flex gap-1.5">
            <div className="h-1.5 flex-1 bg-[#0047b1] rounded-full"></div>
            <div className="h-1.5 flex-1 bg-[#c3c6d6] rounded-full"></div>
            <div className="h-1.5 flex-1 bg-[#c3c6d6] rounded-full"></div>
            <div className="h-1.5 flex-1 bg-[#c3c6d6] rounded-full"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 py-5 space-y-6 max-w-md mx-auto w-full">
        {/* Upload Dropzone */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-[#0047b1]/60 hover:border-[#0047b1] bg-[#faf8ff] rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all hover:bg-[#f2f3ff] group shadow-sm active:scale-[0.99]"
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".pdf,.docx,.pptx,.jpg,.jpeg,.png"
            className="hidden"
          />
          <div className="w-16 h-16 rounded-full bg-[#E8F0FE] flex items-center justify-center text-[#0047b1] mb-4 group-hover:scale-110 transition-transform">
            <span className="material-symbols-outlined text-4xl">cloud_upload</span>
          </div>
          <h3 className="font-bold text-base text-[#0047b1] mb-1">Ketuk untuk pilih berkas</h3>
          <p className="text-xs text-[#64748B] max-w-[260px] leading-relaxed">
            PDF, DOCX, PPTX, JPG. Maksimal 50 MB per berkas.
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 bg-white/80 border border-[#E4E9F2] px-3 py-1 rounded-full text-[11px] text-[#006d43] font-medium">
            <span className="material-symbols-outlined text-[14px] fill">lock</span>
            Terenkripsi AES-256 aman
          </div>
        </div>

        {/* Selected Documents Section */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-[#131b2e]">Berkas terpilih</h2>
            <span className="text-xs text-[#64748B]">{documents.length} berkas</span>
          </div>

          <div className="space-y-2.5">
            {documents.map((doc) => {
              const isSelected = selectedDoc.id === doc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`bg-white rounded-2xl border p-3.5 flex items-center justify-between shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-all cursor-pointer ${
                    isSelected ? 'border-[#0047b1] ring-2 ring-[#0047b1]/20' : 'border-[#E4E9F2]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        doc.type === 'pdf'
                          ? 'bg-red-50 text-red-600'
                          : doc.type === 'docx'
                          ? 'bg-blue-50 text-blue-600'
                          : 'bg-amber-50 text-amber-600'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[24px]">
                        {doc.type === 'pdf' ? 'picture_as_pdf' : 'description'}
                      </span>
                    </div>

                    <div className="flex flex-col">
                      <h4 className="font-semibold text-sm text-[#131b2e] truncate max-w-[190px]">
                        {doc.name}
                      </h4>
                      <span className="text-xs text-[#64748B]">
                        {doc.pages} halaman · {doc.size}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#E6F7EF] text-[#0E7A4D] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[16px] font-bold">check</span>
                    </div>
                    {documents.length > 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeDocument(doc.id);
                        }}
                        className="w-8 h-8 rounded-full hover:bg-red-50 text-[#737785] hover:text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                        title="Hapus berkas"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Preset Document Templates for fast test */}
        <section className="bg-[#f2f3ff] rounded-2xl p-3.5 border border-[#dae2fd]">
          <span className="text-xs font-bold text-[#0047b1] block mb-2">
            💡 Butuh contoh berkas uji coba?
          </span>
          <div className="flex flex-wrap gap-2">
            {[
              { name: 'Skripsi-Bab-3.pdf', pages: 24, size: '3,1 MB', type: 'pdf' as const },
              { name: 'Laporan-Praktikum-Lab.docx', pages: 12, size: '1,8 MB', type: 'docx' as const },
              { name: 'Paper-Jurnal-IEEE.pdf', pages: 8, size: '2,4 MB', type: 'pdf' as const }
            ].map((sample, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const sampleDoc: DocumentItem = {
                    id: `sample-${Date.now()}-${idx}`,
                    name: sample.name,
                    size: sample.size,
                    pages: sample.pages,
                    type: sample.type,
                    uploadDate: 'Baru saja'
                  };
                  addDocument(sampleDoc);
                  showToast(`Contoh "${sample.name}" ditambahkan!`);
                }}
                className="text-[11px] font-semibold bg-white hover:bg-blue-50 text-[#1b5fd9] border border-[#dae2fd] px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                + {sample.name} ({sample.pages} hal)
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-16 left-0 w-full z-40 bg-white border-t border-[#E4E9F2] shadow-[0_-8px_24px_rgba(15,23,42,0.04)] px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#64748B]">Dokumen dipilih</p>
            <p className="text-sm font-bold text-[#131b2e]">
              {documents.length} berkas · {totalPages} halaman
            </p>
          </div>
          <button
            onClick={() => navigateTo('settings')}
            className="bg-[#0047b1] hover:bg-[#17408F] text-white text-sm font-bold px-6 py-3 rounded-xl shadow-[0_4px_12px_rgba(0,71,177,0.2)] active:scale-[0.98] transition-all cursor-pointer"
          >
            Atur cetakan
          </button>
        </div>
      </div>
    </div>
  );
};
