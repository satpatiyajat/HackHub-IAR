import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Hackathon,
  Team,
  MatchmakingPost,
  TeamInvite,
  InAppNotification,
  UserRole
} from '../types';
import {
  MOCK_USERS,
  INITIAL_HACKATHONS,
  INITIAL_TEAMS,
  INITIAL_MATCHMAKING,
  INITIAL_INVITES,
  INITIAL_NOTIFICATIONS
} from '../data/mockData';
import { auth, googleProvider, isFirebaseConfigured } from '../lib/firebase';
import { onAuthStateChanged, signInWithPopup, signOut as fbSignOut } from 'firebase/auth';

export type PageRoute = 'home' | 'hackathons' | 'mission-control' | 'matchmaking' | 'about' | 'services' | 'contact' | 'privacy' | 'terms';
export type ModalType = 'join-code' | 'create-team' | 'post-matchmaking' | 'organizer-desk' | 'create-hackathon' | 'auth' | null;

interface ToastState {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface HackHubContextType {
  // Navigation & Page State
  activePage: PageRoute;
  setActivePage: (page: PageRoute) => void;
  selectedHackathon: Hackathon | null;
  setSelectedHackathon: (hackathon: Hackathon | null) => void;
  activeModal: ModalType;
  setActiveModal: (modal: ModalType) => void;
  preselectedHackathonId?: string;
  setPreselectedHackathonId: (id?: string) => void;

  // Persona & Auth
  currentUser: User | null;
  currentPersonaKey: string;
  isFirebaseLive: boolean;
  switchPersona: (personaKey: 'aarav' | 'sneha' | 'admin' | 'guest') => void;
  loginWithGoogleDomain: (email: string) => { success: boolean; error?: string };
  signInWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  logout: () => void;

  // Data Collections
  hackathons: Hackathon[];
  teams: Team[];
  matchmakingPosts: MatchmakingPost[];
  invites: TeamInvite[];
  notifications: InAppNotification[];
  unreadNotifsCount: number;

  // Actions
  createTeam: (hackathonId: string, teamName: string, role: string) => { success: boolean; team?: Team; message?: string };
  joinTeamWithCode: (joinCode: string, role?: string) => { success: boolean; team?: Team; message: string };
  postMatchmaking: (data: Omit<MatchmakingPost, 'post_id' | 'created_at' | 'is_resolved'>) => void;
  sendInvite: (teamId: string, recipientUserId: string) => { success: boolean; message: string };
  respondToInvite: (inviteId: string, accept: boolean) => void;
  createHackathon: (data: Omit<Hackathon, 'id' | 'participant_count'>) => Hackathon;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  
  // Toast notifications
  toasts: ToastState[];
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
  removeToast: (id: string) => void;
}

const HackHubContext = createContext<HackHubContextType | undefined>(undefined);

export const HackHubProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [selectedHackathon, setSelectedHackathon] = useState<Hackathon | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [preselectedHackathonId, setPreselectedHackathonId] = useState<string | undefined>();

  // Auth / Persona
  const [currentPersonaKey, setCurrentPersonaKey] = useState<string>('guest');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Entities state with localStorage caching (clean live store)
  const [hackathons, setHackathons] = useState<Hackathon[]>(() => {
    const saved = localStorage.getItem('iar_live_hackathons');
    return saved ? JSON.parse(saved) : INITIAL_HACKATHONS;
  });

  const [teams, setTeams] = useState<Team[]>(() => {
    const saved = localStorage.getItem('iar_live_teams');
    return saved ? JSON.parse(saved) : INITIAL_TEAMS;
  });

  const [matchmakingPosts, setMatchmakingPosts] = useState<MatchmakingPost[]>(() => {
    const saved = localStorage.getItem('iar_live_matchmaking');
    return saved ? JSON.parse(saved) : INITIAL_MATCHMAKING;
  });

  const [invites, setInvites] = useState<TeamInvite[]>(() => {
    const saved = localStorage.getItem('iar_live_invites');
    return saved ? JSON.parse(saved) : INITIAL_INVITES;
  });

  const [notifications, setNotifications] = useState<InAppNotification[]>(() => {
    const saved = localStorage.getItem('iar_live_notifs');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [toasts, setToasts] = useState<ToastState[]>([]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('iar_live_hackathons', JSON.stringify(hackathons));
  }, [hackathons]);

  useEffect(() => {
    localStorage.setItem('iar_live_teams', JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem('iar_live_matchmaking', JSON.stringify(matchmakingPosts));
  }, [matchmakingPosts]);

  useEffect(() => {
    localStorage.setItem('iar_live_invites', JSON.stringify(invites));
  }, [invites]);

  useEffect(() => {
    localStorage.setItem('iar_live_notifs', JSON.stringify(notifications));
  }, [notifications]);

  // Toast Helpers
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = 'toast_' + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Firebase Auth State Listener
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const email = fbUser.email || '';
        if (email.toLowerCase().endsWith('@iar.ac.in')) {
          const role: UserRole = email.startsWith('coordinator') || email.startsWith('faculty') || email.startsWith('admin')
            ? 'ADMIN'
            : (email.startsWith('organizer') || email.startsWith('acm') ? 'ORGANIZER' : 'STUDENT');

          const activeUser: User = {
            id: fbUser.uid,
            email: email,
            full_name: fbUser.displayName || email.split('@')[0].replace('.', ' ').toUpperCase(),
            role: role,
            department: 'Engineering & Technology',
            year: 2,
            skills: [],
            avatar_url: fbUser.photoURL || undefined,
            student_id: 'IAR' + fbUser.uid.substring(0, 4).toUpperCase()
          };
          setCurrentUser(activeUser);
          setCurrentPersonaKey(role.toLowerCase());
        } else {
          // Reject and sign out immediately
          fbSignOut(auth);
          setCurrentUser(null);
          setCurrentPersonaKey('guest');
          showToast('Access denied: Only @iar.ac.in Google Workspace accounts are permitted.', 'error');
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Switch Persona helper
  const switchPersona = (personaKey: 'aarav' | 'sneha' | 'admin' | 'guest') => {
    setCurrentPersonaKey(personaKey);
    if (personaKey === 'guest') {
      setCurrentUser(null);
      showToast('Switched to Guest mode (logged out).', 'info');
    } else {
      const user = MOCK_USERS[personaKey];
      setCurrentUser(user);
      showToast(`Active Persona: ${user.full_name} (${user.role})`, 'success');
    }
  };

  // Google Sign-In with Firebase (strict @iar.ac.in hosted domain)
  const signInWithGoogle = async () => {
    if (!isFirebaseConfigured) {
      const err = 'Firebase configuration missing. Please add your credentials in .env';
      showToast(err, 'error');
      return { success: false, error: err };
    }

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const email = user.email || '';

      if (!email.toLowerCase().endsWith('@iar.ac.in')) {
        await fbSignOut(auth);
        setCurrentUser(null);
        setCurrentPersonaKey('guest');
        const err = 'Access restricted: Please select your official @iar.ac.in campus account.';
        showToast(err, 'error');
        return { success: false, error: err };
      }

      showToast(`Authenticated: ${user.displayName || user.email}`, 'success');
      return { success: true };
    } catch (error: any) {
      console.error('Firebase Auth error:', error);
      if (error.code === 'auth/popup-closed-by-user') {
        return { success: false, error: 'Sign-in cancelled.' };
      }
      if (error.code === 'auth/unauthorized-domain') {
        const err = 'Domain unauthorized: Please add "localhost" to Authorized Domains in Firebase Console.';
        showToast(err, 'error');
        return { success: false, error: err };
      }
      const msg = error.message || 'Failed to authenticate via Google.';
      showToast(msg, 'error');
      return { success: false, error: msg };
    }
  };

  // Strict Institutional Auth Manual / Mock fallback (FR-1.1 & FR-1.2)
  const loginWithGoogleDomain = (email: string) => {
    const trimmed = email.trim().toLowerCase();
    if (!trimmed.endsWith('@iar.ac.in')) {
      const errorMsg = 'Access restricted to @iar.ac.in accounts. Non-university domains are blocked.';
      showToast(errorMsg, 'error');
      return { success: false, error: errorMsg };
    }

    // Auto-provision student or faculty account
    const role: UserRole = trimmed.startsWith('coordinator') || trimmed.startsWith('faculty') || trimmed.startsWith('admin')
      ? 'ADMIN'
      : (trimmed.startsWith('organizer') || trimmed.startsWith('acm') ? 'ORGANIZER' : 'STUDENT');

    const newUser: User = {
      id: 'user_' + Math.random().toString(36).substring(2, 8),
      email: trimmed,
      full_name: trimmed.split('@')[0].replace('.', ' ').toUpperCase(),
      role: role,
      department: 'Engineering & Technology',
      year: 2,
      skills: [],
      student_id: 'IAR' + Math.floor(1000 + Math.random() * 9000)
    };
    setCurrentUser(newUser);
    setCurrentPersonaKey(role.toLowerCase());

    showToast(`Authenticated via Google Workspace (@iar.ac.in)`, 'success');
    return { success: true };
  };

  const logout = () => {
    if (isFirebaseConfigured) {
      fbSignOut(auth).catch(console.error);
    }
    setCurrentUser(null);
    setCurrentPersonaKey('guest');
    showToast('Signed out successfully.', 'info');
  };

  // Generate Join Code: IAR followed by 4 digits without hyphen (e.g. IAR4892)
  const generateJoinCode = (): string => {
    let code: string;
    let exists: boolean;
    do {
      const digits = Math.floor(1000 + Math.random() * 9000); // 4 digits (1000 - 9999)
      code = `IAR${digits}`;
      exists = teams.some(t => t.join_code.toUpperCase() === code);
    } while (exists);
    return code;
  };

  // Create Team (FR-3.1 & FR-3.2)
  const createTeam = (hackathonId: string, teamName: string, role: string) => {
    if (!currentUser) {
      showToast('Please sign in with your @iar.ac.in account first.', 'error');
      return { success: false, message: 'Authentication required' };
    }

    // Check FR-3.2: Only one team per hackathon
    const alreadyRegistered = teams.some(
      t => t.hackathon_id === hackathonId && t.members.some(m => m.user_id === currentUser.id)
    );
    if (alreadyRegistered) {
      const msg = 'Integrity Guardrail: You are already registered in a team for this hackathon.';
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    const hackathon = hackathons.find(h => h.id === hackathonId);
    if (!hackathon) {
      return { success: false, message: 'Hackathon not found' };
    }

    const joinCode = generateJoinCode(); // e.g., IAR2048 (without hyphen!)
    const newTeam: Team = {
      team_id: 'team_' + Math.random().toString(36).substring(2, 9),
      hackathon_id: hackathonId,
      team_name: teamName.trim(),
      join_code: joinCode,
      leader_id: currentUser.id,
      leader_name: currentUser.full_name,
      leader_email: currentUser.email,
      members: [
        {
          user_id: currentUser.id,
          user_name: currentUser.full_name,
          user_email: currentUser.email,
          role_in_team: role || 'Team Captain',
          joined_at: new Date().toISOString(),
          student_id: currentUser.student_id
        }
      ],
      is_complete: 1 >= hackathon.min_team_size,
      created_at: new Date().toISOString()
    };

    setTeams(prev => [newTeam, ...prev]);

    // Update hackathon participant count
    setHackathons(prev =>
      prev.map(h => h.id === hackathonId ? { ...h, participant_count: (h.participant_count || 0) + 1 } : h)
    );

    // Add notification
    const notif: InAppNotification = {
      id: 'notif_' + Math.random().toString(36).substring(2, 8),
      title: 'Team Created Successfully!',
      message: `Team "${teamName}" created with Join Code: ${joinCode}. Share this code with teammates!`,
      type: 'SUCCESS',
      read: false,
      timestamp: 'Just now',
      hackathon_id: hackathonId,
      team_code: joinCode
    };
    setNotifications(prev => [notif, ...prev]);

    showToast(`Team "${teamName}" created! Join Code: ${joinCode}`, 'success');
    return { success: true, team: newTeam };
  };

  // Join Team via Code (FR-3.1 & FR-3.2)
  const joinTeamWithCode = (rawCode: string, role: string = 'Team Member') => {
    if (!currentUser) {
      showToast('Please sign in with your @iar.ac.in account first.', 'error');
      return { success: false, message: 'Authentication required' };
    }

    // Clean code: trim, remove any rogue spaces/hyphens, uppercase
    const cleanCode = rawCode.trim().replace(/[-\s]/g, '').toUpperCase();
    const team = teams.find(t => t.join_code.toUpperCase() === cleanCode);

    if (!team) {
      const msg = `Invalid Join Code "${rawCode}". Make sure it is in format IAR followed by 4 digits (e.g. IAR2048).`;
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    const hackathon = hackathons.find(h => h.id === team.hackathon_id);
    if (!hackathon) {
      return { success: false, message: 'Associated hackathon not found.' };
    }

    // Check if already in this team
    if (team.members.some(m => m.user_id === currentUser.id)) {
      const msg = `You are already a member of team "${team.team_name}".`;
      showToast(msg, 'info');
      return { success: false, message: msg };
    }

    // Check FR-3.2: Integrity guardrail (one team per hackathon)
    const alreadyRegistered = teams.some(
      t => t.hackathon_id === team.hackathon_id && t.members.some(m => m.user_id === currentUser.id)
    );
    if (alreadyRegistered) {
      const msg = `You are already registered with another team in ${hackathon.title}. One team per hackathon rule enforced.`;
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    // Check team capacity
    if (team.members.length >= hackathon.max_team_size) {
      const msg = `Team "${team.team_name}" is full (maximum ${hackathon.max_team_size} members).`;
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    // Add member
    const newMember = {
      user_id: currentUser.id,
      user_name: currentUser.full_name,
      user_email: currentUser.email,
      role_in_team: role || 'Builder',
      joined_at: new Date().toISOString(),
      student_id: currentUser.student_id
    };

    const updatedMembers = [...team.members, newMember];
    const isNowComplete = updatedMembers.length >= hackathon.min_team_size;

    setTeams(prev =>
      prev.map(t =>
        t.team_id === team.team_id
          ? { ...t, members: updatedMembers, is_complete: isNowComplete }
          : t
      )
    );

    // Update hackathon participant count
    setHackathons(prev =>
      prev.map(h => h.id === hackathon.id ? { ...h, participant_count: (h.participant_count || 0) + 1 } : h)
    );

    // Notify user & leader
    const notif: InAppNotification = {
      id: 'notif_' + Math.random().toString(36).substring(2, 8),
      title: 'Joined Team!',
      message: `You successfully joined team "${team.team_name}" for ${hackathon.title}.`,
      type: 'SUCCESS',
      read: false,
      timestamp: 'Just now',
      hackathon_id: hackathon.id,
      team_code: team.join_code
    };
    setNotifications(prev => [notif, ...prev]);

    showToast(`Successfully enrolled into "${team.team_name}"!`, 'success');
    return { success: true, team: { ...team, members: updatedMembers }, message: 'Enrolled successfully!' };
  };

  // Post Matchmaking Listing (FR-4.2)
  const postMatchmaking = (data: Omit<MatchmakingPost, 'post_id' | 'created_at' | 'is_resolved'>) => {
    const newPost: MatchmakingPost = {
      ...data,
      post_id: 'match_' + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
      is_resolved: false
    };

    setMatchmakingPosts(prev => [newPost, ...prev]);
    showToast(`Published your matchmaking profile for ${data.hackathon_title}!`, 'success');
  };

  // Direct Invite Engine (FR-4.3)
  const sendInvite = (teamId: string, recipientUserId: string) => {
    if (!currentUser) return { success: false, message: 'Please sign in' };

    const team = teams.find(t => t.team_id === teamId);
    if (!team) return { success: false, message: 'Team not found' };

    const hackathon = hackathons.find(h => h.id === team.hackathon_id);
    if (!hackathon) return { success: false, message: 'Hackathon not found' };

    // Check capacity
    if (team.members.length >= hackathon.max_team_size) {
      const msg = 'Team is at maximum capacity. Cannot send more invites.';
      showToast(msg, 'error');
      return { success: false, message: msg };
    }

    // Target user details
    const recipient = Object.values(MOCK_USERS).find(u => u.id === recipientUserId) || {
      id: recipientUserId,
      full_name: 'Fellow Student',
      email: 'student@iar.ac.in'
    };

    const newInvite: TeamInvite = {
      id: 'inv_' + Math.random().toString(36).substring(2, 8),
      team_id: teamId,
      team_name: team.team_name,
      hackathon_id: team.hackathon_id,
      hackathon_title: hackathon.title,
      sender_id: currentUser.id,
      sender_name: currentUser.full_name,
      recipient_id: recipientUserId,
      recipient_name: recipient.full_name,
      recipient_email: recipient.email,
      status: 'PENDING',
      created_at: new Date().toISOString()
    };

    setInvites(prev => [newInvite, ...prev]);

    // Send notification to recipient
    const notif: InAppNotification = {
      id: 'notif_' + Math.random().toString(36).substring(2, 8),
      title: 'New Team Invitation!',
      message: `${currentUser.full_name} invited you to join "${team.team_name}" for ${hackathon.title}.`,
      type: 'INVITE',
      read: false,
      timestamp: 'Just now',
      invite_id: newInvite.id,
      hackathon_id: hackathon.id
    };
    setNotifications(prev => [notif, ...prev]);

    showToast(`Invitation dispatched to ${recipient.full_name}!`, 'success');
    return { success: true, message: 'Invite sent' };
  };

  // Respond to Invite (FR-4.3)
  const respondToInvite = (inviteId: string, accept: boolean) => {
    const invite = invites.find(i => i.id === inviteId);
    if (!invite) return;

    if (accept) {
      const team = teams.find(t => t.team_id === invite.team_id);
      if (team) {
        joinTeamWithCode(team.join_code, 'Invited Member');
      }
      setInvites(prev => prev.map(i => i.id === inviteId ? { ...i, status: 'ACCEPTED' } : i));
      showToast(`Accepted invite to "${invite.team_name}"!`, 'success');
    } else {
      setInvites(prev => prev.map(i => i.id === inviteId ? { ...i, status: 'DECLINED' } : i));
      showToast(`Declined invite to "${invite.team_name}".`, 'info');
    }
  };

  // Create Hackathon (FR-5.1)
  const createHackathon = (data: Omit<Hackathon, 'id' | 'participant_count'>) => {
    if (!currentUser || (currentUser.role !== 'ORGANIZER' && currentUser.role !== 'ADMIN')) {
      const msg = 'Integrity Violation: Only verified organizers and faculty admins can publish hackathons.';
      showToast(msg, 'error');
      return {} as Hackathon;
    }

    const newHackathon: Hackathon = {
      ...data,
      id: 'hack_' + Math.random().toString(36).substring(2, 8),
      participant_count: 0
    };

    setHackathons(prev => [newHackathon, ...prev]);
    showToast(`Hackathon "${data.title}" successfully published!`, 'success');
    return newHackathon;
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const unreadNotifsCount = notifications.filter(n => !n.read).length;

  return (
    <HackHubContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedHackathon,
        setSelectedHackathon,
        activeModal,
        setActiveModal,
        preselectedHackathonId,
        setPreselectedHackathonId,

        currentUser,
        currentPersonaKey,
        isFirebaseLive: isFirebaseConfigured,
        switchPersona,
        loginWithGoogleDomain,
        signInWithGoogle,
        logout,

        hackathons,
        teams,
        matchmakingPosts,
        invites,
        notifications,
        unreadNotifsCount,

        createTeam,
        joinTeamWithCode,
        postMatchmaking,
        sendInvite,
        respondToInvite,
        createHackathon,
        markNotificationAsRead,
        markAllNotificationsAsRead,

        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </HackHubContext.Provider>
  );
};

export const useHackHub = () => {
  const context = useContext(HackHubContext);
  if (!context) {
    throw new Error('useHackHub must be used within a HackHubProvider');
  }
  return context;
};
