import "server-only";

import { z } from "zod";
import { getSupabaseServerConfig } from "./server";

const answerKeyRowsSchema = z.array(z.object({ answer_key: z.unknown() })).length(1);
const answerKeySchema = z.object({
  version: z.literal(1),
  course: z.enum(["course1", "course2"]),
  groups: z
    .array(
      z.object({
        answers: z
          .record(z.string().regex(/^[A-Z]+$/), z.string())
          .refine((answers) => Object.keys(answers).length > 0),
      }),
    )
    .length(6),
});
const answerLabelRequestSchema = z.object({
  sectionId: z.string().uuid(),
  courseCode: z.enum(["course1", "course2"]),
});

export async function getMathematicsAnswerLabels(request) {
  const requestResult = answerLabelRequestSchema.safeParse(request);
  const config = getSupabaseServerConfig();
  if (!requestResult.success || !config) return null;

  const answerKeysUrl = new URL("/rest/v1/mock_exam_answer_keys", config.supabaseUrl);
  answerKeysUrl.searchParams.set("select", "answer_key");
  answerKeysUrl.searchParams.set("section_id", `eq.${requestResult.data.sectionId}`);
  answerKeysUrl.searchParams.set("limit", "1");

  try {
    const response = await fetch(answerKeysUrl, {
      headers: { apikey: config.secretKey, Accept: "application/json" },
      cache: "no-store",
    });
    if (!response.ok) return null;

    const rowsResult = answerKeyRowsSchema.safeParse(await response.json());
    if (!rowsResult.success) return null;

    const answerKeyResult = answerKeySchema.safeParse(rowsResult.data[0].answer_key);
    if (!answerKeyResult.success || answerKeyResult.data.course !== requestResult.data.courseCode) {
      return null;
    }

    return answerKeyResult.data.groups.map(({ answers }) =>
      [...new Set(Object.keys(answers).flatMap((answerLabel) => [...answerLabel]))].sort(),
    );
  } catch {
    return null;
  }
}
