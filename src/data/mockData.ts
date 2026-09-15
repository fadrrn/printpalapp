import { DocumentItem, KioskStation, PointTransaction, PrintOrder, AiIssue } from '../types';

export const INITIAL_KIOSKS: KioskStation[] = [
  {
    id: 'kiosk-feb-c',
    name: 'PrintPal FEB Undip',
    location: 'Lobi Gedung C',
    status: 'Online',
    paperLevel: 82,
    inkLevel: 64,
    operatingHours: 'Buka 24 jam',
    distance: '50 m'
  },
  {
    id: 'kiosk-fib-1',
    name: 'PrintPal FIB Undip',
    location: 'Perpustakaan Lt. 1',
    status: 'Antre',
    queueCount: 3,
    paperLevel: 45,
    inkLevel: 80,
    operatingHours: '08:00 - 16:00',
    distance: '180 m'
  },
  {
    id: 'kiosk-perpus-pusat',
    name: 'PrintPal Perpus Pusat',
    location: 'Gedung Widya Puraya',
    status: 'Online',
    paperLevel: 95,
    inkLevel: 90,
    operatingHours: '08:00 - 20:00',
    distance: '320 m'
  },
  {
    id: 'kiosk-fsm-a',
    name: 'PrintPal FSM Undip',
    location: 'Gedung Acintya Prasada',
    status: 'Online',
    paperLevel: 60,
    inkLevel: 72,
    operatingHours: 'Buka 24 jam',
    distance: '450 m'
  }
];

export const INITIAL_ORDERS: PrintOrder[] = [
  {
    id: 'order-101',
    printCode: '7F2K91',
    fileName: 'Skripsi-Bab-3.pdf',
    pages: 12,
    sheets: 6,
    colorMode: 'bw',
    printSides: 'double',
    copies: 1,
    totalCost: 10000,
    pointDiscount: 1000,
    finalPaid: 9000,
    status: 'waiting',
    locationName: 'PrintPal FEB Undip',
    locationSubtext: 'Lobi Gedung C',
    createdAt: '20 Agu 2026, 14:15',
    expiryTime: 'Besok, 14:20',
    priorityPrint: true
  },
  {
    id: 'order-100',
    printCode: '4K8M22',
    fileName: 'Laporan-KKN-Desa-Maju.pdf',
    pages: 40,
    sheets: 20,
    colorMode: 'bw',
    printSides: 'double',
    copies: 1,
    totalCost: 20000,
    pointDiscount: 1000,
    finalPaid: 19000,
    status: 'completed',
    locationName: 'PrintPal FEB Undip',
    locationSubtext: 'Lobi Gedung A',
    createdAt: '05 Agu 2026, 10:30',
    expiryTime: 'Selesai'
  },
  {
    id: 'order-099',
    printCode: '9P3Z18',
    fileName: 'Makalah-Ekonomi-Moneter.pdf',
    pages: 16,
    sheets: 8,
    colorMode: 'color',
    printSides: 'double',
    copies: 2,
    totalCost: 16000,
    pointDiscount: 500,
    finalPaid: 15500,
    status: 'completed',
    locationName: 'PrintPal FIB Undip',
    locationSubtext: 'Perpustakaan Lt. 1',
    createdAt: '18 Agu 2026, 13:40',
    expiryTime: 'Selesai'
  }
];

export const INITIAL_TRANSACTIONS: PointTransaction[] = [
  {
    id: 'tx-1',
    title: 'Setor kertas bekas',
    subtitle: '20 Agu · FEB Undip',
    points: 12,
    date: '20 Agu',
    type: 'recycle'
  },
  {
    id: 'tx-2',
    title: 'Potongan cetak',
    subtitle: '18 Agu · Potongan Rp500',
    points: -100,
    date: '18 Agu',
    type: 'print_discount'
  },
  {
    id: 'tx-3',
    title: 'Setor kertas bekas',
    subtitle: '15 Agu · Perpustakaan Pusat',
    points: 6,
    date: '15 Agu',
    type: 'recycle'
  },
  {
    id: 'tx-4',
    title: 'Setor kertas bekas',
    subtitle: '10 Agu · FIB Undip',
    points: 18,
    date: '10 Agu',
    type: 'recycle'
  },
  {
    id: 'tx-5',
    title: 'Potongan cetak',
    subtitle: '05 Agu · Potongan Rp1.000',
    points: -200,
    date: '05 Agu',
    type: 'print_discount'
  }
];

export const INITIAL_AI_ISSUES: AiIssue[] = [
  {
    id: 'issue-margin',
    title: 'Margin terpotong di halaman 2, 7',
    description: 'Teks 4 mm dari tepi berpotensi terpotong printer.',
    type: 'risk',
    tag: 'Berisiko',
    tagColor: 'bg-alert-amber-soft text-alert-amber',
    actionText: 'Perbaiki otomatis',
    fixed: false,
    pagesAffected: [2, 7],
    paperSaving: 0,
    costSaving: 0
  },
  {
    id: 'issue-trailing-page',
    title: 'Halaman 24 hanya berisi 1 baris',
    description: 'Bisa digabung ke halaman sebelumnya, hemat 1 lembar.',
    type: 'waste',
    tag: 'Boros',
    tagColor: 'bg-surface-variant text-on-surface-variant',
    actionText: 'Buang halaman',
    fixed: false,
    pagesAffected: [24],
    paperSaving: 1,
    costSaving: 500
  },
  {
    id: 'issue-blank-pages',
    title: '3 halaman kosong terdeteksi',
    description: 'Halaman 12, 18, dan 23 tidak memiliki konten.',
    type: 'waste',
    tag: 'Boros',
    tagColor: 'bg-surface-variant text-on-surface-variant',
    actionText: 'Hapus halaman kosong',
    fixed: false,
    pagesAffected: [12, 18, 23],
    paperSaving: 3,
    costSaving: 1500
  }
];

export const PRESET_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-1',
    name: 'Skripsi-Bab-3.pdf',
    size: '3,1 MB',
    pages: 24,
    type: 'pdf',
    uploadDate: 'Baru saja'
  },
  {
    id: 'doc-2',
    name: 'Tugas-Analisis-Studi-Kasus.docx',
    size: '1,4 MB',
    pages: 14,
    type: 'docx',
    uploadDate: 'Kemarin'
  },
  {
    id: 'doc-3',
    name: 'Slide-Presentasi-Seminar-Hasil.pptx',
    size: '8,2 MB',
    pages: 18,
    type: 'pptx',
    uploadDate: '3 hari lalu'
  }
];
