
import React, { useState } from 'react';
import type { StoreItem } from '../types';
import { useAppContext } from '../context/AppContext';

const storeItems: StoreItem[] = [
    { id: 1, name: 'New Avatar Frame', description: 'Customize your profile picture.', price: 150, icon: '🖼️' },
    { id: 2, name: 'Focus Music Pack', description: 'Unlock 5 new focus tracks.', price: 300, icon: '🎵' },
    { id: 3, name: 'AI Mentor Session', description: 'An extra deep-dive session.', price: 500, icon: '🤖' },
    { id: 4, name: 'Brainiac Badge', description: 'Show off your brain power.', price: 250, icon: '🏆' },
    { id: 5, name: 'Streak Shield', description: 'Protect your daily streak for one day.', price: 400, icon: '🛡️' },
    { id: 6, name: 'Cosmic Theme', description: 'A new look for your app.', price: 750, icon: '🌌' },
];


const Store: React.FC = () => {
    const { points, spendPoints } = useAppContext();
    const [notification, setNotification] = useState('');

    const handleRedeem = (item: StoreItem) => {
        if (spendPoints(item.price)) {
            setNotification(`Successfully redeemed "${item.name}"!`);
        } else {
            setNotification("Not enough points to redeem this item.");
        }
        setTimeout(() => setNotification(''), 3000);
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Reward Store</h1>
            <p className="text-md text-dark-text-secondary mb-8">Spend your hard-earned points on cool rewards!</p>
            
            {notification && (
                <div className="mb-6 p-4 rounded-lg bg-green-500 text-white text-center font-semibold">
                    {notification}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {storeItems.map(item => {
                    const canAfford = points >= item.price;
                    return (
                        <div key={item.id} className="bg-dark-card rounded-lg p-6 flex flex-col justify-between shadow-lg border border-dark-border">
                            <div>
                                <div className="text-4xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-bold text-dark-text-primary">{item.name}</h3>
                                <p className="text-sm text-dark-text-secondary my-2">{item.description}</p>
                                <p className="text-lg font-semibold text-yellow-400 mb-4">{item.price} Points</p>
                            </div>
                            <button
                                onClick={() => handleRedeem(item)}
                                disabled={!canAfford}
                                className={`w-full font-bold py-2 px-4 rounded-lg transition-colors ${
                                    canAfford
                                    ? 'bg-brand-secondary hover:bg-purple-700 text-white'
                                    : 'bg-gray-600 cursor-not-allowed text-gray-400'
                                }`}
                            >
                                {canAfford ? 'Redeem' : 'Not Enough Points'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Store;
