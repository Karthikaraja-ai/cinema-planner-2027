-- Cinema Planner 2027 Multi-User Schema (Isolated, Zero Collision)
-- Project: vqjgutihnwkzpbgurlbc

CREATE TABLE IF NOT EXISTS public.cinema_planner_profiles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.cinema_planner_states (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  state jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Enable Row Level Security on both tables
ALTER TABLE public.cinema_planner_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cinema_planner_states ENABLE ROW LEVEL SECURITY;

-- Explicitly grant table privileges to authenticated users only (no anon access)
REVOKE ALL ON public.cinema_planner_profiles FROM anon;
REVOKE ALL ON public.cinema_planner_states FROM anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cinema_planner_profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.cinema_planner_states TO authenticated;

-- Strict ownership RLS policies for cinema_planner_profiles
DROP POLICY IF EXISTS "cp_profiles_select_own" ON public.cinema_planner_profiles;
CREATE POLICY "cp_profiles_select_own"
  ON public.cinema_planner_profiles FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "cp_profiles_insert_own" ON public.cinema_planner_profiles;
CREATE POLICY "cp_profiles_insert_own"
  ON public.cinema_planner_profiles FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "cp_profiles_update_own" ON public.cinema_planner_profiles;
CREATE POLICY "cp_profiles_update_own"
  ON public.cinema_planner_profiles FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "cp_profiles_delete_own" ON public.cinema_planner_profiles;
CREATE POLICY "cp_profiles_delete_own"
  ON public.cinema_planner_profiles FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- Strict ownership RLS policies for cinema_planner_states
DROP POLICY IF EXISTS "cp_states_select_own" ON public.cinema_planner_states;
CREATE POLICY "cp_states_select_own"
  ON public.cinema_planner_states FOR SELECT
  TO authenticated
  USING ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "cp_states_insert_own" ON public.cinema_planner_states;
CREATE POLICY "cp_states_insert_own"
  ON public.cinema_planner_states FOR INSERT
  TO authenticated
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "cp_states_update_own" ON public.cinema_planner_states;
CREATE POLICY "cp_states_update_own"
  ON public.cinema_planner_states FOR UPDATE
  TO authenticated
  USING ((select auth.uid()) = user_id)
  WITH CHECK ((select auth.uid()) = user_id);

DROP POLICY IF EXISTS "cp_states_delete_own" ON public.cinema_planner_states;
CREATE POLICY "cp_states_delete_own"
  ON public.cinema_planner_states FOR DELETE
  TO authenticated
  USING ((select auth.uid()) = user_id);

-- Private storage bucket for user memories/photos
INSERT INTO storage.buckets (id, name, public)
VALUES ('cinema-planner-memories', 'cinema-planner-memories', false)
ON CONFLICT (id) DO NOTHING;

-- Per-user folder isolation policies in storage.objects
DROP POLICY IF EXISTS "cp_memories_select_own" ON storage.objects;
CREATE POLICY "cp_memories_select_own"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'cinema-planner-memories'
    AND (select auth.uid())::text = (storage.foldername(name))[1]
  );

DROP POLICY IF EXISTS "cp_memories_insert_own" ON storage.objects;
CREATE POLICY "cp_memories_insert_own"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'cinema-planner-memories'
    AND (select auth.uid())::text = (storage.foldername(name))[1]
  );

DROP POLICY IF EXISTS "cp_memories_update_own" ON storage.objects;
CREATE POLICY "cp_memories_update_own"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'cinema-planner-memories'
    AND (select auth.uid())::text = (storage.foldername(name))[1]
  )
  WITH CHECK (
    bucket_id = 'cinema-planner-memories'
    AND (select auth.uid())::text = (storage.foldername(name))[1]
  );

DROP POLICY IF EXISTS "cp_memories_delete_own" ON storage.objects;
CREATE POLICY "cp_memories_delete_own"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'cinema-planner-memories'
    AND (select auth.uid())::text = (storage.foldername(name))[1]
  );
