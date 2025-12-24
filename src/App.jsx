import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Slides from "./slides";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Slides />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
