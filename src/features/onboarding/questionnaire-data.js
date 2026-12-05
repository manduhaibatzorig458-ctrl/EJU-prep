import { FlaskConical, LibraryBig, Target } from "lucide-react";

export const onboardingQuestions = [
  {
    id: "previousExam",
    title: "Та өмнө нь EJU шалгалт өгч байсан уу?",
    options: ["Тийм", "Үгүй"],
  },
  {
    id: "studyStatus",
    title: "Та одоо ямар түвшинд суралцаж байна вэ?",
    options: ["Ахлах ангийн сурагч", "Их сургуулийн оюутан", "Gap year авсан", "Бусад"],
  },
  {
    id: "ejuTrack",
    title: "Та EJU шалгалтыг ямар чиглэлээр өгөхөөр төлөвлөж байна вэ?",
    options: [
      {
        value: "science",
        title: "Байгалийн ухаан (理系)",
        description:
          "Япон хэл + Математик II + Физик, Хими, Биологиос 2 хичээл. Инженер, анагаах ухаан, эм зүй, хөдөө аж ахуй.",
        Icon: FlaskConical,
      },
      {
        value: "humanities",
        title: "Хүмүүнлэгийн ухаан (文系)",
        description:
          "Япон хэл + Математик I + Нэгдсэн хичээл (Япон ба дэлхий). Эдийн засаг, бизнес, хууль, хүмүүнлэг, нийгмийн ухаан.",
        Icon: LibraryBig,
      },
    ],
  },
  {
    id: "dailyStudyTime",
    title: "Та өдөрт хэр удаан хичээллэх боломжтой вэ?",
    description:
      "Амралтын өдрийн нэмэлт цагийг тооцохгүйгээр нэг өдрийн дундаж цагаа сонгоно уу. Ингэснээр одоогийн хуваарь тань хангалттай эсэхийг тодорхойлно.",
    options: ["30 минут", "1 цаг", "2 цаг", "3 ба түүнээс дээш цаг"],
  },
];

export const initialSubjectAnswers = {
  scienceSubjects: [],
  scienceUndecided: false,
  humanitiesSubject: "",
  mathCourse: "",
  japaneseSelected: false,
};

export const targetScoreQuestion = {
  id: "targetScore",
  title: "Та ямар оноо зорьж байна вэ?",
  description:
    "Онооны шаардлага нь их сургууль, мэргэжлээс хамаарч өөр байдаг. Сонгосон сургуулийнхаа шаардлагыг шалгаж, зорилгодоо тохирсон түвшнээ сонгоорой.",
  options: [
    {
      value: "foundation",
      title: "Суурь оноогоо баталгаажуулах",
      description:
        "Суурь асуултуудаас хангалттай оноо авахад төвлөрнө. Түгээмэл, суурь мэдлэг шалгасан сэдвээ бататгаарай.",
      Icon: Target,
    },
    {
      value: "medium",
      title: "Дундаж оноо зорих",
      description:
        "Суурь асуултаа алдалгүй, дунд түвшний асуултаас оноогоо ахиулна. Түгээмэл сэдвүүдийн мэдлэгээ нөхөж бататгаарай.",
      Icon: Target,
    },
    {
      value: "topUniversities",
      title: "Өндөр оноо, шилдэг их сургууль зорих",
      description:
        "Ахисан болон хүнд асуултад бэлдэж, сэдвүүдээ бүрэн давтаарай. Бүтэн хэмжээний сорил тогтмол өгөөрэй.",
      Icon: Target,
    },
  ],
};

export function getSubjectQuestion(track) {
  if (track === "science") {
    return {
      id: "ejuSubjects",
      title: "Байгалийн ухааны чиглэл: 2 хичээл сонгоно уу",
      description:
        "EJU шалгалтад Физик, Хими, Биологиос хоёр хичээл сонгоно. Сонгохдоо суралцахыг хүссэн их сургуулийнхаа шаардлагыг харгалзаарай.",
    };
  }

  return {
    id: "ejuSubjects",
    title: "Хүмүүнлэгийн ухааны чиглэл: хичээлээ сонгоно уу",
    description:
      "Сонирхож буй их сургуулийнхаа шаардлагад нийцүүлэн хичээлээ сонгоорой. Энэ чиглэлийн олон хөтөлбөрт “Япон ба дэлхий” хичээл шаарддаг.",
  };
}

export function getActiveQuestions(track) {
  const subjectQuestion = track
    ? getSubjectQuestion(track)
    : {
        id: "ejuSubjects",
        title: "EJU шалгалтын хичээлээ сонгоно уу",
        description: "Эхлээд шалгалтын чиглэлээ сонгоод, дараа нь хичээлээ сонгоно уу.",
      };
  const ejuTrackIndex = onboardingQuestions.findIndex((question) => question.id === "ejuTrack");

  return [
    ...onboardingQuestions.slice(0, ejuTrackIndex + 1),
    subjectQuestion,
    {
      id: "examDate",
      title: "EJU шалгалтаа хэзээ өгөхөөр төлөвлөж байна вэ?",
    },
    targetScoreQuestion,
    ...onboardingQuestions.slice(ejuTrackIndex + 1),
  ];
}
