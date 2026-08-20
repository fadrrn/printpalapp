import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { PrimeModal } from './components/PrimeModal';
import { NotificationModal } from './components/NotificationModal';

// Screens
import { OnboardingScreen } from './screens/OnboardingScreen';
import { LoginScreen } from './screens/LoginScreen';
import { HomeScreen } from './screens/HomeScreen';
import { UploadScreen } from './screens/UploadScreen';
import { PrintSettingsScreen } from './screens/PrintSettingsScreen';
import { AiCheckerScreen } from './screens/AiCheckerScreen';
import { OrderSummaryScreen } from './screens/OrderSummaryScreen';
import { PaymentScreen } from './screens/PaymentScreen';
import { PaymentSuccessScreen } from './screens/PaymentSuccessScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { PointsScreen } from './screens/PointsScreen';
import { RecyclePaperScreen } from './screens/RecyclePaperScreen';
import { RecycleSuccessScreen } from './screens/RecycleSuccessScreen';
import { EcoImpactScreen } from './screens/EcoImpactScreen';

const MainRouter: React.FC = () => {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingScreen />;
      case 'login':
        return <LoginScreen />;
      case 'home':
        return <HomeScreen />;
      case 'upload':
        return <UploadScreen />;
      case 'settings':
        return <PrintSettingsScreen />;
      case 'ai-checker':
        return <AiCheckerScreen />;
      case 'summary':
        return <OrderSummaryScreen />;
      case 'payment':
        return <PaymentScreen />;
      case 'success':
        return <PaymentSuccessScreen />;
      case 'history':
        return <HistoryScreen />;
      case 'points':
        return <PointsScreen />;
      case 'recycle-intro':
      case 'recycle-scan':
        return <RecyclePaperScreen />;
      case 'recycle-success':
        return <RecycleSuccessScreen />;
      case 'impact':
        return <EcoImpactScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#131b2e] flex flex-col font-sans selection:bg-blue-100">
      {/* Main Responsive Web App Container */}
      <div className="w-full flex-1 flex flex-col max-w-xl mx-auto min-h-screen bg-[#F6F8FB] relative shadow-sm">
        {/* Active Screen View */}
        <div className="flex-1 flex flex-col">
          {renderScreen()}
        </div>

        {/* Global Navigation Bar */}
        <BottomNav />
      </div>

      {/* Global Modals & Notifications */}
      <PrimeModal />
      <NotificationModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainRouter />
    </AppProvider>
  );
}
