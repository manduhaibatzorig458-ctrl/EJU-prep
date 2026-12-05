"use client";

import { useState } from "react";

const answerOptions = [1, 2, 3, 4];

export default function GeneralSubjectAnswerEntry({ answerNumbers }) {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  return (
    <section
      aria-label="Хариултын бөглөх хэсэг"
      className="mx-auto mt-4 w-full max-w-[720px] rounded-xl bg-white px-4 py-4 sm:px-5"
    >
      <h3 className="m-0 text-sm font-semibold text-[#273243] sm:text-base">
        Хариултаа бөглөх
      </h3>
      <div className="mt-3 space-y-3">
        {answerNumbers.map((answerNumber) => (
          <fieldset
            className="m-0 flex flex-wrap items-center gap-2 border-0 p-0"
            key={answerNumber}
          >
            <legend className="sr-only">{answerNumber}-р хариултын мөр</legend>
            <span aria-hidden="true" className="mr-1 min-w-12 text-xs font-semibold text-[#536476]">
              {answerNumber}-р
            </span>
            {answerOptions.map((optionNumber) => {
              const isSelected = selectedAnswers[answerNumber] === optionNumber;

              return (
                <button
                  aria-label={`${answerNumber}-р асуулт, ${optionNumber}-р сонголт`}
                  aria-pressed={isSelected}
                  className={`grid size-9 place-items-center rounded-full border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] sm:size-10 sm:text-sm ${
                    isSelected
                      ? "border-[#426ca7] bg-[#e8f1fb] text-[#355b90]"
                      : "border-[#d7e0e7] bg-white text-[#65707e] hover:border-[#9bb6d2]"
                  }`}
                  key={optionNumber}
                  onClick={() => {
                    setSelectedAnswers((answers) => ({
                      ...answers,
                      [answerNumber]: optionNumber,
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
