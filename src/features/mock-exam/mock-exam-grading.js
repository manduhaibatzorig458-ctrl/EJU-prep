"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { mockExamGradeResultSchema } from "../../lib/validations/mock-exam-grading";

const MockExamGradingContext = createContext(null);

export function useMockExamGrading() {
  const context = useContext(MockExamGradingContext);
  if (!context) throw new Error("MockExamGradingProvider is missing.");
  return context;
}

export default function MockExamGrading({ exam, children }) {
  const [answers, setAnswers] = useState({});
  const [grade, setGrade] = useState(null);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExamSubmitted, setIsExamSubmitted] = useState(false);
  const isInputDisabled = isSubmitting || grade !== null;

  const setAnswer = useCallback((answerId, answer) => {
    if (isInputDisabled) return;

    setAnswers((currentAnswers) => {
      if (!answer) {
        const nextAnswers = { ...currentAnswers };
        delete nextAnswers[answerId];
        return nextAnswers;
      }
      return { ...currentAnswers, [answerId]: answer };
    });
    setGrade(null);
    setError("");
  }, [isInputDisabled]);

  const resultsById = useMemo(
    () => new Map((grade?.answers || []).map((answer) => [answer.answerId, answer])),
    [grade],
  );
  const submitExam = useCallback(async ({ allowEmpty = false } = {}) => {
    if ((!allowEmpty && Object.keys(answers).length === 0) || isSubmitting || grade) return;
    setIsExamSubmitted(true);
    setIsSubmitting(true);
    setError("");
    try {
      const examSubmissions = Array.isArray(exam) ? exam : [{ ...exam, answerPrefix: "" }];
      const subjectGrades = await Promise.all(examSubmissions.map(async (submission) => {
        const { answerPrefix = "", subjectLabel, ...examDetails } = submission;
        const subjectAnswers = Object.fromEntries(
          Object.entries(answers)
            .filter(([answerId]) => answerId.startsWith(answerPrefix))
            .map(([answerId, answer]) => [answerId.slice(answerPrefix.length), answer]),
        );
        const response = await fetch("/api/mock-exams/grade", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...examDetails, answers: subjectAnswers }),
        });
        const responseBody = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof responseBody?.error === "string"
              ? responseBody.error
              : "Оноог шалгаж чадсангүй.",
          );
        }

        const gradeResult = mockExamGradeResultSchema.safeParse(responseBody);
        if (!gradeResult.success) throw new Error("Онооны хариуны мэдээллийг уншиж чадсангүй.");

        return { ...gradeResult.data, answerPrefix, subjectLabel };
      }));

      const correctCount = subjectGrades.reduce((total, result) => total + result.correctCount, 0);
      const totalCount = subjectGrades.reduce((total, result) => total + result.totalCount, 0);
      setGrade({
        correctCount,
        totalCount,
        percentage: Math.round((correctCount / totalCount) * 100),
        answers: subjectGrades.flatMap(({ answers: subjectAnswers, answerPrefix }) =>
          subjectAnswers.map((answer) => ({ ...answer, answerId: `${answerPrefix}${answer.answerId}` })),
        ),
        subjectGrades: subjectGrades.map(({ correctCount: subjectCorrectCount, totalCount: subjectTotalCount, percentage, subjectLabel }) => ({
          correctCount: subjectCorrectCount,
          totalCount: subjectTotalCount,
          percentage,
          subjectLabel,
        })),
      });
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Холболт амжилтгүй боллоо. Дахин оролдоно уу.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [answers, exam, grade, isSubmitting]);

  const checkAnswers = useCallback(() => submitExam(), [submitExam]);
  const contextValue = useMemo(
    () => ({ answers, isExamSubmitted, isInputDisabled, resultsById, setAnswer, submitExam }),
    [answers, isExamSubmitted, isInputDisabled, resultsById, setAnswer, submitExam],
  );

  const answeredCount = Object.keys(answers).length;

  return (
    <MockExamGradingContext.Provider value={contextValue}>
      {children}
      <section
        aria-labelledby="mock-exam-grade-title"
        className="mt-7 rounded-2xl border border-[#d9e3ef] bg-white p-5 shadow-[0_3px_12px_rgba(45,63,82,0.04)] sm:p-6"
      >
        <h2 id="mock-exam-grade-title" className="m-0 text-lg font-semibold text-[#273243]">
          Шалгалтын дүн
        </h2>
        <p className="mb-0 mt-2 text-sm text-[#6d7887]">
          {grade
            ? "Дүн гарсан тул бөглөсөн хариултуудыг түгжлээ."
            : `Бөглөсөн хариулт: ${answeredCount}. Хариулаагүйг буруу гэж тооцно. Оноо шалгахад хариултууд түгжинэ.`}
        </p>
        <button
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#355b90] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#294a78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5b91c9] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55"
          disabled={answeredCount === 0 || isSubmitting || grade !== null}
          onClick={checkAnswers}
          type="button"
        >
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Check className="size-4" aria-hidden="true" />
          )}
          {isSubmitting
            ? "Шалгаж байна…"
            : grade
              ? "Дүн гарсан"
              : "Шалгалтаа дуусгаж оноо харах"}
        </button>

        {error ? (
          <p className="mb-0 mt-4 rounded-xl bg-[#fff5f2] px-4 py-3 text-sm text-[#a33d29]" role="alert">
            {error}
          </p>
        ) : null}

        {grade ? (
          <div className="mt-5 rounded-xl bg-[#f1f7f2] px-4 py-4 text-[#2d6042]" role="status">
            <p className="m-0 text-lg font-bold">
              {grade.correctCount} / {grade.totalCount} зөв · {grade.percentage}%
            </p>
            {grade.subjectGrades?.length > 1 ? (
              <ul className="m-0 mt-3 grid list-none gap-2 border-t border-[#d8e9dc] p-0 pt-3 sm:grid-cols-2">
                {grade.subjectGrades.map((subjectGrade) => (
                  <li className="flex items-center justify-between gap-3 text-sm" key={subjectGrade.subjectLabel}>
                    <span>{subjectGrade.subjectLabel}</span>
                    <strong>{subjectGrade.correctCount}/{subjectGrade.totalCount} · {subjectGrade.percentage}%</strong>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mb-0 mt-1 text-sm">
              Зөв хариултыг асуулт бүрийн доор ногооноор тэмдэглэлээ.
            </p>
          </div>
        ) : null}
      </section>
    </MockExamGradingContext.Provider>
  );
}
