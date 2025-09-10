
import React, { useState, useEffect } from 'react';
import type { MemoryCard } from '../types';
import { useAppContext } from '../context/AppContext';

const EMOJIS = ['🧠', '🚀', '💡', '⚛️', '🧬', '💻', '📈', '🧪'];

const generateCards = (): MemoryCard[] => {
  const doubledEmojis = [...EMOJIS, ...EMOJIS];
  const shuffled = doubledEmojis.sort(() => Math.random() - 0.5);
  return shuffled.map((emoji, index) => ({
    id: index,
    value: emoji,
    isFlipped: false,
    isMatched: false,
  }));
};

const BrainGym: React.FC = () => {
    const [cards, setCards] = useState<MemoryCard[]>(generateCards());
    const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
    const [moves, setMoves] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const { addPoints } = useAppContext();

    useEffect(() => {
        if (flippedIndices.length === 2) {
            const [firstIndex, secondIndex] = flippedIndices;
            if (cards[firstIndex].value === cards[secondIndex].value) {
                // Match
                setCards(prevCards =>
                    prevCards.map(card =>
                        card.value === cards[firstIndex].value ? { ...card, isMatched: true } : card
                    )
                );
                setFlippedIndices([]);
            } else {
                // No match
                setTimeout(() => {
                    setCards(prevCards =>
                        prevCards.map((card, index) =>
                            index === firstIndex || index === secondIndex ? { ...card, isFlipped: false } : card
                        )
                    );
                    setFlippedIndices([]);
                }, 1000);
            }
        }
    }, [flippedIndices, cards]);

    useEffect(() => {
        const allMatched = cards.every(card => card.isMatched);
        if (allMatched && cards.length > 0) {
            setGameOver(true);
            const pointsEarned = Math.max(100 - (moves - EMOJIS.length) * 5, 10);
            addPoints(pointsEarned);
        }
    }, [cards, moves, addPoints]);

    const handleCardClick = (index: number) => {
        if (flippedIndices.length < 2 && !cards[index].isFlipped && !gameOver) {
            setCards(prevCards =>
                prevCards.map((card, i) => (i === index ? { ...card, isFlipped: true } : card))
            );
            setFlippedIndices(prev => [...prev, index]);
            if(flippedIndices.length === 1) {
              setMoves(m => m + 1);
            }
        }
    };

    const restartGame = () => {
        setCards(generateCards());
        setFlippedIndices([]);
        setMoves(0);
        setGameOver(false);
    };

    return (
        <div className="text-center">
            <h1 className="text-3xl font-bold text-dark-text-primary mb-2">Brain Gym: Memory Match</h1>
            <p className="text-md text-dark-text-secondary mb-6">Match the pairs to earn points!</p>
            
            <div className="grid grid-cols-4 gap-4 max-w-md mx-auto mb-6">
                {cards.map((card, index) => (
                    <div key={card.id} className="perspective-1000" onClick={() => handleCardClick(index)}>
                        <div className={`relative w-full h-24 transform-style-preserve-3d transition-transform duration-500 ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}>
                            <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-brand-primary rounded-lg cursor-pointer text-4xl">?</div>
                            <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-dark-card rounded-lg rotate-y-180 text-4xl border-2 border-brand-secondary">
                                {card.isMatched ? '✅' : card.value}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-xl font-semibold text-dark-text-primary mb-6">Moves: {moves}</p>

            {gameOver && (
                <div className="bg-dark-card p-6 rounded-lg max-w-sm mx-auto shadow-lg">
                    <h2 className="text-2xl font-bold text-green-400 mb-2">Congratulations!</h2>
                    <p className="text-dark-text-secondary mb-4">You've matched all the cards in {moves} moves.</p>
                    <button onClick={restartGame} className="w-full bg-brand-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
                        Play Again
                    </button>
                </div>
            )}
        </div>
    );
};

export default BrainGym;
