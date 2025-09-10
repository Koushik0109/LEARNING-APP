
import React from 'react';
import { useAppContext } from '../context/AppContext';

const StarIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
    </svg>
);


const Header: React.FC = () => {
    const { points } = useAppContext();

    return (
        <header className="flex-shrink-0 bg-dark-card h-20 flex items-center justify-end px-6 lg:px-8 border-b border-dark-border">
            <div className="flex items-center space-x-4">
                <div className="flex items-center bg-dark-border rounded-full px-4 py-2">
                    <StarIcon className="w-5 h-5 text-yellow-400" />
                    <span className="ml-2 font-semibold text-dark-text-primary">{points}</span>
                    <span className="hidden sm:inline ml-1 text-dark-text-secondary">Points</span>
                </div>
                <div className="flex items-center space-x-2">
                    <img
                        className="h-10 w-10 rounded-full object-cover"
                        src="https://picsum.photos/100"
                        alt="User Avatar"
                    />
                     <div className="hidden md:block">
                        <p className="font-semibold text-sm text-dark-text-primary">Alex Rider</p>
                        <p className="text-xs text-dark-text-secondary">Level 5 Learner</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
