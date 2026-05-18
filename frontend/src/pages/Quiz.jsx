import { useState, useEffect } from "react";
import axios from "axios";

import {
  ClipboardList,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function QuizPage() {

  // =========================
  // STATES
  // =========================

  const [ncertData, setNcertData] =
    useState({});

  const [selectedClass, setSelectedClass] =
    useState("6");

  const [selectedSubject, setSelectedSubject] =
    useState("");

  const [selectedChapter, setSelectedChapter] =
    useState("");

  const [type, setType] =
    useState("mcq");

  const [count, setCount] =
    useState(5);

  const [response, setResponse] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [selectedAnswers, setSelectedAnswers] =
    useState({});

  // =========================
  // FETCH CHAPTERS
  // =========================

  useEffect(() => {

    const fetchChapters = async () => {

      try {

        const res = await axios.get(
          "http://127.0.0.1:8000/chapters"
        );

        setNcertData(res.data);

        const firstClass =
  Object.keys(res.data)[0];

const firstSubject =
  Object.keys(
    res.data[firstClass]
  )[0];

setSelectedClass(firstClass);

setSelectedSubject(firstSubject);

setSelectedChapter(
  res.data[firstClass][firstSubject][0].name
);

      } catch (error) {

        console.log(error);

      }

    };

    fetchChapters();

  }, []);

  useEffect(() => {

  if (
    ncertData[selectedClass] &&
    subjects.length > 0
  ) {

    const firstSubject = subjects[0];

    setSelectedSubject(firstSubject);

    const firstChapter =
      ncertData[selectedClass][firstSubject]?.[0];

    if (firstChapter) {

      setSelectedChapter(
        firstChapter.name
      );

    }

  }

}, [selectedClass, ncertData]);

  // =========================
  // SUBJECTS & CHAPTERS
  // =========================

  const subjects =
  ncertData[selectedClass]
    ? Object.keys(ncertData[selectedClass])
    : [];

const chapters =
  ncertData[selectedClass]?.[selectedSubject] || [];

  // =========================
  // GENERATE QUIZ
  // =========================

  const handleGenerate = async () => {

    try {

      setLoading(true);

      const res = await axios.post(
  "http://127.0.0.1:8000/generate-quiz",
  {
    topic: selectedChapter,
    type,
    count,
    class_name: selectedClass,
    subject: selectedSubject,
    chapter: selectedChapter,
  }
);

      setResponse(res.data.response);

      setSelectedAnswers({});

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  return (

    <main
      className="
      min-h-screen
      bg-[#f6f8fc]
      text-black
      relative
      overflow-hidden
      "
    >

      {/* BACKGROUND */}
      <div
        className="
        absolute
        top-[-120px]
        right-[-120px]
        w-[420px]
        h-[420px]
        bg-blue-100
        blur-[120px]
        rounded-full
        opacity-70
        "
      />

      <div
        className="
        relative
        z-10
        max-w-7xl
        mx-auto
        px-6
        pt-10
        pb-24
        "
      >

        {/* HERO */}
        <section className="text-center mb-20">

          <div
            className="
            inline-flex
            items-center
            gap-2
            bg-blue-50
            text-blue-700
            px-5
            py-2
            rounded-full
            text-sm
            font-semibold
            mb-8
            "
          >

            <ClipboardList size={16} />

            AI Quiz Generator

          </div>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-black
            tracking-tight
            leading-[0.95]
            "
          >
            Smart Quiz
          </h1>

          <p
            className="
            mt-6
            text-zinc-500
            text-lg
            md:text-xl
            max-w-2xl
            mx-auto
            leading-relaxed
            "
          >
            Generate interactive AI-powered MCQ
            and True / False quizzes instantly.
          </p>

        </section>

        {/* CONTROLS */}
        <section
          className="
          bg-white/90
          backdrop-blur-xl
          border
          border-zinc-200
          rounded-[2rem]
          p-6
          md:p-8
          shadow-sm
          mb-20
          "
        >

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-5
            "
          >

            {/* CLASS */}
            <div>

              <label className="text-sm text-zinc-500 mb-2 block">
                Class
              </label>

              <select
                value={selectedClass}
                onChange={(e) => {

                  const newClass =
                    e.target.value;

                  setSelectedClass(newClass);

                  const firstSubject =
                    Object.keys(
                      ncertData[newClass] || {}
                    )[0];

                  setSelectedSubject(
                    firstSubject
                  );

                  setSelectedChapter(
                    ncertData[newClass]?.[
                      firstSubject
                    ]?.[0]?.name || ""
                  );

                }}
                className="
                w-full
                h-14
                px-4
                rounded-2xl
                bg-zinc-50
                border
                border-zinc-200
                outline-none
                "
              >

                {Object.keys(ncertData).map(
                  (cls) => (

                    <option
                      key={cls}
                      value={cls}
                    >
                      Class {cls}
                    </option>

                  )
                )}

              </select>

            </div>

            {/* SUBJECT */}
            <div>

              <label className="text-sm text-zinc-500 mb-2 block">
                Subject
              </label>

              <select
                value={selectedSubject}
                onChange={(e) => {

                  const newSubject =
                    e.target.value;

                  setSelectedSubject(
                    newSubject
                  );

                  setSelectedChapter(
                    ncertData[selectedClass]?.[
                      newSubject
                    ]?.[0]?.name || ""
                  );

                }}
                className="
                w-full
                h-14
                px-4
                rounded-2xl
                bg-zinc-50
                border
                border-zinc-200
                outline-none
                "
              >

                {subjects.map(
                  (subject) => (

                    <option
                      key={subject}
                      value={subject}
                    >
                      {subject}
                    </option>

                  )
                )}

              </select>

            </div>

            {/* CHAPTER */}
            <div>

              <label className="text-sm text-zinc-500 mb-2 block">
                Chapter
              </label>

              <select
                value={selectedChapter}
                onChange={(e) =>
                  setSelectedChapter(
                    e.target.value
                  )
                }
                className="
                w-full
                h-14
                px-4
                rounded-2xl
                bg-zinc-50
                border
                border-zinc-200
                outline-none
                "
              >

                {chapters.map(
                  (chapter) => (

                    <option
                      key={chapter.chapter}
                      value={chapter.name}
                    >
                      Chapter {chapter.chapter} - {chapter.name}
                    </option>

                  )
                )}

              </select>

            </div>

            {/* TYPE */}
            <div>

              <label className="text-sm text-zinc-500 mb-2 block">
                Quiz Type
              </label>

              <select
                value={type}
                onChange={(e) =>
                  setType(e.target.value)
                }
                className="
                w-full
                h-14
                px-4
                rounded-2xl
                bg-zinc-50
                border
                border-zinc-200
                outline-none
                "
              >

                <option value="mcq">
                  MCQ
                </option>

                <option value="tf">
                  True / False
                </option>

              </select>

            </div>

          </div>

          {/* SECOND ROW */}
          <div
            className="
            flex
            flex-col
            md:flex-row
            gap-5
            mt-5
            "
          >

            {/* COUNT */}
            <div className="md:w-[220px]">

              <label className="text-sm text-zinc-500 mb-2 block">
                Questions
              </label>

              <select
                value={count}
                onChange={(e) =>
                  setCount(
                    Number(e.target.value)
                  )
                }
                className="
                w-full
                h-14
                px-4
                rounded-2xl
                bg-zinc-50
                border
                border-zinc-200
                outline-none
                "
              >

                <option value={3}>3</option>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>

              </select>

            </div>

            {/* BUTTON */}
            <div className="flex-1 flex items-end">

              <button
                onClick={handleGenerate}
                className="
                w-full
                h-14
                rounded-2xl
                bg-blue-600
                text-white
                font-semibold
                shadow-lg
                hover:bg-blue-700
                transition-all
                duration-300
                "
              >

                {loading
                  ? "Generating..."
                  : "Generate Quiz"}

              </button>

            </div>

          </div>

        </section>

        {/* QUIZ */}
        {response && (

          <section>

            <div className="text-center mb-14">

              <h2
                className="
                text-4xl
                md:text-5xl
                font-black
                tracking-tight
                "
              >
                Generated Quiz
              </h2>

              <p className="text-zinc-500 mt-4 text-lg">
                Select answers and check instantly
              </p>

            </div>

            <div className="space-y-6">

              {response
                .split("---")
                .filter(
                  (item) =>
                    item.trim() !== ""
                )
                .map((item, index) => {

                  const lines =
                    item.trim().split("\n");

                  const question = lines
                    .find((line) =>
                      line.startsWith(
                        "Question:"
                      )
                    )
                    ?.replace(
                      "Question:",
                      ""
                    )
                    .trim();

                  const optionA = lines
                    .find((line) =>
                      line.startsWith(
                        "OptionA:"
                      )
                    )
                    ?.replace(
                      "OptionA:",
                      ""
                    )
                    .trim();

                  const optionB = lines
                    .find((line) =>
                      line.startsWith(
                        "OptionB:"
                      )
                    )
                    ?.replace(
                      "OptionB:",
                      ""
                    )
                    .trim();

                  const optionC = lines
                    .find((line) =>
                      line.startsWith(
                        "OptionC:"
                      )
                    )
                    ?.replace(
                      "OptionC:",
                      ""
                    )
                    .trim();

                  const optionD = lines
                    .find((line) =>
                      line.startsWith(
                        "OptionD:"
                      )
                    )
                    ?.replace(
                      "OptionD:",
                      ""
                    )
                    .trim();

                  const correctAnswer = lines
                    .find((line) =>
                      line.startsWith(
                        "Answer:"
                      )
                    )
                    ?.replace(
                      "Answer:",
                      ""
                    )
                    .trim();

                  return (

                    <div
                      key={index}
                      className="
                      bg-white
                      border
                      border-zinc-200
                      rounded-[2rem]
                      p-6
                      md:p-8
                      shadow-sm
                      "
                    >

                      <div className="mb-8">

                        <p className="text-sm text-zinc-400 mb-3">
                          Question {index + 1}
                        </p>

                        <h2
                          className="
                          text-2xl
                          md:text-3xl
                          font-bold
                          leading-relaxed
                          "
                        >
                          {question}
                        </h2>

                      </div>

                      {/* MCQ */}
                      {type === "mcq" && (

                        <div
                          className="
                          grid
                          grid-cols-1
                          md:grid-cols-2
                          gap-4
                          "
                        >

                          {[
                            {
                              key: "OptionA",
                              text: optionA,
                              label: "A",
                            },
                            {
                              key: "OptionB",
                              text: optionB,
                              label: "B",
                            },
                            {
                              key: "OptionC",
                              text: optionC,
                              label: "C",
                            },
                            {
                              key: "OptionD",
                              text: optionD,
                              label: "D",
                            },
                          ].map((option) => {

                            const isSelected =
                              selectedAnswers[index] ===
                              option.key;

                            const isCorrect =
                              correctAnswer ===
                              option.key;

                            return (

                              <button
                                key={option.key}
                                onClick={() =>
                                  setSelectedAnswers({
                                    ...selectedAnswers,
                                    [index]:
                                      option.key,
                                  })
                                }
                                className={`
                                p-5
                                rounded-2xl
                                border
                                text-left
                                transition-all
                                duration-300
                                ${
                                  isSelected &&
                                  isCorrect
                                    ? "bg-green-500 text-white border-green-500"
                                    : isSelected &&
                                      !isCorrect
                                    ? "bg-red-500 text-white border-red-500"
                                    : "bg-zinc-50 border-zinc-200 hover:border-blue-500"
                                }
                                `}
                              >

                                <div className="flex items-center justify-between">

                                  <span className="font-semibold">
                                    {option.label}. {option.text}
                                  </span>

                                  {isSelected &&
                                    isCorrect && (
                                      <CheckCircle2 size={20} />
                                    )}

                                  {isSelected &&
                                    !isCorrect && (
                                      <XCircle size={20} />
                                    )}

                                </div>

                              </button>

                            );

                          })}

                        </div>

                      )}

                      {/* TRUE FALSE */}
                      {type === "tf" && (

                        <div className="grid grid-cols-2 gap-4">

                          {["True", "False"].map(
                            (value) => {

                              const isSelected =
                                selectedAnswers[index] ===
                                value;

                              const isCorrect =
                                correctAnswer ===
                                value;

                              return (

                                <button
                                  key={value}
                                  onClick={() =>
                                    setSelectedAnswers({
                                      ...selectedAnswers,
                                      [index]:
                                        value,
                                    })
                                  }
                                  className={`
                                  h-14
                                  rounded-2xl
                                  font-semibold
                                  transition-all
                                  duration-300
                                  border
                                  ${
                                    isSelected &&
                                    isCorrect
                                      ? "bg-green-500 text-white border-green-500"
                                      : isSelected &&
                                        !isCorrect
                                      ? "bg-red-500 text-white border-red-500"
                                      : "bg-zinc-50 border-zinc-200 hover:border-blue-500"
                                  }
                                  `}
                                >

                                  {value}

                                </button>

                              );

                            }
                          )}

                        </div>

                      )}

                    </div>

                  );

                })}

            </div>

          </section>

        )}

      </div>

    </main>

  );

}