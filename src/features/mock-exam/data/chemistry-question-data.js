const chemistryPaperPages = {
  "2011-session-1": { firstPdfPage: 23, questionGroups: [[1], [2, 3], [4, 5], [6], [7], [8], [9, 10, 11], [12, 13], [14], [15], [16, 17, 18], [19], [20]] },
  "2011-session-2": { firstPdfPage: 24, questionGroups: [[1, 2], [3, 4, 5, 6], [7, 8], [9], [10, 11], [12, 13], [14], [15], [16, 17], [18, 19, 20]] },
  "2012-session-1": { firstPdfPage: 25, questionGroups: [[1], [2, 3], [4, 5, 6], [7, 8], [9], [10, 11], [12, 13], [14], [15], [16, 17], [18, 19], [20]] },
  "2012-session-2": { firstPdfPage: 23, questionGroups: [[1], [2, 3, 4], [5, 6], [7, 8, 9], [10, 11], [12, 13], [14, 15, 16], [17, 18, 19, 20]] },
  "2013-session-1": { firstPdfPage: 25, questionGroups: [[1], [2, 3, 4], [5, 6], [7], [8, 9, 10], [11, 12], [13, 14], [15], [16, 17, 18], [19, 20]] },
  "2013-session-2": { firstPdfPage: 23, questionGroups: [[1], [2, 3], [4, 5, 6], [7], [8, 9], [10, 11, 12], [13, 14], [15, 16, 17], [18, 19], [20]] },
  "2014-session-1": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4, 5], [6, 7], [8, 9, 10], [11, 12], [13, 14], [15, 16], [17, 18], [19], [20]] },
  "2014-session-2": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5], [6], [7, 8], [9], [10], [11, 12], [13, 14, 15], [16, 17], [18, 19], [20]] },
  "2015-session-1": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5], [6], [7, 8], [9, 10], [11, 12], [13, 14], [15, 16], [17, 18], [19, 20]] },
  "2015-session-2": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5], [6], [7, 8], [9, 10], [11, 12], [13, 14], [15, 16], [17, 18], [19], [20]] },
  "2016-session-1": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5], [6], [7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 17], [18, 19, 20]] },
  "2016-session-2": { firstPdfPage: 26, questionGroups: [[1, 2, 3], [4, 5], [6, 7, 8], [9], [10, 11], [12, 13], [14, 15], [16], [17, 18], [19], [20]] },
  "2017-session-1": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5, 6], [7, 8], [9], [10], [11], [12, 13], [14], [15, 16], [17], [18], [19], [20]] },
  "2017-session-2": { firstPdfPage: 26, questionGroups: [[1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12], [13], [14, 15], [16, 17], [18, 19], [20]] },
  "2018-session-1": { firstPdfPage: 26, questionGroups: [[1], [2, 3], [4, 5], [6, 7], [8], [9], [10], [11, 12], [13], [14], [15], [16], [17], [18], [19, 20]] },
  "2018-session-2": { firstPdfPage: 26, questionGroups: [[1], [2, 3], [4, 5], [6], [7], [8], [9], [10], [11], [12, 13], [14], [15], [16], [17, 18], [19], [20]] },
  "2019-session-1": { firstPdfPage: 26, questionGroups: [[1], [2, 3], [4, 5], [6, 7], [8, 9], [10], [11, 12], [13], [14], [15], [16, 17], [18], [19], [20]] },
  "2020-session-2": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5], [6], [7], [8], [9, 10], [11, 12], [13, 14], [15, 16], [17], [18], [19], [20]] },
  "2021-session-1": { firstPdfPage: 26, questionGroups: [[1, 2], [3, 4], [5], [6], [7], [8], [9], [10, 11], [12, 13], [14, 15], [16], [17], [18], [19, 20]] },
};

export const preparedChemistryPaperKeys = Object.keys(chemistryPaperPages);

export function hasPreparedChemistryPaper(year, paperId) {
  return preparedChemistryPaperKeys.includes(`${year}-${paperId}`);
}

export function getChemistryQuestionPages(year, paperId) {
  const paperPages = chemistryPaperPages[`${year}-${paperId}`];
  if (!paperPages) return [];

  return paperPages.questionGroups.map((questionNumbers, index) => ({
    pdfPageNumber: paperPages.firstPdfPage + index,
    questionNumbers,
  }));
}
