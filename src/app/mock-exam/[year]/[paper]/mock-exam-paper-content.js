import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import MockExamGrading from "../../../../features/mock-exam/mock-exam-grading";
import MockExamStartGate from "./mock-exam-start-gate";
import MockExamPaperSection from "./mock-exam-paper-section";
import MockExamTimer from "./mock-exam-timer";

function createExamKey(paperModel) {
  const subjectKey = paperModel.subjectId === "science"
    ? paperModel.scienceSubjects.slice().sort().join("+")
    : paperModel.subjectId;

  return [
    subjectKey,
    paperModel.courseLabel || "standard",
    paperModel.year,
    paperModel.paperId,
  ].join(":");
}

function createExamDetails(paperModel) {
  const sectionCode = paperModel.paperId.replace("-", "_");
  if (paperModel.section.type === "science") {
    return paperModel.section.sections.map(({ subjectId, subjectLabel }) => ({
      subjectId,
      subjectLabel,
      courseCode: "standard",
      examYear: paperModel.year,
      sectionCode,
      answerPrefix: `${subjectId}:`,
    }));
  }

  return {
    subjectId: paperModel.subjectId,
    courseCode: paperModel.courseCode,
    examYear: paperModel.year,
    sectionCode,
  };
}

export default function MockExamPaperContent({ paperModel }) {
  return (
    <div
      className={`mx-auto ${paperModel.contentWidthClass} px-4 pb-8 pt-5 sm:px-6 sm:pb-10 lg:px-8 lg:pt-7`}
    >
      <Link
        className="inline-flex min-h-9 items-center gap-2 rounded-lg text-xs font-medium text-[#536476] hover:text-[#355b90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] sm:text-sm"
        href={paperModel.backHref}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Шалгалтын жагсаалт руу буцах
      </Link>

      <header className="mt-7">
        <p className="m-0 text-[10px] font-semibold tracking-[0.17em] text-[#6d7887] sm:text-xs">
          {paperModel.subjectId === "science"
            ? `MOCK EXAM / SCIENCE · ${paperModel.section.sections.map(({ subjectLabel }) => subjectLabel).join(" + ")}`
            : `MOCK EXAM / ${paperModel.subjectLabel}${paperModel.subjectId === "mathematics" ? ` ${paperModel.courseLabel.toUpperCase()}` : ""}`}
        </p>
        <h1 className="mb-0 mt-3 text-2xl font-bold tracking-[-0.04em] text-[#171b2b] sm:text-3xl">
          {paperModel.year} оны шалгалт
        </h1>
        <p className="mb-0 mt-2 text-sm text-[#6d7887] sm:text-base">
          {paperModel.paperLabel}
        </p>
      </header>

      {paperModel.section ? (
        <MockExamStartGate>
          <MockExamGrading
            key={createExamKey(paperModel)}
            exam={createExamDetails(paperModel)}
          >
            <>
              <MockExamTimer examKey={createExamKey(paperModel)} />
              <MockExamPaperSection
                section={paperModel.section}
                sessionId={paperModel.paperId}
                year={paperModel.year}
              />
            </>
          </MockExamGrading>
        </MockExamStartGate>
      ) : (
        <MockExamPaperSection
          section={paperModel.section}
          sessionId={paperModel.paperId}
          year={paperModel.year}
        />
      )}
    </div>
  );
}
