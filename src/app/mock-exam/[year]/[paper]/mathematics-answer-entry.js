"use client";

import { Pencil } from "lucide-react";
import { useMockExamGrading } from "../../../../features/mock-exam/mock-exam-grading";

export default function MathematicsAnswerEntry({ questionNumber, answerLetters, groupIndex }) {
  const { answers, isInputDisabled, resultsById, setAnswer } = useMockExamGrading();
  if (answerLetters.length === 0) return null;

  return (
    <section aria-label={`${questionNumber}-р бодлогын хариултын хэсэг`} className="p-4 sm:p-5">
      <div className="flex items-center gap-2 text-[#273243]">
        <Pencil className="size-4 text-[#426ca7]" aria-hidden="true" />
        <h3 className="m-0 text-base font-semibold sm:text-lg">Хариулт</h3>
      </div>
      <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
        Доорх үсэг бүр A4 материал дээрх бөглөх тэмдэглэгээтэй таарна.
      </p>
      <fieldset className="m-0 mt-5 flex flex-wrap gap-x-2.5 gap-y-3 border-0 p-0 sm:gap-x-3">
        <legend className="sr-only">{questionNumber}-р бодлогын хариултууд</legend>
        {answerLetters.map((answerLetter) => (
          <MathAnswerInput
            answerLetter={answerLetter}
            groupIndex={groupIndex}
            isInputDisabled={isInputDisabled}
            key={answerLetter}
            resultsById={resultsById}
            setAnswer={setAnswer}
            value={answers[`math-${groupIndex}-${answerLetter}`] || ""}
          />
        ))}
      </fieldset>
    </section>
  );
}

function MathAnswerInput({ answerLetter, groupIndex, isInputDisabled, resultsById, setAnswer, value }) {
  const answerId = `math-${groupIndex}-${answerLetter}`;
  const feedback = resultsById.get(answerId);
  const feedbackClass = feedback
    ? feedback.isCorrect
      ? "border-[#4c9567] bg-[#f3faf4]"
      : "border-[#c65b4b] bg-[#fff7f5]"
    : "border-[#d5dee7] bg-white";

  return (
    <label className="flex w-10 flex-col items-center gap-1.5 sm:w-12">
      <span className="text-xs font-medium text-[#65707e]">{answerLetter}</span>
      <input
        aria-label={`${answerLetter} үсгийн хариулт`}
        aria-invalid={feedback ? !feedback.isCorrect : undefined}
        autoComplete="off"
        className={`h-10 w-full rounded-lg border text-center text-sm font-medium text-[#273243] outline-none transition focus:border-[#5b91c9] focus:ring-2 focus:ring-[#5b91c9]/20 ${feedbackClass}`}
        disabled={isInputDisabled}
        inputMode="text"
        maxLength={1}
        onChange={(event) => {
          const answer = event.target.value.replace(/[^0-9-]/g, "").slice(-1);
          setAnswer(answerId, answer);
        }}
        pattern="[0-9-]"
        type="text"
        value={value}
      />
      {feedback && !feedback.isCorrect ? (
        <span className="text-[10px] font-medium text-[#a33d29]">Зөв: {feedback.correctAnswer}</span>
      ) : null}
    </label>
  );
}
