import { Route, Routes } from "react-router-dom";
import MainPage from "./pages/MainPage";
import StoryPage from "./pages/StoryPage";

function App() {
  return (
    <>
      <p>HackerNews</p>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/item/:id" element={<StoryPage />} />
      </Routes>
    </>
  );
}

export default App;
