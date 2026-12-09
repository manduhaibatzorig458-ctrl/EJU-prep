"use client";

import { Pencil } from "lucide-react";
import MockExamChoiceSelector from "./mock-exam-choice-selector";

const answerOptionNumbers = Array.from({ length: 9 }, (_, index) => index + 1);

export default function BiologyAnswerEntry({ answerPrefix = "", questionNumbers }) {
  if (questionNumbers.length === 0) return null;

  return (
    <section aria-label="Хариултын бөглөх хэсэг" className="p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[#273243]">
        <Pencil className="size-4 text-[#426ca7]" aria-hidden="true" />
        <h3 className="m-0 text-base font-semibold sm:text-lg">Хариулт</h3>
      </div>
      <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
        Асуулт бүрийн сонголтоо тэмдэглэнэ үү.
      </p>
      <div className="mt-5 space-y-3">
        {questionNumbers.map((questionNumber) => (
          <fieldset className="m-0 flex flex-wrap items-center gap-2 border-0 p-0" key={questionNumber}>
            <legend className="sr-only">{questionNumber}-р асуултын хариулт</legend>
            <span aria-hidden="true" className="mr-1 min-w-12 text-xs font-semibold text-[#536476]">
              {questionNumber}-р
            </span>
            <MockExamChoiceSelector
              answerId={`${answerPrefix}question-${questionNumber}`}
              options={answerOptionNumbers}
              questionNumber={questionNumber}
            />
          </fieldset>
        ))}
      </div>
    </section>
  );
}
