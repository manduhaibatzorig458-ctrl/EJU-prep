begin;

insert into public.mock_exams (subject_code, course_code, exam_year, title, is_published)
values
  ('physics', 'standard', 2011, '2011 EJU Physics', false),
  ('chemistry', 'standard', 2011, '2011 EJU Chemistry', false),
  ('biology', 'standard', 2011, '2011 EJU Biology', false)
on conflict (subject_code, course_code, exam_year) do update
set title = excluded.title, updated_at = now();

insert into public.mock_exam_sections (
  exam_id, section_code, label, question_count, source_url, source_page_url, language_code
)
select exams.id, 'session_1', '1-р ээлж · Бүтэн шалгалт', counts.question_count,
  'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2011_1question_science_e_1.pdf',
  'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2011_1.html',
  'en'
from (
  values ('physics', 19), ('chemistry', 20), ('biology', 18)
) as counts(subject_code, question_count)
join public.mock_exams exams
  on exams.subject_code = counts.subject_code
  and exams.course_code = 'standard'
  and exams.exam_year = 2011
on conflict (exam_id, section_code) do update
set label = excluded.label,
    question_count = excluded.question_count,
    source_url = excluded.source_url,
    source_page_url = excluded.source_page_url,
    language_code = excluded.language_code,
    updated_at = now();

with question_seed(subject_code, question_number, pdf_page_number, correct_option_number) as (
  values
  ('physics', 1, 4, 4),
  ('physics', 2, 5, 5),
  ('physics', 3, 6, 4),
  ('physics', 4, 7, 4),
  ('physics', 5, 8, 5),
  ('physics', 6, 9, 4),
  ('physics', 7, 10, 3),
  ('physics', 8, 11, 3),
  ('physics', 9, 12, 1),
  ('physics', 10, 13, 3),
  ('physics', 11, 14, 5),
  ('physics', 12, 15, 5),
  ('physics', 13, 16, 2),
  ('physics', 14, 17, 4),
  ('physics', 15, 18, 6),
  ('physics', 16, 19, 3),
  ('physics', 17, 20, 2),
  ('physics', 18, 21, 5),
  ('physics', 19, 22, 4),
  ('chemistry', 1, 23, 2),
  ('chemistry', 2, 24, 4),
  ('chemistry', 3, 24, 6),
  ('chemistry', 4, 25, 4),
  ('chemistry', 5, 25, 3),
  ('chemistry', 6, 26, 3),
  ('chemistry', 7, 27, 4),
  ('chemistry', 8, 28, 4),
  ('chemistry', 9, 29, 5),
  ('chemistry', 10, 29, 3),
  ('chemistry', 11, 29, 4),
  ('chemistry', 12, 30, 5),
  ('chemistry', 13, 30, 6),
  ('chemistry', 14, 31, 6),
  ('chemistry', 15, 32, 1),
  ('chemistry', 16, 33, 7),
  ('chemistry', 17, 33, 2),
  ('chemistry', 18, 33, 2),
  ('chemistry', 19, 34, 2),
  ('chemistry', 20, 35, 1),
  ('biology', 1, 37, 7),
  ('biology', 2, 38, 3),
  ('biology', 3, 39, 1),
  ('biology', 4, 40, 4),
  ('biology', 5, 40, 2),
  ('biology', 6, 41, 6),
  ('biology', 7, 42, 2),
  ('biology', 8, 43, 3),
  ('biology', 9, 43, 5),
  ('biology', 10, 44, 8),
  ('biology', 11, 45, 4),
  ('biology', 12, 46, 3),
  ('biology', 13, 47, 7),
  ('biology', 14, 48, 2),
  ('biology', 15, 49, 2),
  ('biology', 16, 50, 1),
  ('biology', 17, 51, 3),
  ('biology', 18, 52, 6)
)
insert into public.questions (
  section_id, question_number, pdf_page_number, correct_option_number
)
select sections.id, question_seed.question_number, question_seed.pdf_page_number,
  question_seed.correct_option_number
from question_seed
join public.mock_exams exams
  on exams.subject_code = question_seed.subject_code
  and exams.course_code = 'standard'
  and exams.exam_year = 2011
join public.mock_exam_sections sections
  on sections.exam_id = exams.id
  and sections.section_code = 'session_1'
on conflict (section_id, question_number) do update
set pdf_page_number = excluded.pdf_page_number,
    correct_option_number = excluded.correct_option_number,
    updated_at = now();

commit;

