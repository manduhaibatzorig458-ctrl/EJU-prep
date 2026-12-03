import Image from "next/image";
import MathematicsCourseOneAnswerEntry from "./mathematics-course-one-answer-entry";
import { getMathematicsCourseOneQuestionPages } from "../../mathematics-course-one-question-data";

export default function MathematicsCourseOneQuestionPages({ imageBaseUrl, year, sessionId }) {
  const questions = getMathematicsCourseOneQuestionPages(year, sessionId);

  if (!imageBaseUrl || questions.length === 0) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Mathematics Course 1-ийн хуудасны зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  return (
    <ol
      aria-label={`${year} оны Mathematics Course 1 бодлогууд`}
      className="m-0 mt-6 list-none space-y-7 p-0 sm:space-y-9"
    >
      {questions.map(({ questionNumber, pdfPageNumbers, answerLetters }, questionIndex) => {
        const hasContinuation = pdfPageNumbers.length > 1;

        return (
          <li key={questionNumber}>
            <article>
              <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="m-0 text-lg font-semibold text-[#273243] sm:text-xl">
                  {questionNumber}-р бодлого
                </h2>
                <span className="rounded-full bg-[#f5f7fa] px-3 py-1 text-xs font-medium text-[#6d7887]">
                  A4 · {questionNumber} / {questions.length}
                </span>
              </header>
              <div className={`grid items-start gap-3 ${hasContinuation ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
                {pdfPageNumbers.map((pdfPageNumber, pageIndex) => {
                  const pageLabel = String(pdfPageNumber).padStart(3, "0");

                  return (
                    <Image
                      alt={`${year} оны Mathematics Course 1-ийн ${questionNumber}-р бодлогын эх PDF-ийн ${pdfPageNumber}-р хуудас${hasContinuation && pageIndex === 1 ? " (үргэлжлэл)" : ""}`}
                      className={`mx-auto h-auto w-full rounded-[3px] bg-white shadow-[0_2px_12px_rgba(45,63,82,0.08)] ${hasContinuation ? "" : "max-w-[780px]"}`}
                      height={1754}
                      key={pdfPageNumber}
                      loading={questionIndex === 0 && pageIndex === 0 ? "eager" : "lazy"}
                      sizes={hasContinuation ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 780px"}
                      src={`${imageBaseUrl}${year}/${sessionId}/page-${pageLabel}.jpg`}
                      unoptimized
                      width={1240}
                    />
                  );
                })}
              </div>
              <MathematicsCourseOneAnswerEntry
                answerLetters={answerLetters}
                questionNumber={questionNumber}
              />
            </article>
          </li>
        );
      })}
    </ol>
  );
}
