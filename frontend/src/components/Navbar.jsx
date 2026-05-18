import { Link, useLocation } from "react-router-dom";

import {
  House,
  Brain,
  BookOpen,
  ClipboardList,
  Sparkles,
} from "lucide-react";

export default function Navbar() {



const location = useLocation();

  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: House,
    },
    {
      name: "Flashcards",
      path: "/flashcards",
      icon: Brain,
    },
    {
      name: "Q/A",
      path: "/qa",
      icon: BookOpen,
    },
    {
      name: "Quiz",
      path: "/quiz",
      icon: ClipboardList,
    },
    {
      name: "Ask AI",
      path: "/ask-ai",
      icon: Sparkles,
    },
  ];

  return (

    <header
  className="
  fixed
  top-0
  left-0
  z-50
  w-full
  border-b
  border-zinc-200
  bg-white/80
  backdrop-blur-xl
  "
>

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        h-[84px]
        flex
        items-center
        justify-between
        "
      >

        {/* LOGO */}
        <Link
          to="/"
          className="
          text-3xl
          font-black
          tracking-tight
          text-black
          "
        >
          EduAI
        </Link>

        {/* NAVIGATION */}
        <nav
          className="
          flex
          items-center
          gap-2
          bg-white
          border
          border-zinc-200
          rounded-2xl
          p-2
          shadow-sm
          "
        >

          {navItems.map((item) => {

            const Icon = item.icon;

            return (

              <Link
                
              key={item.path}
              to={item.path}
                className={`
                flex
                items-center
                gap-2
                px-4
                md:px-5
                h-11
                rounded-xl
                text-sm
                font-semibold
                transition-all
                duration-300
                ${
                  location.pathname === item.path
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-black"
                }
                `}
              >

                <Icon size={18} />

                <span className="hidden md:block">
                  {item.name}
                </span>

              </Link>

            );

          })}

        </nav>

      </div>

    </header>

  );

}