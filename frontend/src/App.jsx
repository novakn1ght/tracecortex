
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ReportScam from "./pages/ReportScam";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<ReportScam />} />
      </Routes>
    </BrowserRouter>
  );
}
