alter table public.questions
  add column pdf_page_numbers integer[],
  add column answer_letters text[],
  add constraint questions_pdf_page_numbers_check check (
    pdf_page_numbers is null or (
      cardinality(pdf_page_numbers) > 0
      and array_position(pdf_page_numbers, null) is null
      and 0 < all(pdf_page_numbers)
    )
  ),
  add constraint questions_answer_letters_check check (
    answer_letters is null or (
      cardinality(answer_letters) > 0
      and array_position(answer_letters, null) is null
      and array_to_string(answer_letters, '') ~ '^[A-Z]+$'
      and length(array_to_string(answer_letters, '')) = cardinality(answer_letters)
    )
  );

comment on column public.questions.pdf_page_numbers is
  'Ordered source PDF pages that contain the question.';
comment on column public.questions.answer_letters is
  'Ordered answer sheet labels shown for the question.';
