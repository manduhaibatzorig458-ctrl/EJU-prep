create table public.mock_exams (
  id uuid primary key default gen_random_uuid(),
  subject_code text not null check (
    subject_code in ('mathematics', 'physics', 'chemistry', 'biology', 'general_subject', 'japanese')
  ),
  course_code text not null default 'standard',
  exam_year integer not null check (exam_year between 1900 and 2200),
  title text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint mock_exams_course_code_check check (
    (subject_code = 'mathematics' and course_code in ('course1', 'course2'))
    or (subject_code <> 'mathematics' and course_code = 'standard')
  ),
  constraint mock_exams_subject_course_year_unique unique (subject_code, course_code, exam_year)
);

create index mock_exams_subject_year_index
  on public.mock_exams (subject_code, exam_year desc);

create table public.mock_exam_sections (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references public.mock_exams(id) on delete cascade,
  section_code text not null check (section_code in ('session_1', 'session_2', 'june', 'open')),
  label text not null,
  question_count integer check (question_count is null or question_count >= 0),
  source_url text,
  source_page_url text,
  storage_path text,
  language_code text not null default 'en' check (language_code in ('en', 'ja')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint mock_exam_sections_source_check check (
    source_url is not null or storage_path is not null
  ),
  constraint mock_exam_sections_exam_code_unique unique (exam_id, section_code)
);

create index mock_exam_sections_exam_id_index
  on public.mock_exam_sections (exam_id);

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.mock_exam_sections(id) on delete cascade,
  question_number integer not null check (question_number > 0),
  pdf_page_number integer check (pdf_page_number is null or pdf_page_number > 0),
  prompt_text text,
  correct_option_number integer check (
    correct_option_number is null or correct_option_number > 0
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint questions_section_number_unique unique (section_id, question_number)
);

create index questions_section_id_index
  on public.questions (section_id, question_number);

create table public.question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  option_number integer not null check (option_number > 0),
  option_text text not null,
  created_at timestamptz not null default now(),
  constraint question_options_question_number_unique unique (question_id, option_number)
);

create index question_options_question_id_index
  on public.question_options (question_id, option_number);

alter table public.mock_exams enable row level security;
alter table public.mock_exam_sections enable row level security;
alter table public.questions enable row level security;
alter table public.question_options enable row level security;

revoke all on table public.mock_exams from anon, authenticated;
revoke all on table public.mock_exam_sections from anon, authenticated;
revoke all on table public.questions from anon, authenticated;
revoke all on table public.question_options from anon, authenticated;

grant select, insert, update, delete on table public.mock_exams to service_role;
grant select, insert, update, delete on table public.mock_exam_sections to service_role;
grant select, insert, update, delete on table public.questions to service_role;
grant select, insert, update, delete on table public.question_options to service_role;
