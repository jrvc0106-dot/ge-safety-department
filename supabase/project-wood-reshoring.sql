-- Project membership and Admin-only updates use existing projects RLS.
alter table public.projects add column wood_reshoring jsonb not null default '{}'::jsonb
 check (jsonb_typeof(wood_reshoring) = 'object' and octet_length(wood_reshoring::text) <= 16384);

create function private.check_wood_project_revision() returns trigger
language plpgsql security invoker set search_path = '' as $$
declare
 settings jsonb;
 inspection jsonb := new.approvals->'reshoring';
begin
 if new.equipment_type is distinct from 'wood_reshoring' or new.status is distinct from 'final' then return new; end if;
 if tg_op='UPDATE' and old.status='final' then return new; end if;
 select wood_reshoring into settings from public.projects where id=new.project_id;
 if not found or coalesce(inspection->'project_rules','{}'::jsonb) is distinct from settings then
  raise exception 'Project engineering settings changed. Reload and verify the inspection against the current revision.';
 end if;
 if nullif(btrim(settings->>'restriction'),'') is not null and new.overall_status is distinct from 'remove_from_service' then
  if inspection->>'decision' is distinct from 'released'
     or inspection->>'reviewStatus' is distinct from 'Written release verified'
     or not exists (select 1 from public.equipment_inspection_photos where inspection_id=new.id and path like new.id::text||'/wr-engineer-%') then
   raise exception 'HOLD / STOP WORK: documentation for this project restriction is missing.';
  end if;
 end if;
 return new;
end;
$$;
revoke execute on function private.check_wood_project_revision() from public,anon,authenticated;
create trigger check_wood_project_revision before insert or update of status on public.equipment_inspections
 for each row execute function private.check_wood_project_revision();
