export const preparedPhysicsPaperKeys = [
  "2021-session-1",
  "2020-session-2",
  "2019-session-1",
  "2018-session-2",
  "2018-session-1",
  "2017-session-2",
  "2017-session-1",
  "2016-session-2",
  "2016-session-1",
  "2015-session-2",
  "2015-session-1",
  "2014-session-2",
  "2014-session-1",
  "2013-session-2",
  "2013-session-1",
  "2012-session-2",
  "2012-session-1",
  "2011-session-2",
  "2011-session-1",
];

export const physicsQuestionOptionCountsByPaper = {
  "2018-session-1": [6, 6, 8, 8, 6, 6, 5, 6, 5, 6, 4, 4, 7, 6, 7, 4, 6, 6, 4],
};

export function hasPreparedPhysicsPaper(year, paperId) {
  return preparedPhysicsPaperKeys.includes(`${year}-${paperId}`);
}
