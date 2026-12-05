import ExamScheduleSelection from "./exam-schedule-selection";
import EjuSubjectSelection from "./eju-subject-selection";

const optionBaseClasses =
  "flex min-h-[58px] w-full items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-blue) focus-visible:ring-offset-2";

function AnswerOptions({ question, answers, isTransitioning, onSelectAnswer }) {
  const gridClasses =
    question.id === "ejuTrack"
      ? "sm:grid-cols-2"
      : question.id === "dailyStudyTime"
        ? "sm:grid-cols-2 md:grid-cols-4"
        : "";

  return (
    <div className={`grid gap-3 ${gridClasses}`} role="group" aria-label={question.title}>
      {question.options.map((option) => {
        const isStructuredOption = typeof option !== "string";
        const optionValue = isStructuredOption ? option.value : option;
        const isSelected = answers[question.id] === optionValue;
        const OptionIcon = isStructuredOption ? option.Icon : null;

        return (
          <button
            aria-pressed={isSelected}
            className={`${
              isStructuredOption
                ? "flex min-h-32 w-full items-center justify-between gap-3 rounded-2xl border px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--brand-blue) focus-visible:ring-offset-2"
                : optionBaseClasses
            } ${
              isSelected
                ? "border-(--brand-blue) bg-[#f2f6fb] text-[#171b2b]"
                : "border-[#e9e6de] bg-white text-[#273242] hover:border-[#9aacc5] hover:bg-[#fbfaf7]"
            }`}
            disabled={isTransitioning}
            key={optionValue}
            onClick={() => onSelectAnswer(optionValue)}
            type="button"
          >
            {isStructuredOption ? (
              <>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#f1f2f3] text-[#566171]">
                  <OptionIcon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold">{option.title}</span>
                  <span className="mt-1 block text-xs font-normal leading-5 text-[#687383]">
                    {option.description}
                  </span>
                </span>
                <SelectionMark isSelected={isSelected} />
              </>
            ) : (
              <>
                <span>{option}</span>
                <SelectionMark isSelected={isSelected} />
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

function SelectionMark({ isSelected }) {
  return (
    <span
      className={`grid size-5 shrink-0 place-items-center rounded-full border ${
        isSelected
          ? "border-(--brand-blue) bg-(--brand-blue) text-white"
          : "border-[#c9cdd3] bg-white text-transparent"
      }`}
      aria-hidden="true"
    >
      ✓
    </span>
  );
}

export default function OnboardingQuestionContent({ questionnaire }) {
  const { answers, currentQuestion, isTransitioning } = questionnaire;

  return (
    <>
      <h2 className="mb-7 mt-0 text-[clamp(26px,3.5vw,34px)] font-[650] tracking-[-0.04em]">
        {currentQuestion.title}
      </h2>

      {currentQuestion.description ? (
        <p className="-mt-4 mb-6 text-sm leading-6 text-[#687383]">
          {currentQuestion.description}
        </p>
      ) : null}

      {currentQuestion.id === "examDate" ? (
        <ExamScheduleSelection
          session={answers.examSession}
          year={answers.examYear}
          day={answers.examDay}
          onSelectSession={(value) => questionnaire.resetExamDate("examSession", value)}
          onSelectYear={(value) => questionnaire.resetExamDate("examYear", value)}
          onSelectDay={(value) => questionnaire.updateExamDate("examDay", value)}
        />
      ) : currentQuestion.id === "ejuSubjects" ? (
        <EjuSubjectSelection
          track={answers.ejuTrack}
          answers={answers}
          onToggleScienceSubject={questionnaire.toggleScienceSubject}
          onSetScienceUndecided={questionnaire.setScienceUndecided}
          onSelectHumanitiesSubject={(value) =>
            questionnaire.updateSubjectAnswer("humanitiesSubject", value)
          }
          onSelectMathCourse={(value) => questionnaire.updateSubjectAnswer("mathCourse", value)}
          onToggleJapanese={() =>
            questionnaire.updateSubjectAnswer("japaneseSelected", !answers.japaneseSelected)
          }
        />
      ) : (
        <AnswerOptions
          question={currentQuestion}
          answers={answers}
          isTransitioning={isTransitioning}
          onSelectAnswer={questionnaire.selectAnswer}
        />
      )}
    </>
  );
}
