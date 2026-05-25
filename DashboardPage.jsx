import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import TripSetupPage from './pages/TripSetupPage';
import BuilderPage from './pages/BuilderPage';
import FlowPage from './pages/FlowPage';
import MapViewPage from './pages/MapViewPage';
import ProfilePage from './pages/ProfilePage';
import './styles/globals.css';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/trip/new" element={<TripSetupPage />} />
        <Route path="/trip/:id/builder" element={<BuilderPage />} />
        <Route path="/trip/:id/flow" element={<FlowPage />} />
        <Route path="/trip/:id/map" element={<MapViewPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </BrowserRouter>
  );
}
