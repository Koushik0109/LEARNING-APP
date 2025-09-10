import React, { useState } from 'react';
import VectorPlayground from './VectorPlayground';
import ProbabilityPro from './ProbabilityPro';
import StemGamesIcon from './icons/StemGamesIcon';
import ProbabilityIcon from './icons/ProbabilityIcon';

type Game = 'menu' | 'vector' | 'probability';

const GameCard: React.FC<{ title: string; description: string; icon: React.ReactNode; onClick: () => void; bgColor: string }> = ({ title, description, icon, onClick, bgColor }) => (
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


const StemGames: React.FC = () => {
    const [activeGame, setActiveGame] = useState<Game>('menu');

    const renderContent = () => {
        switch (activeGame) {
            case 'vector':
                return <VectorPlayground backToMenu={() => setActiveGame('menu')} />;
            case 'probability':
                return <ProbabilityPro backToMenu={() => setActiveGame('menu')} />;
            case 'menu':
            default:
                return (
                    <div>
                        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">STEM Games</h1>
                        <p className="text-md text-dark-text-secondary mb-8">Sharpen your skills with interactive challenges.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <GameCard
                                title="Vector Playground"
                                description="Visualize and manipulate vectors in 2D space."
                                icon={<StemGamesIcon className="w-12 h-12" />}
                                onClick={() => setActiveGame('vector')}
                                bgColor="bg-gradient-to-br from-cyan-500 to-blue-700"
                            />
                            <GameCard
                                title="Probability Pro"
                                description="Test your intuition with probability puzzles."
                                icon={<ProbabilityIcon className="w-12 h-12" />}
                                onClick={() => setActiveGame('probability')}
                                bgColor="bg-gradient-to-br from-green-500 to-teal-700"
                            />
                        </div>
                    </div>
                );
        }
    };

    return <div className="animate-fade-in">{renderContent()}</div>;
};

export default StemGames;
