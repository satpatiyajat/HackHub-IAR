import React from 'react';
import { useHackHub, PageRoute } from '../../context/HackHubContext';
import {
  X,
  KeyRound,
  ShieldCheck,
  ChevronRight,
  LayoutDashboard
} from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  const { activePage, setActivePage, setActiveModal, currentUser } = useHackHub();

  if (!isOpen) return null;

  const links: { label: string; page: PageRoute }[] = [
    { label: 'Hackathons', page: 'hackathons' },
    { label: 'Mission Control', page: 'mission-control' },
    { label: 'Matchmaking', page: 'matchmaking' },
    { label: 'Services', page: 'services' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' },
    { label: 'Privacy Policy', page: 'privacy' },
    { label: 'Terms of Service', page: 'terms' },
  ];

  const handleNavigate = (page: PageRoute) => {
    setActivePage(page);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050505]/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#050505] border-l border-[#292624] p-6 flex flex-col justify-between z-10">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-[#292624]">
            <div className="flex items-center">
              <span className="font-semibold text-sm text-[#F5F5DC]">
                HackHub <span className="text-[11px] font-mono text-[#E0442E] font-medium">x IAR</span>
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-[6px] border border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="py-6 space-y-1">
            {links.map(link => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNavigate(link.page)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-[6px] text-sm transition-colors ${
                    isActive
                      ? 'bg-[#1a0b08] text-[#E0442E] font-medium border border-[#E0442E]/30'
                      : 'text-[#A9A49A] hover:text-[#F5F5DC] hover:bg-[#0D0D0D]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span>{link.label}</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-[#68635B]" />
                </button>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div className="space-y-2 pt-4 border-t border-[#292624]">
            <button
              onClick={() => { setActiveModal('join-code'); onClose(); }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-[6px] border border-[#292624] text-xs font-mono text-[#F5F5DC] hover:border-[#E0442E] transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#E0442E]" />
              <span>Join with Code (IARXXXX)</span>
            </button>

            <button
              onClick={() => { setActiveModal('create-team'); onClose(); }}
              className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-[6px] bg-[#E0442E] text-xs font-mono text-[#F5F5DC] hover:bg-[#FF5140] transition-colors"
            >
              <span>Create Squad</span>
            </button>
          </div>
        </div>

        {/* Footer Identity */}
        <div className="pt-6 border-t border-[#292624] text-[11px] font-mono text-[#A9A49A] flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[#6FAF7B]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>@iar.ac.in SSO</span>
          </div>
          <span className="text-[#68635B]">IAR NODE</span>
        </div>
      </div>
    </div>
  );
};
