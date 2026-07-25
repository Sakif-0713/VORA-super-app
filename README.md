# VORA Super App 💎

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-Realtime-orange?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-Bazaar_Noir-06B6D4?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![VORA Protocol](https://img.shields.io/badge/Status-Investor_Ready-gold?style=for-the-badge)](https://github.com/)

> **VORA** is a high-end, ethics-first e-commerce Super App tailored for the modern Dhaka market. Blending traditional warmth with "Bazaar Noir" dark-tech aesthetics.

---

## 🌌 The Vision

VORA isn't just an app; it's a digital ecosystem. It bridges the gap between high-performance hardware, digital assets, and real-world logistics through a unified "Bento Card" experience. VORA is designed to feel highly responsive, premium, and inherently dynamic.

### 🚀 Key Features

- **The Bazaar (E-commerce Core):** A premium, real-time shop featuring high-end tech (RTX 5090s, Quantum Keyboards, Neural Links) and exclusive drops.
- **VORA AI Copilot & Chat:** Intelligent AI assistant with voice commands, real-time chat, automated ecosystem recommendations, and floating copilot overlay.
- **VORA Reels & Engagement:** An immersive, full-screen vertical video feed allowing users to earn VORA PTS for their watch time.
- **VORA Rewards Engine:** Every action, engagement, and purchase earns you **VORA PTS**, synchronized live across the entire ecosystem.
- **Quantum-Safe Cart:** A persistent, snappy shopping bag experience with instant secure checkout and dynamic price calculation.
- **Real-Time Logistics:** Live order tracking with progress bars, estimated delivery, and warehouse status leveraging Firebase Realtime capabilities.
- **Bazaar Noir Aesthetic:** A curated UI built with glassmorphism, fluid micro-animations, 3D elements (React Three Fiber), and dynamic theme switching.

## 🛠️ Tech Stack

VORA is built using cutting-edge, scalable technologies designed for a true Super App experience:

- **Framework:** Next.js 16 (App Router + Turbopack)
- **Frontend Library:** React 19
- **Backend & Real-Time Sync:** Firebase (Auth, Firestore, Realtime Database)
- **State Management:** Zustand (Persistent Global Store for Cart and Auth)
- **Styling:** Tailwind CSS + Vanilla CSS (for custom variables and animations)
- **Animation & 3D:** Framer Motion, React Three Fiber
- **Icons:** Lucide React
- **Database (Relational):** Neon PostgreSQL (Integrated via Drizzle ORM)

## 📦 Project Structure

```bash
src/
├── app/            # Next.js 16 App Router Pages
│   ├── (auth)/     # Login & Registration Flows
│   ├── (dashboard)/# Main Bento Dashboard, Shop, Cart, Orders, Reels
│   └── globals.css # Core Styles & Theme Variables
├── components/     # Reusable UI Design System components
│   ├── layout/     # Navbar, Sidebar, AppBackground
│   └── ui/         # Buttons, Inputs, BentoCards, Loaders
├── lib/            # Core Business Logic
│   ├── firebase/   # Firebase initialization and services
│   └── store/      # Zustand Global Stores (Cart, User, UI state)
└── public/         # Static Assets, Images, and Models
```

## 🚀 Getting Started

Follow these instructions to set up the VORA ecosystem locally.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/vora-super-app.git
   cd vora-super-app
   ```

2. **Install dependencies:**
   ```bash
   bun install
   ```

3. **Environment Variables:**
   Create a `.env.local` file at the root of the project with your database and Firebase credentials:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY="your_api_key"
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="your_project_id.firebaseapp.com"
   NEXT_PUBLIC_FIREBASE_PROJECT_ID="your_project_id"
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="your_project_id.appspot.com"
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
   NEXT_PUBLIC_FIREBASE_APP_ID="your_app_id"
   
   # PostgreSQL Connection (Neon)
   DATABASE_URL="postgres://user:password@endpoint/neondb"
   ```

4. **Run Database Migrations (Optional/If applicable):**
   ```bash
   bunx drizzle-kit push
   ```

5. **Launch the Bazaar (Development Server):**
   ```bash
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application.

## 💎 Investor Pitch

**VORA is built to scale.** 
With a production-ready Firebase backend, a high-performance Next.js 16 frontend, and a modular component architecture, VORA is prepared for international, crypto-friendly market expansion. The integration of Gamification (Reels & Points) directly into the e-commerce loop establishes a highly retentive user base, making VORA not just a store, but a daily digital destination.

---

*Developed with 💜 for the future of commerce.*
