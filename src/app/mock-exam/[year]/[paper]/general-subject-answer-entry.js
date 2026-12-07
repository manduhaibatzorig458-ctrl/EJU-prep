"use client";

import { Pencil } from "lucide-react";
import MockExamChoiceSelector from "./mock-exam-choice-selector";

const answerOptions = [1, 2, 3, 4];

export default function GeneralSubjectAnswerEntry({ answerNumbers }) {
  return (
    <section
      aria-label="Хариултын бөглөх хэсэг"
      className="p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 text-[#273243]">
        <Pencil className="size-4 text-[#426ca7]" aria-hidden="true" />
        <h3 className="m-0 text-base font-semibold sm:text-lg">Хариулт</h3>
      </div>
      <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
        Асуулт бүрийн сонголтоо тэмдэглэнэ үү.
      </p>
      <div className="mt-5 space-y-3">
        {answerNumbers.map((answerNumber) => (
          <fieldset
            className="m-0 flex flex-wrap items-center gap-2 border-0 p-0"
            key={answerNumber}
          >
            <legend className="sr-only">{answerNumber}-р хариултын мөр</legend>
            <span aria-hidden="true" className="mr-1 min-w-12 text-xs font-semibold text-[#536476]">
              {answerNumber}-р
            </span>
            <MockExamChoiceSelector
              answerId={`question-${answerNumber}`}
              options={answerOptions}
              questionNumber={answerNumber}
            />
          </fieldset>
        ))}
      </div>
    </section>
  );
}
