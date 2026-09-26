import React, { useState, useEffect } from 'react';
import { useHackHub, PageRoute } from '../../context/HackHubContext';
import {
  Bell,
  KeyRound,
  ShieldCheck,
  ChevronDown,
  LayoutDashboard,
  Menu,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  onOpenMobileNav: () => void;
  onOpenNotifications: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileNav, onOpenNotifications }) => {
  const {
    activePage,
    setActivePage,
    setActiveModal,
    currentUser,
    unreadNotifsCount,
    logout
  } = useHackHub();

  const [personaMenuOpen, setPersonaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: PageRoute }[] = [
    { label: 'Hackathons', page: 'hackathons' },
    { label: 'Mission Control', page: 'mission-control' },
    { label: 'Matchmaking', page: 'matchmaking' },
    { label: 'Services', page: 'services' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
  ];

  return (
    <header
      className={`${
        activePage === 'home' ? 'fixed top-0 inset-x-0' : 'sticky top-0'
      } z-40 w-full transition-all duration-300 ${
        scrolled || activePage !== 'home'
          ? 'bg-[#050505]/85 backdrop-blur-xl border-b border-[#292624]/60 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Ambient Crimson Aura Flare Blended from 3D Scene */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-full pointer-events-none opacity-25 transition-opacity duration-700"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% -20%, rgba(224, 68, 46, 0.22), transparent 70%)',
        }}
      />

      {/* Main Navbar: Compact h-12 height */}
      <div className="relative max-w-[1280px] mx-auto px-3 sm:px-6 h-12 flex items-center justify-between">
        {/* Left Side: Brand (shown on non-home pages) or reserved space on home to let HackHub x IAR breathe */}
        <div className="flex items-center min-w-[140px] sm:min-w-[180px]">
          {activePage !== 'home' ? (
            <button
              onClick={() => setActivePage('home')}
              className="flex items-center text-left group"
            >
              <span className="text-sm sm:text-base font-semibold tracking-tight text-[#F5F5DC] flex items-center gap-1 group-hover:text-[#E0442E] transition-colors">
                HackHub <span className="text-xs sm:text-[13px] font-mono text-[#E0442E] font-medium">x IAR</span>
              </span>
            </button>
          ) : (
            /* Spacer to prevent center links from shifting into top-left HackHub x IAR badge */
            <div className="w-32 sm:w-40 pointer-events-none" />
          )}
        </div>

        {/* Center: Nav Links (Clean text without numbering, perfectly centered) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          {navLinks.map(link => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                onClick={() => setActivePage(link.page)}
                className={`text-sm tracking-tight transition-colors duration-150 py-1 ${
                  isActive
                    ? 'text-[#F5F5DC] font-medium border-b border-[#E0442E]'
                    : 'text-[#A9A49A] hover:text-[#F5F5DC]'
                }`}
              >
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Compact & Crisp */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-[140px] sm:min-w-[180px] justify-end">
          {/* Join Code Quick Ghost Button */}
          <button
            onClick={() => setActiveModal('join-code')}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] bg-[#0D0D0D]/40 backdrop-blur-md text-xs sm:text-[13px] font-mono text-[#F5F5DC] hover:text-[#E0442E] transition-all"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#E0442E]" />
            <span>Join</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-[#0D0D0D]/80 text-[#A9A49A]">
              IARXXXX
            </kbd>
          </button>

          {/* Organizer Console Button (Restricted to ORGANIZER and ADMIN roles) */}
          {currentUser && (currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN') && (
            <button
              onClick={() => setActiveModal('organizer-desk')}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border border-[#292624]/70 bg-[#0D0D0D]/40 backdrop-blur-md hover:border-[#6FAF7B] text-xs sm:text-[13px] text-[#6FAF7B] transition-all"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#6FAF7B]" />
              <span>Desk</span>
            </button>
          )}

          {/* Notification Trigger */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-[6px] bg-[#0D0D0D]/40 backdrop-blur-md text-[#A9A49A] hover:text-[#F5F5DC] transition-all"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#E0442E]" />
            )}
          </button>

          {/* User Profile / Sign In */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setPersonaMenuOpen(!personaMenuOpen)}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-[6px] border border-[#292624]/70 bg-[#0D0D0D]/40 backdrop-blur-md hover:border-[#E0442E] text-xs sm:text-[13px] transition-all"
              >
                {currentUser.avatar_url ? (
                  <img src={currentUser.avatar_url} alt="" className="w-4 h-4 rounded-full" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-[#6FAF7B]" />
                )}
                <span className="max-w-[95px] truncate text-[#F5F5DC]">
                  {currentUser.full_name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#A9A49A]" />
              </button>

              {personaMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-[16px] bg-[#0D0D0D] border border-[#292624] p-2 shadow-2xl z-50">
                  <div className="px-3 py-2.5 border-b border-[#292624] mb-1">
                    <p className="text-xs font-semibold text-[#F5F5DC] truncate">
                      {currentUser.full_name}
                    </p>
                    <p className="text-[11px] font-mono text-[#E0442E] truncate">
                      {currentUser.email}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#1a0b08] text-[#E0442E] border border-[#E0442E]/30">
                        {currentUser.role}
                      </span>
                      <span className="text-[10px] text-[#A9A49A] truncate">
                        {currentUser.department}
                      </span>
                    </div>
                  </div>

                  <div className="py-1">
                    {(currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN') && (
                      <button
                        onClick={() => { setActiveModal('organizer-desk'); setPersonaMenuOpen(false); }}
                        className="w-full text-left px-3 py-2 text-xs rounded-[6px] text-[#A9A49A] hover:text-[#F5F5DC] hover:bg-[#141414] flex items-center gap-2 transition-colors"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5 text-[#6FAF7B]" />
                        <span>Organizer Desk</span>
                      </button>
                    )}

                    <button
                      onClick={() => { logout(); setPersonaMenuOpen(false); }}
                      className="w-full text-left px-3 py-2 text-xs rounded-[6px] text-[#FF5140] hover:bg-[#141414] flex items-center gap-2 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5 text-[#FF5140]" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => setActiveModal('auth')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-[6px] border border-[#292624]/70 bg-[#0D0D0D]/40 backdrop-blur-md hover:border-[#E0442E] text-xs sm:text-[13px] text-[#F5F5DC] transition-all"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#E0442E]" />
              <span>Sign In</span>
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={onOpenMobileNav}
            className="md:hidden p-2 rounded-[6px] border border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC]"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
