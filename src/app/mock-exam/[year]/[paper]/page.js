import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText } from "lucide-react";
import OnboardingSidebar from "../../../onboarding/onboarding-sidebar";
import {
  getBiologyPaperMaterial,
  getBiologyQuestionPagesBaseUrl,
  getChemistryPaperMaterial,
  getChemistryQuestionPagesBaseUrl,
  getGeneralSubjectPaperMaterial,
  getGeneralSubjectQuestionPagesBaseUrl,
  getMathematicsCourseOnePaperMaterial,
  getMathematicsCourseOneQuestionPagesBaseUrl,
  getMathematicsCourseTwoPaperMaterial,
  getMathematicsCourseTwoQuestionPagesBaseUrl,
  getPhysicsPaperMaterial,
  getPhysicsQuestionPagesBaseUrl,
} from "../../../../lib/supabase/mock-exam-materials";
import ChemistryQuestionPages from "./chemistry-question-pages";
import BiologyQuestionPages from "./biology-question-pages";
import GeneralSubjectQuestionPages from "./general-subject-question-pages";
import PhysicsQuestionPages from "./physics-question-pages";
import MathematicsQuestionPages from "./mathematics-question-pages";
import { getBiologyQuestionPages, hasPreparedBiologyPaper } from "../../biology-question-data";
import { hasPreparedChemistryPaper } from "../../chemistry-question-data";
import { hasPreparedPhysicsPaper } from "../../physics-question-data";
import {
  biologyExamYears,
  courseOneExamYears,
  courseTwoExamYears,
  chemistryExamYears,
  generalSubjectExamYears,
  physicsExamYears,
} from "../../mock-exam-year-data";

async function MockExamPaperContent({ params, searchParams }) {
  const { year, paper: paperId } = await params;
  const { course, subject } = await searchParams;
  const subjectId = ["physics", "chemistry", "biology", "general-subject"].includes(subject)
    ? subject
    : "mathematics";
  const courseId = course === "course1" ? "course1" : "course2";
  const subjectLabels = {
    physics: "PHYSICS",
    chemistry: "CHEMISTRY",
    biology: "BIOLOGY",
    "general-subject": "JAPAN AND THE WORLD",
    mathematics: "MATHEMATICS",
  };
  const subjectLabel = subjectLabels[subjectId];
  const courseLabel = courseId === "course1" ? "Course 1" : "Course 2";
  const examYearsBySubject = {
    physics: physicsExamYears,
    chemistry: chemistryExamYears,
    biology: biologyExamYears,
    "general-subject": generalSubjectExamYears,
  };
  const examYears =
    examYearsBySubject[subjectId] ||
    (courseId === "course1" ? courseOneExamYears : courseTwoExamYears);
  const examYear = examYears.find((item) => String(item.year) === year);
  const paper = examYear?.papers.find((item) => item.id === paperId);

  if (!examYear || !paper) {
    notFound();
  }

  const hasPhysicsQuestionPages =
    subjectId === "physics" && hasPreparedPhysicsPaper(examYear.year, paperId);
  const hasChemistryQuestionPages =
    subjectId === "chemistry" && hasPreparedChemistryPaper(examYear.year, paperId);
  const hasBiologyQuestionPages =
    subjectId === "biology" && hasPreparedBiologyPaper(examYear.year, paperId);
  const isMathematicsCourseOne = subjectId === "mathematics" && courseId === "course1";
  const isMathematicsCourseTwo = subjectId === "mathematics" && courseId === "course2";
  const physicsMaterial = hasPhysicsQuestionPages
    ? await getPhysicsPaperMaterial({
        examYear: examYear.year,
        sectionCode: paperId.replace("-", "_"),
      })
    : null;
  const chemistryMaterial = hasChemistryQuestionPages
    ? await getChemistryPaperMaterial({
        examYear: examYear.year,
        sectionCode: paperId.replace("-", "_"),
      })
    : null;
  const biologyMaterial = hasBiologyQuestionPages
    ? await getBiologyPaperMaterial({
        examYear: examYear.year,
        sectionCode: paperId.replace("-", "_"),
      })
    : null;
  const generalSubjectMaterial = subjectId === "general-subject"
    ? await getGeneralSubjectPaperMaterial({
        examYear: examYear.year,
        sectionCode: paperId.replace("-", "_"),
      })
    : null;
  const mathematicsMaterial = isMathematicsCourseOne
    ? await getMathematicsCourseOnePaperMaterial({
        examYear: examYear.year,
        sectionCode: paperId.replace("-", "_"),
      })
    : isMathematicsCourseTwo
      ? await getMathematicsCourseTwoPaperMaterial({
          examYear: examYear.year,
          sectionCode: paperId.replace("-", "_"),
        })
      : null;
  const hasMathematicsQuestionPages = (mathematicsMaterial?.questionGroups.length || 0) > 0;
  const physicsQuestionPagesBaseUrl = hasPhysicsQuestionPages
    ? getPhysicsQuestionPagesBaseUrl()
    : null;
  const chemistryQuestionPagesBaseUrl = hasChemistryQuestionPages
    ? getChemistryQuestionPagesBaseUrl()
    : null;
  const biologyQuestionPagesBaseUrl = hasBiologyQuestionPages
    ? getBiologyQuestionPagesBaseUrl()
    : null;
  const generalSubjectQuestionPagesBaseUrl = generalSubjectMaterial
    ? getGeneralSubjectQuestionPagesBaseUrl()
    : null;
  const mathematicsQuestionPagesBaseUrl = hasMathematicsQuestionPages
    ? isMathematicsCourseOne
      ? getMathematicsCourseOneQuestionPagesBaseUrl()
      : getMathematicsCourseTwoQuestionPagesBaseUrl()
    : null;
  const biologyQuestionCount = new Set(
    getBiologyQuestionPages(examYear.year, paperId).flatMap(({ questionNumbers }) => questionNumbers),
  ).size;
  const paperQuestionCount = Math.floor(examYear.questionCount / examYear.papers.length);
  const mathematicsQuestionCount = hasMathematicsQuestionPages
    ? mathematicsMaterial.questionGroups.length
    : 0;
  const contentWidthClass = hasMathematicsQuestionPages ? "max-w-[1560px]" : "max-w-[920px]";

  return (
    <div className={`mx-auto ${contentWidthClass} px-4 pb-8 pt-5 sm:px-6 sm:pb-10 lg:px-8 lg:pt-7`}>
      <Link
        className="inline-flex min-h-9 items-center gap-2 rounded-lg text-xs font-medium text-[#536476] hover:text-[#355b90] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] sm:text-sm"
        href={
          subjectId !== "mathematics"
            ? `/mock-exam?subject=${subjectId}`
            : courseId === "course1"
              ? "/mock-exam?course=course1"
              : "/mock-exam"
        }
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Шалгалтын жагсаалт руу буцах
      </Link>

      <header className="mt-7">
        <p className="m-0 text-[10px] font-semibold tracking-[0.17em] text-[#6d7887] sm:text-xs">
          MOCK EXAM / {subjectLabel}
          {subjectId === "mathematics" ? ` ${courseLabel.toUpperCase()}` : ""}
        </p>
        <h1 className="mb-0 mt-3 text-2xl font-bold tracking-[-0.04em] text-[#171b2b] sm:text-3xl">
          {examYear.year} оны шалгалт
        </h1>
        <p className="mb-0 mt-2 text-sm text-[#6d7887] sm:text-base">{paper.label}</p>
      </header>

      {hasPhysicsQuestionPages ? (
        <>
          <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e8eb] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
                  Physics · {paperQuestionCount} бодлого
                </h2>
                <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
                  Бодлого бүр тусдаа A4 хуудсаар, хариулт нь доороо.
                </p>
              </div>
            </div>
            {physicsMaterial?.sourcePageUrl ? (
              <a
                className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold text-[#426ca7] transition-colors hover:bg-[#f2f6fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                href={physicsMaterial.sourcePageUrl}
                rel="noreferrer"
                target="_blank"
              >
                JASSO эх сурвалж
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>
          <PhysicsQuestionPages
            imageBaseUrl={physicsQuestionPagesBaseUrl}
            questionCount={paperQuestionCount}
            sessionId={paperId}
            year={examYear.year}
          />
        </>
      ) : hasChemistryQuestionPages ? (
        <>
          <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e8eb] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
                  Chemistry · {paperQuestionCount} асуулт
                </h2>
                <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
                  Эх PDF хуудсыг бүтнээр нь харуулж, тухайн хуудсын асуултын хариултыг доор бөглөнө.
                </p>
              </div>
            </div>
            {chemistryMaterial?.sourcePageUrl ? (
              <a
                className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold text-[#426ca7] transition-colors hover:bg-[#f2f6fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                href={chemistryMaterial.sourcePageUrl}
                rel="noreferrer"
                target="_blank"
              >
                JASSO эх сурвалж
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>
          <ChemistryQuestionPages
            imageBaseUrl={chemistryQuestionPagesBaseUrl}
            sessionId={paperId}
            year={examYear.year}
          />
        </>
      ) : hasBiologyQuestionPages ? (
        <>
          <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e8eb] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
                  Biology · {biologyQuestionCount} асуулт
                </h2>
                <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
                  Эх PDF хуудсыг бүтнээр нь харуулж, тухайн хуудсын асуултын хариултыг доор бөглөнө.
                </p>
              </div>
            </div>
            {biologyMaterial?.sourcePageUrl ? (
              <a
                className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold text-[#426ca7] transition-colors hover:bg-[#f2f6fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                href={biologyMaterial.sourcePageUrl}
                rel="noreferrer"
                target="_blank"
              >
                JASSO эх сурвалж
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>
          <BiologyQuestionPages
            imageBaseUrl={biologyQuestionPagesBaseUrl}
            sessionId={paperId}
            year={examYear.year}
          />
        </>
      ) : generalSubjectMaterial?.pages.length ? (
        <>
          <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e8eb] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
                  Japan and the World · {generalSubjectMaterial.questionCount} асуулт
                </h2>
                <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
                  Эх PDF-ийн A4 хуудсуудыг бүтнээр нь харуулж, тухайн хуудсын хариултыг доор бөглөнө.
                </p>
              </div>
            </div>
            {generalSubjectMaterial.sourcePageUrl ? (
              <a
                className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold text-[#426ca7] transition-colors hover:bg-[#f2f6fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                href={generalSubjectMaterial.sourcePageUrl}
                rel="noreferrer"
                target="_blank"
              >
                JASSO эх сурвалж
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>
          <GeneralSubjectQuestionPages
            imageBaseUrl={generalSubjectQuestionPagesBaseUrl}
            pages={generalSubjectMaterial.pages}
            questionCount={generalSubjectMaterial.questionCount}
            sessionId={paperId}
            year={examYear.year}
          />
        </>
      ) : hasMathematicsQuestionPages ? (
        <>
          <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e8eb] bg-white p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
                <FileText className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
                  Mathematics {courseLabel} · {mathematicsQuestionCount} бодлого
                </h2>
                <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
                  Бодлого бүрийн эх A4 хуудсыг бүтнээр нь харуулж, хариултыг доор үсгээр нь бөглөнө.
                </p>
              </div>
            </div>
            {mathematicsMaterial?.sourcePageUrl ? (
              <a
                className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold text-[#426ca7] transition-colors hover:bg-[#f2f6fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
                href={mathematicsMaterial.sourcePageUrl}
                rel="noreferrer"
                target="_blank"
              >
                JASSO эх сурвалж
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </section>
          <MathematicsQuestionPages
            courseLabel={courseLabel}
            imageBaseUrl={mathematicsQuestionPagesBaseUrl}
            sessionId={paperId}
            questions={mathematicsMaterial.questionGroups}
            year={examYear.year}
          />
        </>
      ) : (
        <section className="mt-7 rounded-2xl border border-[#e9e6de] bg-white p-5 sm:p-7">
          <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
            Шалгалтын материал
          </h2>
          <p className="mb-0 mt-4 rounded-xl bg-[#f7f7f5] px-4 py-3 text-xs leading-5 text-[#6d7887] sm:text-sm">
            Энэ шалгалтын материалыг хараахан нэмээгүй байна.
          </p>
        </section>
      )}
    </div>
  );
}

function MockExamPaperFallback() {
  return (
    <div aria-busy="true" className="mx-auto max-w-[920px] px-4 pb-8 pt-5 sm:px-6 sm:pb-10 lg:px-8 lg:pt-7">
      <div className="h-3 w-44 rounded-full bg-[#e9e6de]" />
      <div className="mt-7 h-8 w-64 max-w-full rounded-lg bg-[#e9e6de]" />
      <div className="mt-7 h-36 rounded-2xl border border-[#e9e6de] bg-white" />
    </div>
  );
}

export default function MockExamPaperPage({ params, searchParams }) {
  return (
    <div className="min-h-svh bg-[var(--japanese-paper)] text-[#171b2b] lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <OnboardingSidebar />
      <main className="min-h-svh min-w-0 overflow-x-hidden bg-[var(--japanese-paper)] lg:h-svh lg:min-h-0 lg:overflow-y-auto lg:overscroll-y-contain">
        <Suspense fallback={<MockExamPaperFallback />}>
          <MockExamPaperContent params={params} searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
