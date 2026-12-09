import BiologyAnswerEntry from "./biology-answer-entry";
import MockExamMaterialCard, { formatQuestionRange } from "./mock-exam-material-card";
import { getBiologyQuestionPages } from "../../../../features/mock-exam/data/biology-question-data";

export default function BiologyQuestionPages({ answerPrefix = "", imageBaseUrl, year, sessionId }) {
  const pages = getBiologyQuestionPages(year, sessionId);

  if (!imageBaseUrl || pages.length === 0) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Biology-ийн хуудасны зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  const lastPageByQuestionNumber = new Map();
  pages.forEach(({ questionNumbers }, pageIndex) => {
    questionNumbers.forEach((questionNumber) => {
      lastPageByQuestionNumber.set(questionNumber, pageIndex);
    });
  });

  return (
    <ol aria-label={`${year} оны Biology шалгалтын асуултын хуудсууд`} className="m-0 mt-6 list-none space-y-7 p-0 sm:space-y-9">
      {pages.map(({ pdfPageNumber, questionNumbers }, index) => {
        const pageLabel = String(pdfPageNumber).padStart(3, "0");
        const answerQuestionNumbers = questionNumbers.filter(
          (questionNumber) => lastPageByQuestionNumber.get(questionNumber) === index,
        );

        return (
          <li key={pdfPageNumber}>
            <MockExamMaterialCard
              imageAlt={`${year} оны Biology шалгалтын эх PDF-ийн ${pdfPageNumber}-р хуудас`}
              imageLoading={index === 0 ? "eager" : "lazy"}
              imageSrc={`${imageBaseUrl}${year}/${sessionId}/page-${pageLabel}.jpg`}
              pageCount={pages.length}
              pageIndex={index}
              title={formatQuestionRange(questionNumbers)}
            >
              <BiologyAnswerEntry answerPrefix={answerPrefix} questionNumbers={answerQuestionNumbers} />
            </MockExamMaterialCard>
          </li>
        );
      })}
    </ol>
  );
}
