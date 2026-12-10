import {
  biologyExamYears,
  chemistryExamYears,
  physicsExamYears,
} from "./mock-exam-year-data";
export const scienceSubjects = [
  { id: "physics", label: "Физик" },
  { id: "chemistry", label: "Хими" },
  { id: "biology", label: "Биологи" },
];

// Shared sessions with prepared pages and answer keys for all three science subjects.
const answerKeyPaperKeys = new Set([
  "2011-session-1",
  "2011-session-2",
  "2012-session-1",
  "2012-session-2",
  "2013-session-1",
  "2013-session-2",
  "2014-session-1",
  "2014-session-2",
  "2015-session-1",
  "2015-session-2",
  "2016-session-1",
  "2016-session-2",
  "2017-session-1",
  "2017-session-2",
  "2018-session-1",
  "2018-session-2",
  "2019-session-1",
  "2020-session-2",
  "2021-session-1",
]);

const examYearsBySubject = {
  physics: physicsExamYears,
  chemistry: chemistryExamYears,
  biology: biologyExamYears,
};

export function getScienceExamYears(subjectIds) {
  if (subjectIds.length !== 2) return [];

  return physicsExamYears
    .map(({ year, papers }) => ({
      year,
      papers: papers.filter(({ id: paperId }) => {
        const paperKey = `${year}-${paperId}`;
        const isAvailableForBothSubjects = subjectIds.every((subjectId) => {
          const yearIsListed = examYearsBySubject[subjectId].some(
            (examYear) => examYear.year === year && examYear.papers.some((paper) => paper.id === paperId),
          );
          return yearIsListed;
        });

        return isAvailableForBothSubjects && answerKeyPaperKeys.has(paperKey);
      }),
    }))
    .filter(({ papers }) => papers.length > 0);
}

export function getScienceSubjectExamYears(subjectId) {
  const subjectExamYears = examYearsBySubject[subjectId];
  if (!subjectExamYears) return [];

  return subjectExamYears
    .map(({ year, papers }) => ({
      year,
      papers: papers.filter(({ id: paperId }) =>
        answerKeyPaperKeys.has(`${year}-${paperId}`),
      ),
    }))
    .filter(({ papers }) => papers.length > 0);
}
