import { useState, useRef, useEffect } from "react";
import axios from "axios";


import {
  Sparkles,
  SendHorizonal,
  Bot,
  User,
} from "lucide-react";

export default function AskAIPage() {

  // =========================
  // NCERT DATA
  // =========================

  const [ncertData, setNcertData] =
    useState({});

  const [selectedClass, setSelectedClass] =
    useState("6");

  const [selectedSubject, setSelectedSubject] =
  useState("");

 const [selectedChapter, setSelectedChapter] =
  useState("");

  // =========================
  // CHAT STATES
  // =========================

  const [message, setMessage] =
    useState("");

  const [messages, setMessages] =
    useState([
      {
        role: "ai",
        content:
          "Hello! I’m your AI learning assistant. Ask me anything about NCERT concepts and chapters.",
      },
    ]);

  const [loading, setLoading] =
    useState(false);

  const bottomRef = useRef(null);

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
  // AUTO SCROLL
  // =========================

  useEffect(() => {

    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });

  }, [messages]);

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
  // SEND MESSAGE
  // =========================

  const sendMessage = async () => {

    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      content: message,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    const currentMessage = message;

    setMessage("");

    try {

      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/ask",
        {
          question: currentMessage,
          class_name: selectedClass,
          subject: selectedSubject,
          chapter: selectedChapter,
        }
      );

      const aiMessage = {
        role: "ai",
        content: res.data.answer,
        citations: res.data.citations,
      };

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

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
      flex
      flex-col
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
        flex
        flex-col
        h-screen
        "
      >

        {/* HEADER */}
        <section
          className="
          text-center
          px-6
          pt-10
          pb-8
          "
        >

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

            <Sparkles size={16} />

            AI Learning Assistant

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
            Ask AI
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
            Get instant explanations, answers
            and educational guidance powered
            by AI.
          </p>

           <div
    className="
    mt-10
    max-w-5xl
    mx-auto
    grid
    grid-cols-1
    md:grid-cols-3
    gap-4
    "
  >

    {/* CLASS */}
    <select
      value={selectedClass}
      onChange={(e) => {

        const newClass = e.target.value;

        setSelectedClass(newClass);

        const firstSubject =
  Object.keys(
    ncertData[newClass] || {}
  )[0];

setSelectedSubject(firstSubject);

setSelectedChapter(
    ncertData[newClass]?.[
      firstSubject
    ]?.[0]?.name || ""
  );

}}
      className="
      h-14
      px-4
      rounded-2xl
      bg-white
      border
      border-zinc-200
      outline-none
      "
    >

      {Object.keys(ncertData).map((cls) => (

        <option
          key={cls}
          value={cls}
        >
          Class {cls}
        </option>

      ))}

    </select>

    {/* SUBJECT */}
    <select
      value={selectedSubject}
      onChange={(e) => {

        const newSubject = e.target.value;

        setSelectedSubject(newSubject);

        setSelectedChapter(
    ncertData[selectedClass]?.[
      newSubject
    ]?.[0]?.name || ""
  );

}}
      className="
      h-14
      px-4
      rounded-2xl
      bg-white
      border
      border-zinc-200
      outline-none
      "
    >

      {subjects.map((subject) => (

        <option
          key={subject}
          value={subject}
        >
          {subject}
        </option>

      ))}

    </select>

    {/* CHAPTER */}
    <select
      value={selectedChapter}
      onChange={(e) =>
        setSelectedChapter(
          e.target.value
        )
      }
      className="
      h-14
      px-4
      rounded-2xl
      bg-white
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
          Chapter {chapter.chapter} - {chapter.name}
        </option>

      ))}

    </select>

  </div>


        </section>

        

        {/* CHAT AREA */}
        <div
          className="
          flex-1
          overflow-y-auto
          px-6
          pb-36
          "
        >

          <div
            className="
            max-w-4xl
            mx-auto
            space-y-6
            "
          >

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                <div
                  className={`
                  flex
                  gap-4
                  max-w-3xl
                  ${
                    msg.role === "user"
                      ? "flex-row-reverse"
                      : ""
                  }
                  `}
                >

                  {/* ICON */}
                  <div
                    className={`
                    min-w-[48px]
                    h-12
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    ${
                      msg.role === "user"
                        ? "bg-black text-white"
                        : "bg-blue-50 text-blue-600"
                    }
                    `}
                  >

                    {msg.role === "user" ? (
                      <User size={20} />
                    ) : (
                      <Bot size={20} />
                    )}

                  </div>

                  {/* MESSAGE */}
                  <div
                    className={`
                    px-6
                    py-5
                    rounded-[2rem]
                    leading-relaxed
                    shadow-sm
                    border
                    ${
                      msg.role === "user"
                        ? "bg-black text-white border-black rounded-br-md"
                        : "bg-white border-zinc-200 rounded-bl-md"
                    }
                    `}
                  >

                    <p
                      className="
                      text-[16px]
                      md:text-[17px]
                      whitespace-pre-wrap
                      "
                    >
                      {msg.content}
                    </p>

                    {msg.citations && (

                      <div className="mt-4 space-y-2">

                        {msg.citations.map(
                          (cite, i) => (

                            <div
                              key={i}
                              className="
                              bg-zinc-100
                              rounded-xl
                              p-3
                              text-sm
                              text-zinc-700
                              "
                            >

                              <p>
                                Chapter: {cite.chapter}
                              </p>

                              <p>
                                Page: {cite.page}
                              </p>

                              <p>
                                PDF: {cite.pdf}
                              </p>

                            </div>

                          )
                        )}

                      </div>

                    )}

                  </div>

                </div>

              </div>

            ))}

            {/* LOADING */}
            {loading && (

              <div className="flex justify-start">

                <div className="flex gap-4">

                  <div
                    className="
                    w-12
                    h-12
                    rounded-2xl
                    bg-blue-50
                    flex
                    items-center
                    justify-center
                    "
                  >

                    <Bot
                      size={20}
                      className="text-blue-600"
                    />

                  </div>

                  <div
                    className="
                    bg-white
                    border
                    border-zinc-200
                    rounded-[2rem]
                    rounded-bl-md
                    px-6
                    py-5
                    shadow-sm
                    "
                  >

                    <div className="flex gap-2">

                      <div className="w-2.5 h-2.5 bg-zinc-400 rounded-full animate-bounce" />

                      <div className="w-2.5 h-2.5 bg-zinc-400 rounded-full animate-bounce delay-100" />

                      <div className="w-2.5 h-2.5 bg-zinc-400 rounded-full animate-bounce delay-200" />

                    </div>

                  </div>

                </div>

              </div>

            )}

            <div ref={bottomRef} />

          </div>

        </div>

        {/* INPUT */}
        <div
          className="
          fixed
          bottom-0
          left-0
          w-full
          bg-[#f6f8fc]/90
          backdrop-blur-xl
          border-t
          border-zinc-200
          px-6
          py-5
          "
        >

          <div className="max-w-4xl mx-auto">

            <div
              className="
              bg-white
              border
              border-zinc-200
              rounded-[2rem]
              p-3
              flex
              items-center
              gap-3
              shadow-sm
              "
            >

              <input
                type="text"
                placeholder="Ask anything..."
                value={message}
                onChange={(e) =>
                  setMessage(e.target.value)
                }
                onKeyDown={(e) => {

                  if (e.key === "Enter") {

                    sendMessage();

                  }

                }}
                className="
                flex-1
                bg-transparent
                outline-none
                px-3
                text-[16px]
                placeholder:text-zinc-400
                "
              />

              <button
                onClick={sendMessage}
                className="
                h-12
                px-5
                rounded-2xl
                bg-blue-600
                text-white
                font-semibold
                hover:bg-blue-700
                transition-all
                duration-300
                flex
                items-center
                gap-2
                "
              >

                <SendHorizonal size={18} />

                Send

              </button>

            </div>

          </div>

        </div>

      </div>

    </main>

  );

}