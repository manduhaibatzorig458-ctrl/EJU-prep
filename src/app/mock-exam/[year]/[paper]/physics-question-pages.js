import Image from "next/image";
import PhysicsAnswerEntry from "./physics-answer-entry";

// These are the option counts printed on the corresponding 2018 Physics pages.
const physicsQuestionOptionCounts = [
  6, 6, 8, 8, 6, 6, 5, 6, 5, 6, 4, 4, 7, 6, 7, 4, 6, 6, 4,
];

export default function PhysicsQuestionPages() {
  return (
    <ol aria-label="2018 оны Physics шалгалтын бодлогууд" className="m-0 mt-6 list-none space-y-6 p-0 sm:space-y-8">
      {physicsQuestionOptionCounts.map((optionCount, index) => {
        const questionNumber = index + 1;
        const questionLabel = String(questionNumber).padStart(2, "0");

        return (
          <li key={questionNumber}>
            <article className="overflow-hidden rounded-2xl border border-[#e5e8eb] bg-white shadow-[0_3px_12px_rgba(45,63,82,0.035)]">
              <h2 className="m-0 flex min-h-12 items-center justify-between gap-3 px-4 text-sm font-semibold text-[#273243] sm:px-5 sm:text-base">
                <span>{questionNumber}-р бодлого</span>
                <span className="rounded-full bg-[#f5f7fa] px-3 py-1 text-xs font-medium text-[#6d7887]">
                  A4 · {questionNumber} / {physicsQuestionOptionCounts.length}
                </span>
              </h2>
              <figure className="m-0 border-y border-[#e5e8eb] bg-[#f5f5f3] p-2 sm:p-4">
                <Image
                  alt={`2018 оны Physics шалгалтын ${questionNumber}-р бодлогын эх хуудас`}
                  className="mx-auto h-auto w-full max-w-[720px] rounded-sm bg-white shadow-sm"
                  height={1754}
                  unoptimized
                  loading={questionNumber === 1 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 100vw, 720px"
                  src={`/mock-exam/physics/2018/session-1/question-${questionLabel}.jpg`}
                  width={1240}
                />
              </figure>
              <PhysicsAnswerEntry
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
