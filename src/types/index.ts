export type ScreenType =
  | 'onboarding'
  | 'login'
  | 'home'
  | 'upload'
  | 'settings'
  | 'ai-checker'
  | 'summary'
  | 'payment'
  | 'success'
  | 'history'
  | 'points'
  | 'recycle-intro'
  | 'recycle-scan'
  | 'recycle-success'
  | 'impact';

export interface DocumentItem {
  id: string;
  name: string;
  size: string;
  pages: number;
  type: 'pdf' | 'docx' | 'pptx' | 'jpg';
  previewImages?: string[];
  uploadDate: string;
}

export interface PrintSettings {
  colorMode: 'bw' | 'color'; // bw = Rp500, color = Rp1000
  printSides: 'single' | 'double'; // double = eco friendly
  paperSize: 'A4';
  pageSelection: 'all' | 'custom';
  customPages: string;
  copies: number;
  locationId: string;
  locationName: string;
  locationSubtext: string;
  priorityPrint: boolean; // Priority line
}

export interface AiIssue {
  id: string;
  title: string;
  description: string;
  type: 'risk' | 'waste' | 'color';
  tag: string;
  tagColor: string;
  actionText: string;
  fixed: boolean;
  pagesAffected: number[];
  paperSaving: number;
  costSaving: number;
}

export interface PrintOrder {
  id: string;
  printCode: string;
  fileName: string;
  pages: number;
  sheets: number;
  colorMode: 'bw' | 'color';
  printSides: 'single' | 'double';
  copies: number;
  totalCost: number;
  pointDiscount: number;
  finalPaid: number;
  status: 'waiting' | 'printing' | 'completed' | 'cancelled';
  locationName: string;
  locationSubtext: string;
  createdAt: string;
  expiryTime: string;
  priorityPrint?: boolean;
}

export interface PointTransaction {
  id: string;
  title: string;
  subtitle: string;
  points: number; // positive for earn, negative for spend
  date: string;
  type: 'recycle' | 'print_discount' | 'bonus' | 'referral';
}

export interface KioskStation {
  id: string;
  name: string;
  location: string;
  status: 'Online' | 'Antre' | 'Maintenance';
  queueCount?: number;
  paperLevel: number; // percentage
  inkLevel: number; // percentage
  operatingHours: string;
  distance: string;
}

export interface RecycledSheet {
  id: string;
  classification: 'Layak Pakai' | 'Dicacah';
  detail: string;
  pointsEarned: number;
  timestamp: string;
}
