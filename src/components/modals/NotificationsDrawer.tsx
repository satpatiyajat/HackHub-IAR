import React from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  Bell,
  X,
  Check,
  CheckCheck,
  UserPlus,
  ArrowRight
} from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({ isOpen, onClose }) => {
  const {
    notifications,
    invites,
    respondToInvite,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    currentUser
  } = useHackHub();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#000000]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer: Resend Minimalist Spec */}
      <div className="fixed inset-y-0 right-0 max-w-sm w-full bg-[#000000] border-l border-[#292d30] flex flex-col z-10 animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-4 border-b border-[#292d30] flex items-center justify-between bg-[#0b0e14]/50">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9281f7]" />
            <h3 className="font-medium text-sm text-[#ffffff]">Notifications</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={markAllNotificationsAsRead}
              className="p-1 rounded-[6px] border border-transparent hover:border-[#292d30] text-[#a1a4a5] hover:text-[#ffffff] text-xs"
              title="Mark all as read"
            >
              <CheckCheck className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-[6px] border border-transparent hover:border-[#292d30] text-[#a1a4a5] hover:text-[#ffffff]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* Invites Section */}
          {invites.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#a1a4a5]">
                <span>PENDING SQUAD INVITATIONS</span>
                <span className="text-[#9281f7]">{invites.filter(i => i.status === 'PENDING').length}</span>
              </div>

              <div className="space-y-2">
                {invites.map(invite => (
                  <div
                    key={invite.id}
                    className="p-3.5 rounded-[6px] border border-[#292d30] bg-[#0b0e14] space-y-2.5 text-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-0.5">
                        <span className="font-semibold text-[#ffffff]">{invite.team_name}</span>
                        <p className="text-[11px] text-[#a1a4a5] font-mono">
                          Invited by {invite.sender_name || invite.invited_by_name || 'Team Lead'}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#292d30] text-[#9281f7]">
                        {invite.status}
                      </span>
                    </div>

                    {invite.status === 'PENDING' && (
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => respondToInvite(invite.id, true)}
                          className="resend-btn-white text-xs py-1 px-3 flex-1"
                        >
                          Accept & Join
                        </button>
                        <button
                          onClick={() => respondToInvite(invite.id, false)}
                          className="resend-btn-ghost text-xs py-1 px-3"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* System Notifications */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono text-[#a1a4a5]">SYSTEM & EVENT LOGS</div>

            {notifications.length === 0 ? (
              <p className="text-xs text-[#6e727a] py-6 text-center font-mono">
                No notifications logged.
              </p>
            ) : (
              <div className="space-y-2">
                {notifications.map(notif => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationAsRead(notif.id)}
                    className={`p-3 rounded-[6px] border text-xs cursor-pointer transition-colors ${
                      notif.read
                        ? 'border-[#292d30]/60 bg-[#000000] text-[#6e727a]'
                        : 'border-[#292d30] bg-[#0b0e14] text-[#f0f0f0]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-[#ffffff]">{notif.title}</span>
                      <span className="text-[10px] font-mono text-[#6e727a]">{notif.timestamp}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#a1a4a5]">{notif.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
