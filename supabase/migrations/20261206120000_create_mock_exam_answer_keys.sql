begin;

create table public.mock_exam_answer_keys (
  section_id uuid primary key
    references public.mock_exam_sections(id) on delete cascade,
  answer_key jsonb not null,
  answer_source_url text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint mock_exam_answer_keys_object_check
    check (jsonb_typeof(answer_key) = 'object'),
  constraint mock_exam_answer_keys_source_url_check
    check (length(trim(answer_source_url)) > 0)
);

alter table public.mock_exam_answer_keys enable row level security;

revoke all on table public.mock_exam_answer_keys from anon, authenticated;
grant select, insert, update, delete on table public.mock_exam_answer_keys to service_role;

commit;
