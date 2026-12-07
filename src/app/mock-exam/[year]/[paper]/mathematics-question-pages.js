import Image from "next/image";
import MathematicsAnswerEntry from "./mathematics-answer-entry";

export default function MathematicsQuestionPages({
  courseLabel,
  imageBaseUrl,
  year,
  sessionId,
  questions,
}) {
  if (!imageBaseUrl || questions.length === 0) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Mathematics {courseLabel}-ийн хуудасны зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  return (
    <ol
      aria-label={`${year} оны Mathematics ${courseLabel} бодлогууд`}
      className="m-0 mt-6 list-none space-y-7 p-0 sm:space-y-9"
    >
      {questions.map(({ questionNumber, pdfPageNumbers, answerLetters }, questionIndex) => {
        const hasContinuation = pdfPageNumbers.length > 1;
        const pageFolder = "a4-no-marks/";

        return (
          <li key={questionNumber}>
            <article className="overflow-hidden rounded-2xl border border-[#e5e8eb] bg-white shadow-[0_3px_12px_rgba(45,63,82,0.035)]">
              <h2 className="m-0 flex min-h-12 items-center justify-between gap-3 px-4 text-sm font-semibold text-[#273243] sm:px-5 sm:text-base">
                <span>{questionNumber}-р бодлого</span>
                <span className="rounded-full bg-[#f5f7fa] px-3 py-1 text-xs font-medium text-[#6d7887]">
                  A4 · {questionNumber} / {questions.length}
                </span>
              </h2>
              <figure className="m-0 border-y border-[#e5e8eb] bg-[#f5f5f3] p-2 sm:p-4">
                <div className={`grid items-start gap-3 ${hasContinuation ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
                  {pdfPageNumbers.map((pdfPageNumber, pageIndex) => {
                    const pageLabel = String(pdfPageNumber).padStart(3, "0");

                    return (
                      <Image
                        alt={`${year} оны Mathematics ${courseLabel}-ийн ${questionNumber}-р бодлогын эх PDF-ийн ${pdfPageNumber}-р хуудас${hasContinuation && pageIndex > 0 ? " (үргэлжлэл)" : ""}`}
                        className="mx-auto h-auto w-full max-w-180 rounded-sm bg-white shadow-sm"
                        height={1754}
                        key={pdfPageNumber}
                        loading={questionIndex === 0 && pageIndex === 0 ? "eager" : "lazy"}
                        sizes={hasContinuation ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 720px"}
                        src={`${imageBaseUrl}${year}/${sessionId}/${pageFolder}page-${pageLabel}.jpg`}
                        unoptimized
                        width={1240}
                      />
                    );
                  })}
                </div>
              </figure>
              <MathematicsAnswerEntry
                answerLetters={answerLetters}
                groupIndex={questionIndex}
                questionNumber={questionNumber}
              />
            </article>
          </li>
        );
      })}
    </ol>
  );
}
