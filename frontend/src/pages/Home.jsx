import { Link } from "react-router-dom";

import {
  Brain,
  BookOpen,
  ClipboardList,
  Sparkles,
} from "lucide-react";

export default function Home() {

  const features = [
    {
      title: "Flashcards",
      description:
        "AI-generated flashcards for quick revision.",
      icon: Brain,
      path: "/flashcards",
    },
    {
      title: "Q/A",
      description:
        "Generate conceptual questions and answers.",
      icon: BookOpen,
      path: "/qa",
    },
    {
      title: "Quiz",
      description:
        "Practice MCQ and True/False quizzes.",
      icon: ClipboardList,
      path: "/quiz",
    },
    {
      title: "Ask AI",
      description:
        "Chat with your AI learning assistant.",
      icon: Sparkles,
      path: "/ask-ai",
    },
  ];

  return (

    <main
      className="
      relative
      min-h-[100dvh]
      bg-[#f6f8fc]
      text-black
      overflow-hidden
      "
    >

      {/* BACKGROUND BLUR */}
      <div
        className="
        absolute
        inset-0
        -z-10
        overflow-hidden
        "
      >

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
          absolute
          bottom-[-120px]
          left-[-120px]
          w-[320px]
          h-[320px]
          bg-indigo-100
          blur-[120px]
          rounded-full
          opacity-60
          "
        />

      </div>

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        pt-16
        pb-24
        "
      >

        {/* HERO */}
        <section
          className="
          flex
          flex-col
          items-center
          justify-center
          text-center
          py-24
          "
        >

          <div
            className="
            inline-flex
            items-center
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
            AI Powered NCERT Learning
          </div>

          <h1
            className="
            text-5xl
            md:text-7xl
            font-black
            tracking-tight
            leading-[0.95]
            max-w-5xl
            "
          >
            Learn Smarter
            <br />
            with EduAI
          </h1>

          <p
            className="
            mt-8
            text-zinc-500
            text-lg
            md:text-xl
            leading-relaxed
            max-w-2xl
            "
          >
            AI-powered learning platform for
            flashcards, quizzes, conceptual Q/A
            and educational assistance.
          </p>

          <div
            className="
            flex
            items-center
            gap-4
            mt-10
            "
          >

            <Link to="/flashcards">

              <button
                className="
                h-14
                px-8
                rounded-2xl
                bg-blue-600
                text-white
                font-semibold
                shadow-lg
                hover:bg-blue-700
                hover:-translate-y-0.5
                transition-all
                duration-300
                "
              >
                Get Started
              </button>

            </Link>

            <Link to="/quiz">

              <button
                className="
                h-14
                px-8
                rounded-2xl
                bg-white
                border
                border-zinc-200
                font-semibold
                hover:bg-zinc-50
                hover:-translate-y-0.5
                transition-all
                duration-300
                "
              >
                Explore
              </button>

            </Link>

          </div>

        </section>

        {/* FEATURES */}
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
              Features
            </h2>

            <p
              className="
              text-zinc-500
              text-lg
              mt-4
              "
            >
              AI tools designed for students
            </p>

          </div>

          <div
            className="
            grid
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            gap-6
            "
          >

            {features.map((feature, index) => {

              const Icon = feature.icon;

              return (

                <Link
                  key={index}
                  to={feature.path}
                >

                  <div
                    className="
                    group
                    bg-white/90
                    backdrop-blur-xl
                    border
                    border-zinc-200
                    rounded-[2rem]
                    p-8
                    hover:-translate-y-2
                    hover:shadow-2xl
                    transition-all
                    duration-300
                    h-full
                    "
                  >

                    <div
                      className="
                      w-16
                      h-16
                      rounded-2xl
                      bg-blue-50
                      flex
                      items-center
                      justify-center
                      mb-6
                      group-hover:bg-blue-100
                      transition-all
                      duration-300
                      "
                    >

                      <Icon
                        size={30}
                        className="text-blue-600"
                      />

                    </div>

                    <h3
                      className="
                      text-2xl
                      font-bold
                      mb-3
                      "
                    >
                      {feature.title}
                    </h3>

                    <p
                      className="
                      text-zinc-500
                      leading-relaxed
                      "
                    >
                      {feature.description}
                    </p>

                  </div>

                </Link>

              );

            })}

          </div>

        </section>

      </div>

    </main>

  );

}