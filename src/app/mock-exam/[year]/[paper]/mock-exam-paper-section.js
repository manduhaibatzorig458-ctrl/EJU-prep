import { ExternalLink, FileText } from "lucide-react";
import BiologyQuestionPages from "./biology-question-pages";
import ChemistryQuestionPages from "./chemistry-question-pages";
import GeneralSubjectQuestionPages from "./general-subject-question-pages";
import MathematicsQuestionPages from "./mathematics-question-pages";
import PhysicsQuestionPages from "./physics-question-pages";
import ScienceSubjectTabs from "./science-subject-tabs";

function PaperQuestionPages({ section, sessionId, year, answerPrefix = "" }) {
  if (section.type === "science") {
    return (
      <ScienceSubjectTabs
        sections={section.sections.map(({ subjectId, subjectLabel, section: subjectSection }) => ({
          subjectId,
          subjectLabel,
          content: (
            <PaperQuestionPages
              answerPrefix={`${subjectId}:`}
              section={subjectSection}
              sessionId={sessionId}
              year={year}
            />
          ),
        }))}
      />
    );
  }

  if (section.type === "physics") {
    return (
      <PhysicsQuestionPages
        answerPrefix={answerPrefix}
        imageBaseUrl={section.imageBaseUrl}
        questionCount={section.questionCount}
        sessionId={sessionId}
        year={year}
      />
    );
  }

  if (section.type === "chemistry") {
    return (
      <ChemistryQuestionPages
        answerPrefix={answerPrefix}
        imageBaseUrl={section.imageBaseUrl}
        sessionId={sessionId}
        year={year}
      />
    );
  }

  if (section.type === "biology") {
    return (
      <BiologyQuestionPages
        answerPrefix={answerPrefix}
        imageBaseUrl={section.imageBaseUrl}
        sessionId={sessionId}
        year={year}
      />
    );
  }

  if (section.type === "general-subject") {
    return (
      <GeneralSubjectQuestionPages
        imageBaseUrl={section.imageBaseUrl}
        pages={section.pages}
        questionCount={section.questionCount}
        sessionId={sessionId}
        year={year}
      />
    );
  }

  return (
    <MathematicsQuestionPages
      courseLabel={section.courseLabel}
      imageBaseUrl={section.imageBaseUrl}
      sessionId={sessionId}
      questions={section.questions}
      year={year}
    />
  );
}

function PaperSourceLink({ sourcePageUrl }) {
  if (!sourcePageUrl) return null;

  return (
    <a
      className="inline-flex min-h-9 items-center gap-2 rounded-full px-3 text-xs font-semibold text-[#426ca7] transition-colors hover:bg-[#f2f6fb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9]"
      href={sourcePageUrl}
      rel="noreferrer"
      target="_blank"
    >
      JASSO эх сурвалж
      <ExternalLink className="size-3.5" aria-hidden="true" />
    </a>
  );
}

export default function MockExamPaperSection({ section, sessionId, year }) {
  if (!section) {
    return (
      <section className="mt-7 rounded-2xl border border-[#e9e6de] bg-white p-5 sm:p-7">
        <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
          Шалгалтын материал
        </h2>
        <p className="mb-0 mt-4 rounded-xl bg-[#f7f7f5] px-4 py-3 text-xs leading-5 text-[#6d7887] sm:text-sm">
          Энэ шалгалтын материалыг хараахан нэмээгүй байна.
        </p>
      </section>
    );
  }

  const shouldShowSectionSummary = ![
    "mathematics",
    "physics",
    "biology",
    "chemistry",
    "general-subject",
    "science",
  ].includes(section.type);

  return (
    <>
      {shouldShowSectionSummary ? (
        <section className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e5e8eb] bg-white p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#e9eef6] text-[#355b90]">
              <FileText className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="m-0 text-base font-semibold text-[#273243] sm:text-lg">
                {section.title}
              </h2>
              <p className="mb-0 mt-1 text-xs text-[#6d7887] sm:text-sm">
                {section.description}
              </p>
            </div>
          </div>
          <PaperSourceLink sourcePageUrl={section.sourcePageUrl} />
        </section>
      ) : null}
      <PaperQuestionPages section={section} sessionId={sessionId} year={year} />
    </>
  );
}
