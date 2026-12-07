import { z } from "zod";

const answerIdSchema = z.string().regex(/^(?:math-\d+-[A-Z]|question-\d+)$/);
const answerValueSchema = z.string().regex(/^[0-9-]$/);

export const mockExamGradeRequestSchema = z
  .object({
    subjectId: z.enum(["mathematics", "physics", "chemistry", "biology", "general-subject"]),
    courseCode: z.enum(["course1", "course2", "standard"]),
    examYear: z.number().int().min(1900).max(2200),
    sectionCode: z.enum(["session_1", "session_2", "open", "june"]),
    answers: z.record(answerIdSchema, answerValueSchema).superRefine((answers, context) => {
      if (Object.keys(answers).length > 500) {
        context.addIssue({ code: "custom", message: "Too many answers." });
      }

      for (const [answerId, answer] of Object.entries(answers)) {
        if (answer === "-" && !answerId.startsWith("math-")) {
          context.addIssue({ code: "custom", path: [answerId], message: "Invalid choice answer." });
        }
      }
    }),
  })
  .strict()
  .superRefine(({ subjectId, courseCode }, context) => {
    const isMathematics = subjectId === "mathematics";
    if (isMathematics === (courseCode === "standard")) {
      context.addIssue({ code: "custom", path: ["courseCode"], message: "Course does not match subject." });
    }
  });

export const mockExamGradeResultSchema = z
  .object({
    correctCount: z.number().int().nonnegative(),
    totalCount: z.number().int().positive(),
    percentage: z.number().int().min(0).max(100),
    answers: z.array(
      z
        .object({
          answerId: answerIdSchema,
          correctAnswer: z.string().regex(/^[0-9-]$/),
          isCorrect: z.boolean(),
        })
        .strict(),
    ),
  })
  .strict()
  .superRefine(({ correctCount, totalCount, percentage, answers }, context) => {
    if (correctCount > totalCount || answers.length !== totalCount) {
      context.addIssue({ code: "custom", message: "Inconsistent score result." });
    }
    if (Math.round((correctCount / totalCount) * 100) !== percentage) {
      context.addIssue({ code: "custom", path: ["percentage"], message: "Inconsistent percentage." });
    }
  });
