import React from 'react';
import { Page } from '../types';
import MentorIcon from './icons/MentorIcon';
import BrainIcon from './icons/BrainIcon';
import MusicIcon from './icons/MusicIcon';
import StoreIcon from './icons/StoreIcon';
import StemGamesIcon from './icons/StemGamesIcon';

interface DashboardProps {
  setActivePage: (page: Page) => void;
}

const FeatureCard: React.FC<{ title: string; description: string; icon: React.ReactNode; onClick: () => void; bgColor: string }> = ({ title, description, icon, onClick, bgColor }) => (
    <button onClick={onClick} className={`group relative p-6 rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${bgColor}`}>
        <div className="absolute -top-4 -right-4 text-white opacity-10 group-hover:opacity-20 transition-all duration-300 transform group-hover:rotate-12 group-hover:scale-150">
            {icon}
        </div>
        <div className="relative z-10 text-left">
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-200 text-sm">{description}</p>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-white opacity-50 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out"></div>
    </button>
);


const Dashboard: React.FC<DashboardProps> = ({ setActivePage }) => {
    return (
        <div className="animate-fade-in">
            <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Welcome Back, Alex!</h1>
            <p className="text-md text-dark-text-secondary mb-8">Ready to learn something new today?</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <FeatureCard 
                    title="AI Mentor" 
                    description="Ask questions, get explanations, and master any subject."
                    icon={<MentorIcon className="w-12 h-12" />}
                    onClick={() => setActivePage(Page.AI_MENTOR)}
                    bgColor="bg-gradient-to-br from-brand-primary to-indigo-700"
                />
                 <FeatureCard 
                    title="STEM Games" 
                    description="Learn linear algebra through interactive challenges."
                    icon={<StemGamesIcon className="w-12 h-12" />}
                    onClick={() => setActivePage(Page.STEM_GAMES)}
                    bgColor="bg-gradient-to-br from-cyan-500 to-blue-700"
                />
                <FeatureCard 
                    title="Brain Gym" 
                    description="Sharpen your mind with fun, challenging games."
                    icon={<BrainIcon className="w-12 h-12" />}
                    onClick={() => setActivePage(Page.BRAIN_GYM)}
                    bgColor="bg-gradient-to-br from-brand-secondary to-purple-700"
                />
                <FeatureCard 
                    title="Focus Zone" 
                    description="Find your flow with curated brainwave music."
                    icon={<MusicIcon className="w-12 h-12" />}
                    onClick={() => setActivePage(Page.FOCUS_ZONE)}
                    bgColor="bg-gradient-to-br from-brand-accent to-pink-700"
                />
            </div>

             <div className="mt-10 bg-dark-card p-6 rounded-2xl">
                <h2 className="text-2xl font-bold text-dark-text-primary mb-4">Your Progress</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="text-center bg-dark-border p-4 rounded-lg">
                        <p className="text-3xl font-bold text-brand-primary">5</p>
                        <p className="text-sm text-dark-text-secondary">Day Streak</p>
                    </div>
                    <div className="text-center bg-dark-border p-4 rounded-lg">
                        <p className="text-3xl font-bold text-brand-secondary">12</p>
                        <p className="text-sm text-dark-text-secondary">Lessons Completed</p>
                    </div>
                     <div className="text-center bg-dark-border p-4 rounded-lg">
                        <p className="text-3xl font-bold text-brand-accent">85%</p>
                        <p className="text-sm text-dark-text-secondary">Brain Strength</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;