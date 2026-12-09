import "server-only";

import {
  getBiologyPaperMaterial,
  getBiologyQuestionPagesBaseUrl,
  getChemistryPaperMaterial,
  getChemistryQuestionPagesBaseUrl,
  getGeneralSubjectPaperMaterial,
  getGeneralSubjectQuestionPagesBaseUrl,
  getMathematicsCourseOnePaperMaterial,
  getMathematicsCourseOneQuestionPagesBaseUrl,
  getMathematicsCourseTwoPaperMaterial,
  getMathematicsCourseTwoQuestionPagesBaseUrl,
  getPhysicsPaperMaterial,
  getPhysicsQuestionPagesBaseUrl,
} from "../../lib/supabase/mock-exam-materials";
import { getBiologyQuestionPages, hasPreparedBiologyPaper } from "./data/biology-question-data";
import { hasPreparedChemistryPaper } from "./data/chemistry-question-data";
import { hasPreparedPhysicsPaper } from "./data/physics-question-data";
import {
  biologyExamYears,
  chemistryExamYears,
  courseOneExamYears,
  courseTwoExamYears,
  generalSubjectExamYears,
  physicsExamYears,
} from "./data/mock-exam-year-data";

const nonMathematicsExamYears = {
  physics: physicsExamYears,
  chemistry: chemistryExamYears,
  biology: biologyExamYears,
  "general-subject": generalSubjectExamYears,
};

const subjectLabels = {
  physics: "PHYSICS",
  chemistry: "CHEMISTRY",
  biology: "BIOLOGY",
  "general-subject": "JAPAN AND THE WORLD",
  mathematics: "MATHEMATICS",
};

function getSubjectId(subject) {
  return ["physics", "chemistry", "biology", "general-subject"].includes(subject)
    ? subject
    : "mathematics";
}

function createPaperSection({
  type,
  title,
  description,
  sourcePageUrl,
  imageBaseUrl,
  questionCount,
  pages,
  questions,
  courseLabel,
}) {
  return {
    type,
    title,
    description,
    sourcePageUrl: sourcePageUrl || null,
    imageBaseUrl,
    questionCount,
    pages,
    questions,
    courseLabel,
  };
}

export default async function getPaperViewModel(params, searchParams) {
  const routeParams = await params;
  const searchParameters = await searchParams;
  if (searchParameters.science !== undefined) {
    const scienceSubjects = parseScienceSubjectPair(searchParameters.science);
    if (!scienceSubjects) return null;
    return getSciencePaperViewModel(routeParams, scienceSubjects);
  }

  const { year, paper: paperId } = routeParams;
  const { course, subject } = searchParameters;
  const subjectId = getSubjectId(subject);
  const courseId = course === "course1" ? "course1" : "course2";
  const courseLabel = courseId === "course1" ? "Course 1" : "Course 2";
  const examYears =
    nonMathematicsExamYears[subjectId] ||
    (courseId === "course1" ? courseOneExamYears : courseTwoExamYears);
  const examYear = examYears.find((item) => String(item.year) === year);
  const paper = examYear?.papers.find((item) => item.id === paperId);

  if (!examYear || !paper) return null;

  const sectionCode = paperId.replace("-", "_");
  const hasPhysicsPages = subjectId === "physics" && hasPreparedPhysicsPaper(examYear.year, paperId);
  const hasChemistryPages =
    subjectId === "chemistry" && hasPreparedChemistryPaper(examYear.year, paperId);
  const hasBiologyPages = subjectId === "biology" && hasPreparedBiologyPaper(examYear.year, paperId);
  const isCourseOne = subjectId === "mathematics" && courseId === "course1";
  const isCourseTwo = subjectId === "mathematics" && courseId === "course2";

  const [physicsMaterial, chemistryMaterial, biologyMaterial, generalSubjectMaterial, mathematicsMaterial] =
    await Promise.all([
      hasPhysicsPages
        ? getPhysicsPaperMaterial({ examYear: examYear.year, sectionCode })
        : null,
      hasChemistryPages
        ? getChemistryPaperMaterial({ examYear: examYear.year, sectionCode })
        : null,
      hasBiologyPages
        ? getBiologyPaperMaterial({ examYear: examYear.year, sectionCode })
        : null,
      subjectId === "general-subject"
        ? getGeneralSubjectPaperMaterial({ examYear: examYear.year, sectionCode })
        : null,
      isCourseOne
        ? getMathematicsCourseOnePaperMaterial({ examYear: examYear.year, sectionCode })
        : isCourseTwo
          ? getMathematicsCourseTwoPaperMaterial({ examYear: examYear.year, sectionCode })
          : null,
    ]);

  const paperQuestionCount = Math.floor(examYear.questionCount / examYear.papers.length);
  const biologyQuestionCount = new Set(
    getBiologyQuestionPages(examYear.year, paperId).flatMap(({ questionNumbers }) => questionNumbers),
  ).size;
  const mathematicsQuestionGroups = mathematicsMaterial?.questionGroups || [];
  let section = null;

  if (hasPhysicsPages) {
    section = createPaperSection({
      type: "physics",
      title: `Physics · ${paperQuestionCount} бодлого`,
      description: "Бодлого бүр тусдаа A4 хуудсаар, хариулт нь доороо.",
      sourcePageUrl: physicsMaterial?.sourcePageUrl,
      imageBaseUrl: getPhysicsQuestionPagesBaseUrl(),
      questionCount: paperQuestionCount,
    });
  } else if (hasChemistryPages) {
    section = createPaperSection({
      type: "chemistry",
      title: `Chemistry · ${paperQuestionCount} асуулт`,
      description: "A4 эх хуудсыг тусдаа картаар харуулж, асуултын хариултыг доор бөглөнө.",
      sourcePageUrl: chemistryMaterial?.sourcePageUrl,
      imageBaseUrl: getChemistryQuestionPagesBaseUrl(),
    });
  } else if (hasBiologyPages) {
    section = createPaperSection({
      type: "biology",
      title: `Biology · ${biologyQuestionCount} асуулт`,
      description: "A4 эх хуудсыг тусдаа картаар харуулж, асуултын хариултыг доор бөглөнө.",
      sourcePageUrl: biologyMaterial?.sourcePageUrl,
      imageBaseUrl: getBiologyQuestionPagesBaseUrl(),
    });
  } else if (generalSubjectMaterial?.pages.length) {
    section = createPaperSection({
      type: "general-subject",
      title: `Japan and the World · ${generalSubjectMaterial.questionCount} асуулт`,
      description: "A4 эх хуудсыг тусдаа картаар харуулж, асуултын хариултыг доор бөглөнө.",
      sourcePageUrl: generalSubjectMaterial.sourcePageUrl,
      imageBaseUrl: getGeneralSubjectQuestionPagesBaseUrl(),
      questionCount: generalSubjectMaterial.questionCount,
      pages: generalSubjectMaterial.pages,
    });
  } else if (mathematicsQuestionGroups.length > 0) {
    section = createPaperSection({
      type: "mathematics",
      title: `Mathematics ${courseLabel} · ${mathematicsQuestionGroups.length} бодлого`,
      description: "Бодлого бүрийн эх A4 хуудсыг бүтнээр нь харуулж, хариултыг доор үсгээр нь бөглөнө.",
      sourcePageUrl: mathematicsMaterial.sourcePageUrl,
      imageBaseUrl: isCourseOne
        ? getMathematicsCourseOneQuestionPagesBaseUrl()
        : getMathematicsCourseTwoQuestionPagesBaseUrl(),
      questions: mathematicsQuestionGroups,
      courseLabel,
    });
  }

  return {
    year: examYear.year,
    paperId,
    paperLabel: paper.label,
    subjectId,
    courseCode: subjectId === "mathematics" ? courseId : "standard",
    subjectLabel: subjectLabels[subjectId],
    courseLabel,
    contentWidthClass: section?.type === "mathematics" ? "max-w-[1560px]" : "max-w-230",
    backHref:
      subjectId !== "mathematics"
        ? `/mock-exam?subject=${subjectId}`
        : courseId === "course1"
          ? "/mock-exam?course=course1"
          : "/mock-exam",
    section,
  };
}

function parseScienceSubjectPair(value) {
  if (typeof value !== "string") return null;

  const scienceSubjects = value.split(",");
  const validSubjectIds = new Set(["physics", "chemistry", "biology"]);
  if (
    scienceSubjects.length !== 2 ||
    scienceSubjects[0] === scienceSubjects[1] ||
    scienceSubjects.some((subjectId) => !validSubjectIds.has(subjectId))
  ) {
    return null;
  }

  return scienceSubjects;
}

async function getSciencePaperViewModel(routeParams, scienceSubjects) {
  const subjectModels = await Promise.all(
    scienceSubjects.map((subjectId) =>
      getPaperViewModel(Promise.resolve(routeParams), Promise.resolve({ subject: subjectId })),
    ),
  );
  if (subjectModels.some((model) => !model?.section)) return null;

  const subjectLabels = {
    physics: "Физик",
    chemistry: "Хими",
    biology: "Биологи",
  };
  const firstSubjectModel = subjectModels[0];

  return {
    ...firstSubjectModel,
    subjectId: "science",
    subjectLabel: "SCIENCE",
    courseCode: "standard",
    courseLabel: "",
    contentWidthClass: "max-w-[1560px]",
    backHref: "/mock-exam?subject=science",
    scienceSubjects,
    section: {
      type: "science",
      sections: subjectModels.map((model) => ({
        subjectId: model.subjectId,
        subjectLabel: subjectLabels[model.subjectId],
        section: model.section,
      })),
    },
  };
}
