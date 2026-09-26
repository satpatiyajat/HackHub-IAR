import React, { useState } from 'react';
import { HackHubProvider, useHackHub } from './context/HackHubContext';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { ToastContainer } from './components/common/ToastContainer';

// Pages
import { HomePage } from './pages/HomePage';
import { HackathonsPage } from './pages/HackathonsPage';
import { MissionControlPage } from './pages/MissionControlPage';
import { MatchmakingPage } from './pages/MatchmakingPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

// Modals
import { JoinTeamModal } from './components/modals/JoinTeamModal';
import { CreateTeamModal } from './components/modals/CreateTeamModal';
import { HackathonDetailModal } from './components/modals/HackathonDetailModal';
import { PostMatchmakingModal } from './components/modals/PostMatchmakingModal';
import { OrganizerDeskModal } from './components/modals/OrganizerDeskModal';
import { CreateHackathonModal } from './components/modals/CreateHackathonModal';
import { AuthModal } from './components/modals/AuthModal';
import { NotificationsDrawer } from './components/modals/NotificationsDrawer';

// Mobile Bottom Nav Icons
import { Compass, Briefcase, KeyRound, Users, LayoutDashboard } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activePage, setActivePage, setActiveModal, currentUser } = useHackHub();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const renderCurrentPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'hackathons':
        return <HackathonsPage />;
      case 'mission-control':
        return <MissionControlPage />;
      case 'matchmaking':
        return <MatchmakingPage />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div
      className={`flex flex-col bg-dark-900 text-slate-100 selection:bg-indigo-600 selection:text-white ${
        activePage === 'home' ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'
      }`}
    >
      {/* Top Navigation */}
      <Navbar
        onOpenMobileNav={() => setMobileNavOpen(true)}
        onOpenNotifications={() => setNotificationsOpen(true)}
      />

      {/* Slide-out Mobile Drawer */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      {/* Notifications Drawer */}
      <NotificationsDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      {/* Main Content Area */}
      <main className={`flex-1 ${activePage === 'home' ? 'h-[100dvh] overflow-hidden' : 'pb-16 md:pb-0'}`}>
        {activePage === 'home' ? (
          renderCurrentPage()
        ) : (
          <div key={activePage} className="animate-screen-enter">
            {renderCurrentPage()}
          </div>
        )}
      </main>

      {/* Footer (Rendered outside on secondary pages; embedded into snap screen 5 on home) */}
      {activePage !== 'home' && <Footer />}

      {/* Interactive Modals */}
      <JoinTeamModal />
      <CreateTeamModal />
      <HackathonDetailModal />
      <PostMatchmakingModal />
      <OrganizerDeskModal />
      <CreateHackathonModal />
      <AuthModal />

      {/* Toast Feedback */}
      <ToastContainer />

      {/* Ergonomic Mobile Bottom Nav Bar (< md screens) */}
      <div className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-[#0D0D0D]/95 border-t border-[#292624] backdrop-blur-xl px-2 py-1.5 flex items-center justify-around shadow-2xl">
        <button
          onClick={() => {
            setActivePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-mono transition-colors ${
            activePage === 'home' ? 'text-[#E0442E] font-bold' : 'text-[#A9A49A] hover:text-[#F5F5DC]'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => {
            setActivePage('services');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-mono transition-colors ${
            activePage === 'services' ? 'text-[#E0442E] font-bold' : 'text-[#A9A49A] hover:text-[#F5F5DC]'
          }`}
        >
          <Briefcase className="w-5 h-5" />
          <span>Services</span>
        </button>

        {/* Center Accent Button: Join Code */}
        <button
          onClick={() => setActiveModal('join-code')}
          className="flex flex-col items-center -mt-4 bg-[#E0442E] text-[#F5F5DC] p-2.5 rounded-2xl shadow-lg shadow-[#E0442E]/30 border border-[#FF5140]/40 active:scale-95 transition-transform"
        >
          <KeyRound className="w-5 h-5" />
          <span className="text-[9px] font-bold font-mono mt-0.5">Join</span>
        </button>

        <button
          onClick={() => {
            setActivePage('about');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-mono transition-colors ${
            activePage === 'about' ? 'text-[#E0442E] font-bold' : 'text-[#A9A49A] hover:text-[#F5F5DC]'
          }`}
        >
          <Users className="w-5 h-5" />
          <span>About</span>
        </button>

        {currentUser && (currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN') ? (
          <button
            onClick={() => setActiveModal('organizer-desk')}
            className="flex flex-col items-center gap-0.5 p-1 text-[10px] font-mono text-[#6FAF7B]"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Desk</span>
          </button>
        ) : (
          <button
            onClick={() => {
              setActivePage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-mono transition-colors ${
              activePage === 'contact' ? 'text-[#E0442E] font-bold' : 'text-[#A9A49A] hover:text-[#F5F5DC]'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Contact</span>
          </button>
        )}
      </div>
    </div>
  );
};

export function App() {
  return (
    <HackHubProvider>
      <AppContent />
    </HackHubProvider>
  );
}

export default App;
