import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PerfumesPage from './pages/PerfumesPage';
import PerfumeDetailPage from './pages/PerfumeDetailPage';
import QuizPage from './pages/QuizPage';
import RecommendationPage from './pages/RecommendationPage';
import FavoritesPage from './pages/FavoritesPage';
import ProfilePage from './pages/ProfilePage';
import AdminPerfumesPage from './pages/AdminPerfumesPage';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Rrugët publike */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/perfumes" element={<PerfumesPage />} />
        <Route path="/perfumes/:id" element={<PerfumeDetailPage />} />
        <Route path="/quiz" element={<QuizPage />} />

        {/* Rrugët private (kërkojnë login) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/recommendations" element={<RecommendationPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* Rrugët e adminit */}
        <Route element={<AdminRoute />}>
          <Route path="/admin/perfumes" element={<AdminPerfumesPage />} />
        </Route>
      </Routes>
      <footer className="footer">
        <div className="container">
          ParfumAI © {new Date().getFullYear()} — Universiteti Europian i Tiranës · Zhvillime Webi
        </div>
      </footer>
    </>
  );
}
