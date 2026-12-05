import Image from "next/image";
import GeneralSubjectAnswerEntry from "./general-subject-answer-entry";

export default function GeneralSubjectQuestionPages({
  imageBaseUrl,
  pages,
  questionCount,
  sessionId,
  year,
}) {
  if (!imageBaseUrl || pages.length === 0) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Japan and the World-ийн хуудасны зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  return (
    <ol
      aria-label={`${year} оны Japan and the World шалгалтын ${questionCount} хариултын хуудас`}
      className="m-0 mt-6 list-none space-y-7 p-0 sm:space-y-9"
    >
      {pages.map(({ pdfPageNumber, answerNumbers }, index) => {
        const pageLabel = String(pdfPageNumber).padStart(3, "0");

        return (
          <li key={pdfPageNumber}>
            <article>
              <Image
                alt={`${year} оны Japan and the World шалгалтын эх PDF-ийн ${pdfPageNumber}-р хуудас`}
                className="mx-auto h-auto w-full max-w-[720px] bg-white shadow-[0_2px_12px_rgba(45,63,82,0.08)]"
                height={1754}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, 720px"
                src={`${imageBaseUrl}${year}/${sessionId}/page-${pageLabel}.jpg`}
                unoptimized
                width={1240}
              />
              {answerNumbers.length > 0 ? (
                <GeneralSubjectAnswerEntry answerNumbers={answerNumbers} />
              ) : null}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
