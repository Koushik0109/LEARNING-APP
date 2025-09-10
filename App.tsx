import React, { useState } from 'react';
import { AppContextProvider } from './context/AppContext';
import { Page } from './types';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AiMentor from './components/AiMentor';
import BrainGym from './components/BrainGym';
import FocusZone from './components/FocusZone';
import Store from './components/Store';
import StemGames from './components/StemGames';


const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.DASHBOARD);

  const renderPage = () => {
    switch (currentPage) {
      case Page.DASHBOARD:
        return <Dashboard setActivePage={setCurrentPage} />;
      case Page.AI_MENTOR:
        return <AiMentor />;
      case Page.STEM_GAMES:
        return <StemGames />;
      case Page.BRAIN_GYM:
        return <BrainGym />;
      case Page.FOCUS_ZONE:
        return <FocusZone />;
      case Page.STORE:
        return <Store />;
      default:
        return <Dashboard setActivePage={setCurrentPage} />;
    }
  };

  return (
    <AppContextProvider>
      <div className="flex h-screen bg-dark-bg font-sans">
        <Sidebar activePage={currentPage} setActivePage={setCurrentPage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-dark-bg">
            {renderPage()}
          </main>
        </div>
      </div>
    </AppContextProvider>
  );
};

export default App;