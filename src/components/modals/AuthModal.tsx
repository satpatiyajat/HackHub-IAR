import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  X,
  ShieldCheck,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  Lock
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { activeModal, setActiveModal, signInWithGoogle, isFirebaseLive } = useHackHub();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (activeModal !== 'auth') return null;

  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setLoading(true);
    try {
      const res = await signInWithGoogle();
      if (res.success) {
        setActiveModal(null);
      } else if (res.error) {
        setErrorMsg(res.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#050505]/80 backdrop-blur-md transition-opacity"
        onClick={() => setActiveModal(null)}
      />

      {/* Modal Dialog: Resend Card */}
      <div className="relative w-full max-w-md bg-[#050505] border border-[#292624] rounded-[16px] overflow-hidden z-10 shadow-2xl">
        <div className="px-6 py-4 border-b border-[#292624] flex items-center justify-between bg-[#0D0D0D]/70">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E0442E]" />
            <span className="font-mono text-xs text-[#A9A49A]">
              auth.sso --provider=google_workspace
            </span>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 rounded-[6px] border border-transparent hover:border-[#292624] text-[#A9A49A] hover:text-[#F5F5DC] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#6FAF7B] mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              INSTITUTIONAL DOMAIN GATE
            </div>
            <h2 className="text-xl font-medium tracking-tight text-[#F5F5DC]">
              Google Workspace SSO
            </h2>
            <p className="text-xs text-[#A9A49A] mt-1">
              Access is restricted strictly to verified <code className="text-[#E0442E] font-mono">@iar.ac.in</code> campus accounts.
            </p>
          </div>

          {/* Primary Action: One-Click Google Workspace SSO */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={loading || !isFirebaseLive}
              className="w-full py-3.5 px-4 rounded-[8px] border border-[#292624] hover:border-[#E0442E] bg-[#0D0D0D] hover:bg-[#141414] text-[#F5F5DC] font-medium text-xs sm:text-sm flex items-center justify-center gap-3 transition-all group shadow-sm disabled:opacity-50"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.7-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z" />
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.1-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z" />
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2-6.4-4.8L1.9 16.4C3.7 20.1 7.5 23 12 23z" />
              </svg>
              <span>{loading ? 'Opening Google Account Picker...' : 'Continue with Google Workspace (@iar.ac.in)'}</span>
            </button>

            {errorMsg && (
              <div className="p-3 rounded-[6px] border border-[#FF5140]/30 bg-[#FF5140]/10 text-xs font-mono text-[#FF5140] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* University Verification Checklist */}
            <div className="p-4 rounded-[8px] border border-[#292624] bg-[#0D0D0D]/60 space-y-2.5 text-xs text-[#A9A49A]">
              <div className="flex items-center gap-2 text-[#F5F5DC] font-mono text-[11px]">
                <Lock className="w-3 h-3 text-[#6FAF7B]" />
                IDENTITY PROTOCOL ENFORCEMENT
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6FAF7B] flex-shrink-0 mt-0.5" />
                <span>Only emails ending in <strong className="text-[#F5F5DC]">@iar.ac.in</strong> are authorized by Google OAuth.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6FAF7B] flex-shrink-0 mt-0.5" />
                <span>Personal accounts (<span className="text-[#68635B]">@gmail.com, @yahoo.com</span>) are automatically blocked.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6FAF7B] flex-shrink-0 mt-0.5" />
                <span>Official student identity, name, and role are verified directly from university directory.</span>
              </div>
            </div>
          </div>

          {/* Footer Info */}
          <div className="pt-3 border-t border-[#292624] flex items-center justify-between text-[11px] font-mono text-[#68635B]">
            <span className="flex items-center gap-1.5">
              <KeyRound className="w-3 h-3 text-[#A9A49A]" />
              Secured with Google Cloud & Firebase
            </span>
            <span className="text-[#A9A49A]">IAR Gandhinagar</span>
          </div>
        </div>
      </div>
    </div>
  );
};
