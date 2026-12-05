import { initialSubjectAnswers } from "./questionnaire-data";

export default function createQuestionnaireActions({
  activeQuestions,
  answers,
  currentIndex,
  currentQuestion,
  isComplete,
  saveOnboardingAnswers,
  setAnswers,
  setCurrentIndex,
  setIsComplete,
  setIsTransitioning,
  setSaveError,
  setSaveStatus,
}) {
  function advanceToNextQuestion() {
    setIsTransitioning(true);
    window.setTimeout(() => {
      setCurrentIndex((index) => index + 1);
      setIsTransitioning(false);
    }, 180);
  }

  function selectAnswer(answer) {
    let nextAnswers = { ...answers, [currentQuestion.id]: answer };
    if (currentQuestion.id === "ejuTrack" && answers.ejuTrack !== answer) {
      nextAnswers = { ...nextAnswers, ...initialSubjectAnswers };
    }
    setAnswers(nextAnswers);

    if (currentIndex === activeQuestions.length - 1) {
      setIsComplete(true);
      void saveOnboardingAnswers(nextAnswers);
      return;
    }

    advanceToNextQuestion();
  }

  function canContinueFromSubjects(subjectAnswers) {
    const hasSubjectChoice =
      subjectAnswers.ejuTrack === "science"
        ? subjectAnswers.scienceUndecided || subjectAnswers.scienceSubjects.length === 2
        : Boolean(subjectAnswers.humanitiesSubject);

    return hasSubjectChoice && Boolean(subjectAnswers.mathCourse);
  }

  function advanceIfSubjectsComplete(subjectAnswers) {
    if (currentQuestion.id !== "ejuSubjects" || !canContinueFromSubjects(subjectAnswers)) return;
    setCurrentIndex((index) => index + 1);
  }

  function toggleScienceSubject(subjectValue) {
    const selectedSubjects = answers.scienceSubjects;
    if (selectedSubjects.includes(subjectValue)) {
      setAnswers({
        ...answers,
        scienceSubjects: selectedSubjects.filter((subject) => subject !== subjectValue),
      });
      return;
    }

    if (selectedSubjects.length >= 2) return;

    const nextAnswers = {
      ...answers,
      scienceSubjects: [...selectedSubjects, subjectValue],
      scienceUndecided: false,
    };
    setAnswers(nextAnswers);
    advanceIfSubjectsComplete(nextAnswers);
  }

  function setScienceUndecided(isUndecided) {
    const nextAnswers = {
      ...answers,
      scienceSubjects: [],
      scienceUndecided: isUndecided,
    };
    setAnswers(nextAnswers);
    advanceIfSubjectsComplete(nextAnswers);
  }

  function updateSubjectAnswer(subjectKey, value) {
    const nextAnswers = { ...answers, [subjectKey]: value };
    setAnswers(nextAnswers);
    advanceIfSubjectsComplete(nextAnswers);
  }

  function updateExamDate(field, value) {
    const nextAnswers = { ...answers, [field]: value };
    setAnswers(nextAnswers);
    if (field === "examDay" && nextAnswers.examSession && nextAnswers.examYear && nextAnswers.examDay) {
      setCurrentIndex((index) => index + 1);
    }
  }

  function resetExamDate(field, value) {
    if (field === "examSession") {
      setAnswers((currentAnswers) => ({
        ...currentAnswers,
        examSession: value,
        examYear: "",
        examDay: "",
      }));
      return;
    }

    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      examYear: value,
      examDay: "",
    }));
  }

  function goBack() {
    if (isComplete) {
      setIsComplete(false);
      setCurrentIndex(activeQuestions.length - 1);
      return;
    }

    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  function reviewAnswers() {
    setIsComplete(false);
    setCurrentIndex(0);
    setSaveStatus("idle");
    setSaveError("");
  }

  return {
    goBack,
    reviewAnswers,
    resetExamDate,
    selectAnswer,
    setScienceUndecided,
    toggleScienceSubject,
    updateExamDate,
    updateSubjectAnswer,
  };
}
