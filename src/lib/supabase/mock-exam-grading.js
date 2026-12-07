import "server-only";

import { z } from "zod";
import { getSupabaseServerConfig } from "./server";

const examRowsSchema = z.array(z.object({ id: z.string().uuid() })).max(1);
const sectionRowsSchema = z.array(z.object({ id: z.string().uuid() })).max(1);
const answerKeyRowsSchema = z.array(z.object({ answer_key: z.unknown() })).max(1);
const mathematicsAnswerKeySchema = z.object({
  version: z.literal(1),
  course: z.enum(["course1", "course2"]),
  groups: z
    .array(
      z.object({
        answers: z
          .record(
            z.string().regex(/^[A-Z]+$/),
            z.string().min(1).max(26).regex(/^[0-9-]+$/),
          )
          .refine((answers) => Object.keys(answers).length > 0),
      }),
    )
    .length(6),
});
const questionRowsSchema = z.array(
  z.object({
    question_number: z.number().int().positive(),
    correct_option_number: z.number().int().positive().nullable(),
  }),
);

function createEndpoint(config, tableName, filters) {
  const endpoint = new URL(`/rest/v1/${tableName}`, config.supabaseUrl);
  for (const [key, value] of Object.entries(filters)) {
    endpoint.searchParams.set(key, value);
  }
  return endpoint;
}

async function requestRows(config, tableName, filters) {
  const response = await fetch(createEndpoint(config, tableName, filters), {
    headers: { apikey: config.secretKey, Accept: "application/json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Supabase request failed.");
  return response.json();
}

function flattenMathematicsAnswers(answerKey) {
  const result = [];

  for (const [groupIndex, { answers }] of answerKey.groups.entries()) {
    for (const [label, value] of Object.entries(answers)) {
      const letters = [...label];
      const symbols = [...value];
      if (letters.length !== symbols.length) return null;

      letters.forEach((letter, index) => {
        result.push({
          answerId: `math-${groupIndex}-${letter}`,
          correctAnswer: symbols[index],
        });
      });
    }
  }

  return result;
}

function createGrade(answers, answerKey) {
  const answerIds = new Set(answerKey.map(({ answerId }) => answerId));
  if (Object.keys(answers).some((answerId) => !answerIds.has(answerId))) {
    return { status: "invalid-answers" };
  }

  const checkedAnswers = answerKey.map(({ answerId, correctAnswer }) => ({
    answerId,
    correctAnswer,
    isCorrect: answers[answerId] === correctAnswer,
  }));
  const correctCount = checkedAnswers.filter(({ isCorrect }) => isCorrect).length;
  const totalCount = checkedAnswers.length;

  return {
    status: "graded",
    correctCount,
    totalCount,
    percentage: Math.round((correctCount / totalCount) * 100),
    answers: checkedAnswers,
  };
}

export async function gradeMockExamSubmission({
  subjectId,
  courseCode,
  examYear,
  sectionCode,
  answers,
}) {
  const config = getSupabaseServerConfig();
  if (!config) return { status: "configuration-missing" };

  const subjectCode = subjectId === "general-subject" ? "general_subject" : subjectId;
  const examRows = examRowsSchema.safeParse(
    await requestRows(config, "mock_exams", {
      select: "id",
      subject_code: `eq.${subjectCode}`,
      course_code: `eq.${courseCode}`,
      exam_year: `eq.${examYear}`,
      limit: "1",
    }),
  );
  if (!examRows.success) return { status: "invalid-data" };
  const examId = examRows.data[0]?.id;
  if (!examId) return { status: "answer-key-missing" };

  const sectionRows = sectionRowsSchema.safeParse(
    await requestRows(config, "mock_exam_sections", {
      select: "id",
      exam_id: `eq.${examId}`,
      section_code: `eq.${sectionCode}`,
      language_code: "eq.en",
      limit: "1",
    }),
  );
  if (!sectionRows.success) return { status: "invalid-data" };
  const sectionId = sectionRows.data[0]?.id;
  if (!sectionId) return { status: "answer-key-missing" };

  if (subjectId === "mathematics") {
    const rows = answerKeyRowsSchema.safeParse(
      await requestRows(config, "mock_exam_answer_keys", {
        select: "answer_key",
        section_id: `eq.${sectionId}`,
        limit: "1",
      }),
    );
    if (!rows.success) return { status: "invalid-data" };
    const rawAnswerKey = rows.data[0]?.answer_key;
    if (!rawAnswerKey) return { status: "answer-key-missing" };

    const answerKey = mathematicsAnswerKeySchema.safeParse(rawAnswerKey);
    if (!answerKey.success || answerKey.data.course !== courseCode) {
      return { status: "invalid-answer-key" };
    }

    const flattenedAnswerKey = flattenMathematicsAnswers(answerKey.data);
    if (!flattenedAnswerKey) return { status: "invalid-answer-key" };
    return createGrade(answers, flattenedAnswerKey);
  }

  const questionRows = questionRowsSchema.safeParse(
    await requestRows(config, "questions", {
      select: "question_number,correct_option_number",
      section_id: `eq.${sectionId}`,
      order: "question_number.asc",
    }),
  );
  if (!questionRows.success) return { status: "invalid-data" };
  if (questionRows.data.length === 0 || questionRows.data.some(({ correct_option_number }) => !correct_option_number)) {
    return { status: "answer-key-missing" };
  }

  const answerKey = questionRows.data.map(({ question_number, correct_option_number }) => ({
    answerId: `question-${question_number}`,
    correctAnswer: String(correct_option_number),
  }));
  return createGrade(answers, answerKey);
}
