import "server-only";
import { z } from "zod";
import { getMathematicsAnswerLabels } from "./mock-exam-answer-labels";
import { getSupabaseServerConfig } from "./server";

const examRowsSchema = z.array(
  z.object({ id: z.string().min(1) }),
);

const sectionRowsSchema = z.array(
  z.object({
    id: z.string().uuid(),
    source_url: z.string().url(),
    source_page_url: z.string().url(),
    language_code: z.literal("en"),
  }),
);
const mathematicsQuestionGroupSchema = z.object({
  questionNumber: z.number().int().positive(),
  pdfPageNumbers: z.array(z.number().int().positive()).min(1),
  answerLetters: z.array(z.string().regex(/^[A-Z]$/)).min(1),
});
const mathematicsQuestionPagesManifestSchema = z.object({
  schemaVersion: z.literal(1),
  papers: z.array(
    z.object({
      year: z.number().int().min(1900),
      sessionId: z.enum(["session-1", "session-2"]),
      questionGroups: z.array(mathematicsQuestionGroupSchema).length(6),
    }),
  ),
});
const generalSubjectQuestionPagesManifestSchema = z.object({
  schemaVersion: z.literal(1),
  papers: z.array(
    z.object({
      year: z.number().int().min(1900),
      sessionId: z.enum(["session-1", "session-2"]),
      questionCount: z.number().int().positive(),
      pages: z.array(
        z.object({
          pdfPageNumber: z.number().int().positive(),
          answerNumbers: z.array(z.number().int().positive()),
        }),
      ).min(1),
    }),
  ),
});

const paperMaterialRequestSchema = z.object({
  examYear: z.number().int().min(1900).max(2200),
  sectionCode: z.enum(["session_1", "session_2"]),
});

const physicsQuestionPagesBucket = "physics-question-pages";
const chemistryQuestionPagesBucket = "chemistry-question-pages";
const biologyQuestionPagesBucket = "biology-question-pages";
const mathematicsCourseOneQuestionPagesBucket = "mathematics-course-one-question-pages";
const generalSubjectQuestionPagesBucket = "general-subject-question-pages";

export function getPhysicsQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(physicsQuestionPagesBucket, "physics");
}

export function getChemistryQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(chemistryQuestionPagesBucket, "chemistry");
}

export function getBiologyQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(biologyQuestionPagesBucket, "biology");
}

export function getGeneralSubjectQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(generalSubjectQuestionPagesBucket, "general-subject");
}

export function getMathematicsCourseOneQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(mathematicsCourseOneQuestionPagesBucket, "mathematics-course-one");
}

export function getMathematicsCourseTwoQuestionPagesBaseUrl() {
  return getQuestionPagesBaseUrl(mathematicsCourseOneQuestionPagesBucket, "mathematics-course-two");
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

export async function getGeneralSubjectPaperMaterial(materialRequest) {
  const requestResult = paperMaterialRequestSchema.safeParse(materialRequest);
  if (!requestResult.success) return null;

  const manifestBaseUrl = getQuestionPagesBaseUrl(
    generalSubjectQuestionPagesBucket,
    "general-subject",
  );
  if (!manifestBaseUrl) return null;

  try {
    const [material, manifestResponse] = await Promise.all([
      getPaperMaterial("general_subject", "standard", requestResult.data),
      fetch(new URL("question-layouts.json", manifestBaseUrl), { cache: "no-store" }),
    ]);
    if (!material || !manifestResponse.ok) return null;

    const manifestResult = generalSubjectQuestionPagesManifestSchema.safeParse(
      await manifestResponse.json(),
    );
    if (!manifestResult.success) return null;

    const sessionId = requestResult.data.sectionCode.replace("_", "-");
    const paper = manifestResult.data.papers.find(
      (item) => item.year === requestResult.data.examYear && item.sessionId === sessionId,
    );
    if (!paper) return null;

    return {
      ...material,
      questionCount: paper.questionCount,
      pages: paper.pages,
    };
  } catch {
    return null;
  }
}

export function getMathematicsCourseOnePaperMaterial(materialRequest) {
  return getMathematicsPaperData("course1", "mathematics-course-one", materialRequest);
}

export function getMathematicsCourseTwoPaperMaterial(materialRequest) {
  return getMathematicsPaperData("course2", "mathematics-course-two", materialRequest);
}

async function getMathematicsPaperData(courseCode, subjectPath, materialRequest) {
  const requestResult = paperMaterialRequestSchema.safeParse(materialRequest);
  if (!requestResult.success) return null;

  const manifestBaseUrl = getQuestionPagesBaseUrl(
    mathematicsCourseOneQuestionPagesBucket,
    subjectPath,
  );
  if (!manifestBaseUrl) return null;

  try {
    const [material, manifestResponse] = await Promise.all([
      getPaperMaterial("mathematics", courseCode, requestResult.data),
      fetch(new URL("question-layouts.json", manifestBaseUrl), { cache: "no-store" }),
    ]);
    if (!material || !manifestResponse.ok) return null;

    const manifestResult = mathematicsQuestionPagesManifestSchema.safeParse(
      await manifestResponse.json(),
    );
    if (!manifestResult.success) return null;

    const sessionId = requestResult.data.sectionCode.replace("_", "-");
    const paper = manifestResult.data.papers.find(
      (item) => item.year === requestResult.data.examYear && item.sessionId === sessionId,
    );
    if (!paper) return null;

    const answerLabels = await getMathematicsAnswerLabels({
      sectionId: material.sectionId,
      courseCode,
    });
    const questionGroups = paper.questionGroups.map((questionGroup, index) => ({
      ...questionGroup,
      answerLetters: answerLabels?.[index] || questionGroup.answerLetters,
    }));

    return {
      ...material,
      questionGroups,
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

    const sectionResult = sectionRowsSchema.safeParse(await sectionResponse.json());
    const section = sectionResult.success ? sectionResult.data[0] : null;
    if (!section || !isJassoUrl(section.source_url) || !isJassoUrl(section.source_page_url)) {
      return null;
    }

    return {
      sectionId: section.id,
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
