-- Private bucket for uploaded files. Objects are stored under <org_id>/<file>.
insert into storage.buckets (id, name, public, file_size_limit) values ('uploads', 'uploads', false, 1048576) on conflict (id) do nothing;

create policy "members read uploads" on storage.objects for select to authenticated
  using (bucket_id = 'uploads' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy "members add uploads" on storage.objects for insert to authenticated
  with check (bucket_id = 'uploads' and public.is_member(((storage.foldername(name))[1])::uuid));
create policy "members delete uploads" on storage.objects for delete to authenticated
  using (bucket_id = 'uploads' and public.is_member(((storage.foldername(name))[1])::uuid));
