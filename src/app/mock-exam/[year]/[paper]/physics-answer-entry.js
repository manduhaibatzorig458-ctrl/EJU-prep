"use client";

import { useState } from "react";
import { Check, Eye, Pencil } from "lucide-react";

export default function PhysicsAnswerEntry({ questionNumber, optionCount }) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [submittedOption, setSubmittedOption] = useState(null);
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);
  const answerOptions = Array.from({ length: optionCount }, (_, index) => index + 1);
  const answerTitleId = `answer-entry-title-${questionNumber}`;

  function submitAnswer() {
    if (selectedOption === null) return;
    setSubmittedOption(selectedOption);
  }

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

      <div
        aria-label="Хариултын сонголтууд"
        className="mt-5 flex flex-wrap gap-2"
        role="group"
      >
        {answerOptions.map((option) => {
          const isSelected = selectedOption === option;
          return (
            <button
              aria-pressed={isSelected}
              className={`grid size-11 place-items-center rounded-full border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] ${
                isSelected
                  ? "border-[#426ca7] bg-[#e8f1fb] text-[#355b90]"
                  : "border-[#d7e0e7] bg-white text-[#65707e] hover:border-[#9bb6d2]"
              }`}
              key={option}
              onClick={() => {
                setSelectedOption(option);
                setSubmittedOption(null);
              }}
              type="button"
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#e2eef9] px-4 text-sm font-semibold text-[#355b90] transition-colors hover:bg-[#d5e6f6] disabled:cursor-not-allowed disabled:opacity-55"
          disabled={selectedOption === null}
          onClick={submitAnswer}
          type="button"
        >
          <Check className="size-4" aria-hidden="true" />
          Сонголтоо тэмдэглэх
        </button>
        <button
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#e5e8eb] px-4 text-sm font-semibold text-[#273243] transition-colors hover:bg-[#f7f8fa]"
          onClick={() => setIsAnswerVisible((visible) => !visible)}
          type="button"
        >
          <Eye className="size-4" aria-hidden="true" />
          {isAnswerVisible ? "Хариултыг нуух" : "Хариуг харах"}
        </button>
      </div>

      {submittedOption !== null ? (
        <p className="mb-0 mt-4 rounded-xl bg-[#f2f6fb] px-4 py-3 text-sm text-[#355b90]" role="status">
          {questionNumber}-р бодлогод {submittedOption}-р сонголтыг түр тэмдэглэлээ.
        </p>
      ) : null}
      {isAnswerVisible ? (
        <p className="mb-0 mt-3 rounded-xl bg-[#f7f7f5] px-4 py-3 text-sm text-[#6d7887]" role="status">
          Энэ асуултын зөв хариултын түлхүүр одоогоор нэмэгдээгүй байна.
        </p>
      ) : null}
    </section>
  );
}
