import { Link, Route, Routes } from "react-router-dom";
import MainPage from "./pages/MainPage";
import StoryPage from "./pages/StoryPage";

function App() {
  return (
    <>
      <header className="header">
        <div className="header__inner">
          <Link to="/" className="header__logo">
            <span className="header__mark">Y</span>
            Hacker News
          </Link>
        </div>
      </header>
      <main className="page">
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/item/:id" element={<StoryPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
