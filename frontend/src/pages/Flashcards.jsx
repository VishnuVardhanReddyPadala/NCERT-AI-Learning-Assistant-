import { useState, useEffect } from "react";
import axios from "axios";

import {
  Brain,
  Layers3,
  BookOpen,
} from "lucide-react";

export default function FlashcardsPage() {

  // =========================
  // STATES
  // =========================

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

  const [count, setCount] =
    useState(6);

  const [flippedCards, setFlippedCards] =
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

        // const firstSubject =
        //   Object.keys(res.data["8"])[0];

        // setSelectedSubject(firstSubject);

        // setSelectedChapter(
        //   res.data["8"][firstSubject][0].name
        // );

      } catch (error) {

        console.log(error);

      }

    };

    fetchChapters();

  }, []);

//   useEffect(() => {

//   if (
//     ncertData[selectedClass] &&
//     subjects.length > 0
//   ) {

//     const firstSubject = subjects[0];

//     setSelectedSubject(firstSubject);

//     const firstChapter =
//       ncertData[selectedClass][firstSubject]?.[0];

//     if (firstChapter) {

//       setSelectedChapter(
//         firstChapter.name
//       );

//     }

//   }

// }, [ncertData]);

  // =========================
  // SUBJECTS & CHAPTERS
  // =========================

  const subjects =
  ncertData[selectedClass]
    ? Object.keys(ncertData[selectedClass])
    : [];

const chapters =
  ncertData[selectedClass]?.[selectedSubject] || [];

  useEffect(() => {

  if (
    ncertData[selectedClass]
  ) {

    const availableSubjects =
      Object.keys(
        ncertData[selectedClass]
      );

    if (
      availableSubjects.length > 0
    ) {

      const firstSubject =
        availableSubjects[0];

      setSelectedSubject(
        firstSubject
      );

      const firstChapter =
        ncertData[selectedClass][firstSubject]?.[0];

      if (firstChapter) {

        setSelectedChapter(
          firstChapter.name
        );

      }

    }

  }

}, [selectedClass, ncertData]);

  // =========================
  // FLIP CARD
  // =========================

  const toggleFlip = (index) => {

    setFlippedCards((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));

  };

  // =========================
  // GENERATE FLASHCARDS
  // =========================

  const handleGenerate = async () => {

    try {

      setLoading(true);

      const res = await axios.post(
  "http://127.0.0.1:8000/generate",
  {
    topic: selectedChapter,
    count,
    class_name: selectedClass,
    subject: selectedSubject,
    chapter: selectedChapter,
  }
);
     console.log(res.data);
      setResponse(res.data.response);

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

            <Brain size={16} />

            Flashcard Generator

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
            Smart Flashcards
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
            Generate AI-powered NCERT flashcards
            for faster learning and revision.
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

                {chapters.map((chapter) => (

                  <option
                    key={chapter.chapter}
                    value={chapter.name}
                  >
                   {chapter.name}
                  </option>

                ))}

              </select>

            </div>

            {/* COUNT */}
            <div>

              <label className="text-sm text-zinc-500 mb-2 block">
                Cards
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

                <option value={4}>4</option>
                <option value={6}>6</option>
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
              : "Generate Flashcards"}

          </button>

        </section>

        {/* FLASHCARDS */}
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
        Generated Flashcards
      </h2>

      <p className="text-zinc-500 mt-4 text-lg">
        Click cards to reveal answers
      </p>

    </div>

    <div
      className="
      grid
      grid-cols-1
      md:grid-cols-2
      gap-8
      "
    >

      {response
        .split("---")
        .map((card) => card.trim())
        .filter(
          (card) => card !== ""
        )
        .map((card, index) => {

          const questionMatch =
            card.match(/Question:(.*)/);

          const answerMatch =
            card.match(/Answer:(.*)/);

          const question =
            questionMatch?.[1]?.trim();

          const answer =
            answerMatch?.[1]?.trim();

          return (

            <div
              key={index}
              onClick={() =>
                toggleFlip(index)
              }
              className="
              relative
              h-[320px]
              cursor-pointer
              perspective
              "
            >

              <div
                className={`
                absolute
                inset-0
                preserve-3d
                transition-all
                duration-700
                ${
                  flippedCards[index]
                    ? "rotate-y-180"
                    : ""
                }
                `}
              >

                {/* FRONT */}
                <div
                  className="
                  absolute
                  inset-0
                  backface-hidden
                  bg-white
                  border
                  border-zinc-200
                  rounded-[2rem]
                  p-8
                  shadow-sm
                  flex
                  flex-col
                  justify-between
                  "
                >

                  <div>

                    <div
                      className="
                      w-12
                      h-12
                      rounded-2xl
                      bg-blue-50
                      flex
                      items-center
                      justify-center
                      mb-6
                      "
                    >

                      <BookOpen
                        size={22}
                        className="text-blue-600"
                      />

                    </div>

                    <h2
                      className="
                      text-2xl
                      font-bold
                      leading-relaxed
                      "
                    >
                      {question}
                    </h2>

                  </div>

                  <p className="text-zinc-400">
                    Tap to reveal answer
                  </p>

                </div>

                {/* BACK */}
                <div
                  className="
                  absolute
                  inset-0
                  rotate-y-180
                  backface-hidden
                  bg-blue-600
                  text-white
                  rounded-[2rem]
                  p-8
                  shadow-xl
                  flex
                  flex-col
                  justify-between
                  "
                >

                  <div>

                    <div
                      className="
                      w-12
                      h-12
                      rounded-2xl
                      bg-white/20
                      flex
                      items-center
                      justify-center
                      mb-6
                      "
                    >

                      <Layers3 size={22} />

                    </div>

                    <p
                      className="
                      text-xl
                      leading-relaxed
                      "
                    >
                      {answer}
                    </p>

                  </div>

                  <p className="text-blue-100">
                    Tap to flip back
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