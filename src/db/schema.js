import {
  boolean,
  check,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";

export const mockExams = pgTable(
  "mock_exams",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    subjectCode: text("subject_code").notNull(),
    courseCode: text("course_code").notNull().default("standard"),
    examYear: integer("exam_year").notNull(),
    title: text("title").notNull(),
    isPublished: boolean("is_published").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    subjectCourseYearUnique: unique("mock_exams_subject_course_year_unique").on(
      table.subjectCode,
      table.courseCode,
      table.examYear,
    ),
    subjectYearIndex: index("mock_exams_subject_year_index").on(
      table.subjectCode,
      table.examYear,
    ),
    subjectCodeCheck: check(
      "mock_exams_subject_code_check",
      sql`${table.subjectCode} in ('mathematics', 'physics', 'chemistry', 'biology', 'general_subject', 'japanese')`,
    ),
    courseCodeCheck: check(
      "mock_exams_course_code_check",
      sql`(${table.subjectCode} = 'mathematics' and ${table.courseCode} in ('course1', 'course2')) or (${table.subjectCode} <> 'mathematics' and ${table.courseCode} = 'standard')`,
    ),
    yearCheck: check("mock_exams_year_check", sql`${table.examYear} between 1900 and 2200`),
  }),
);

export const mockExamSections = pgTable(
  "mock_exam_sections",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    examId: uuid("exam_id")
      .notNull()
      .references(() => mockExams.id, { onDelete: "cascade" }),
    sectionCode: text("section_code").notNull(),
    label: text("label").notNull(),
    questionCount: integer("question_count"),
    sourceUrl: text("source_url"),
    sourcePageUrl: text("source_page_url"),
    storagePath: text("storage_path"),
    languageCode: text("language_code").notNull().default("en"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    examSectionUnique: unique("mock_exam_sections_exam_code_unique").on(
      table.examId,
      table.sectionCode,
    ),
    examIndex: index("mock_exam_sections_exam_id_index").on(table.examId),
    questionCountCheck: check(
      "mock_exam_sections_question_count_check",
      sql`${table.questionCount} is null or ${table.questionCount} >= 0`,
    ),
    languageCodeCheck: check(
      "mock_exam_sections_language_code_check",
      sql`${table.languageCode} in ('en', 'ja')`,
    ),
    sourceCheck: check(
      "mock_exam_sections_source_check",
      sql`${table.sourceUrl} is not null or ${table.storagePath} is not null`,
    ),
  }),
);

export const questions = pgTable(
  "questions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sectionId: uuid("section_id")
      .notNull()
      .references(() => mockExamSections.id, { onDelete: "cascade" }),
    questionNumber: integer("question_number").notNull(),
    pdfPageNumber: integer("pdf_page_number"),
    pdfPageNumbers: integer("pdf_page_numbers").array(),
    answerLetters: text("answer_letters").array(),
    promptText: text("prompt_text"),
    correctOptionNumber: integer("correct_option_number"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    sectionQuestionUnique: unique("questions_section_number_unique").on(
      table.sectionId,
      table.questionNumber,
    ),
    sectionIndex: index("questions_section_id_index").on(table.sectionId),
    numberCheck: check("questions_number_check", sql`${table.questionNumber} > 0`),
    pageCheck: check(
      "questions_pdf_page_check",
      sql`${table.pdfPageNumber} is null or ${table.pdfPageNumber} > 0`,
    ),
    pageNumbersCheck: check(
      "questions_pdf_page_numbers_check",
      sql`${table.pdfPageNumbers} is null or (cardinality(${table.pdfPageNumbers}) > 0 and array_position(${table.pdfPageNumbers}, null) is null and 0 < all(${table.pdfPageNumbers}))`,
    ),
    answerLettersCheck: check(
      "questions_answer_letters_check",
      sql`${table.answerLetters} is null or (cardinality(${table.answerLetters}) > 0 and array_position(${table.answerLetters}, null) is null and array_to_string(${table.answerLetters}, '') ~ '^[A-Z]+$' and length(array_to_string(${table.answerLetters}, '')) = cardinality(${table.answerLetters}))`,
    ),
    answerCheck: check(
      "questions_correct_option_check",
      sql`${table.correctOptionNumber} is null or ${table.correctOptionNumber} > 0`,
    ),
  }),
);

export const questionOptions = pgTable(
  "question_options",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    questionId: uuid("question_id")
      .notNull()
      .references(() => questions.id, { onDelete: "cascade" }),
    optionNumber: integer("option_number").notNull(),
    optionText: text("option_text").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    questionOptionUnique: unique("question_options_question_number_unique").on(
      table.questionId,
      table.optionNumber,
    ),
    questionIndex: index("question_options_question_id_index").on(table.questionId),
    numberCheck: check(
      "question_options_number_check",
      sql`${table.optionNumber} > 0`,
    ),
  }),
);
