import { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import VisionMissionPage from './components/VisionMissionPage';
import HighlightsPage from './components/HighlightsPage';
import LaboratoriesPage from './components/LaboratoriesPage';
import FacultyPage from './components/FacultyPage';
import LibraryPage from './components/LibraryPage';
import Chatbot from './components/Chatbot';

function App() {
  const [activeTab, setActiveTab] = useState('Home');

  const renderPage = () => {
    switch (activeTab) {
      case 'Home':
        return <HomePage />;
      case 'Vision & Mission':
        return <VisionMissionPage />;
      case 'Highlights':
        return <HighlightsPage />;
      case 'Laboratories':
        return <LaboratoriesPage />;
      case 'Faculty':
        return <FacultyPage />;
      case 'Library':
        return <LibraryPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="pb-12">
        {renderPage()}
      </main>

      <Chatbot />

      <footer className="bg-blue-900 text-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            &copy; 2024 Kongu Engineering College - M.Sc. Software Systems Department
          </p>
          <p className="text-xs text-blue-200 mt-2">
            AI-Powered College Assistance System
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
