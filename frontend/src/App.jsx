import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Home from "./pages/Home";
import Flashcards from "./pages/Flashcards";
import QAPage from "./pages/QA";
import AskAI from "./pages/AskAI";
import QuizPage from "./pages/Quiz";
function App() {

  return (

    <BrowserRouter>
     <Navbar />
      <Routes>

        <Route
          path="/"
          element={<Home />}
        />
        <Route
  path="/flashcards"
  element={<Flashcards />}
/>
<Route
  path="/quiz"
  element={<QuizPage />}
/>

  <Route
    path="/qa"
    element={<QAPage />}
  />
        <Route
          path="/ask-ai"
          element={<AskAI />}
        />

      </Routes>

    </BrowserRouter>

  )

}

export default App