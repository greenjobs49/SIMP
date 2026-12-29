drop policy if exists "Anyone can read settings" on public.settings;
revoke select on public.settings from anon, authenticated;