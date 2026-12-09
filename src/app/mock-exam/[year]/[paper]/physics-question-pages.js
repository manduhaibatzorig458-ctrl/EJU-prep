import Image from "next/image";
import PhysicsAnswerEntry from "./physics-answer-entry";
import { physicsQuestionOptionCountsByPaper } from "../../../../features/mock-exam/data/physics-question-data";

const defaultOptionCount = 8;

export default function PhysicsQuestionPages({
  answerPrefix = "",
  imageBaseUrl,
  year,
  sessionId,
  questionCount,
}) {
  const paperKey = `${year}-${sessionId}`;
  const questionOptionCounts = physicsQuestionOptionCountsByPaper[paperKey] || [];

  if (!imageBaseUrl) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Physics-ийн зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  return (
    <ol aria-label={`${year} оны Physics шалгалтын бодлогууд`} className="m-0 mt-6 list-none space-y-6 p-0 sm:space-y-8">
      {Array.from({ length: questionCount }, (_, index) => {
        const questionNumber = index + 1;
        const questionLabel = String(questionNumber).padStart(2, "0");
        const optionCount = questionOptionCounts[index] || defaultOptionCount;

        return (
          <li key={questionNumber}>
            <article className="overflow-hidden rounded-2xl border border-[#e5e8eb] bg-white shadow-[0_3px_12px_rgba(45,63,82,0.035)]">
              <h2 className="m-0 flex min-h-12 items-center justify-between gap-3 px-4 text-sm font-semibold text-[#273243] sm:px-5 sm:text-base">
                <span>{questionNumber}-р бодлого</span>
                <span className="rounded-full bg-[#f5f7fa] px-3 py-1 text-xs font-medium text-[#6d7887]">
                  A4 · {questionNumber} / {questionCount}
                </span>
              </h2>
              <figure className="m-0 border-y border-[#e5e8eb] bg-[#f5f5f3] p-2 sm:p-4">
                <Image
                  alt={`${year} оны Physics шалгалтын ${questionNumber}-р бодлогын эх хуудас`}
                  className="mx-auto h-auto w-full max-w-180 rounded-sm bg-white shadow-sm"
                  height={1754}
                  unoptimized
                  loading={questionNumber === 1 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 100vw, 720px"
                  src={`${imageBaseUrl}${year}/${sessionId}/question-${questionLabel}.jpg`}
                  width={1240}
                />
              </figure>
              <PhysicsAnswerEntry
                answerPrefix={answerPrefix}
                optionCount={optionCount}
                questionNumber={questionNumber}
              />
            </article>
          </li>
        );
      })}
    </ol>
  );
}
