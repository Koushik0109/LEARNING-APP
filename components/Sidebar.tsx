import React from 'react';
import type { NavItem } from '../types';
import { Page } from '../types';

import DashboardIcon from './icons/DashboardIcon';
import MentorIcon from './icons/MentorIcon';
import BrainIcon from './icons/BrainIcon';
import MusicIcon from './icons/MusicIcon';
import StoreIcon from './icons/StoreIcon';
import StemGamesIcon from './icons/StemGamesIcon';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
}

const navItems: NavItem[] = [
  { name: Page.DASHBOARD, icon: <DashboardIcon className="w-6 h-6" /> },
  { name: Page.AI_MENTOR, icon: <MentorIcon className="w-6 h-6" /> },
  { name: Page.STEM_GAMES, icon: <StemGamesIcon className="w-6 h-6" /> },
  { name: Page.BRAIN_GYM, icon: <BrainIcon className="w-6 h-6" /> },
  { name: Page.FOCUS_ZONE, icon: <MusicIcon className="w-6 h-6" /> },
  { name: Page.STORE, icon: <StoreIcon className="w-6 h-6" /> },
];

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  return (
    <aside className="w-20 lg:w-64 bg-dark-card flex flex-col border-r border-dark-border">
      <div className="flex items-center justify-center lg:justify-start lg:px-6 h-20 border-b border-dark-border">
        <BrainIcon className="w-8 h-8 text-brand-primary" />
        <h1 className="hidden lg:block ml-3 text-2xl font-bold text-dark-text-primary">LifeLearn</h1>
      </div>
      <nav className="flex-1 px-2 lg:px-4 py-6">
        <ul>
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => setActivePage(item.name)}
                className={`flex items-center w-full p-3 my-1 rounded-lg transition-all duration-200 ${
                  activePage === item.name
                    ? 'bg-brand-primary text-white'
                    : 'text-dark-text-secondary hover:bg-gray-700 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="hidden lg:block ml-4 font-medium">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-dark-border">
         <div className="hidden lg:block text-center text-xs text-gray-500">
            <p>&copy; 2025 LifeLearn AI</p>
            <p>Learn Smarter.</p>
         </div>
      </div>
    </aside>
  );
};

export default Sidebar;