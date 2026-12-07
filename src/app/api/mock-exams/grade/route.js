import { auth } from "@clerk/nextjs/server";
import { gradeMockExamSubmission } from "../../../../lib/supabase/mock-exam-grading";
import { mockExamGradeRequestSchema } from "../../../../lib/validations/mock-exam-grading";

const privateResponseHeaders = { "Cache-Control": "no-store" };

export async function POST(request) {
  const { userId } = await auth();
  if (!userId) {
    return Response.json(
      { error: "Оноогоо шалгахын тулд нэвтэрнэ үү." },
      { status: 401, headers: privateResponseHeaders },
    );
  }

  let requestBody;
  try {
    requestBody = await request.json();
  } catch {
    return Response.json(
      { error: "Илгээсэн хариултыг уншиж чадсангүй." },
      { status: 400, headers: privateResponseHeaders },
    );
  }

  const validation = mockExamGradeRequestSchema.safeParse(requestBody);
  if (!validation.success) {
    return Response.json(
      { error: "Шалгалтын мэдээлэл эсвэл хариултын хэлбэр буруу байна." },
      { status: 400, headers: privateResponseHeaders },
    );
  }

  try {
    const result = await gradeMockExamSubmission(validation.data);
    if (result.status === "configuration-missing") {
      return Response.json(
        { error: "Оноо шалгах үйлчилгээ түр боломжгүй байна." },
        { status: 503, headers: privateResponseHeaders },
      );
    }
    if (result.status === "answer-key-missing") {
      return Response.json(
        { error: "Энэ шалгалтын зөв хариултын түлхүүр Supabase-д бүртгэгдээгүй байна." },
        { status: 404, headers: privateResponseHeaders },
      );
    }
    if (result.status === "invalid-answer-key" || result.status === "invalid-data") {
      return Response.json(
        { error: "Энэ шалгалтын хариултын түлхүүрийг шалгах шаардлагатай байна." },
        { status: 409, headers: privateResponseHeaders },
      );
    }
    if (result.status === "invalid-answers") {
      return Response.json(
        { error: "Бөглөсөн хариулт энэ шалгалтын асуулттай таарахгүй байна." },
        { status: 400, headers: privateResponseHeaders },
      );
    }

    return Response.json(
      {
        correctCount: result.correctCount,
        totalCount: result.totalCount,
        percentage: result.percentage,
        answers: result.answers,
      },
      { headers: privateResponseHeaders },
    );
  } catch {
    return Response.json(
      { error: "Оноог одоогоор бодож чадсангүй. Холболтоо шалгаад дахин оролдоно уу." },
      { status: 502, headers: privateResponseHeaders },
    );
  }
}
