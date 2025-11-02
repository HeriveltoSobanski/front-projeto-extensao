import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TrabalheConosco from "./pages/TrabalheConosco";
import Dashboard from "./pages/Dashboard";
import "./styles/index.css";
import CategoryPage from "./pages/CategoryPage";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/trabalheconosco" element={<TrabalheConosco />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/categoria/:categoria" element={<CategoryPage />} />
    </Routes>
  );
}
