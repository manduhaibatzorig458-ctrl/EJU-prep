begin;

with paper_sources (
  exam_year,
  section_code,
  science_pdf_url,
  mathematics_pdf_url
) as (
  select 2021, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2024/09/05/2021_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2024/09/05/2021_1question_math_e_1.pdf'
  union all
  select 2020, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2024/04/26/2020_2question_science_e.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2024/04/26/2020_2question_math_e.pdf'
  union all
  select 2019, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/25/2019_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/25/2019_1question_math_e_1.pdf'
  union all
  select 2018, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/24/2018_2question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/01/24/2018_2question_math_e_1.pdf'
  union all
  select 2018, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/09/10/2018_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/09/10/2018_1question_math_e_1.pdf'
  union all
  select 2017, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/04/15/2017_2question_science_e.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/04/15/2017_2question_math_e.pdf'
  union all
  select 2017, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2017_1question_science_e.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2017_1question_math_e.pdf'
  union all
  select 2016, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2016_2question_science_e.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2016_2question_math_e.pdf'
  union all
  select 2016, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2016_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2016_1question_math_1.pdf'
  union all
  select 2015, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2015_2question_science_e.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2015_2question_math_e.pdf'
  union all
  select 2015, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2015_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2015_1question_math_e_1.pdf'
  union all
  select 2014, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2014_2question_science_e.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2014_2question_math_e.pdf'
  union all
  select 2014, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2014_1question_science_e_2.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2014_1question_math_e_2.pdf'
  union all
  select 2013, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2013_2question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2013_2question_math_e_1.pdf'
  union all
  select 2013, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2013_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2013_1question_math_e_1.pdf'
  union all
  select 2012, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2012_2question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2012_2question_math_e_1.pdf'
  union all
  select 2012, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2012_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/11/2012_1question_math_e_1.pdf'
  union all
  select 2011, 'session_2',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2011_2question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2011_2question_math_e_1.pdf'
  union all
  select 2011, 'session_1',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2011_1question_science_e_1.pdf',
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2021/03/23/2011_1question_math_e_1.pdf'
),
exam_seed as (
  select distinct
    subjects.subject_code,
    subjects.course_code,
    paper_sources.exam_year,
    paper_sources.exam_year::text || ' EJU ' || subjects.title_suffix as title
  from paper_sources
  cross join (
    select 'mathematics', 'course1', 'Mathematics Course 1'
    union all
    select 'mathematics', 'course2', 'Mathematics Course 2'
    union all
    select 'physics', 'standard', 'Physics'
    union all
    select 'chemistry', 'standard', 'Chemistry'
    union all
    select 'biology', 'standard', 'Biology'
  ) as subjects(subject_code, course_code, title_suffix)
),
upserted_exams as (
  insert into public.mock_exams (subject_code, course_code, exam_year, title)
  select subject_code, course_code, exam_year, title
  from exam_seed
  on conflict (subject_code, course_code, exam_year) do update
  set title = excluded.title,
      updated_at = now()
  returning id, subject_code, course_code, exam_year
),
section_seed as (
  select
    paper_sources.exam_year,
    paper_sources.section_code,
    case paper_sources.section_code
      when 'session_1' then '1-р ээлж · Бүтэн шалгалт'
      else '2-р ээлж · Бүтэн шалгалт'
    end as label,
    subjects.subject_code,
    subjects.course_code,
    case when subjects.subject_code = 'mathematics'
      then paper_sources.mathematics_pdf_url
      else paper_sources.science_pdf_url
    end as source_url,
    'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_' ||
      paper_sources.exam_year::text || '_' ||
      case paper_sources.section_code when 'session_1' then '1' else '2' end ||
      '.html' as source_page_url
  from paper_sources
  cross join (
    select 'mathematics', 'course1'
    union all
    select 'mathematics', 'course2'
    union all
    select 'physics', 'standard'
    union all
    select 'chemistry', 'standard'
    union all
    select 'biology', 'standard'
  ) as subjects(subject_code, course_code)
)
insert into public.mock_exam_sections as existing_section (
  exam_id,
  section_code,
  label,
  question_count,
  source_url,
  source_page_url,
  language_code
)
select
  exams.id,
  section_seed.section_code,
  section_seed.label,
  null,
  section_seed.source_url,
  section_seed.source_page_url,
  'en'
from section_seed
join upserted_exams exams
  on exams.subject_code = section_seed.subject_code
  and exams.course_code = section_seed.course_code
  and exams.exam_year = section_seed.exam_year
on conflict (exam_id, section_code) do update
set label = excluded.label,
    question_count = coalesce(excluded.question_count, existing_section.question_count),
    source_url = excluded.source_url,
    source_page_url = excluded.source_page_url,
    language_code = excluded.language_code,
    updated_at = now();

commit;
