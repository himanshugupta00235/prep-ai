<p align="center">
  <h1 align="center">PrepAI — AI-Powered Interview Preparation</h1>
  <p align="center">Ace every interview with intelligent, personalized preparation</p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_Native-0.76-61DAFB?logo=react&logoColor=white" alt="React Native" />
  <img src="https://img.shields.io/badge/Expo-52-000020?logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Firebase-Auth%20%7C%20Firestore-FFCA28?logo=firebase&logoColor=black" alt="Firebase" />
  <img src="https://img.shields.io/badge/Status-In%20Development-brightgreen" alt="Status" />
  <img src="https://img.shields.io/badge/License-MIT-blue" alt="License" />
</p>

---

## Overview

**PrepAI** is a cross-platform mobile application built with **React Native**, **Expo**, and **TypeScript** that helps job seekers systematically prepare for technical and behavioral interviews. The app delivers curated, AI-enhanced interview content across multiple domains — from data structures and algorithms to HR and behavioral rounds — in a clean, intuitive mobile experience.

## Problem Statement

Interview preparation is fragmented. Candidates juggle multiple websites, notes apps, and video courses with no structured workflow or progress tracking. PrepAI consolidates everything into a single, intelligent mobile app that adapts to each user's strengths, weaknesses, and target roles.

## Key Features

### ✅ Implemented

- **Interview Flashcard Engine** — Tap-to-reveal flashcards covering DSA, system design, behavioral, and mobile development topics
- **Topic-Based Organization** — Content categorized by interview domain with clear visual separation
- **Dark-Themed UI** — Professional, eye-friendly interface designed for extended study sessions
- **Cross-Platform Support** — Runs on iOS, Android, and web from a single TypeScript codebase

### 🚧 In Development

- **AI-Generated Interview Answers** — Context-aware model answers powered by generative AI, tailored to specific roles and experience levels
- **DSA Preparation Module** — Interactive problem sets with step-by-step solutions, complexity analysis, and visual algorithm walkthroughs
- **React Native Interview Questions** — Dedicated section for React Native and frontend-specific interview prep
- **HR & Behavioral Interview Prep** — STAR-method guided responses, common HR scenarios, and communication frameworks
- **Smart Search & Filters** — Full-text search across all content with filters by topic, difficulty, and interview stage
- **Bookmarks & Collections** — Save and organize flashcards into custom study collections
- **Learning Progress Tracking** — Visual dashboards showing mastery per topic, study streaks, and weak-area identification
- **Personalized Preparation Plans** — AI-driven study schedules based on target role, interview date, and self-assessed skill gaps
- **Firebase Authentication** — Secure sign-in with email/password and Google OAuth
- **Cloud Sync via Firestore** — Real-time data synchronization across devices

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | React Native 0.76 |
| **Platform Tools** | Expo SDK 52 |
| **Language** | TypeScript 5.3 (strict mode) |
| **Authentication** | Firebase Authentication |
| **Database** | Cloud Firestore |
| **State Management** | React Context + Hooks (planned: Zustand) |
| **Navigation** | Expo Router (planned) |

## Architecture

PrepAI follows the **MVVM + Repository Pattern** to ensure clean separation of concerns, testability, and scalability:

```
┌─────────────────────────────────────────────┐
│                   View Layer                │
│          React Native Components            │
├─────────────────────────────────────────────┤
│                ViewModel Layer              │
│       Custom Hooks + State Management       │
├─────────────────────────────────────────────┤
│              Repository Layer               │
│       Data Access + Caching Logic           │
├──────────────────┬──────────────────────────┤
│  Remote Source    │     Local Source         │
│  (Firestore)     │  (AsyncStorage/SQLite)   │
└──────────────────┴──────────────────────────┘
```

## Screens & User Workflows

| Screen | Description | Status |
|---|---|---|
| **Home / Flashcard Feed** | Browse flashcards by topic with tap-to-reveal answers | ✅ Live |
| **Topic Explorer** | Filter and browse content by interview category | 🚧 Planned |
| **Search** | Full-text search across questions, answers, and topics | 🚧 Planned |
| **Bookmarks** | View saved flashcards and custom collections | 🚧 Planned |
| **Progress Dashboard** | Visualize study stats, streaks, and mastery levels | 🚧 Planned |
| **Profile & Settings** | Account management, preferences, and study reminders | 🚧 Planned |
| **Auth (Login / Signup)** | Firebase-powered authentication flow | 🚧 Planned |

## Installation & Setup

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **yarn**
- **Expo CLI** — installed automatically via `npx`
- iOS Simulator (macOS) or Android Emulator, or the **Expo Go** app on a physical device

### Getting Started

```bash
# Clone the repository
git clone https://github.com/himanshugupta00235/prep-ai.git
cd prep-ai/react-native-demo

# Install dependencies
npm install

# Start the development server
npx expo start
```

Then press:
- **w** — Open in web browser
- **i** — Open in iOS Simulator
- **a** — Open in Android Emulator
- Scan the QR code with **Expo Go** on your phone

## Project Structure

```
react-native-demo/
├── App.tsx                 # Root component — flashcard list screen
├── data/
│   └── flashcards.ts       # Flashcard data model and seed content
├── app.json                # Expo project configuration
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript compiler configuration
└── README.md
```

<details>
<summary><strong>Planned folder structure (as features are built)</strong></summary>

```
react-native-demo/
├── src/
│   ├── components/         # Reusable UI components
│   ├── screens/            # Screen-level components
│   ├── viewmodels/         # Custom hooks (MVVM ViewModels)
│   ├── repositories/       # Data access layer
│   ├── services/           # Firebase, AI, and API integrations
│   ├── models/             # TypeScript interfaces and types
│   ├── navigation/         # Expo Router configuration
│   ├── theme/              # Colors, typography, spacing constants
│   └── utils/              # Helper functions and constants
├── assets/                 # Images, fonts, and static files
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

</details>

## Roadmap

| Phase | Milestone | Target |
|---|---|---|
| **v0.1** | Core flashcard engine with topic organization | ✅ Complete |
| **v0.2** | Firebase auth + Firestore integration | 🔜 Next |
| **v0.3** | Search, filters, and bookmarks | Upcoming |
| **v0.4** | Progress tracking and study analytics | Upcoming |
| **v0.5** | AI-generated answers and personalized plans | Upcoming |
| **v1.0** | Production release with full feature set | Planned |

## Contributing

Contributions are welcome. Please open an issue to discuss proposed changes before submitting a pull request.

## License

This project is licensed under the MIT License.

---

<p align="center">
  Built with ❤️ for interview preparation
</p>
