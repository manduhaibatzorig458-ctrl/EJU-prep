import "server-only";
import { z } from "zod";
import { getSupabaseServerConfig } from "./server";

const examRowsSchema = z.array(
  z.object({ id: z.string().min(1) }),
);

const sectionRowsSchema = z.array(
  z.object({
    source_url: z.string().url(),
    source_page_url: z.string().url(),
    language_code: z.literal("en"),
  }),
);
const mathematicsCourseOneSectionRowsSchema = z.array(
  z.object({
    id: z.string().uuid(),
    source_url: z.string().url(),
    source_page_url: z.string().url(),
    language_code: z.literal("en"),
  }),
);
const mathematicsCourseOneQuestionRowsSchema = z.array(
  z.object({
    question_number: z.number().int().positive(),
    pdf_page_numbers: z.array(z.number().int().positive()).min(1),
    answer_letters: z.array(z.string().regex(/^[A-Z]$/)).min(1),
  }),
);

const paperMaterialRequestSchema = z.object({
  examYear: z.number().int().min(1900).max(2200),
  sectionCode: z.enum(["session_1", "session_2"]),
});

const physicsQuestionPagesBucket = "physics-question-pages";
const chemistryQuestionPagesBucket = "chemistry-question-pages";
const biologyQuestionPagesBucket = "biology-question-pages";
const mathematicsCourseOneQuestionPagesBucket = "mathematics-course-one-question-pages";

export function getPhysicsQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(physicsQuestionPagesBucket, "physics");
}

export function getChemistryQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(chemistryQuestionPagesBucket, "chemistry");
}

export function getBiologyQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(biologyQuestionPagesBucket, "biology");
}

export function getMathematicsCourseOneQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(mathematicsCourseOneQuestionPagesBucket, "mathematics-course-one");
}

function getQuestionPagesBaseUrl(bucketName, subjectPath) {
  const config = getSupabaseServerConfig();
  if (!config) return null;

  return new URL(
    `/storage/v1/object/public/${bucketName}/${subjectPath}/`,
    config.supabaseUrl,
  ).toString();
}

export function getPhysicsPaperMaterial(materialRequest) {
  return getPaperMaterial("physics", "standard", materialRequest);
}

export function getChemistryPaperMaterial(materialRequest) {
  return getPaperMaterial("chemistry", "standard", materialRequest);
}

export function getBiologyPaperMaterial(materialRequest) {
  return getPaperMaterial("biology", "standard", materialRequest);
}

export function getMathematicsCourseOnePaperMaterial(materialRequest) {
  return getMathematicsCourseOnePaperData(materialRequest);
}

async function getMathematicsCourseOnePaperData(materialRequest) {
  const requestResult = paperMaterialRequestSchema.safeParse(materialRequest);
  if (!requestResult.success) return null;

  const config = getSupabaseServerConfig();
  if (!config) return null;

  try {
    const examsUrl = new URL("/rest/v1/mock_exams", config.supabaseUrl);
    examsUrl.searchParams.set("select", "id");
    examsUrl.searchParams.set("subject_code", "eq.mathematics");
    examsUrl.searchParams.set("course_code", "eq.course1");
    examsUrl.searchParams.set("exam_year", `eq.${requestResult.data.examYear}`);
    examsUrl.searchParams.set("limit", "1");

    const examResponse = await fetch(examsUrl, {
      headers: { apikey: config.secretKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!examResponse.ok) return null;

    const examsResult = examRowsSchema.safeParse(await examResponse.json());
    const examId = examsResult.success ? examsResult.data[0]?.id : null;
    if (!examId) return null;

    const sectionsUrl = new URL("/rest/v1/mock_exam_sections", config.supabaseUrl);
    sectionsUrl.searchParams.set("select", "id,source_url,source_page_url,language_code");
    sectionsUrl.searchParams.set("exam_id", `eq.${examId}`);
    sectionsUrl.searchParams.set("section_code", `eq.${requestResult.data.sectionCode}`);
    sectionsUrl.searchParams.set("language_code", "eq.en");
    sectionsUrl.searchParams.set("limit", "1");

    const sectionResponse = await fetch(sectionsUrl, {
      headers: { apikey: config.secretKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!sectionResponse.ok) return null;

    const sectionsResult = mathematicsCourseOneSectionRowsSchema.safeParse(
      await sectionResponse.json(),
    );
    const section = sectionsResult.success ? sectionsResult.data[0] : null;
    if (
      !section ||
      !isJassoUrl(section.source_url) ||
      !isJassoUrl(section.source_page_url)
    ) {
      return null;
    }

    const questionsUrl = new URL("/rest/v1/questions", config.supabaseUrl);
    questionsUrl.searchParams.set("select", "question_number,pdf_page_numbers,answer_letters");
    questionsUrl.searchParams.set("section_id", `eq.${section.id}`);
    questionsUrl.searchParams.set("order", "question_number.asc");

    const questionsResponse = await fetch(questionsUrl, {
      headers: { apikey: config.secretKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!questionsResponse.ok) return null;

    const questionsResult = mathematicsCourseOneQuestionRowsSchema.safeParse(
      await questionsResponse.json(),
    );
    if (!questionsResult.success) return null;

    return {
      sourcePageUrl: section.source_page_url,
      questionGroups: questionsResult.data.map((question) => ({
        questionNumber: question.question_number,
        pdfPageNumbers: question.pdf_page_numbers,
        answerLetters: question.answer_letters,
      })),
    };
  } catch {
    return null;
  }
}

async function getPaperMaterial(subjectCode, courseCode, materialRequest) {
  const requestResult = paperMaterialRequestSchema.safeParse(materialRequest);
  if (!requestResult.success) return null;

  const config = getSupabaseServerConfig();
  if (!config) return null;

  try {
    const examsUrl = new URL("/rest/v1/mock_exams", config.supabaseUrl);
    examsUrl.searchParams.set("select", "id");
    examsUrl.searchParams.set("subject_code", `eq.${subjectCode}`);
    examsUrl.searchParams.set("course_code", `eq.${courseCode}`);
    examsUrl.searchParams.set("exam_year", `eq.${requestResult.data.examYear}`);
    examsUrl.searchParams.set("limit", "1");

    const examResponse = await fetch(examsUrl, {
      headers: { apikey: config.secretKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!examResponse.ok) return null;

    const examsResult = examRowsSchema.safeParse(await examResponse.json());
    const examId = examsResult.success ? examsResult.data[0]?.id : null;
    if (!examId) return null;

    const sectionsUrl = new URL("/rest/v1/mock_exam_sections", config.supabaseUrl);
    sectionsUrl.searchParams.set("select", "source_url,source_page_url,language_code");
    sectionsUrl.searchParams.set("exam_id", `eq.${examId}`);
    sectionsUrl.searchParams.set("section_code", `eq.${requestResult.data.sectionCode}`);
    sectionsUrl.searchParams.set("language_code", "eq.en");
    sectionsUrl.searchParams.set("limit", "1");

    const sectionResponse = await fetch(sectionsUrl, {
      headers: { apikey: config.secretKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!sectionResponse.ok) return null;

    const sectionResult = sectionRowsSchema.safeParse(await sectionResponse.json());
    const section = sectionResult.success ? sectionResult.data[0] : null;
    if (!section || !isJassoUrl(section.source_url) || !isJassoUrl(section.source_page_url)) {
      return null;
    }

    return {
      sourceUrl: section.source_url,
      sourcePageUrl: section.source_page_url,
    };
  } catch {
    return null;
  }
}

function isJassoUrl(value) {
  try {
    const parsedUrl = new URL(value);
    return (
      parsedUrl.protocol === "https:" &&
      (parsedUrl.hostname === "jasso.go.jp" || parsedUrl.hostname.endsWith(".jasso.go.jp"))
    );
  } catch {
    return false;
  }
}
