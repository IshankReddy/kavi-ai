# Kavi AI - Modern AI SaaS

A premium AI SaaS web app built with Next.js 14, Supabase, and OpenAI. Inspired by `okara.ai`.

## Features
- **Modern UI**: Dark-mode first, glassmorphic design with Framer Motion.
- **AI Chat**: Streaming responses with persistence in Supabase.
- **Multiple Tools**: Specialized agents for content, code, marketing, etc.
- **Secure Auth**: Supabase Auth with Google OAuth support.
- **Dashboard**: Minimal overview, usage stats, and recent activity.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui.
- **Backend**: Supabase (PostgreSQL, Auth, Realtime).
- **AI**: Google Gemini AI (Gemini 1.5 Pro).
- **Payments**: Stripe (Ready for integration).

## Setup Instructions

### 1. Database Setup
1. Create a new project in [Supabase](https://supabase.com).
2. Go to the **SQL Editor**.
3. Copy the contents of `supabase_schema.sql` and run it. This will create all necessary tables and RLS policies.

### 2. Environment Variables
Create a `.env.local` file in the root directory and add the following:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Stripe (Optional)
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Locally
```bash
npm run dev
```

### 5. Deployment
1. Push your code to a GitHub repository.
2. Connect the repository to [Vercel](https://vercel.com).
3. Add the environment variables in the Vercel dashboard.
4. Deploy!

## Project Structure
- `src/app`: Next.js pages and API routes.
- `src/components`: Reusable UI components (shadcn/ui + custom).
- `src/lib`: Shared utilities and clients (Supabase, Stripe).
- `src/hooks`: Custom React hooks.
```
