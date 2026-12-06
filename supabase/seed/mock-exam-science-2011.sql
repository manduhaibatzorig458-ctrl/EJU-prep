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

with question_seed(subject_code, question_number, pdf_page_number) as (
  values
  ('physics', 1, 4),
  ('physics', 2, 5),
  ('physics', 3, 6),
  ('physics', 4, 7),
  ('physics', 5, 8),
  ('physics', 6, 9),
  ('physics', 7, 10),
  ('physics', 8, 11),
  ('physics', 9, 12),
  ('physics', 10, 13),
  ('physics', 11, 14),
  ('physics', 12, 15),
  ('physics', 13, 16),
  ('physics', 14, 17),
  ('physics', 15, 18),
  ('physics', 16, 19),
  ('physics', 17, 20),
  ('physics', 18, 21),
  ('physics', 19, 22),
  ('chemistry', 1, 23),
  ('chemistry', 2, 24),
  ('chemistry', 3, 24),
  ('chemistry', 4, 25),
  ('chemistry', 5, 25),
  ('chemistry', 6, 26),
  ('chemistry', 7, 27),
  ('chemistry', 8, 28),
  ('chemistry', 9, 29),
  ('chemistry', 10, 29),
  ('chemistry', 11, 29),
  ('chemistry', 12, 30),
  ('chemistry', 13, 30),
  ('chemistry', 14, 31),
  ('chemistry', 15, 32),
  ('chemistry', 16, 33),
  ('chemistry', 17, 33),
  ('chemistry', 18, 33),
  ('chemistry', 19, 34),
  ('chemistry', 20, 35),
  ('biology', 1, 37),
  ('biology', 2, 38),
  ('biology', 3, 39),
  ('biology', 4, 40),
  ('biology', 5, 40),
  ('biology', 6, 41),
  ('biology', 7, 42),
  ('biology', 8, 43),
  ('biology', 9, 43),
  ('biology', 10, 44),
  ('biology', 11, 45),
  ('biology', 12, 46),
  ('biology', 13, 47),
  ('biology', 14, 48),
  ('biology', 15, 49),
  ('biology', 16, 50),
  ('biology', 17, 51),
  ('biology', 18, 52)
)
insert into public.questions (section_id, question_number, pdf_page_number)
select sections.id, question_seed.question_number, question_seed.pdf_page_number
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
    correct_option_number = null,
    updated_at = now();

with physics_answer_seed(question_number, correct_option_number) as (
  values
  (1, 4),
  (2, 5),
  (3, 4),
  (4, 4),
  (5, 5),
  (6, 4),
  (7, 3),
  (8, 3),
  (9, 1),
  (10, 3),
  (11, 5),
  (12, 5),
  (13, 2),
  (14, 4),
  (15, 6),
  (16, 3),
  (17, 2),
  (18, 5),
  (19, 4)
)
insert into public.questions (section_id, question_number, correct_option_number)
select sections.id, physics_answer_seed.question_number, physics_answer_seed.correct_option_number
from physics_answer_seed
join public.mock_exams exams
  on exams.subject_code = 'physics'
  and exams.course_code = 'standard'
  and exams.exam_year = 2011
join public.mock_exam_sections sections
  on sections.exam_id = exams.id
  and sections.section_code = 'session_1'
on conflict (section_id, question_number) do update
set correct_option_number = excluded.correct_option_number,
    updated_at = now();

with chemistry_answer_seed(question_number, correct_option_number) as (
  values
  (1, 2),
  (2, 4),
  (3, 6),
  (4, 4),
  (5, 3),
  (6, 3),
  (7, 4),
  (8, 4),
  (9, 5),
  (10, 3),
  (11, 4),
  (12, 5),
  (13, 6),
  (14, 6),
  (15, 1),
  (16, 7),
  (17, 2),
  (18, 2),
  (19, 2),
  (20, 1)
)
insert into public.questions (section_id, question_number, correct_option_number)
select sections.id, chemistry_answer_seed.question_number, chemistry_answer_seed.correct_option_number
from chemistry_answer_seed
join public.mock_exams exams
  on exams.subject_code = 'chemistry'
  and exams.course_code = 'standard'
  and exams.exam_year = 2011
join public.mock_exam_sections sections
  on sections.exam_id = exams.id
  and sections.section_code = 'session_1'
on conflict (section_id, question_number) do update
set correct_option_number = excluded.correct_option_number,
    updated_at = now();

with biology_answer_seed(question_number, correct_option_number) as (
  values
  (1, 7),
  (2, 3),
  (3, 1),
  (4, 4),
  (5, 2),
  (6, 6),
  (7, 2),
  (8, 3),
  (9, 5),
  (10, 8),
  (11, 4),
  (12, 3),
  (13, 7),
  (14, 2),
  (15, 2),
  (16, 1),
  (17, 3),
  (18, 6)
)
insert into public.questions (section_id, question_number, correct_option_number)
select sections.id, biology_answer_seed.question_number, biology_answer_seed.correct_option_number
from biology_answer_seed
join public.mock_exams exams
  on exams.subject_code = 'biology'
  and exams.course_code = 'standard'
  and exams.exam_year = 2011
join public.mock_exam_sections sections
  on sections.exam_id = exams.id
  and sections.section_code = 'session_1'
on conflict (section_id, question_number) do update
set correct_option_number = excluded.correct_option_number,
    updated_at = now();

commit;
