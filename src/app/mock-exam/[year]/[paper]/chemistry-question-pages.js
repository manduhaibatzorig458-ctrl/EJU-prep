import ChemistryAnswerEntry from "./chemistry-answer-entry";
import MockExamMaterialCard, { formatQuestionRange } from "./mock-exam-material-card";
import { getChemistryQuestionPages } from "../../../../features/mock-exam/data/chemistry-question-data";

export default function ChemistryQuestionPages({ answerPrefix = "", imageBaseUrl, year, sessionId }) {
  const pages = getChemistryQuestionPages(year, sessionId);

  if (!imageBaseUrl || pages.length === 0) {
    return (
      <p role="alert" className="mt-6 rounded-xl bg-white px-4 py-3 text-sm text-[#6d7887]">
        Chemistry-ийн хуудасны зургийн сангийн тохиргоо олдсонгүй.
      </p>
    );
  }

  return (
    <ol aria-label={`${year} оны Chemistry шалгалтын асуултын хуудсууд`} className="m-0 mt-6 list-none space-y-7 p-0 sm:space-y-9">
      {pages.map(({ pdfPageNumber, questionNumbers }, index) => {
        const pageLabel = String(pdfPageNumber).padStart(3, "0");

        return (
          <li key={pdfPageNumber}>
            <MockExamMaterialCard
              imageAlt={`${year} оны Chemistry шалгалтын эх PDF-ийн ${pdfPageNumber}-р хуудас`}
              imageLoading={index === 0 ? "eager" : "lazy"}
              imageSrc={`${imageBaseUrl}${year}/${sessionId}/page-${pageLabel}.jpg`}
              pageCount={pages.length}
              pageIndex={index}
              title={formatQuestionRange(questionNumbers)}
            >
              <ChemistryAnswerEntry answerPrefix={answerPrefix} questionNumbers={questionNumbers} />
            </MockExamMaterialCard>
          </li>
        );
      })}
    </ol>
  );
}
