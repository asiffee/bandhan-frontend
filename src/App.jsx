import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import Contact from './pages/Contact.jsx';
import Search from './pages/Search.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import MatchmakerRegister from './pages/MatchmakerRegister.jsx';
import MemberDashboard from './pages/MemberDashboard.jsx';
import MatchmakerDashboard from './pages/MatchmakerDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import Privacy from './pages/Privacy.jsx';
import About from './pages/About.jsx';
import Footer from './components/Footer.jsx';
import Seo from './components/Seo.jsx';
import Analytics from './components/Analytics.jsx';

export default function App() {
  return (
    <>
      <Seo />
      <Analytics />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/matchmaker-login" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/matchmaker-register" element={<MatchmakerRegister />} />
        <Route path="/member" element={<ProtectedRoute role="member"><MemberDashboard /></ProtectedRoute>} />
        <Route path="/matchmaker" element={<ProtectedRoute role="matchmaker"><MatchmakerDashboard /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
