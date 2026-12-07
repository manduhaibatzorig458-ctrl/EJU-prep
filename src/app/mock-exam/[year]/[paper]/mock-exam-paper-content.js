import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import MockExamGrading from "../../../../features/mock-exam/mock-exam-grading";
import MockExamPaperSection from "./mock-exam-paper-section";
import MockExamTimer from "./mock-exam-timer";

function createExamKey(paperModel) {
  return [
    paperModel.subjectId,
    paperModel.courseLabel || "standard",
    paperModel.year,
    paperModel.paperId,
  ].join(":");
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
          MOCK EXAM / {paperModel.subjectLabel}
          {paperModel.subjectId === "mathematics"
            ? ` ${paperModel.courseLabel.toUpperCase()}`
            : ""}
        </p>
        <h1 className="mb-0 mt-3 text-2xl font-bold tracking-[-0.04em] text-[#171b2b] sm:text-3xl">
          {paperModel.year} оны шалгалт
        </h1>
        <p className="mb-0 mt-2 text-sm text-[#6d7887] sm:text-base">
          {paperModel.paperLabel}
        </p>
      </header>

      {paperModel.section ? (
        <MockExamGrading
          key={createExamKey(paperModel)}
          exam={{
            subjectId: paperModel.subjectId,
            courseCode: paperModel.courseCode,
            examYear: paperModel.year,
            sectionCode: paperModel.paperId.replace("-", "_"),
          }}
        >
          <>
            <div className="sticky top-0 z-20 -mx-4 mt-4 bg-(--japanese-paper)/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
              <MockExamTimer examKey={createExamKey(paperModel)} />
            </div>
            <MockExamPaperSection
              section={paperModel.section}
              sessionId={paperModel.paperId}
              year={paperModel.year}
            />
          </>
        </MockExamGrading>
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
