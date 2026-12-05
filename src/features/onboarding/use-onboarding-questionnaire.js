"use client";

import { useEffect, useState } from "react";
import { getActiveQuestions, initialSubjectAnswers } from "./questionnaire-data";
import createQuestionnaireActions from "./questionnaire-actions";

export default function useOnboardingQuestionnaire() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({
    ...initialSubjectAnswers,
    examSession: "",
    examYear: "",
    examDay: "",
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isLoadingSavedAnswers, setIsLoadingSavedAnswers] = useState(true);
  const [isComplete, setIsComplete] = useState(false);
  const [saveStatus, setSaveStatus] = useState("idle");
  const [saveError, setSaveError] = useState("");

  const activeQuestions = getActiveQuestions(answers.ejuTrack);
  const currentQuestion = activeQuestions[currentIndex];
  const completedSteps = isComplete ? activeQuestions.length : currentIndex;

  useEffect(() => {
    let isCancelled = false;

    async function loadSavedAnswers() {
      try {
        const response = await fetch("/api/onboarding", { cache: "no-store" });
        if (!response.ok) return;

        const result = await response.json();
        if (result.answers && !isCancelled) {
          setAnswers({ ...initialSubjectAnswers, ...result.answers });
          setIsComplete(true);
          setSaveStatus("saved");
        }
      } catch {
        // Let the learner start again when saved answers are unavailable.
      } finally {
        if (!isCancelled) setIsLoadingSavedAnswers(false);
      }
    }

    void loadSavedAnswers();
    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    document
      .getElementById("onboarding-scroll-container")
      ?.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentIndex, isComplete]);

  async function saveOnboardingAnswers(onboardingAnswers) {
    setSaveStatus("saving");
    setSaveError("");

    try {
      const response = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(onboardingAnswers),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(result?.error || "Тохиргоог хадгалж чадсангүй. Дахин оролдоно уу.");
      }

      setSaveStatus("saved");
    } catch (error) {
      setSaveStatus("error");
      setSaveError(
        error instanceof TypeError
          ? "Сервертэй холбогдож чадсангүй. Интернэт холболтоо шалгаад дахин оролдоно уу."
          : error instanceof Error
            ? error.message
            : "Тохиргоог хадгалж чадсангүй. Дахин оролдоно уу.",
      );
    }
  }

  const questionnaireActions = createQuestionnaireActions({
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
  });

  return {
    activeQuestions,
    answers,
    completedSteps,
    currentIndex,
    currentQuestion,
    ...questionnaireActions,
    isComplete,
    isLoadingSavedAnswers,
    isTransitioning,
    saveError,
    saveOnboardingAnswers,
    saveStatus,
  };
}
