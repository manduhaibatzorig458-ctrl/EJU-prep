"use client";

import { useMockExamGrading } from "../../../../features/mock-exam/mock-exam-grading";

export default function MockExamChoiceSelector({ answerId, questionNumber, options, className = "" }) {
  const { answers, isInputDisabled, resultsById, setAnswer } = useMockExamGrading();
  const selectedAnswer = answers[answerId] || "";
  const feedback = resultsById.get(answerId);

  return (
    <>
      <div aria-label="Хариултын сонголтууд" className={`flex flex-wrap gap-2 ${className}`} role="group">
        {options.map((option) => {
          const optionValue = String(option);
          const isSelected = selectedAnswer === optionValue;
          const isCorrectAnswer = feedback?.correctAnswer === optionValue;
          const isIncorrectSelection = feedback && isSelected && !feedback.isCorrect;
          const feedbackClass = isCorrectAnswer
            ? "border-[#4c9567] bg-[#f0f8f1] text-[#2d6042]"
            : isIncorrectSelection
              ? "border-[#c65b4b] bg-[#fff2ee] text-[#a33d29]"
              : isSelected
                ? "border-[#426ca7] bg-[#e8f1fb] text-[#355b90]"
                : "border-[#d7e0e7] bg-white text-[#65707e] hover:border-[#9bb6d2]";

          return (
            <button
              aria-label={`${questionNumber}-р асуулт, ${option}-р сонголт${isCorrectAnswer ? ", зөв хариулт" : ""}`}
              aria-pressed={isSelected}
              className={`grid size-11 place-items-center rounded-full border text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] disabled:cursor-not-allowed ${feedbackClass}`}
              disabled={isInputDisabled}
              key={optionValue}
              onClick={() => setAnswer(answerId, optionValue)}
              type="button"
            >
              {option}
            </button>
          );
        })}
      </div>
      {feedback && !feedback.isCorrect ? (
        <p className="mb-0 mt-3 text-xs font-medium text-[#a33d29]" role="status">
          Зөв хариулт: {feedback.correctAnswer}
        </p>
      ) : null}
    </>
  );
}
