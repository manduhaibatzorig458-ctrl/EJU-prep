const biologyPaperPages = {
  "2011-session-1": { firstPdfPage: 37, questionGroups: [[1], [2], [3], [4, 5], [6], [7], [8, 9], [10], [11], [12], [12], [13], [13], [14], [15], [16]] },
  "2011-session-2": { firstPdfPage: 35, questionGroups: [[1], [2], [3, 4], [5], [6], [7, 8], [9], [10], [11, 12], [13], [13], [14, 15], [15]] },
  "2012-session-1": { firstPdfPage: 37, questionGroups: [[1], [2], [3, 4], [5], [6], [7], [8, 9], [10], [11], [12], [12], [13], [14], [15]] },
  "2012-session-2": { firstPdfPage: 33, questionGroups: [[1], [2], [3], [4], [5], [6], [6], [7], [8], [9], [10], [11], [12, 13], [14], [15]] },
  "2013-session-1": { firstPdfPage: 35, questionGroups: [[1], [2], [2], [3], [3], [4], [5], [6], [7], [8], [8], [9], [10], [11], [12], [13], [14], [15], [15]] },
  "2013-session-2": { firstPdfPage: 35, questionGroups: [[1], [2], [3], [4], [4], [5], [6], [7], [8], [9, 10], [11], [12], [13], [14], [15], [16], [16]] },
  "2014-session-1": { firstPdfPage: 37, questionGroups: [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10], [10], [11], [12], [13], [14], [15], [16], [17]] },
  "2014-session-2": { firstPdfPage: 39, questionGroups: [[1], [2, 3], [4], [5], [6], [7], [8], [9], [10], [11], [12], [13], [14, 15], [16]] },
  "2015-session-1": { firstPdfPage: 39, questionGroups: [[1], [2], [3], [4, 5], [6], [7, 8], [9], [10], [10], [11, 12], [13], [14, 15], [16]] },
  "2015-session-2": { firstPdfPage: 39, questionGroups: [[1], [2], [3], [4], [5], [6, 7], [8, 9], [10], [11], [12], [13], [14], [15], [16]] },
  "2016-session-1": { firstPdfPage: 39, questionGroups: [[1], [2], [3], [4, 5], [6], [7], [8], [9], [10, 11], [12, 13], [14], [15], [16], [17]] },
  "2016-session-2": { firstPdfPage: 39, questionGroups: [[1], [2, 3], [4, 5], [6], [7], [8, 9], [10], [11], [12], [13], [13], [14], [15, 16], [17]] },
  "2017-session-1": { firstPdfPage: 41, questionGroups: [[1], [2], [3], [4], [5], [6], [7], [8], [9, 10], [11], [12, 13], [14, 15], [16, 17], [18]] },
  "2017-session-2": { firstPdfPage: 39, questionGroups: [[1], [2], [3], [4], [5], [6], [7, 8], [9, 10], [11, 12], [13], [14], [15], [16], [17, 18]] },
  "2018-session-1": { firstPdfPage: 43, questionGroups: [[1], [2], [3, 4], [5], [6, 7], [8], [8], [9], [10], [11], [12], [13], [13], [14], [15], [16], [16]] },
  "2018-session-2": { firstPdfPage: 43, questionGroups: [[1], [2, 3], [4], [5], [6], [7], [8], [9], [10], [11], [11], [12], [13], [14], [15], [16]] },
  "2019-session-1": { firstPdfPage: 41, questionGroups: [[1], [2], [3], [4], [5], [6], [7], [8], [9], [10], [11], [12], [13], [14], [15], [16], [17], [18]] },
  "2020-session-2": { firstPdfPage: 41, questionGroups: [[1], [2], [3], [4, 5], [6], [7], [8], [9], [10], [11], [12, 13], [14], [15], [16, 17], [18]] },
  "2021-session-1": { firstPdfPage: 41, questionGroups: [[1], [2], [3, 4], [5, 6], [7], [8], [9], [10], [11], [12], [13], [14], [15], [16], [17]] },
};

export const preparedBiologyPaperKeys = Object.keys(biologyPaperPages);

export function hasPreparedBiologyPaper(year, paperId) {
  return preparedBiologyPaperKeys.includes(`${year}-${paperId}`);
}

export function getBiologyQuestionPages(year, paperId) {
  const paperPages = biologyPaperPages[`${year}-${paperId}`];
  if (!paperPages) return [];

  return paperPages.questionGroups.map((questionNumbers, index) => ({
    pdfPageNumber: paperPages.firstPdfPage + index,
    questionNumbers,
  }));
}
