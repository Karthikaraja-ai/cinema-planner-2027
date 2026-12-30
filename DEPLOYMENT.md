# Cinema Planner 2027 — Deployment & Multi-User Guide

## What Is Already Configured
1. **Supabase Backend (Project: `vqjgutihnwkzpbgurlbc`)**
   - Isolated tables created with **Row Level Security (RLS)** enabled (no collisions with existing tables):
     - `public.cinema_planner_profiles` (`SELECT`, `INSERT`, `UPDATE`, `DELETE` scoped to `auth.uid() = user_id`)
     - `public.cinema_planner_states` (`SELECT`, `INSERT`, `UPDATE`, `DELETE` scoped to `auth.uid() = user_id`)
   - Anonymous (`anon`) role access is explicitly revoked on both tables.
   - Private Storage bucket: `cinema-planner-memories` (`public = false`) with per-user folder policies (`auth.uid()::text = (storage.foldername(name))[1]`).
   - Full schema saved at [supabase/cinema_planner_schema.sql](supabase/cinema_planner_schema.sql).

2. **Vercel Project (Pre-created & Pre-linked)**
   - Project name: `cinema-planner-2027` (`prj_BeiKMdk6e1YBV4HpOWicqA3uFt9v`)
   - Framework: Vite (`dist/` output, SPA rewrites in `vercel.json`)
   - Public access: **SSO & Password Protection disabled** so anyone can open the live URL.
   - Environment variables already configured in Vercel (`production`, `preview`, `development`):
     - `VITE_SUPABASE_URL`
     - `VITE_SUPABASE_PUBLISHABLE_KEY`

## Deploy Live in 2 Commands
Run inside `c:\Users\Karthika\OneDrive\Documents\My_Planner`:

```powershell
npx vercel login
npx vercel --prod
```

Vercel will output your live public HTTPS URL (e.g. `https://cinema-planner-2027.vercel.app`).

## One-Time Supabase Redirect URL Setup
After your first deploy, add your live URL in **Supabase Dashboard → Authentication → URL Configuration**:
- **Site URL**: `https://cinema-planner-2027.vercel.app` (your actual Vercel URL)
- **Redirect URLs**:
  - `https://cinema-planner-2027.vercel.app/**`
  - `http://localhost:5173/**`

This ensures email confirmation and password reset links return users directly to your live site.

## How to Update & Redeploy Later
1. Make your changes locally and run `npm run build` to verify.
2. Run `npx vercel --prod` to publish the updated production site.
