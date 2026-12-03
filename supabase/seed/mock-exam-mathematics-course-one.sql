begin;

with question_group_seed (exam_year, section_code, question_number, pdf_page_numbers, first_answer_letter, last_answer_letter) as (
  values
  (2011, 'session_1', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2011, 'session_1', 2, ARRAY[6]::integer[], 'N', 'U'),
  (2011, 'session_1', 3, ARRAY[8]::integer[], 'A', 'M'),
  (2011, 'session_1', 4, ARRAY[10]::integer[], 'N', 'Z'),
  (2011, 'session_1', 5, ARRAY[12]::integer[], 'A', 'N'),
  (2011, 'session_1', 6, ARRAY[14]::integer[], 'A', 'R'),
  (2011, 'session_2', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2011, 'session_2', 2, ARRAY[6]::integer[], 'N', 'X'),
  (2011, 'session_2', 3, ARRAY[8]::integer[], 'A', 'K'),
  (2011, 'session_2', 4, ARRAY[10]::integer[], 'L', 'Y'),
  (2011, 'session_2', 5, ARRAY[12]::integer[], 'A', 'M'),
  (2011, 'session_2', 6, ARRAY[14]::integer[], 'A', 'Y'),
  (2012, 'session_1', 1, ARRAY[4]::integer[], 'A', 'J'),
  (2012, 'session_1', 2, ARRAY[6]::integer[], 'K', 'T'),
  (2012, 'session_1', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2012, 'session_1', 4, ARRAY[10]::integer[], 'M', 'T'),
  (2012, 'session_1', 5, ARRAY[12]::integer[], 'A', 'J'),
  (2012, 'session_1', 6, ARRAY[14]::integer[], 'A', 'J'),
  (2012, 'session_2', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2012, 'session_2', 2, ARRAY[6]::integer[], 'N', 'X'),
  (2012, 'session_2', 3, ARRAY[8]::integer[], 'A', 'I'),
  (2012, 'session_2', 4, ARRAY[10]::integer[], 'J', 'U'),
  (2012, 'session_2', 5, ARRAY[12]::integer[], 'A', 'Q'),
  (2012, 'session_2', 6, ARRAY[14]::integer[], 'A', 'L'),
  (2013, 'session_1', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2013, 'session_1', 2, ARRAY[6]::integer[], 'N', 'W'),
  (2013, 'session_1', 3, ARRAY[8]::integer[], 'A', 'J'),
  (2013, 'session_1', 4, ARRAY[10]::integer[], 'K', 'U'),
  (2013, 'session_1', 5, ARRAY[12]::integer[], 'A', 'G'),
  (2013, 'session_1', 6, ARRAY[14]::integer[], 'A', 'R'),
  (2013, 'session_2', 1, ARRAY[4]::integer[], 'A', 'G'),
  (2013, 'session_2', 2, ARRAY[6]::integer[], 'H', 'R'),
  (2013, 'session_2', 3, ARRAY[8]::integer[], 'A', 'I'),
  (2013, 'session_2', 4, ARRAY[10]::integer[], 'J', 'T'),
  (2013, 'session_2', 5, ARRAY[12]::integer[], 'A', 'K'),
  (2013, 'session_2', 6, ARRAY[14]::integer[], 'A', 'R'),
  (2014, 'session_1', 1, ARRAY[4]::integer[], 'A', 'K'),
  (2014, 'session_1', 2, ARRAY[6]::integer[], 'L', 'U'),
  (2014, 'session_1', 3, ARRAY[8]::integer[], 'A', 'M'),
  (2014, 'session_1', 4, ARRAY[10]::integer[], 'N', 'Z'),
  (2014, 'session_1', 5, ARRAY[12]::integer[], 'A', 'J'),
  (2014, 'session_1', 6, ARRAY[14]::integer[], 'A', 'R'),
  (2014, 'session_2', 1, ARRAY[4]::integer[], 'A', 'K'),
  (2014, 'session_2', 2, ARRAY[6]::integer[], 'L', 'S'),
  (2014, 'session_2', 3, ARRAY[8]::integer[], 'A', 'O'),
  (2014, 'session_2', 4, ARRAY[10]::integer[], 'P', 'V'),
  (2014, 'session_2', 5, ARRAY[12]::integer[], 'A', 'D'),
  (2014, 'session_2', 6, ARRAY[14]::integer[], 'A', 'V'),
  (2015, 'session_1', 1, ARRAY[4]::integer[], 'A', 'I'),
  (2015, 'session_1', 2, ARRAY[6]::integer[], 'J', 'U'),
  (2015, 'session_1', 3, ARRAY[8]::integer[], 'A', 'M'),
  (2015, 'session_1', 4, ARRAY[10]::integer[], 'N', 'Z'),
  (2015, 'session_1', 5, ARRAY[12]::integer[], 'A', 'L'),
  (2015, 'session_1', 6, ARRAY[14]::integer[], 'A', 'O'),
  (2015, 'session_2', 1, ARRAY[4]::integer[], 'A', 'I'),
  (2015, 'session_2', 2, ARRAY[6]::integer[], 'J', 'V'),
  (2015, 'session_2', 3, ARRAY[8]::integer[], 'A', 'M'),
  (2015, 'session_2', 4, ARRAY[10]::integer[], 'N', 'Y'),
  (2015, 'session_2', 5, ARRAY[12]::integer[], 'A', 'M'),
  (2015, 'session_2', 6, ARRAY[14]::integer[], 'A', 'S'),
  (2016, 'session_1', 1, ARRAY[4]::integer[], 'A', 'J'),
  (2016, 'session_1', 2, ARRAY[6]::integer[], 'K', 'W'),
  (2016, 'session_1', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2016, 'session_1', 4, ARRAY[10]::integer[], 'M', 'Y'),
  (2016, 'session_1', 5, ARRAY[12]::integer[], 'A', 'H'),
  (2016, 'session_1', 6, ARRAY[14]::integer[], 'A', 'Z'),
  (2016, 'session_2', 1, ARRAY[4]::integer[], 'A', 'J'),
  (2016, 'session_2', 2, ARRAY[6]::integer[], 'K', 'S'),
  (2016, 'session_2', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2016, 'session_2', 4, ARRAY[10]::integer[], 'M', 'W'),
  (2016, 'session_2', 5, ARRAY[12]::integer[], 'A', 'J'),
  (2016, 'session_2', 6, ARRAY[14]::integer[], 'A', 'P'),
  (2017, 'session_1', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2017, 'session_1', 2, ARRAY[6]::integer[], 'N', 'Z'),
  (2017, 'session_1', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2017, 'session_1', 4, ARRAY[10]::integer[], 'M', 'X'),
  (2017, 'session_1', 5, ARRAY[12, 13]::integer[], 'A', 'R'),
  (2017, 'session_1', 6, ARRAY[14, 15]::integer[], 'A', 'F'),
  (2017, 'session_2', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2017, 'session_2', 2, ARRAY[6]::integer[], 'N', 'Z'),
  (2017, 'session_2', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2017, 'session_2', 4, ARRAY[10]::integer[], 'M', 'U'),
  (2017, 'session_2', 5, ARRAY[12]::integer[], 'A', 'N'),
  (2017, 'session_2', 6, ARRAY[14]::integer[], 'A', 'Z'),
  (2018, 'session_1', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2018, 'session_1', 2, ARRAY[6]::integer[], 'N', 'Y'),
  (2018, 'session_1', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2018, 'session_1', 4, ARRAY[10]::integer[], 'M', 'X'),
  (2018, 'session_1', 5, ARRAY[12]::integer[], 'A', 'T'),
  (2018, 'session_1', 6, ARRAY[14]::integer[], 'A', 'T'),
  (2018, 'session_2', 1, ARRAY[4]::integer[], 'A', 'M'),
  (2018, 'session_2', 2, ARRAY[6]::integer[], 'N', 'Y'),
  (2018, 'session_2', 3, ARRAY[8]::integer[], 'A', 'M'),
  (2018, 'session_2', 4, ARRAY[10]::integer[], 'N', 'W'),
  (2018, 'session_2', 5, ARRAY[12]::integer[], 'A', 'K'),
  (2018, 'session_2', 6, ARRAY[14, 15]::integer[], 'A', 'Z'),
  (2019, 'session_1', 1, ARRAY[4]::integer[], 'A', 'K'),
  (2019, 'session_1', 2, ARRAY[6, 7]::integer[], 'L', 'Y'),
  (2019, 'session_1', 3, ARRAY[8]::integer[], 'A', 'J'),
  (2019, 'session_1', 4, ARRAY[10]::integer[], 'K', 'V'),
  (2019, 'session_1', 5, ARRAY[12]::integer[], 'A', 'S'),
  (2019, 'session_1', 6, ARRAY[14]::integer[], 'A', 'W'),
  (2020, 'session_2', 1, ARRAY[4]::integer[], 'A', 'O'),
  (2020, 'session_2', 2, ARRAY[6]::integer[], 'P', 'Y'),
  (2020, 'session_2', 3, ARRAY[8]::integer[], 'A', 'L'),
  (2020, 'session_2', 4, ARRAY[10]::integer[], 'M', 'W'),
  (2020, 'session_2', 5, ARRAY[12]::integer[], 'A', 'Y'),
  (2020, 'session_2', 6, ARRAY[14]::integer[], 'A', 'Y'),
  (2021, 'session_1', 1, ARRAY[4]::integer[], 'A', 'K'),
  (2021, 'session_1', 2, ARRAY[6]::integer[], 'L', 'Z'),
  (2021, 'session_1', 3, ARRAY[8]::integer[], 'A', 'M'),
  (2021, 'session_1', 4, ARRAY[10]::integer[], 'N', 'Z'),
  (2021, 'session_1', 5, ARRAY[12]::integer[], 'A', 'Y'),
  (2021, 'session_1', 6, ARRAY[14]::integer[], 'A', 'T')
), expanded_question_groups as (
  select
    groups.exam_year,
    groups.section_code,
    groups.question_number,
    groups.pdf_page_numbers,
    array(
      select chr(letter_code)
      from generate_series(
        ascii(groups.first_answer_letter),
        ascii(groups.last_answer_letter)
      ) as letter_codes(letter_code)
    ) as answer_letters
  from question_group_seed as groups
), updated_sections as (
  update public.mock_exam_sections as sections
  set question_count = 6, updated_at = now()
  from public.mock_exams as exams
  where sections.exam_id = exams.id
    and exams.subject_code = 'mathematics'
    and exams.course_code = 'course1'
    and sections.section_code in ('session_1', 'session_2')
    and exists (
      select 1
      from question_group_seed as groups
      where groups.exam_year = exams.exam_year
        and groups.section_code = sections.section_code
    )
  returning sections.id, exams.exam_year, sections.section_code
)
insert into public.questions as existing_question (
  section_id,
  question_number,
  pdf_page_number,
  pdf_page_numbers,
  answer_letters
)
select
  sections.id,
  groups.question_number,
  groups.pdf_page_numbers[1],
  groups.pdf_page_numbers,
  groups.answer_letters
from expanded_question_groups as groups
join updated_sections as sections
  on sections.exam_year = groups.exam_year
  and sections.section_code = groups.section_code
on conflict (section_id, question_number) do update
set pdf_page_number = excluded.pdf_page_number,
    pdf_page_numbers = excluded.pdf_page_numbers,
    answer_letters = excluded.answer_letters,
    updated_at = now();

commit;
