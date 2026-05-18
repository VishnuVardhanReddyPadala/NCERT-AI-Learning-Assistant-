import { useState, useEffect } from "react";
import axios from "axios";

import {
  BookOpen,
  ChevronDown,
  MessageSquareText,
} from "lucide-react";

export default function QAPage() {

  const [ncertData, setNcertData] =
    useState({});

  const [selectedClass, setSelectedClass] =
    useState("6");

  const [selectedSubject, setSelectedSubject] =
    useState("science");

  const [selectedChapter, setSelectedChapter] =
    useState("");

  const [response, setResponse] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [openIndex, setOpenIndex] =
    useState(null);

  const [count, setCount] =
    useState(5);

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
  // GENERATE Q/A
  // =========================

  const handleGenerate = async () => {

    try {

      setLoading(true);

      const res = await axios.post(
  "http://127.0.0.1:8000/generate-answer",
  {
    question: selectedChapter,
    count,
    class_name: selectedClass,
    subject: selectedSubject,
    chapter: selectedChapter,
  }
);

      setResponse(res.data.response);

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };

  // =========================
  // TOGGLE ANSWER
  // =========================

  const toggleAnswer = (index) => {

    if (openIndex === index) {

      setOpenIndex(null);

    } else {

      setOpenIndex(index);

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
        max-w-7xl
        mx-auto
        px-6
        pt-10
        pb-24
        relative
        z-10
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

            <MessageSquareText size={16} />

            AI Question Answers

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
            Smart Q / A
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
            Generate AI-powered conceptual
            questions and detailed answers
            instantly.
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
                      ncertData[newClass]
                    )[0];

                  setSelectedSubject(
                    firstSubject
                  );

                  setSelectedChapter(
                    ncertData[newClass][firstSubject][0].name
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
                    ncertData[selectedClass][newSubject][0].name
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

            {/* COUNT */}
            <div>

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
                <option value={8}>8</option>
                <option value={10}>10</option>

              </select>

            </div>

          </div>

          {/* BUTTON */}
          <button
            onClick={handleGenerate}
            className="
            mt-6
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
              : "Generate Q / A"}

          </button>

        </section>

        {/* QUESTIONS */}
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
                Generated Questions
              </h2>

              <p className="text-zinc-500 mt-4 text-lg">
                Click questions to reveal answers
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

                  const questionText = lines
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

                  const answerText = lines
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
                      overflow-hidden
                      shadow-sm
                      "
                    >

                      {/* QUESTION */}
                      <button
                        onClick={() =>
                          toggleAnswer(index)
                        }
                        className="
                        w-full
                        flex
                        items-center
                        justify-between
                        gap-6
                        p-6
                        md:p-8
                        text-left
                        "
                      >

                        <div className="flex gap-5">

                          <div
                            className="
                            min-w-[56px]
                            h-14
                            rounded-2xl
                            bg-blue-50
                            flex
                            items-center
                            justify-center
                            "
                          >

                            <BookOpen
                              size={24}
                              className="text-blue-600"
                            />

                          </div>

                          <div>

                            <h2
                              className="
                              text-xl
                              md:text-2xl
                              font-bold
                              leading-relaxed
                              "
                            >
                              {questionText}
                            </h2>

                          </div>

                        </div>

                        <ChevronDown
                          className={`
                          min-w-[24px]
                          transition-all
                          duration-300
                          ${
                            openIndex === index
                              ? "rotate-180"
                              : ""
                          }
                          `}
                        />

                      </button>

                      {/* ANSWER */}
                      <div
                        className={`
                        transition-all
                        duration-500
                        overflow-hidden
                        ${
                          openIndex === index
                            ? "max-h-[500px] opacity-100"
                            : "max-h-0 opacity-0"
                        }
                        `}
                      >

                        <div className="px-6 md:px-8 pb-8">

                          <div className="h-[1px] bg-zinc-200 mb-6" />

                          <p
                            className="
                            text-zinc-600
                            leading-loose
                            text-lg
                            "
                          >
                            {answerText}
                          </p>

                        </div>

                      </div>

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