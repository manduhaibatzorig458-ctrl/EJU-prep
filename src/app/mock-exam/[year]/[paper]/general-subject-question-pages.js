import GeneralSubjectAnswerEntry from "./general-subject-answer-entry";
import MockExamMaterialCard, { formatQuestionRange } from "./mock-exam-material-card";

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
            <MockExamMaterialCard
              imageAlt={`${year} оны Japan and the World шалгалтын эх PDF-ийн ${pdfPageNumber}-р хуудас`}
              imageLoading={index === 0 ? "eager" : "lazy"}
              imageSrc={`${imageBaseUrl}${year}/${sessionId}/page-${pageLabel}.jpg`}
              pageCount={pages.length}
              pageIndex={index}
              title={formatQuestionRange(answerNumbers)}
            >
              {answerNumbers.length > 0 ? (
                <GeneralSubjectAnswerEntry answerNumbers={answerNumbers} />
              ) : null}
            </MockExamMaterialCard>
          </li>
        );
      })}
    </ol>
  );
}
