const mathematicsCourseOnePapers = {
  "2011-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "M"], ["N", "U"], ["A", "M"], ["N", "Z"], ["A", "N"], ["A", "R"]],
  },
  "2011-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "M"], ["N", "X"], ["A", "K"], ["L", "Y"], ["A", "M"], ["A", "Y"]],
  },
  "2012-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "J"], ["K", "T"], ["A", "L"], ["M", "T"], ["A", "J"], ["A", "J"]],
  },
  "2012-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "M"], ["N", "X"], ["A", "I"], ["J", "U"], ["A", "Q"], ["A", "L"]],
  },
  "2013-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "M"], ["N", "W"], ["A", "J"], ["K", "U"], ["A", "G"], ["A", "R"]],
  },
  "2013-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "G"], ["H", "R"], ["A", "I"], ["J", "T"], ["A", "K"], ["A", "R"]],
  },
  "2014-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "K"], ["L", "U"], ["A", "M"], ["N", "Z"], ["A", "J"], ["A", "R"]],
  },
  "2014-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "K"], ["L", "S"], ["A", "O"], ["P", "V"], ["A", "D"], ["A", "V"]],
  },
  "2015-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "I"], ["J", "U"], ["A", "M"], ["N", "Z"], ["A", "L"], ["A", "O"]],
  },
  "2015-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "I"], ["J", "V"], ["A", "M"], ["N", "Y"], ["A", "M"], ["A", "S"]],
  },
  "2016-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "J"], ["K", "W"], ["A", "L"], ["M", "Y"], ["A", "H"], ["A", "Z"]],
  },
  "2016-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "J"], ["K", "S"], ["A", "L"], ["M", "W"], ["A", "J"], ["A", "P"]],
  },
  "2017-session-1": {
    pageGroups: [[4], [6], [8], [10], [12, 13], [14, 15]],
    answerRanges: [["A", "M"], ["N", "Z"], ["A", "L"], ["M", "X"], ["A", "R"], ["A", "F"]],
  },
  "2017-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "M"], ["N", "Z"], ["A", "L"], ["M", "U"], ["A", "N"], ["A", "Z"]],
  },
  "2018-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "M"], ["N", "Y"], ["A", "L"], ["M", "X"], ["A", "T"], ["A", "T"]],
  },
  "2018-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14, 15]],
    answerRanges: [["A", "M"], ["N", "Y"], ["A", "M"], ["N", "W"], ["A", "K"], ["A", "Z"]],
  },
  "2019-session-1": {
    pageGroups: [[4], [6, 7], [8], [10], [12], [14]],
    answerRanges: [["A", "K"], ["L", "Y"], ["A", "J"], ["K", "V"], ["A", "S"], ["A", "W"]],
  },
  "2020-session-2": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "O"], ["P", "Y"], ["A", "L"], ["M", "W"], ["A", "Y"], ["A", "Y"]],
  },
  "2021-session-1": {
    pageGroups: [[4], [6], [8], [10], [12], [14]],
    answerRanges: [["A", "K"], ["L", "Z"], ["A", "M"], ["N", "Z"], ["A", "Y"], ["A", "T"]],
  },
};

const answerLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function getLettersBetween(firstLetter, lastLetter) {
  const firstIndex = answerLetters.indexOf(firstLetter);
  const lastIndex = answerLetters.indexOf(lastLetter);

  if (firstIndex < 0 || lastIndex < firstIndex) return [];
  return answerLetters.slice(firstIndex, lastIndex + 1).split("");
}

export const preparedMathematicsCourseOnePaperKeys = Object.keys(mathematicsCourseOnePapers);

export function hasPreparedMathematicsCourseOnePaper(year, paperId) {
  return preparedMathematicsCourseOnePaperKeys.includes(`${year}-${paperId}`);
}

export function getMathematicsCourseOneQuestionPages(year, paperId) {
  const paper = mathematicsCourseOnePapers[`${year}-${paperId}`];
  if (!paper) return [];

  return paper.pageGroups.map((pdfPageNumbers, index) => ({
    questionNumber: index + 1,
    pdfPageNumbers,
    answerLetters: getLettersBetween(...paper.answerRanges[index]),
  }));
}
