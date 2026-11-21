
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AnimalPage from "./pages/AnimalPage";
import SpacePage from "./pages/SpacePage";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/animal" element={<AnimalPage />} />
        <Route path="/space" element={<SpacePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
