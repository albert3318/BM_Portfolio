import { Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home";
import Combat from "./pages/combat/combat.tsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/combat" element={<Combat />} />
    </Routes>
  );
}