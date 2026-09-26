# HackHub x IAR

> **The Next-Gen Campus Hackathon Management, Squad Formation & Talent Matchmaking Platform for the Institute of Advanced Research (IAR), Gandhinagar.**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase_Auth-Ready-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-black?logo=three.js&logoColor=white)](https://threejs.org/)

---

## Overview

**HackHub x IAR** is an engineering platform engineered specifically for **Institute of Advanced Research (IAR), Gandhinagar**. Designed with a minimalist, high-density dark aesthetic inspired by modern developer platforms, HackHub unifies the entire campus hackathon lifecycle:

- **Strict Institutional Gating**: Enforces Google Workspace Single Sign-On (SSO) exclusively for verified `@iar.ac.in` university accounts.
- **Squad Formation & Join Codes**: Instant team formation with cryptographic `IARXXXX` codes.
- **Talent Radar**: Peer-to-peer matchmaking connecting solo developers, UI/UX designers, and ML researchers.
- **Organizer Desk**: Comprehensive mission control for campus clubs (ACM Student Chapter, IEEE Computer Society, Developers Guild) and faculty coordinators to publish sprints, review registrations, and enforce integrity guardrails.
- **Interactive 3D Visualizer**: A custom Three.js WebGL hypercube wireframe running in real-time with cursor parallax and matrix telemetry.

---

## Key Features

### 1. Strict Institutional Domain Gatekeeping (Google Workspace SSO)
- Gated strictly to official **`@iar.ac.in`** campus accounts via **Firebase Authentication & Google Identity Services**.
- Enforces the Google OAuth `hd: "iar.ac.in"` hosted domain parameter, automatically filtering personal accounts (`@gmail.com`, `@yahoo.com`).
- Dynamic institutional role provisioning:
  - `STUDENT`: Team creation, join code redemption, talent radar profiles.
  - `ORGANIZER`: Club leadership (ACM, IEEE) with hackathon drafting and team roster export privileges.
  - `ADMIN`: Faculty and department chairs with full override and audit powers.

### 2. Squad Protocol & Join Code Engine
- **One-Click Squad Initialization**: Team Leads establish rosters and receive an instant 7-character alphanumeric join code formatted as `IAR` followed by 4 digits (e.g. `IAR4892`).
- **Integrity Guardrails**:
  - **Single Team Constraint**: Students cannot register or join multiple teams for the same sprint.
  - **Capacity Enforcement**: Real-time validation against the hackathon's minimum and maximum capacity requirements (e.g., 2–4 members).
  - **Join Sandbox HUD**: Built-in verification testing tool to validate format compliance.

### 3. Talent Radar (Peer Matchmaking)
- Two dedicated recruitment modes:
  - **Solo Hackers**: Broadcast technical competencies (e.g., *React, PyTorch, Bioinformatics, Figma*), graduation year, and pitch bio to attract invitations.
  - **Squad Captains**: Post open squad slots and scout candidates by required stack.
- Direct-connect flow for squad leaders to issue team invites.

### 4. Sprint Dossiers & Schedule Timeline
- Real-time status tracking across **Live**, **Upcoming**, and **Past** campus hackathons.
- Complete sprint dossiers including prize breakdowns, judging criteria, lab venue locations, and chronological milestone schedules.

### 5. Resend-Inspired Engineering Aesthetic
- **Color Palette**: Dark Cream (`#F5F5DC`), Crimson Red (`#E0442E`), Slate (`#A9A49A`), and Obsidian (`#050505`).
- **Tactile Feedback**: Interactive canvas confetti bursts on squad creation and team joins.
- **Full Mobile HUD**: Custom responsive mobile navigation bar with touch-optimized sheets and actions.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| **Build Tool** | [Vite 5](https://vitejs.dev/) with Hot Module Replacement (HMR) |
| **Styling** | [Tailwind CSS 3](https://tailwindcss.com/) + CSS Variables |
| **Authentication** | [Firebase Authentication](https://firebase.google.com/docs/auth) with Google Provider (`hd: "iar.ac.in"`) |
| **3D Graphics** | [Three.js](https://threejs.org/) (Interactive WebGL Polyhedron Mesh) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Effects** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) |
| **Deployment** | [Firebase Hosting](https://firebase.google.com/docs/hosting) with GitHub Actions CI/CD |

---

## Project Structure

```text
Hackhub IAR/
├── .github/                      # GitHub Actions CI/CD workflows
├── public/                       # Static public assets
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # Resend-style navigation & user account menu
│   │   │   ├── Footer.tsx        # Institutional footer & campus contact info
│   │   │   └── MobileNav.tsx     # Mobile-optimized slide-over navigation HUD
│   │   └── modals/
│   │       ├── AuthModal.tsx             # Google Workspace SSO modal
│   │       ├── CreateTeamModal.tsx       # Squad formation & join code generator
│   │       ├── JoinTeamModal.tsx         # Join code redemption dialog
│   │       ├── PostMatchmakingModal.tsx  # Talent radar profile creator
│   │       ├── HackathonDetailModal.tsx  # Comprehensive sprint dossier
│   │       ├── CreateHackathonModal.tsx  # Organizer sprint publishing console
│   │       ├── OrganizerDeskModal.tsx    # Chapter management control room
│   │       └── NotificationsDrawer.tsx   # Real-time invite and alert tray
│   ├── context/
│   │   └── HackHubContext.tsx    # Global state machine & persistence engine
│   ├── data/
│   │   └── mockData.ts           # Clean data models & interfaces
│   ├── lib/
│   │   └── firebase.ts           # Firebase App, Auth, Firestore & Storage client
│   ├── pages/
│   │   ├── HomePage.tsx          # Hero visualizer, active sprints, and talent radar
│   │   ├── HackathonsPage.tsx    # Hackathon catalog with category filters
│   │   ├── MatchmakingPage.tsx   # Peer recruitment directory
│   │   ├── MissionControlPage.tsx# Student's active squads, invites & profile
│   │   ├── AboutPage.tsx         # Mission, IAR clubs, and guidelines
│   │   ├── ServicesPage.tsx      # Platform tools & join code sandbox
│   │   ├── ContactPage.tsx       # Campus lab location & coordinator contacts
│   │   └── LegalPages.tsx        # Privacy policy & terms of service
│   ├── types/
│   │   └── index.ts              # Strict TypeScript domain interfaces
│   ├── App.tsx                   # Root component & modal orchestrator
│   ├── main.tsx                  # Application entry point
│   ├── index.css                 # Custom utility classes & scrollbar styling
│   └── vite-env.d.ts             # Vite environment typings
├── .env.example                  # Environment variable blueprint
├── .firebaserc                   # Firebase project targeting
├── firebase.json                 # Firebase Hosting SPA routing configuration
├── package.json                  # Scripts and dependencies
├── tailwind.config.js            # Design tokens and theme customization
└── tsconfig.json                 # TypeScript compiler configuration
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm`

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/hackhub-iar.git
cd hackhub-iar
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Firebase Environment Variables
Copy `.env.example` to create your local `.env`:
```bash
cp .env.example .env
```

Open `.env` and fill in your Firebase Web App credentials (obtained from the [Firebase Console](https://console.firebase.google.com/)):
```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=hackhub-iar.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=hackhub-iar
VITE_FIREBASE_STORAGE_BUCKET=hackhub-iar.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=209364402170
VITE_FIREBASE_APP_ID=1:209364402170:web:...
```

> [!NOTE]
> Ensure **Google** is enabled under **Authentication &rarr; Sign-in method** in your Firebase Console, and `localhost` is listed under **Authorized domains**.

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deployment

### One-Command Deployment (Firebase Hosting)

HackHub x IAR is pre-configured for **Firebase Hosting**.

1. Log in to Firebase CLI:
   ```bash
   npx firebase login
   ```
2. Build and deploy:
   ```bash
   npm run deploy
   ```
3. Your live application will be instantly available at:
   - **`https://hackhub-iar.web.app`**
   - **`https://hackhub-iar.firebaseapp.com`**

### Automated CI/CD via GitHub Actions

To automatically deploy whenever changes are pushed to `main`:
1. Run the Firebase GitHub setup wizard:
   ```bash
   npx firebase init hosting:github
   ```
2. Add your `VITE_FIREBASE_*` variables to your GitHub repository under **Settings &rarr; Secrets and variables &rarr; Actions**.
3. Every `git push origin main` will build and deploy automatically.

---

## Institutional Roles & Permissions

| Permission | Guest / Unauthenticated | Student (`@iar.ac.in`) | Organizer (`acm.*`, `ieee.*`) | Admin (`faculty.*`) |
| :--- | :---: | :---: | :---: | :---: |
| Browse Hackathons & Dossiers | ✅ | ✅ | ✅ | ✅ |
| View Talent Radar | ✅ | ✅ | ✅ | ✅ |
| Join Squad via Code | ❌ | ✅ | ✅ | ✅ |
| Create Squad & Issue Code | ❌ | ✅ | ✅ | ✅ |
| Post to Talent Radar | ❌ | ✅ | ✅ | ✅ |
| Publish Hackathons | ❌ | ❌ | ✅ | ✅ |
| Access Organizer Desk | ❌ | ❌ | ✅ | ✅ |
| Export Team Rosters | ❌ | ❌ | ✅ | ✅ |

---

## Campus & Academic Credits

**HackHub x IAR** was built for the student developers, researchers, and tech chapters of:
- **Institute of Advanced Research (IAR)**, Gandhinagar, Gujarat, India
- **IAR ACM Student Chapter**
- **IEEE Computer Society IAR Student Branch**
- **Biotech Research Consortium & Developers Guild**

---

## License

This project is licensed under the [MIT License](LICENSE). Built for the students and faculty of the Institute of Advanced Research.
