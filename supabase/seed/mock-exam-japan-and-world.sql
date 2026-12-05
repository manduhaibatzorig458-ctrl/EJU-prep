begin;

with paper_sources (
  exam_year,
  section_code,
  question_count,
  source_url,
  source_page_url
) as (
  values
    (2018, 'session_1', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2026/01/15/2018_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2018_1.html'),
    (2017, 'session_2', 37,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2025/04/30/2017_2question_jw_e_2.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2017_2.html'),
    (2017, 'session_1', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2025/04/24/2017_1question_jw_e_1.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2017_1.html'),
    (2016, 'session_2', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2016_2question_jw_e_1.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2016_2.html'),
    (2016, 'session_1', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2016_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2016_1.html'),
    (2015, 'session_2', 35,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2015_2question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2015_2.html'),
    (2015, 'session_1', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2015_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2015_1.html'),
    (2014, 'session_2', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2014_2question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2014_2.html'),
    (2014, 'session_1', 37,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2014_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2014_1.html'),
    (2013, 'session_2', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2013_2question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2013_2.html'),
    (2013, 'session_1', 37,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2013_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2013_1.html'),
    (2012, 'session_2', 37,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2012_2question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2012_2.html'),
    (2012, 'session_1', 38,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2012_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2012_1.html'),
    (2011, 'session_2', 37,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2011_2question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2011_2.html'),
    (2011, 'session_1', 39,
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/__icsFiles/afieldfile/2022/03/24/2011_1question_jw_e.pdf',
      'https://www.jasso.go.jp/en/ryugaku/eju/examinee/pastpaper_sample/pastpaper_2011_1.html')
),
exam_seed as (
  select distinct
    exam_year,
    exam_year::text || ' EJU Japan and the World' as title
  from paper_sources
),
upserted_exams as (
  insert into public.mock_exams (
    subject_code,
    course_code,
    exam_year,
    title,
    is_published
  )
  select 'general_subject', 'standard', exam_year, title, true
  from exam_seed
  on conflict (subject_code, course_code, exam_year) do update
  set title = excluded.title,
      is_published = true,
      updated_at = now()
  returning id, exam_year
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
  paper_sources.section_code,
  case paper_sources.section_code
    when 'session_1' then '1-р ээлж · Бүтэн шалгалт'
    else '2-р ээлж · Бүтэн шалгалт'
  end,
  paper_sources.question_count,
  paper_sources.source_url,
  paper_sources.source_page_url,
  'en'
from paper_sources
join upserted_exams exams using (exam_year)
on conflict (exam_id, section_code) do update
set label = excluded.label,
    question_count = excluded.question_count,
    source_url = excluded.source_url,
    source_page_url = excluded.source_page_url,
    language_code = excluded.language_code,
    updated_at = now();

commit;
