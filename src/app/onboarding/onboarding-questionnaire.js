"use client";

import OnboardingCompletionSummary from "./onboarding-completion-summary";
import OnboardingQuestionContent from "./onboarding-question-content";
import OnboardingStepper from "./onboarding-stepper";
import useOnboardingQuestionnaire from "../../features/onboarding/use-onboarding-questionnaire";

export default function OnboardingQuestionnaire() {
  const questionnaire = useOnboardingQuestionnaire();
  const {
    activeQuestions,
    answers,
    completedSteps,
    currentIndex,
    isComplete,
    isLoadingSavedAnswers,
    reviewAnswers,
    saveError,
    saveOnboardingAnswers,
    saveStatus,
    goBack,
  } = questionnaire;

  return (
    <section
      className="mx-auto flex min-h-svh w-[min(calc(100%-48px),760px)] flex-col justify-start pt-8 pb-8 max-[560px]:w-[calc(100%-40px)] sm:pt-12 sm:pb-14"
      aria-live="polite"
    >
      {!isComplete && !isLoadingSavedAnswers ? (
        <header className="mb-6 text-center">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6d7888]">
            Эхлэхээс өмнө
          </p>
          <h1 className="mx-auto my-0 whitespace-nowrap text-[clamp(22px,3vw,30px)] font-[680] leading-tight tracking-[-0.04em] text-[#171b2b] max-[560px]:whitespace-normal">
            Шалгалтад бэлдэх чиглэлээ тодорхойлцгооё.
          </h1>
        </header>
      ) : null}

      <div
        aria-busy={isLoadingSavedAnswers}
        className="rounded-2xl border border-[#e4e7eb] bg-white p-5 sm:p-7"
      >
        {!isComplete && !isLoadingSavedAnswers ? (
          <OnboardingStepper completedSteps={completedSteps} totalSteps={activeQuestions.length} />
        ) : null}

        {isLoadingSavedAnswers ? (
          <p className="m-0 py-5 text-sm text-[#687383]" role="status">
            Хадгалсан тохиргоог шалгаж байна…
          </p>
        ) : isComplete ? (
          <OnboardingCompletionSummary
            answers={answers}
            onReviewAnswers={reviewAnswers}
            onRetrySave={() => saveOnboardingAnswers(answers)}
            saveError={saveError}
            saveStatus={saveStatus}
          />
        ) : (
          <>
            <OnboardingQuestionContent questionnaire={questionnaire} />
            <div className="mt-7 flex items-center justify-start border-t border-[#e9e6de] pt-5">
              <button
                className="inline-flex min-h-10 items-center rounded-full border border-[#e2e5e8] px-4 text-sm font-medium text-[#293444] transition hover:border-(--brand-blue) disabled:cursor-not-allowed disabled:opacity-45"
                disabled={currentIndex === 0}
                onClick={goBack}
                type="button"
              >
                Өмнөх алхам
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
