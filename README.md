# 🥔 Piccolo Potato's — Order Website

> **Kumpir fait avec passion** — Local ordering system for Piccolo Potato's, Hammam Lif 🇹🇳

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Hosting | Vercel |
| Notifications | react-hot-toast |
| Date formatting | date-fns |

---

## 📁 Project Structure

```
piccolo-potatos/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout + toast provider
│   │   ├── globals.css         # Tailwind + custom animations
│   │   ├── page.tsx            # Public customer order page
│   │   ├── admin/
│   │   │   └── page.tsx        # Admin dashboard (password-protected)
│   │   └── api/orders/
│   │       └── route.ts        # REST API: POST, GET, DELETE
│   ├── components/
│   │   ├── OrderForm.tsx       # Customer order form
│   │   └── PotatoMascot.tsx    # SVG potato mascot
│   └── lib/
│       └── supabase.ts         # Supabase client + types
├── supabase-schema.sql         # Database setup SQL
├── .env.example                # Environment variable template
├── tailwind.config.js
├── next.config.mjs
└── tsconfig.json
```

---

## ⚡ Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd piccolo-potatos
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free project
2. In the dashboard, go to **SQL Editor**
3. Paste and run the contents of `supabase-schema.sql`
4. Go to **Project Settings → API** and copy:
   - `Project URL`
   - `anon public` key
   - `service_role` key (keep this secret!)

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
ADMIN_PASSWORD=your-secure-admin-password
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## 🚀 Deploy to Vercel

### Method 1: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Method 2: GitHub + Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSWORD`
5. Click **Deploy**

---

## 🗄️ Database Schema

```sql
CREATE TABLE public.orders (
  id          UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT        NOT NULL,
  phone       TEXT        NOT NULL,
  command     TEXT        NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
```

---

## 🔐 Security

- **Admin dashboard** is protected by a password stored in `ADMIN_PASSWORD` env var
- Admin API calls use the `service_role` key which bypasses Supabase RLS
- Customer form only uses the `anon` key via INSERT-only RLS policy
- No customer data is accessible via the anon key (SELECT blocked by RLS)
- Admin session is stored in `sessionStorage` (clears on tab close)

---

## 📱 Features

### Customer Page (`/`)
- ✅ Mobile-first responsive design
- ✅ Animated potato mascot
- ✅ Order form with validation
- ✅ Success message after submission
- ✅ Bilingual (French + Arabic)
- ✅ Toast notifications

### Admin Dashboard (`/admin`)
- ✅ Password-protected login
- ✅ All orders, newest first
- ✅ Statistics: total & today's orders
- ✅ Search by name, phone, command
- ✅ Delete with confirmation modal
- ✅ Click-to-call phone numbers
- ✅ Auto-refresh every 60 seconds
- ✅ Session persistence

---

## 🎨 Brand Identity

- **Colors**: Emerald green, potato brown, cheese yellow, cream white
- **Fonts**: Playfair Display (headings) + DM Sans (body)
- **Mascot**: Mustachioed potato in a chef hat
- **Locale**: Hammam Lif, Tunisia 🇹🇳
- **Tagline**: "Kumpir fait avec passion"

---

## 🛠️ Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## 📝 License

Private — Piccolo Potato's © 2024. All rights reserved.
