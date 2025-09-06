import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import LandingPage from './components/home/LandingPage';
import Dashboard from './components/dashboard/Dashboard';
import CommunityHub from './components/community/CommunityHub';
import TutorialsPage from './components/tutorials/TutorialsPage';
import AlertsPage from './components/alerts/AlertsPage';
import ApiDocumentation from './components/api/ApiDocumentation';
import ChatBot from './components/chatbot/ChatBot';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/community" element={<CommunityHub />} />
              <Route path="/tutorials" element={<TutorialsPage />} />
              <Route path="/alerts" element={<AlertsPage />} />
              <Route path="/api" element={<ApiDocumentation />} />
            </Routes>
          </main>
          <Footer />
          <ChatBot />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;