"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";

const answerOptionNumbers = Array.from({ length: 9 }, (_, index) => index + 1);

export default function BiologyAnswerEntry({ questionNumbers }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});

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
        {questionNumbers.map((questionNumber, index) => (
          <fieldset className="m-0 flex flex-wrap items-center gap-2 border-0 p-0" key={`${questionNumber}-${index}`}>
            <legend className="sr-only">{questionNumber}-р асуултын хариулт</legend>
            <span aria-hidden="true" className="mr-1 min-w-12 text-xs font-semibold text-[#536476]">
              {questionNumber}-р
            </span>
            {answerOptionNumbers.map((optionNumber) => {
              const answerKey = `${questionNumber}-${index}`;
              const isSelected = selectedAnswers[answerKey] === optionNumber;

              return (
                <button
                  aria-label={`${questionNumber}-р асуулт, ${optionNumber}-р сонголт`}
                  aria-pressed={isSelected}
                  className={`grid size-11 place-items-center rounded-full border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] ${
                    isSelected
                      ? "border-[#426ca7] bg-[#e8f1fb] text-[#355b90]"
                      : "border-[#d7e0e7] bg-white text-[#65707e] hover:border-[#9bb6d2]"
                  }`}
                  key={optionNumber}
                  onClick={() => {
                    setSelectedAnswers((answers) => ({
                      ...answers,
                      [answerKey]: optionNumber,
                    }));
                  }}
                  type="button"
                >
                  {optionNumber}
                </button>
              );
            })}
          </fieldset>
        ))}
      </div>
    </section>
  );
}
