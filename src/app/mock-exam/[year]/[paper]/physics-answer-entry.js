"use client";

import { Pencil } from "lucide-react";
import MockExamChoiceSelector from "./mock-exam-choice-selector";

export default function PhysicsAnswerEntry({ answerPrefix = "", questionNumber, optionCount }) {
  const answerOptions = Array.from({ length: optionCount }, (_, index) => index + 1);
  const answerTitleId = `answer-entry-title-${questionNumber}`;

  return (
    <section
      aria-labelledby={answerTitleId}
      className="p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 text-[#273243]">
        <Pencil className="size-4 text-[#426ca7]" aria-hidden="true" />
        <h3 id={answerTitleId} className="m-0 text-base font-semibold sm:text-lg">
          Хариулт
        </h3>
      </div>

      <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
        {questionNumber}-р бодлогын сонголтоо тэмдэглэнэ үү.
      </p>

      <MockExamChoiceSelector
        answerId={`${answerPrefix}question-${questionNumber}`}
        className="mt-5"
        options={answerOptions}
        questionNumber={questionNumber}
      />
    </section>
  );
}
