# Audio Transcriber

An AI-powered audio transcription platform built with Next.js 16, utilizing Google's Gemini 1.5 Flash for high-accuracy transcriptions and Better Auth for secure user management.

## ✨ Features

- **AI Transcription**: High-performance audio-to-text conversion powered by Google Gemini 1.5 Flash.
- **Secure Authentication**: Complete auth system via Better Auth, supporting both Email and Username login.
- **Transcription History**: Persistent storage of past transcriptions with easy search/view access.
- **Modern UI/UX**:
  - Responsive design using Tailwind CSS v4.
  - Dark mode support with sleek theme toggling.
  - Interactive file upload with drag-and-drop.
  - Password visibility toggles and real-time form validation.
- **Database Architecture**: Serverless Postgres on Neon with Drizzle ORM for type-safe database operations.

## 🚀 Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **AI Engine**: [Google Generative AI (Gemini 1.5 Flash)](https://ai.google.dev/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)
- **Database**: [Neon Postgres](https://neon.tech/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

## 📂 Project Structure

```text
├── app/                  # Next.js App Router pages and API routes
│   ├── actions/          # Server actions for database operations
│   ├── api/              # API endpoints (transcribe, auth, etc.)
│   ├── login/            # Admin login page
│   └── page.tsx          # Main entry point (Landing/Transcription UI)
├── components/           # React components
│   ├── ui/               # Shadcn UI base components
│   ├── header.tsx        # App header with user profile & theme toggle
│   └── new-transcribe.tsx # Core transcription feature component
├── db/                   # Database configuration and schemas
├── lib/                  # Shared utilities and auth client config
└── scripts/              # Maintenance and seeding scripts
```

## 🛠️ Getting Started

### 1. Prerequisites

- [Bun](https://bun.sh/) or Node.js installed.
- A Neon Database account.
- A Google AI (Gemini) API key.

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL=your_neon_postgres_url
BETTER_AUTH_SECRET=your_auth_secret
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
```

### 3. Installation

```bash
bun install
```

### 4. Database Setup

Push the schema to your Neon database:

```bash
bun x drizzle-kit push
```

### 5. Seed Admin User

Run the seeding script to create your initial admin account:

```bash
bun run scripts/seed-admin.ts
```

### 6. Development

Start the local development server:

```bash
bun run dev
```

## 📝 License

This project is for assignment purposes. See the license file for more details.
