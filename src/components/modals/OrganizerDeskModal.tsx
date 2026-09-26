import React, { useState } from 'react';
import { useHackHub } from '../../context/HackHubContext';
import {
  LayoutDashboard,
  X,
  Download,
  Search,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Calendar,
  Users,
  ShieldAlert
} from 'lucide-react';

export const OrganizerDeskModal: React.FC = () => {
  const {
    activeModal,
    setActiveModal,
    hackathons,
    teams,
    currentUser,
    switchPersona,
    showToast
  } = useHackHub();

  const [selectedHackathonId, setSelectedHackathonId] = useState<string>(
    hackathons[0]?.id || ''
  );
  const [searchQuery, setSearchQuery] = useState('');

  if (activeModal !== 'organizer-desk') return null;

  const isAuthorized = currentUser && (currentUser.role === 'ORGANIZER' || currentUser.role === 'ADMIN');

  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity"
          onClick={() => setActiveModal(null)}
        />
        <div className="relative w-full max-w-md bg-[#050505] border border-[#E0442E]/50 rounded-[16px] overflow-hidden z-10 p-6 space-y-6 shadow-2xl">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#E0442E]/10 border border-[#E0442E]/30 flex items-center justify-center text-[#E0442E]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <button
              onClick={() => setActiveModal(null)}
              className="p-1 rounded-[6px] text-[#A9A49A] hover:text-[#F5F5DC]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#E0442E] px-2 py-0.5 rounded border border-[#E0442E]/30 bg-[#1a0b08]">
              <span>403 FORBIDDEN</span>
              <span>•</span>
              <span>RESTRICTED ENDPOINT</span>
            </div>
            <h3 className="text-lg font-medium text-[#F5F5DC]">
              Institutional Access Denied
            </h3>
            <p className="text-xs text-[#A9A49A] leading-relaxed">
              The Organizer Command Desk and Roster Telemetry are strictly restricted to verified <span className="text-[#F5F5DC] font-mono">ORGANIZER</span> and <span className="text-[#F5F5DC] font-mono">ADMIN</span> credentials.
            </p>
          </div>

          <div className="p-3 rounded-[8px] bg-[#0D0D0D] border border-[#292624] text-xs font-mono space-y-1">
            <div className="text-[#A9A49A]">Current Identity:</div>
            <div className="text-[#F5F5DC] font-semibold">{currentUser ? currentUser.full_name : 'Anonymous / Guest'}</div>
            <div className="text-[11px] text-[#E0442E]">{currentUser ? `Role: ${currentUser.role} (${currentUser.email})` : 'Not Authenticated'}</div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={() => {
                switchPersona('sneha');
              }}
              className="w-full py-2.5 px-4 rounded-[6px] bg-[#E0442E] hover:bg-[#FF5140] text-[#F5F5DC] text-xs font-mono transition-colors flex items-center justify-center gap-2"
            >
              <span>Switch to Organizer (Sneha Sharma)</span>
            </button>
            <button
              onClick={() => setActiveModal(null)}
              className="w-full py-2 px-4 rounded-[6px] border border-[#292624] text-xs font-mono text-[#A9A49A] hover:text-[#F5F5DC] hover:border-[#423E3A] transition-colors"
            >
              Return to Public Portal
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentHackathon = hackathons.find(h => h.id === selectedHackathonId) || hackathons[0];
  const registeredTeams = teams.filter(t => t.hackathon_id === selectedHackathonId);

  const filteredTeams = registeredTeams.filter(t =>
    t.team_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.leader_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.join_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.members.some(m => m.user_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Single-click CSV Export
  const handleExportCSV = () => {
    if (!currentHackathon || registeredTeams.length === 0) {
      showToast('No squads registered to export.', 'info');
      return;
    }

    const headers = [
      'Team Name',
      'Join Code',
      'Team Status',
      'Member Count',
      'Leader Name',
      'Leader Email',
      'Member 1 Name',
      'Member 1 Email',
      'Member 1 Role',
      'Member 2 Name',
      'Member 2 Email',
      'Member 2 Role',
      'Member 3 Name',
      'Member 3 Email',
      'Member 3 Role',
      'Member 4 Name',
      'Member 4 Email',
      'Member 4 Role'
    ];

    const rows = registeredTeams.map(t => {
      const teamStatus = t.status || (t.is_complete ? 'ELIGIBLE' : 'SUB-CAPACITY');
      const row = [
        `"${t.team_name.replace(/"/g, '""')}"`,
        `"${t.join_code}"`,
        `"${teamStatus}"`,
        t.members.length,
        `"${t.leader_name.replace(/"/g, '""')}"`,
        `"${t.leader_email}"`
      ];

      for (let i = 0; i < 4; i++) {
        const mem = t.members[i];
        if (mem) {
          row.push(`"${mem.user_name.replace(/"/g, '""')}"`);
          row.push(`"${mem.user_email}"`);
          row.push(`"${(mem.role_in_team || mem.role || 'Member').replace(/"/g, '""')}"`);
        } else {
          row.push('""', '""', '""');
        }
      }
      return row.join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    const safeTitle = currentHackathon.title.toLowerCase().replace(/[^a-z0-9]/g, '_');
    link.setAttribute('download', `IAR_ROSTER_${safeTitle}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Roster CSV for "${currentHackathon.title}" exported.`, 'success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#000000]/80 backdrop-blur-md transition-opacity"
        onClick={() => setActiveModal(null)}
      />

      {/* Modal Dialog: Resend Card */}
      <div className="relative w-full max-w-5xl bg-[#000000] border border-[#292d30] rounded-[16px] overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Terminal Header */}
        <div className="px-6 py-4 border-b border-[#292d30] flex items-center justify-between bg-[#0b0e14]/50 shrink-0">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#a1a4a5]">
              organizer.console --club=ACM_IAR
            </span>
            <span className="text-[#292d30]">|</span>
            <span className="font-mono text-xs text-[#3ad389]">
              AUTONOMOUS ROSTER EXPORT
            </span>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 rounded-[6px] border border-transparent hover:border-[#292d30] text-[#a1a4a5] hover:text-[#ffffff]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Controls Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#292d30]">
            <div>
              <h2 className="text-xl font-medium tracking-tight text-[#ffffff]">
                Organizer Command Desk
              </h2>
              <p className="text-xs text-[#a1a4a5] mt-1">
                Real-time squad audits, join code lookups, and single-click CSV exports for badging.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={selectedHackathonId}
                onChange={(e) => setSelectedHackathonId(e.target.value)}
                className="bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#f0f0f0] rounded-[6px] px-3 py-2 text-xs font-mono outline-none"
              >
                {hackathons.map(h => (
                  <option key={h.id} value={h.id}>
                    {h.title}
                  </option>
                ))}
              </select>

              <button
                onClick={handleExportCSV}
                className="resend-btn-white text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Roster CSV</span>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="relative w-full max-w-sm">
              <Search className="w-4 h-4 text-[#6e727a] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by squad name, lead, or code..."
                className="w-full bg-[#000000] border border-[#292d30] focus:border-[#ffffff] text-[#ffffff] text-xs rounded-[6px] pl-9 pr-3 py-2 outline-none font-mono"
              />
            </div>
            <div className="text-xs font-mono text-[#a1a4a5]">
              Total Squads: <span className="text-[#ffffff]">{filteredTeams.length}</span>
            </div>
          </div>

          {/* Table in Resend Monochrome Grid */}
          <div className="rounded-[6px] border border-[#292d30] overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0b0e14] border-b border-[#292d30] text-[#a1a4a5] font-mono">
                <tr>
                  <th className="py-2.5 px-4 font-normal">SQUAD NAME</th>
                  <th className="py-2.5 px-4 font-normal">JOIN CODE</th>
                  <th className="py-2.5 px-4 font-normal">CAPTAIN</th>
                  <th className="py-2.5 px-4 font-normal">ROSTER</th>
                  <th className="py-2.5 px-4 font-normal">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#292d30] text-[#f0f0f0]">
                {filteredTeams.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-[#6e727a] font-mono">
                      No matching squads found.
                    </td>
                  </tr>
                ) : (
                  filteredTeams.map(team => (
                    <tr key={team.team_id} className="hover:bg-[#0b0e14]/50 transition-colors">
                      <td className="py-3 px-4 font-medium text-[#ffffff]">
                        {team.team_name}
                      </td>
                      <td className="py-3 px-4 font-mono text-[#9281f7]">
                        {team.join_code}
                      </td>
                      <td className="py-3 px-4 text-[#a1a4a5]">
                        <div>{team.leader_name}</div>
                        <div className="text-[10px] text-[#6e727a]">{team.leader_email}</div>
                      </td>
                      <td className="py-3 px-4 font-mono">
                        {team.members.length} / {currentHackathon.max_team_size}
                      </td>
                      <td className="py-3 px-4">
                        {(() => {
                          const status = team.status || (team.is_complete ? 'ELIGIBLE' : 'SUB-CAPACITY');
                          return (
                            <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded-[4px] border ${
                              status === 'ELIGIBLE'
                                ? 'border-[#3ad389]/30 text-[#3ad389]'
                                : 'border-[#ffca16]/30 text-[#ffca16]'
                            }`}>
                              <span className={`w-1 h-1 rounded-full ${
                                status === 'ELIGIBLE' ? 'bg-[#3ad389]' : 'bg-[#ffca16]'
                              }`} />
                              {status}
                            </span>
                          );
                        })()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
