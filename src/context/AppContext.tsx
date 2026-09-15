import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  ScreenType,
  DocumentItem,
  PrintSettings,
  AiIssue,
  PrintOrder,
  PointTransaction,
  KioskStation,
  RecycledSheet
} from '../types';
import {
  INITIAL_KIOSKS,
  INITIAL_ORDERS,
  INITIAL_TRANSACTIONS,
  INITIAL_AI_ISSUES,
  PRESET_DOCUMENTS
} from '../data/mockData';

export const POINT_VALUE_IDR = 5; // 1 poin = Rp5

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  university: string;
  isPrime: boolean;
  avatarUrl: string;
}

interface AppContextType {
  currentScreen: ScreenType;
  setCurrentScreen: (screen: ScreenType) => void;
  navigateTo: (screen: ScreenType) => void;
  previousScreen: ScreenType | null;
  goBack: () => void;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  points: number;
  setPoints: React.Dispatch<React.SetStateAction<number>>;
  pointValueIdr: number;
  documents: DocumentItem[];
  addDocument: (doc: DocumentItem) => void;
  removeDocument: (id: string) => void;
  selectedDoc: DocumentItem;
  setSelectedDoc: (doc: DocumentItem) => void;
  printSettings: PrintSettings;
  updatePrintSettings: (settings: Partial<PrintSettings>) => void;
  aiIssues: AiIssue[];
  fixAiIssue: (id: string) => void;
  fixAllAiIssues: () => void;
  effectivePages: number;
  effectiveSheets: number;
  calculateCost: () => {
    printCost: number;
    priorityFee: number;
    baseCost: number;
    discount: number;
    totalCost: number;
    pointsUsed: number;
  };
  pointToUse: number;
  setPointToUse: (pts: number) => void;
  usePointsDiscount: boolean;
  setUsePointsDiscount: (use: boolean) => void;
  orders: PrintOrder[];
  activeOrder: PrintOrder | null;
  createOrder: () => PrintOrder;
  completeOrder: (orderId: string) => void;
  transactions: PointTransaction[];
  addTransaction: (tx: Omit<PointTransaction, 'id'>) => void;
  kiosks: KioskStation[];
  selectedKiosk: KioskStation;
  setSelectedKiosk: (kiosk: KioskStation) => void;
  // Recycling flow state
  recycledSheets: RecycledSheet[];
  addRecycledSheet: (classification: 'Layak Pakai' | 'Dicacah', detail: string, points: number) => void;
  resetRecyclingSession: () => void;
  totalSessionPoints: number;
  // Modals & Tools
  isPrimeModalOpen: boolean;
  setIsPrimeModalOpen: (open: boolean) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;
  notifications: Array<{ id: string; title: string; desc: string; time: string; read: boolean }>;
  markNotificationRead: (id: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [screenHistory, setScreenHistory] = useState<ScreenType[]>(['home']);
  const currentScreen = screenHistory[screenHistory.length - 1] || 'home';
  const previousScreen = screenHistory.length > 1 ? screenHistory[screenHistory.length - 2] : null;

  const [user, setUser] = useState<UserProfile>({
    name: 'Enoo',
    email: 'enoo.undip@student.ac.id',
    phone: '081234567890',
    university: 'Universitas Diponegoro',
    isPrime: false,
    avatarUrl: ''
  });

  const [points, setPoints] = useState<number>(1240);
  const [documents, setDocuments] = useState<DocumentItem[]>(PRESET_DOCUMENTS);
  const [selectedDoc, setSelectedDoc] = useState<DocumentItem>(PRESET_DOCUMENTS[0]);

  const [printSettings, setPrintSettings] = useState<PrintSettings>({
    colorMode: 'bw',
    printSides: 'double',
    paperSize: 'A4',
    pageSelection: 'all',
    customPages: '',
    copies: 1,
    locationId: 'kiosk-feb-c',
    locationName: 'PrintPal FEB Undip',
    locationSubtext: 'Lobi Gedung C',
    priorityPrint: false
  });

  const [aiIssues, setAiIssues] = useState<AiIssue[]>(INITIAL_AI_ISSUES);
  const [pointToUse, setPointToUse] = useState<number>(200); // 200 poin = Rp1.000
  const [usePointsDiscount, setUsePointsDiscount] = useState<boolean>(true);

  const [orders, setOrders] = useState<PrintOrder[]>(INITIAL_ORDERS);
  const [transactions, setTransactions] = useState<PointTransaction[]>(INITIAL_TRANSACTIONS);
  const [kiosks, setKiosks] = useState<KioskStation[]>(INITIAL_KIOSKS);
  const [selectedKiosk, setSelectedKiosk] = useState<KioskStation>(INITIAL_KIOSKS[0]);

  // Paper Recycling session
  const [recycledSheets, setRecycledSheets] = useState<RecycledSheet[]>([]);

  // UI state
  const [isPrimeModalOpen, setIsPrimeModalOpen] = useState<boolean>(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Pesanan Siap Dicetak',
      desc: 'Skripsi-Bab-3.pdf siap dicetak di Kiosk FEB Undip dengan kode 7F2K91',
      time: '10 mnt lalu',
      read: false
    },
    {
      id: 'notif-2',
      title: 'Bonus Poin Lingkungan +12',
      desc: 'Setoran kertas Anda berhasil divalidasi oleh sensor Kiosk.',
      time: '1 jam lalu',
      read: true
    },
    {
      id: 'notif-3',
      title: 'Kiosk FEB Undip Siap Digunakan',
      desc: 'Kertas dan tinta terisi penuh 100%. Antrean saat ini kosong.',
      time: 'Kemarin',
      read: true
    }
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const navigateTo = (screen: ScreenType) => {
    setScreenHistory((prev) => [...prev, screen]);
    window.scrollTo(0, 0);
  };

  const setCurrentScreen = (screen: ScreenType) => {
    setScreenHistory([screen]);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    setScreenHistory((prev) => {
      if (prev.length <= 1) return prev;
      return prev.slice(0, prev.length - 1);
    });
    window.scrollTo(0, 0);
  };

  const addDocument = (doc: DocumentItem) => {
    setDocuments((prev) => [doc, ...prev]);
    setSelectedDoc(doc);
  };

  const removeDocument = (id: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== id));
    if (selectedDoc.id === id && documents.length > 1) {
      setSelectedDoc(documents.find((d) => d.id !== id) || documents[0]);
    }
  };

  const updatePrintSettings = (newSettings: Partial<PrintSettings>) => {
    setPrintSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const fixAiIssue = (id: string) => {
    setAiIssues((prev) =>
      prev.map((issue) => (issue.id === id ? { ...issue, fixed: true } : issue))
    );
    showToast('Masalah berhasil diperbaiki secara otomatis ✨');
  };

  const fixAllAiIssues = () => {
    setAiIssues((prev) => prev.map((issue) => ({ ...issue, fixed: true })));
    showToast('Semua perbaikan AI berhasil diterapkan! Hemat kertas & biaya.');
  };

  // Calculate effective pages based on AI fixes and selected range
  const totalOriginalPages = selectedDoc.pages;
  const savedPagesFromAi = aiIssues
    .filter((issue) => issue.fixed)
    .reduce((acc, curr) => acc + curr.paperSaving, 0);

  const effectivePages = Math.max(1, totalOriginalPages - savedPagesFromAi);
  const effectiveSheets = printSettings.printSides === 'double'
    ? Math.ceil(effectivePages / 2)
    : effectivePages;

  const calculateCost = () => {
    const pricePerPage = printSettings.colorMode === 'bw' ? 500 : 1000;
    const printCost = effectivePages * pricePerPage * printSettings.copies;
    const priorityFee = printSettings.priorityPrint ? (user.isPrime ? 0 : 2000) : 0;
    const grossCost = printCost + priorityFee;
    const maxDiscountAllowed = Math.floor(grossCost * 0.5);
    const maxPointsNeeded = Math.floor(maxDiscountAllowed / POINT_VALUE_IDR);
    const effectivePoints = Math.min(pointToUse, points, maxPointsNeeded);
    const discount = usePointsDiscount ? Math.min(effectivePoints * POINT_VALUE_IDR, maxDiscountAllowed) : 0;
    const pointsUsed = usePointsDiscount ? Math.ceil(discount / POINT_VALUE_IDR) : 0;
    const totalCost = Math.max(0, grossCost - discount);
    return { printCost, priorityFee, baseCost: grossCost, discount, totalCost, pointsUsed };
  };

  const createOrder = (): PrintOrder => {
    const { baseCost, discount, totalCost, pointsUsed } = calculateCost();
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // ensure standard code matches screenshot for primary demo if default
    if (orders.length === INITIAL_ORDERS.length) {
      code = '7F2K91';
    }

    const newOrder: PrintOrder = {
      id: `order-${Date.now()}`,
      printCode: code,
      fileName: selectedDoc.name,
      pages: effectivePages,
      sheets: effectiveSheets,
      colorMode: printSettings.colorMode,
      printSides: printSettings.printSides,
      copies: printSettings.copies,
      priorityPrint: printSettings.priorityPrint,
      totalCost: baseCost,
      pointDiscount: discount,
      finalPaid: totalCost,
      status: 'waiting',
      locationName: printSettings.locationName,
      locationSubtext: printSettings.locationSubtext,
      createdAt: 'Baru saja',
      expiryTime: 'Besok, 14:20'
    };

    if (pointsUsed > 0) {
      setPoints((prev) => Math.max(0, prev - pointsUsed));
      addTransaction({
        title: 'Potongan cetak',
        subtitle: `${new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short' })} · ${selectedDoc.name} (-Rp${discount.toLocaleString('id-ID')})`,
        points: -pointsUsed,
        date: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
        type: 'print_discount'
      });
    }

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const completeOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'completed' } : o))
    );
    showToast('Dokumen berhasil dicetak di Kiosk! Berkas otomatis terhapus untuk privasi.');
  };

  const addTransaction = (tx: Omit<PointTransaction, 'id'>) => {
    const newTx: PointTransaction = {
      ...tx,
      id: `tx-${Date.now()}`
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const addRecycledSheet = (
    classification: 'Layak Pakai' | 'Dicacah',
    detail: string,
    pts: number
  ) => {
    const sheet: RecycledSheet = {
      id: `sheet-${Date.now()}-${Math.random()}`,
      classification,
      detail,
      pointsEarned: pts,
      timestamp: new Date().toLocaleTimeString('id-ID')
    };
    setRecycledSheets((prev) => [...prev, sheet]);
    setPoints((prev) => prev + pts);
  };

  const resetRecyclingSession = () => {
    setRecycledSheets([]);
  };

  const totalSessionPoints = recycledSheets.reduce((sum, s) => sum + s.pointsEarned, 0);

  const activeOrder = orders.find((o) => o.status === 'waiting') || null;

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <AppContext.Provider
      value={{
        currentScreen,
        setCurrentScreen,
        navigateTo,
        previousScreen,
        goBack,
        user,
        setUser,
        points,
        setPoints,
        pointValueIdr: POINT_VALUE_IDR,
        documents,
        addDocument,
        removeDocument,
        selectedDoc,
        setSelectedDoc,
        printSettings,
        updatePrintSettings,
        aiIssues,
        fixAiIssue,
        fixAllAiIssues,
        effectivePages,
        effectiveSheets,
        calculateCost,
        pointToUse,
        setPointToUse,
        usePointsDiscount,
        setUsePointsDiscount,
        orders,
        activeOrder,
        createOrder,
        completeOrder,
        transactions,
        addTransaction,
        kiosks,
        selectedKiosk,
        setSelectedKiosk,
        recycledSheets,
        addRecycledSheet,
        resetRecyclingSession,
        totalSessionPoints,
        isPrimeModalOpen,
        setIsPrimeModalOpen,
        isNotificationOpen,
        setIsNotificationOpen,
        notifications,
        markNotificationRead,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
