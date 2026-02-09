
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { 
  Scale, 
  User, 
  LogOut, 
  Menu, 
  X, 
  HelpCircle
} from 'lucide-react';

// Pages
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import HowItWorksPage from './pages/HowItWorksPage';
import PracticeAreasPage from './pages/PracticeAreasPage';
import BecomeVolunteerPage from './pages/BecomeVolunteerPage';
import PartnerPage from './pages/PartnerPage';
import FAQPage from './pages/FAQPage';
import LegalPage from './pages/LegalPage';
import SignupPage from './pages/SignupPage';
import LawyerSignupPage from './pages/LawyerSignupPage';
import ClientDashboard from './pages/dashboards/ClientDashboard';
import LawyerDashboard from './pages/dashboards/LawyerDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import AITriagePage from './pages/AITriagePage';
import ChatPage from './pages/ChatPage';
import VideoPage from './pages/VideoPage';
import FeedbackPage from './pages/FeedbackPage';
import { ProTexEditor } from './components/ProTexEditor';

import { UserRole, UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Mock login for demo purposes
  const mockLogin = (role: UserRole) => {
    setUser({
      id: '1',
      name: role === UserRole.LAWYER ? 'Sarah Jenkins, Esq.' : role === UserRole.ADMIN ? 'System Admin' : 'John Doe',
      email: 'user@example.com',
      role,
      verified: true
    });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link to="/" className="flex items-center space-x-2">
                  <Scale className="h-8 w-8 text-blue-600" />
                  <span className="text-xl font-bold text-gray-900 tracking-tight">LegalLink</span>
                </Link>
                <div className="hidden md:ml-8 md:flex md:space-x-6">
                  <Link to="/how-it-works" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">How It Works</Link>
                  <Link to="/practice-areas" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">Practice Areas</Link>
                  <Link to="/about" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">About</Link>
                </div>
              </div>

              <div className="hidden md:flex items-center space-x-4">
                {!user ? (
                  <>
                    <Link to="/signup" className="text-gray-600 hover:text-blue-600 px-3 py-2 text-sm font-medium">Log In</Link>
                    <Link to="/triage" className="bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-md">
                      Get Help Now
                    </Link>
                  </>
                ) : (
                  <div className="flex items-center space-x-4">
                    <Link 
                      to={user.role === UserRole.CLIENT ? "/dashboard/client" : user.role === UserRole.LAWYER ? "/dashboard/lawyer" : "/dashboard/admin"}
                      className="text-gray-700 font-medium text-sm flex items-center space-x-1"
                    >
                      <User className="h-4 w-4" />
                      <span>{user.name}</span>
                    </Link>
                    <button onClick={logout} className="text-gray-500 hover:text-red-500">
                      <LogOut className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden flex items-center">
                <button 
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                >
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-b px-2 pt-2 pb-3 space-y-1">
              <Link to="/how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">How It Works</Link>
              <Link to="/practice-areas" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">Practice Areas</Link>
              <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50">About</Link>
              <hr />
              {!user ? (
                <Link to="/signup" className="block px-3 py-2 rounded-md text-base font-medium text-blue-600">Log In / Sign Up</Link>
              ) : (
                <button onClick={logout} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-600">Sign Out</button>
              )}
            </div>
          )}
        </nav>

        {/* Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/practice-areas" element={<PracticeAreasPage />} />
            <Route path="/become-volunteer" element={<BecomeVolunteerPage />} />
            <Route path="/partner" element={<PartnerPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/legal/:page" element={<LegalPage />} />
            <Route path="/signup" element={<SignupPage onLogin={mockLogin} />} />
            <Route path="/lawyer-signup" element={<LawyerSignupPage onLogin={mockLogin} />} />
            
            {/* Functional Flow */}
            <Route path="/triage" element={<AITriagePage />} />
            <Route path="/chat/:sessionId" element={<ChatPage />} />
            <Route path="/video/:sessionId" element={<VideoPage />} />
            <Route path="/feedback/:sessionId" element={<FeedbackPage />} />
            <Route path="/protex" element={<ProTexEditor />} />

            {/* Dashboards */}
            <Route path="/dashboard/client" element={<ClientDashboard user={user} />} />
            <Route path="/dashboard/lawyer" element={<LawyerDashboard user={user} />} />
            <Route path="/dashboard/admin" element={<AdminDashboard user={user} />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-gray-300 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-white">
                <Scale className="h-6 w-6 text-blue-400" />
                <span className="text-xl font-bold">LegalLink</span>
              </div>
              <p className="text-sm">Real-time legal guidance for those who need it most. Empowering access to justice through AI and volunteerism.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/about" className="hover:text-white">Our Story</Link></li>
                <li><Link to="/become-volunteer" className="hover:text-white">Volunteer as Lawyer</Link></li>
                <li><Link to="/partner" className="hover:text-white">Partner with Us</Link></li>
                <li><Link to="/faq" className="hover:text-white">Frequently Asked Questions</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Practice Areas</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/practice-areas" className="hover:text-white">Family Law</Link></li>
                <li><Link to="/practice-areas" className="hover:text-white">Tenancy & Rent</Link></li>
                <li><Link to="/practice-areas" className="hover:text-white">Employment Law</Link></li>
                <li><Link to="/practice-areas" className="hover:text-white">Consumer Disputes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support & Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/legal/terms" className="hover:text-white">Terms of Use</Link></li>
                <li><Link to="/legal/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/legal/disclaimer" className="hover:text-white">Legal Disclaimer</Link></li>
                <li><Link to="/legal/conduct" className="hover:text-white">Code of Conduct</Link></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} LegalLink. All rights reserved. Disclaimer: We provide legal guidance, not full legal representation.</p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
