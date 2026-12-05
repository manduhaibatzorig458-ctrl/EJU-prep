import Image from "next/image";
import BiologyAnswerEntry from "./biology-answer-entry";
import { getBiologyQuestionPages } from "../../../../features/mock-exam/data/biology-question-data";

export default function BiologyQuestionPages({ imageBaseUrl, year, sessionId }) {
  const pages = getBiologyQuestionPages(year, sessionId);

  if (!imageBaseUrl || pages.length === 0) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Biology-ийн хуудасны зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  return (
    <ol aria-label={`${year} оны Biology шалгалтын асуултын хуудсууд`} className="m-0 mt-6 list-none space-y-7 p-0 sm:space-y-9">
      {pages.map(({ pdfPageNumber, questionNumbers }, index) => {
        const pageLabel = String(pdfPageNumber).padStart(3, "0");

        return (
          <li key={pdfPageNumber}>
            <article>
              <Image
                alt={`${year} оны Biology шалгалтын эх PDF-ийн ${pdfPageNumber}-р хуудас`}
                className="mx-auto h-auto w-full max-w-180 bg-white shadow-[0_2px_12px_rgba(45,63,82,0.08)]"
                height={1754}
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 768px) 100vw, 720px"
                src={`${imageBaseUrl}${year}/${sessionId}/page-${pageLabel}.jpg`}
                unoptimized
                width={1240}
              />
              <BiologyAnswerEntry questionNumbers={questionNumbers} />
            </article>
          </li>
        );
      })}
    </ol>
  );
}
